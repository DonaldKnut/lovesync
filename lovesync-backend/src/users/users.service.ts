import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import {
  CompleteProfileDto,
  UpdateProfileDto,
  UserPreferencesDto,
  DiscoveryFiltersDto,
  ReportUserDto,
  BlockUserDto,
} from './dto';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async getProfile(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        photos: { orderBy: { order: 'asc' } },
        preferences: true,
        church: true,
        mentorEndorsedBy: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            username: true,
            avatarUrl: true,
          },
        },
        endorsedUsers: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            username: true,
            avatarUrl: true,
          },
        },
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const { password, verificationToken, ...userWithoutSensitive } = user;
    return userWithoutSensitive;
  }

  async updateProfile(userId: string, dto: UpdateProfileDto) {
    const user = await this.prisma.user.update({
      where: { id: userId },
      data: dto,
      include: {
        photos: { orderBy: { order: 'asc' } },
        preferences: true,
        church: true,
      },
    });

    const { password, verificationToken, ...userWithoutSensitive } = user;
    return userWithoutSensitive;
  }

  async completeProfile(userId: string, dto: CompleteProfileDto) {
    const user = await this.prisma.user.update({
      where: { id: userId },
      data: {
        ...dto,
        isProfileComplete: true,
      },
      include: {
        photos: { orderBy: { order: 'asc' } },
        preferences: true,
        church: true,
      },
    });

    const { password, verificationToken, ...userWithoutSensitive } = user;
    return userWithoutSensitive;
  }

  async getPreferences(userId: string) {
    const preferences = await this.prisma.userPreference.findUnique({
      where: { userId },
    });

    if (!preferences) {
      throw new NotFoundException('Preferences not found');
    }

    return preferences;
  }

  async updatePreferences(userId: string, dto: UserPreferencesDto) {
    const preferences = await this.prisma.userPreference.upsert({
      where: { userId },
      update: dto,
      create: {
        userId,
        ...dto,
      },
    });

    return preferences;
  }

  async getDiscovery(userId: string, filters: DiscoveryFiltersDto) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { preferences: true },
    });

    if (!user || !user.isProfileComplete) {
      throw new BadRequestException(
        'Complete your profile to start discovering',
      );
    }

    if (!user.preferences) {
      throw new BadRequestException(
        'Set your preferences to start discovering',
      );
    }

    // Build discovery query
    const where: any = {
      id: { not: userId },
      isProfileComplete: true,
      emailVerified: true,
      age: {
        gte: user.preferences.preferredAgeMin,
        lte: user.preferences.preferredAgeMax,
      },
      gender: user.preferences.preferredGender,
      faithLevel: user.preferences.preferredFaith,
    };

    // Apply additional filters
    if (filters.ageMin) where.age.gte = filters.ageMin;
    if (filters.ageMax) where.age.lte = filters.ageMax;
    if (filters.denomination) where.denomination = filters.denomination;
    if (filters.faithLevel) where.faithLevel = filters.faithLevel;
    if (filters.onlineOnly) where.isOnline = true;
    if (filters.verifiedOnly) where.isVerified = true;
    if (filters.mentorsOnly) where.isMentor = true;

    // Exclude users already swiped on
    const existingSwipes = await this.prisma.swipe.findMany({
      where: { swiperId: userId },
      select: { swipedId: true },
    });
    const swipedUserIds = existingSwipes.map((swipe) => swipe.swipedId);
    where.id = { notIn: swipedUserIds };

    // Exclude blocked users
    const blockedUsers = await this.prisma.block.findMany({
      where: { blockerId: userId },
      select: { blockedId: true },
    });
    const blockedUserIds = blockedUsers.map((block) => block.blockedId);
    where.id = { notIn: [...swipedUserIds, ...blockedUserIds] };

    const users = await this.prisma.user.findMany({
      where,
      include: {
        photos: { orderBy: { order: 'asc' }, take: 1 },
        preferences: true,
        church: true,
      },
      take: 20,
      orderBy: { lastActive: 'desc' },
    });

    // Calculate compatibility scores
    const usersWithScores = users.map((user) => ({
      ...user,
      compatibilityScore: this.calculateCompatibilityScore(
        user,
        user.preferences,
      ),
    }));

    // Sort by compatibility score
    usersWithScores.sort((a, b) => b.compatibilityScore - a.compatibilityScore);

    return usersWithScores.map(
      ({ password, verificationToken, ...user }) => user,
    );
  }

  async getUserForDiscovery(userId: string, targetUserId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: targetUserId },
      include: {
        photos: { orderBy: { order: 'asc' } },
        preferences: true,
        church: true,
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Check if already swiped
    const existingSwipe = await this.prisma.swipe.findUnique({
      where: {
        swiperId_swipedId: {
          swiperId: userId,
          swipedId: targetUserId,
        },
      },
    });

    if (existingSwipe) {
      throw new BadRequestException('User already swiped on');
    }

    const { password, verificationToken, ...userWithoutSensitive } = user;
    return userWithoutSensitive;
  }

  async uploadPhoto(
    userId: string,
    file: Express.Multer.File,
    body: { caption?: string; isPrimary?: boolean },
  ) {
    // In a real implementation, you'd upload to cloud storage
    const photoUrl = `https://example.com/photos/${file.filename}`;

    const photo = await this.prisma.photo.create({
      data: {
        userId,
        url: photoUrl,
        caption: body.caption,
        isPrimary: body.isPrimary || false,
        order: 0, // You'd calculate this based on existing photos
      },
    });

    return photo;
  }

  async deletePhoto(userId: string, photoId: string) {
    const photo = await this.prisma.photo.findFirst({
      where: { id: photoId, userId },
    });

    if (!photo) {
      throw new NotFoundException('Photo not found');
    }

    await this.prisma.photo.delete({
      where: { id: photoId },
    });

    return { message: 'Photo deleted successfully' };
  }

  async setPrimaryPhoto(userId: string, photoId: string) {
    const photo = await this.prisma.photo.findFirst({
      where: { id: photoId, userId },
    });

    if (!photo) {
      throw new NotFoundException('Photo not found');
    }

    // Remove primary from all other photos
    await this.prisma.photo.updateMany({
      where: { userId, isPrimary: true },
      data: { isPrimary: false },
    });

    // Set this photo as primary
    await this.prisma.photo.update({
      where: { id: photoId },
      data: { isPrimary: true },
    });

    return { message: 'Primary photo updated successfully' };
  }

  async reportUser(userId: string, dto: ReportUserDto) {
    const report = await this.prisma.report.create({
      data: {
        reporterId: userId,
        reportedId: dto.reportedUserId,
        reason: dto.reason,
        description: dto.description,
      },
    });

    return report;
  }

  async blockUser(userId: string, dto: BlockUserDto) {
    const block = await this.prisma.block.create({
      data: {
        blockerId: userId,
        blockedId: dto.blockedUserId,
      },
    });

    return block;
  }

  async unblockUser(userId: string, blockedUserId: string) {
    await this.prisma.block.delete({
      where: {
        blockerId_blockedId: {
          blockerId: userId,
          blockedId: blockedUserId,
        },
      },
    });

    return { message: 'User unblocked successfully' };
  }

  async getBlockedUsers(userId: string) {
    const blocks = await this.prisma.block.findMany({
      where: { blockerId: userId },
      include: {
        blocked: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            username: true,
            avatarUrl: true,
          },
        },
      },
    });

    return blocks.map((block) => block.blocked);
  }

  async requestVerification(userId: string) {
    // In a real implementation, you'd implement verification logic
    return { message: 'Verification request submitted successfully' };
  }

  async getUserStats(userId: string) {
    const [totalSwipes, totalLikes, totalMatches, totalMessages, profileViews] =
      await Promise.all([
        this.prisma.swipe.count({ where: { swiperId: userId } }),
        this.prisma.swipe.count({
          where: { swiperId: userId, swipeType: 'LIKE' },
        }),
        this.prisma.match.count({
          where: {
            OR: [{ userAId: userId }, { userBId: userId }],
            status: 'MATCHED',
          },
        }),
        this.prisma.message.count({ where: { senderId: userId } }),
        this.prisma.notification.count({
          where: { recipientId: userId, type: 'PROFILE_VIEW' },
        }),
      ]);

    return {
      totalSwipes,
      totalLikes,
      totalMatches,
      totalMessages,
      profileViews,
    };
  }

  private calculateCompatibilityScore(user: any, userPreferences: any): number {
    let score = 0;
    const maxScore = 100;

    // Enhanced Faith compatibility (35 points)
    if (
      user.denomination &&
      userPreferences.preferredDenomination.includes(user.denomination)
    ) {
      score += 25;
    } else if (userPreferences.openToDifferentDenomination) {
      score += 15;
    }

    // Faith level compatibility (15 points)
    if (user.faithLevel === userPreferences.preferredFaith) {
      score += 15;
    } else {
      // Partial credit for similar faith levels
      const faithLevels = [
        'NEW_BELIEVER',
        'GROWING',
        'MATURE',
        'LEADER',
        'MENTOR',
      ];
      const userLevelIndex = faithLevels.indexOf(user.faithLevel);
      const preferredLevelIndex = faithLevels.indexOf(
        userPreferences.preferredFaith,
      );
      if (userLevelIndex !== -1 && preferredLevelIndex !== -1) {
        const levelDiff = Math.abs(userLevelIndex - preferredLevelIndex);
        if (levelDiff === 1) score += 10;
        else if (levelDiff === 2) score += 5;
      }
    }

    // Spiritual maturity requirement (10 points)
    if (
      userPreferences.requireSpiritualMaturity &&
      user.faithLevel === 'MATURE'
    ) {
      score += 10;
    }

    // Age compatibility (15 points)
    const ageDiff = Math.abs(user.age - userPreferences.preferredAgeMin);
    if (ageDiff <= 5) score += 15;
    else if (ageDiff <= 10) score += 10;
    else if (ageDiff <= 15) score += 5;

    // Location compatibility (10 points)
    if (userPreferences.locationRadiusKm && user.location) {
      // This would need actual distance calculation in production
      score += 10;
    }

    // Education compatibility (8 points)
    if (
      user.education &&
      userPreferences.preferredEducation.includes(user.education)
    ) {
      score += 8;
    }

    // Occupation compatibility (7 points)
    if (
      user.occupation &&
      userPreferences.preferredOccupation.includes(user.occupation)
    ) {
      score += 7;
    }

    // Height compatibility (5 points)
    if (
      user.height &&
      userPreferences.preferredHeightMin &&
      userPreferences.preferredHeightMax
    ) {
      if (
        user.height >= userPreferences.preferredHeightMin &&
        user.height <= userPreferences.preferredHeightMax
      ) {
        score += 5;
      }
    }

    // Enhanced preferences scoring
    if (userPreferences.requireVerifiedProfiles && user.isVerified) {
      score += 5;
    }

    if (userPreferences.requireCompleteProfiles && user.isProfileComplete) {
      score += 5;
    }

    // Worship style compatibility
    if (
      user.worshipStyle &&
      userPreferences.preferredWorshipStyle.includes(user.worshipStyle)
    ) {
      score += 3;
    }

    // Ministry involvement compatibility
    if (
      user.ministryInvolvement &&
      userPreferences.preferredMinistryInvolvement.includes(
        user.ministryInvolvement,
      )
    ) {
      score += 3;
    }

    // Shared spiritual goals
    if (user.spiritualGoals && userPreferences.sharedSpiritualGoals) {
      const commonGoals = user.spiritualGoals.filter((goal: string) =>
        userPreferences.sharedSpiritualGoals.includes(goal),
      );
      score += Math.min(commonGoals.length * 2, 6);
    }

    // Relationship goals alignment
    if (user.relationshipGoals && userPreferences.relationshipGoals) {
      const commonGoals = user.relationshipGoals.filter((goal: string) =>
        userPreferences.relationshipGoals.includes(goal),
      );
      if (commonGoals.length > 0) {
        score += 5;
      }
    }

    // Deal breakers check (negative scoring)
    if (userPreferences.dealBreakers && user.dealBreakers) {
      const dealBreakerConflicts = userPreferences.dealBreakers.filter(
        (breaker: string) => user.dealBreakers.includes(breaker),
      );
      score -= dealBreakerConflicts.length * 10;
    }

    // Must-have values check
    if (userPreferences.mustHaveValues && user.values) {
      const missingValues = userPreferences.mustHaveValues.filter(
        (value: string) => !user.values.includes(value),
      );
      score -= missingValues.length * 8;
    }

    // Ensure score doesn't go below 0
    return Math.max(0, Math.min(score, maxScore));
  }

  /**
   * Enhanced discovery with advanced filtering
   */
  async getAdvancedDiscovery(userId: string, filters: any) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { preferences: true },
    });

    if (!user || !user.isProfileComplete) {
      throw new BadRequestException(
        'Complete your profile to start discovering',
      );
    }

    if (!user.preferences) {
      throw new BadRequestException(
        'Set your preferences to start discovering',
      );
    }

    // Build advanced discovery query
    const where: any = {
      id: { not: userId },
      isProfileComplete: true,
      emailVerified: true,
      age: {
        gte: user.preferences.preferredAgeMin,
        lte: user.preferences.preferredAgeMax,
      },
      gender: user.preferences.preferredGender,
    };

    // Apply faith-based filters
    if (user.preferences.preferredFaith) {
      where.faithLevel = user.preferences.preferredFaith;
    }

    if (user.preferences.preferredDenomination.length > 0) {
      where.denomination = { in: user.preferences.preferredDenomination };
    }

    // Apply enhanced filters
    if (filters.ageMin) where.age.gte = filters.ageMin;
    if (filters.ageMax) where.age.lte = filters.ageMax;
    if (filters.denomination) where.denomination = filters.denomination;
    if (filters.faithLevel) where.faithLevel = filters.faithLevel;
    if (filters.onlineOnly) where.isOnline = true;
    if (filters.verifiedOnly) where.isVerified = true;
    if (filters.mentorsOnly) where.isMentor = true;

    // Apply advanced preference filters
    const requireVerifiedProfiles = (user.preferences as any)
      ?.requireVerifiedProfiles;
    if (requireVerifiedProfiles) {
      where.isVerified = true;
    }

    const requireCompleteProfiles = (user.preferences as any)
      ?.requireCompleteProfiles;
    if (requireCompleteProfiles) {
      where.isProfileComplete = true;
    }

    if (user.preferences.requireSpiritualMaturity) {
      where.faithLevel = { in: ['MATURE', 'LEADER', 'MENTOR'] };
    }

    // Exclude users already swiped on
    const existingSwipes = await this.prisma.swipe.findMany({
      where: { swiperId: userId },
      select: { swipedId: true },
    });
    const swipedUserIds = existingSwipes.map((swipe) => swipe.swipedId);

    // Exclude blocked users
    const blockedUsers = await this.prisma.block.findMany({
      where: { blockerId: userId },
      select: { blockedId: true },
    });
    const blockedUserIds = blockedUsers.map((block) => block.blockedId);

    where.id = { notIn: [...swipedUserIds, ...blockedUserIds] };

    const users = await this.prisma.user.findMany({
      where,
      include: {
        photos: { orderBy: { order: 'asc' }, take: 1 },
        preferences: true,
        church: true,
      },
      take: 20,
      orderBy: { lastActive: 'desc' },
    });

    // Calculate enhanced compatibility scores
    const usersWithScores = users.map((user) => ({
      ...user,
      compatibilityScore: this.calculateCompatibilityScore(
        user,
        user.preferences,
      ),
      faithCompatibility: this.calculateFaithCompatibility(
        user,
        user.preferences,
      ),
      valuesCompatibility: this.calculateValuesCompatibility(
        user,
        user.preferences,
      ),
    }));

    // Sort by compatibility score
    usersWithScores.sort((a, b) => b.compatibilityScore - a.compatibilityScore);

    // Apply minimum compatibility score filter
    const minCompatibilityScore = (user.preferences as any)
      ?.minCompatibilityScore as number | undefined;
    if (typeof minCompatibilityScore === 'number') {
      return usersWithScores
        .filter((u) => u.compatibilityScore >= minCompatibilityScore)
        .map(({ password, verificationToken, ...u }) => u);
    }

    return usersWithScores.map(({ password, verificationToken, ...u }) => u);
  }

  /**
   * Calculate faith-specific compatibility
   */
  private calculateFaithCompatibility(user: any, preferences: any): number {
    let score = 0;
    const maxScore = 100;

    // Denomination match
    if (preferences.preferredDenomination.includes(user.denomination)) {
      score += 30;
    } else if (preferences.openToDifferentDenomination) {
      score += 15;
    }

    // Faith level compatibility
    if (user.faithLevel === preferences.preferredFaith) {
      score += 25;
    }

    // Worship style compatibility
    if (
      user.worshipStyle &&
      preferences.preferredWorshipStyle.includes(user.worshipStyle)
    ) {
      score += 20;
    }

    // Ministry involvement
    if (
      user.ministryInvolvement &&
      preferences.preferredMinistryInvolvement.includes(
        user.ministryInvolvement,
      )
    ) {
      score += 15;
    }

    // Spiritual goals alignment
    if (user.spiritualGoals && preferences.sharedSpiritualGoals) {
      const commonGoals = user.spiritualGoals.filter((goal: string) =>
        preferences.sharedSpiritualGoals.includes(goal),
      );
      score +=
        (commonGoals.length / Math.max(user.spiritualGoals.length, 1)) * 10;
    }

    return Math.min(score, maxScore);
  }

  /**
   * Calculate values compatibility
   */
  private calculateValuesCompatibility(user: any, preferences: any): number {
    let score = 0;
    const maxScore = 100;

    // Relationship goals
    if (user.relationshipGoals && preferences.relationshipGoals) {
      const commonGoals = user.relationshipGoals.filter((goal: string) =>
        preferences.relationshipGoals.includes(goal),
      );
      score +=
        (commonGoals.length / Math.max(user.relationshipGoals.length, 1)) * 40;
    }

    // Family values
    if (preferences.preferSimilarFamilyValues && user.familyValues) {
      score += 20;
    }

    // Financial responsibility
    if (
      preferences.requireFinancialResponsibility &&
      user.financialResponsibility
    ) {
      score += 15;
    }

    // Life stage compatibility
    if (preferences.preferSimilarLifeStage && user.lifeStage) {
      score += 15;
    }

    // Deal breakers (negative scoring)
    if (preferences.dealBreakers && user.dealBreakers) {
      const conflicts = preferences.dealBreakers.filter((breaker: string) =>
        user.dealBreakers.includes(breaker),
      );
      score -= conflicts.length * 10;
    }

    return Math.max(0, Math.min(score, maxScore));
  }
}
