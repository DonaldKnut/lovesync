import {
  Injectable,
  BadRequestException,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { AIService } from '../ai/ai.service';
import { SwipeDto } from './dto/swipe.dto';

@Injectable()
export class SwipesService {
  constructor(
    private prisma: PrismaService,
    private notificationsService: NotificationsService,
    private aiService: AIService,
  ) {}

  async swipe(swiperId: string, dto: SwipeDto) {
    // Check if user exists and is complete
    const swiper = await this.prisma.user.findUnique({
      where: { id: swiperId },
      include: { preferences: true },
    });

    if (!swiper || !swiper.isProfileComplete) {
      throw new BadRequestException('Complete your profile to start swiping');
    }

    const swipedUser = await this.prisma.user.findUnique({
      where: { id: dto.swipedUserId },
      include: { preferences: true },
    });

    if (!swipedUser) {
      throw new NotFoundException('User not found');
    }

    // AI Analysis: Check for fake profiles before allowing interaction
    if (swipedUser.aiAnalysisStatus === 'FLAGGED') {
      throw new BadRequestException('This profile has been flagged for review');
    }

    // Check if already swiped
    const existingSwipe = await this.prisma.swipe.findUnique({
      where: {
        swiperId_swipedId: {
          swiperId,
          swipedId: dto.swipedUserId,
        },
      },
    });

    if (existingSwipe) {
      throw new BadRequestException('Already swiped on this user');
    }

    // AI Compatibility Analysis
    const compatibility = await this.aiService.analyzeCompatibility(
      swiperId,
      dto.swipedUserId,
    );

    // Create swipe with AI insights
    const swipe = await this.prisma.swipe.create({
      data: {
        swiperId,
        swipedId: dto.swipedUserId,
        swipeType: dto.swipeType,
        message: dto.message,
      },
    });

    // Check for mutual match
    const mutualSwipe = await this.prisma.swipe.findUnique({
      where: {
        swiperId_swipedId: {
          swiperId: dto.swipedUserId,
          swipedId: swiperId,
        },
      },
    });

    if (
      mutualSwipe &&
      mutualSwipe.swipeType === 'LIKE' &&
      dto.swipeType === 'LIKE'
    ) {
      // Create match with faith-based progression system
      const match = await this.prisma.match.create({
        data: {
          userAId: swiperId,
          userBId: dto.swipedUserId,
          matchType: 'AI_COMPATIBILITY_MATCH',
          status: 'MATCHED',
          matchedAt: new Date(),
          messagingUnlocked: false, // Start with messaging locked
        },
      });

      // Create conversation (but messaging will be locked initially)
      await this.prisma.conversation.create({
        data: {
          matchId: match.id,
          participants: {
            connect: [{ id: swiperId }, { id: dto.swipedUserId }],
          },
        },
      });

      // Generate AI-powered conversation starters
      const conversationStarters =
        await this.aiService.generateConversationStarters(
          swiperId,
          dto.swipedUserId,
        );

      // Send enhanced notifications with faith-based messaging
      await this.notificationsService.createNotification({
        recipientId: swiperId,
        type: 'NEW_MATCH',
        title: 'New Faith-Based Match!',
        message: `You matched with ${swipedUser.firstName || swipedUser.username}! Start your spiritual journey together.`,
        data: {
          matchId: match.id,
          matchedUserId: dto.swipedUserId,
          compatibility: compatibility.overallScore,
          conversationStarters,
          nextSteps: [
            'Start a prayer partnership',
            'Complete faith milestones together',
            'Have spiritual conversations',
            'Unlock messaging through faith activities',
          ],
        },
      });

      await this.notificationsService.createNotification({
        recipientId: dto.swipedUserId,
        type: 'NEW_MATCH',
        title: 'New Faith-Based Match!',
        message: `You matched with ${swiper.firstName || swiper.username}! Start your spiritual journey together.`,
        data: {
          matchId: match.id,
          matchedUserId: swiperId,
          compatibility: compatibility.overallScore,
          conversationStarters,
          nextSteps: [
            'Start a prayer partnership',
            'Complete faith milestones together',
            'Have spiritual conversations',
            'Unlock messaging through faith activities',
          ],
        },
      });

      return {
        swipe,
        match,
        isMatch: true,
        compatibility,
        message: `It's a match with ${swipedUser.firstName || swipedUser.username}! Start your faith journey together.`,
        nextSteps: [
          'Pray together to build spiritual connection',
          'Complete faith milestones',
          'Have meaningful spiritual conversations',
          'Unlock messaging through faith activities',
        ],
        conversationStarters,
      };
    }

    // Handle prayer request with enhanced features
    if (dto.swipeType === 'PRAYER_REQUEST') {
      await this.notificationsService.createNotification({
        recipientId: dto.swipedUserId,
        type: 'PRAYER_REQUEST',
        title: 'Prayer Request Received',
        message: `${swiper.firstName || swiper.username} sent you a prayer request: "${dto.message}"`,
        data: { swiperId, message: dto.message },
      });
    }

    return {
      swipe,
      isMatch: false,
      compatibility,
      message: "Swipe recorded successfully. Continue seeking God's guidance.",
    };
  }

  async getMatches(userId: string) {
    const matches = await this.prisma.match.findMany({
      where: {
        OR: [{ userAId: userId }, { userBId: userId }],
        status: 'MATCHED',
      },
      include: {
        userA: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            username: true,
            avatarUrl: true,
            age: true,
            location: true,
            denomination: true,
            faithLevel: true,
            photos: { where: { isPrimary: true }, take: 1 },
          },
        },
        userB: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            username: true,
            avatarUrl: true,
            age: true,
            location: true,
            denomination: true,
            faithLevel: true,
            photos: { where: { isPrimary: true }, take: 1 },
          },
        },
        conversation: {
          include: {
            messages: {
              orderBy: { createdAt: 'desc' },
              take: 1,
            },
          },
        },
      },
      orderBy: { matchedAt: 'desc' },
    });

    // Enhance matches with AI insights and faith progression
    const enhancedMatches = await Promise.all(
      matches.map(async (match) => {
        const otherUser = match.userAId === userId ? match.userB : match.userA;

        // Get AI compatibility analysis
        const compatibility = await this.aiService.analyzeCompatibility(
          userId,
          otherUser.id,
        );

        // Get messaging requirements
        const messagingRequirements =
          await this.getMessagingRequirements(match);

        // Get faith interaction suggestions
        const faithSuggestions = await this.getFaithInteractionSuggestions(
          userId,
          otherUser.id,
        );

        return {
          id: match.id,
          matchedAt: match.matchedAt,
          otherUser,
          lastMessage: match.conversation?.messages[0],
          unreadCount: 0, // You'd calculate this based on read status
          messagingUnlocked: match.messagingUnlocked,
          compatibility: compatibility.overallScore,
          faithCompatibility: compatibility.faithCompatibility,
          messagingRequirements,
          faithSuggestions,
          nextSteps: match.messagingUnlocked
            ? []
            : [
                'Start a prayer partnership',
                'Complete faith milestones',
                'Have spiritual conversations',
              ],
        };
      }),
    );

    return enhancedMatches;
  }

  async getMatch(userId: string, matchId: string) {
    const match = await this.prisma.match.findFirst({
      where: {
        id: matchId,
        OR: [{ userAId: userId }, { userBId: userId }],
      },
      include: {
        userA: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            username: true,
            avatarUrl: true,
            age: true,
            location: true,
            denomination: true,
            bio: true,
            interests: true,
            faithLevel: true,
            spiritualGoals: true,
            photos: { orderBy: { order: 'asc' } },
          },
        },
        userB: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            username: true,
            avatarUrl: true,
            age: true,
            location: true,
            denomination: true,
            bio: true,
            interests: true,
            faithLevel: true,
            spiritualGoals: true,
            photos: { orderBy: { order: 'asc' } },
          },
        },
        conversation: {
          include: {
            messages: {
              orderBy: { createdAt: 'asc' },
            },
          },
        },
      },
    });

    if (!match) {
      throw new NotFoundException('Match not found');
    }

    const otherUser = match.userAId === userId ? match.userB : match.userA;

    // Get AI compatibility analysis
    const compatibility = await this.aiService.analyzeCompatibility(
      userId,
      otherUser.id,
    );

    // Get messaging requirements
    const messagingRequirements = await this.getMessagingRequirements(match);

    // Get faith interaction suggestions
    const faithSuggestions = await this.getFaithInteractionSuggestions(
      userId,
      otherUser.id,
    );

    return {
      id: match.id,
      matchedAt: match.matchedAt,
      otherUser,
      conversation: match.conversation,
      messagingUnlocked: match.messagingUnlocked,
      compatibility,
      messagingRequirements,
      faithSuggestions,
    };
  }

  async unmatch(userId: string, matchId: string) {
    const match = await this.prisma.match.findFirst({
      where: {
        id: matchId,
        OR: [{ userAId: userId }, { userBId: userId }],
      },
    });

    if (!match) {
      throw new NotFoundException('Match not found');
    }

    // Update match status
    await this.prisma.match.update({
      where: { id: matchId },
      data: { status: 'REJECTED' },
    });

    return { message: 'Unmatched successfully' };
  }

  async getSwipeHistory(userId: string) {
    const swipes = await this.prisma.swipe.findMany({
      where: { swiperId: userId },
      include: {
        swiped: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            username: true,
            avatarUrl: true,
            age: true,
            location: true,
            denomination: true,
            faithLevel: true,
            photos: { where: { isPrimary: true }, take: 1 },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return swipes;
  }

  // Helper methods for faith-based features
  private async getMessagingRequirements(match: any) {
    // This would implement the messaging requirements logic
    return {
      prayerPartnership: false,
      faithMilestones: 0,
      spiritualConversations: 0,
      canUnlock: false,
      progress: {
        prayerPartnership: 0,
        faithMilestones: 0,
        spiritualConversations: 0,
      },
    };
  }

  private async getFaithInteractionSuggestions(
    userAId: string,
    userBId: string,
  ) {
    // This would return faith interaction suggestions
    return {
      prayerTopics: [
        "God's guidance for our relationship",
        'Spiritual growth and maturity',
        'Shared ministry opportunities',
      ],
      faithMilestones: [
        'Pray Together',
        'Bible Study Session',
        'Attend Church Together',
      ],
      spiritualConversationTopics: [
        'How has your faith shaped your life decisions?',
        'What spiritual challenges have you overcome?',
        'How do you see God working in your life?',
      ],
    };
  }
}
