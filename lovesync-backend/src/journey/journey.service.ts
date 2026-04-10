import {
  Injectable,
  Logger,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { AIService } from '../ai/ai.service';
import { CreatePrayerCircleDto } from './dto/prayer-circle.dto';

@Injectable()
export class JourneyService {
  private readonly logger = new Logger(JourneyService.name);

  constructor(
    private prisma: PrismaService,
    private notificationsService: NotificationsService,
    private aiService: AIService,
  ) {}

  // Get all available spiritual paths
  async getSpiritualPaths() {
    try {
      const paths = await this.prisma.spiritualPath.findMany({
        where: { isActive: true },
        orderBy: { name: 'asc' },
      });

      return {
        paths,
        message: 'Available spiritual paths for your journey',
      };
    } catch (error) {
      this.logger.error('Error fetching spiritual paths:', error);
      throw error;
    }
  }

  // Join a spiritual path
  async joinSpiritualPath(userId: string, pathId: string) {
    try {
      // Check if path exists
      const path = await this.prisma.spiritualPath.findUnique({
        where: { id: pathId },
      });

      if (!path) {
        throw new NotFoundException('Spiritual path not found');
      }

      // Check if user already joined this path
      const existingJoin = await this.prisma.userSpiritualPath.findUnique({
        where: {
          userId_pathId: {
            userId,
            pathId,
          },
        },
      });

      if (existingJoin) {
        throw new BadRequestException('You are already on this spiritual path');
      }

      // Join the path
      const userPath = await this.prisma.userSpiritualPath.create({
        data: {
          userId,
          pathId,
          isActive: true,
          progress: 0,
        },
        include: {
          path: true,
        },
      });

      // Update or create journey progress
      await this.prisma.journeyProgress.upsert({
        where: { userId },
        update: {
          status: 'IN_PROGRESS',
          currentPath: pathId,
          lastActivity: new Date(),
        },
        create: {
          userId,
          status: 'IN_PROGRESS',
          currentPath: pathId,
        },
      });

      // Send notification
      await this.notificationsService.createNotification({
        recipientId: userId,
        type: 'PATH_COMPLETION',
        title: 'Welcome to Your Spiritual Journey!',
        message: `You've joined the ${path.name} path. Begin your journey of faith and growth.`,
        data: { pathId, pathName: path.name },
      });

      return {
        userPath,
        message: `Welcome to the ${path.name} path! Your spiritual journey begins now.`,
        nextSteps: [
          'Complete daily spiritual activities',
          'Connect with others on the same path',
          'Track your progress and growth',
          'Unlock matches through your journey',
        ],
      };
    } catch (error) {
      this.logger.error('Error joining spiritual path:', error);
      throw error;
    }
  }

  // Get available prayer circles
  async getPrayerCircles() {
    try {
      const circles = await this.prisma.prayerCircle.findMany({
        where: {
          isActive: true,
          status: 'ACTIVE',
        },
        orderBy: { createdAt: 'desc' },
      });

      return {
        circles,
        message: 'Available prayer circles for spiritual connection',
      };
    } catch (error) {
      this.logger.error('Error fetching prayer circles:', error);
      throw error;
    }
  }

  // Create a new prayer circle and auto-join creator
  async createPrayerCircle(userId: string, dto: CreatePrayerCircleDto) {
    try {
      const now = new Date();
      const endDate = new Date(now.getTime() + dto.duration * 24 * 60 * 60 * 1000);

      const circle = await this.prisma.prayerCircle.create({
        data: {
          type: dto.type as any,
          name: dto.name,
          description: dto.description,
          intention: dto.intention,
          duration: dto.duration,
          maxMembers: dto.maxMembers ?? 20,
          currentMembers: 1,
          status: 'ACTIVE',
          startDate: now,
          endDate,
          isActive: true,
        },
      });

      // Auto-join creator
      const userCircle = await this.prisma.userPrayerCircle.create({
        data: {
          userId,
          circleId: circle.id,
          isActive: true,
          prayerCount: 0,
        },
      });

      // Initialize journey progress for user
      await this.prisma.journeyProgress.upsert({
        where: { userId },
        update: { currentCircle: circle.id, lastActivity: new Date(), status: 'IN_PROGRESS' },
        create: { userId, status: 'IN_PROGRESS', currentCircle: circle.id },
      });

      await this.notificationsService.createNotification({
        recipientId: userId,
        type: 'CIRCLE_JOIN',
        title: 'Prayer Circle Created',
        message: `You created and joined "${circle.name}". Invite others to pray with you.`,
        data: { circleId: circle.id, circleName: circle.name },
      });

      return { circle, userCircle, message: 'Prayer circle created successfully' };
    } catch (error) {
      this.logger.error('Error creating prayer circle:', error);
      throw error;
    }
  }

  // Join a prayer circle
  async joinPrayerCircle(userId: string, circleId: string) {
    try {
      // Check if circle exists and has space
      const circle = await this.prisma.prayerCircle.findUnique({
        where: { id: circleId },
      });

      if (!circle) {
        throw new NotFoundException('Prayer circle not found');
      }

      if (circle.currentMembers >= circle.maxMembers) {
        throw new BadRequestException('This prayer circle is full');
      }

      if (circle.status !== 'ACTIVE') {
        throw new BadRequestException('This prayer circle is not active');
      }

      // Check if user already joined this circle
      const existingJoin = await this.prisma.userPrayerCircle.findUnique({
        where: {
          userId_circleId: {
            userId,
            circleId,
          },
        },
      });

      if (existingJoin) {
        throw new BadRequestException('You are already in this prayer circle');
      }

      // Join the circle
      const userCircle = await this.prisma.userPrayerCircle.create({
        data: {
          userId,
          circleId,
          isActive: true,
          prayerCount: 0,
        },
        include: {
          circle: true,
        },
      });

      // Update circle member count
      await this.prisma.prayerCircle.update({
        where: { id: circleId },
        data: {
          currentMembers: {
            increment: 1,
          },
        },
      });

      // Update journey progress
      await this.prisma.journeyProgress.upsert({
        where: { userId },
        update: {
          currentCircle: circleId,
          lastActivity: new Date(),
        },
        create: {
          userId,
          status: 'IN_PROGRESS',
          currentCircle: circleId,
        },
      });

      // Find potential matches in the same circle
      const potentialMatches = await this.findCircleMatches(userId, circleId);

      // Send notification
      await this.notificationsService.createNotification({
        recipientId: userId,
        type: 'CIRCLE_JOIN',
        title: 'Welcome to the Prayer Circle!',
        message: `You've joined "${circle.name}". Pray together and build spiritual connections.`,
        data: {
          circleId,
          circleName: circle.name,
          potentialMatches: potentialMatches.length,
        },
      });

      return {
        userCircle,
        potentialMatches,
        message: `Welcome to the ${circle.name} prayer circle!`,
        nextSteps: [
          'Pray daily with your circle members',
          'Share prayer requests and testimonies',
          'Connect with others who share your intentions',
          'Complete the circle to unlock matches',
        ],
      };
    } catch (error) {
      this.logger.error('Error joining prayer circle:', error);
      throw error;
    }
  }

  // Record prayer activity
  async recordPrayer(
    userId: string,
    circleId: string,
    prayerMinutes: number = 15,
    notes?: string,
  ) {
    try {
      const userCircle = await this.prisma.userPrayerCircle.findUnique({
        where: {
          userId_circleId: {
            userId,
            circleId,
          },
        },
        include: {
          circle: true,
        },
      });

      if (!userCircle) {
        throw new NotFoundException('You are not in this prayer circle');
      }

      // Update prayer count and time
      const updatedUserCircle = await this.prisma.userPrayerCircle.update({
        where: {
          userId_circleId: {
            userId,
            circleId,
          },
        },
        data: {
          prayerCount: {
            increment: 1,
          },
          lastPrayer: new Date(),
        },
        include: {
          circle: true,
        },
      });

      // Update journey progress
      await this.prisma.journeyProgress.update({
        where: { userId },
        data: {
          totalPrayerTime: {
            increment: prayerMinutes,
          },
          lastActivity: new Date(),
        },
      });

      // Check if circle is completed
      const circleMembers = await this.prisma.userPrayerCircle.findMany({
        where: { circleId },
        include: { user: true },
      });

      const totalPrayers = circleMembers.reduce(
        (sum, member) => sum + member.prayerCount,
        0,
      );
      const requiredPrayers = circleMembers.length * 3; // 3 prayers per member

      if (totalPrayers >= requiredPrayers) {
        await this.completePrayerCircle(circleId);
      }

      return {
        userCircle: updatedUserCircle,
        message: 'Prayer recorded successfully!',
        progress: {
          yourPrayers: updatedUserCircle.prayerCount,
          circleTotal: totalPrayers,
          required: requiredPrayers,
          completionPercentage:
            requiredPrayers > 0
              ? Math.min(100, Math.round((totalPrayers / requiredPrayers) * 100))
              : 0,
        },
      };
    } catch (error) {
      this.logger.error('Error recording prayer:', error);
      throw error;
    }
  }

  // Get user's prayer circles
  async getUserPrayerCircles(userId: string) {
    try {
      const userCircles = await this.prisma.userPrayerCircle.findMany({
        where: { userId },
        include: { circle: true },
        orderBy: { joinedAt: 'desc' },
      });

      return userCircles;
    } catch (error) {
      this.logger.error('Error fetching user prayer circles:', error);
      throw error;
    }
  }

  // Find matches within a prayer circle
  async findCircleMatches(userId: string, circleId: string) {
    try {
      const user = await this.prisma.user.findUnique({
        where: { id: userId },
        include: { preferences: true },
      });

      if (!user) {
        throw new NotFoundException('User not found');
      }

      // Get other users in the same circle
      const circleMembers = await this.prisma.userPrayerCircle.findMany({
        where: {
          circleId,
          userId: { not: userId },
        },
        include: {
          user: {
            include: { preferences: true },
          },
        },
      });

      const potentialMatches: Array<{
        user: any;
        compatibility: number;
        insights: string[];
      }> = [];

      for (const member of circleMembers) {
        // Check AI compatibility
        const compatibility = await this.aiService.analyzeCompatibility(
          userId,
          member.userId,
        );

        if (compatibility.overallScore >= 70) {
          potentialMatches.push({
            user: member.user,
            compatibility: compatibility.overallScore,
            insights: compatibility.insights,
          });
        }
      }

      return potentialMatches.sort((a, b) => b.compatibility - a.compatibility);
    } catch (error) {
      this.logger.error('Error finding circle matches:', error);
      throw error;
    }
  }

  // Complete a prayer circle
  async completePrayerCircle(circleId: string) {
    try {
      const circle = await this.prisma.prayerCircle.findUnique({
        where: { id: circleId },
        include: {
          members: {
            include: { user: true },
          },
        },
      });

      if (!circle) {
        throw new NotFoundException('Prayer circle not found');
      }

      // Update circle status
      await this.prisma.prayerCircle.update({
        where: { id: circleId },
        data: {
          status: 'COMPLETED',
          endDate: new Date(),
        },
      });

      // Create completion records for all members
      for (const member of circle.members) {
        await this.prisma.circleCompletion.create({
          data: {
            userId: member.userId,
            circleId,
            prayerCount: member.prayerCount,
            testimony: `Completed ${circle.name} prayer circle`,
          },
        });

        // Update journey progress
        await this.prisma.journeyProgress.update({
          where: { userId: member.userId },
          data: {
            totalCirclesCompleted: {
              increment: 1,
            },
            currentCircle: null,
          },
        });

        // Send completion notification
        await this.notificationsService.createNotification({
          recipientId: member.userId,
          type: 'CIRCLE_COMPLETION',
          title: 'Prayer Circle Completed!',
          message: `Congratulations! You've completed the ${circle.name} prayer circle.`,
          data: { circleId, circleName: circle.name },
        });
      }

      // Create matches between compatible members
      await this.createCircleMatches(circleId);

      return {
        message: `Prayer circle "${circle.name}" completed successfully!`,
        completedMembers: circle.members.length,
      };
    } catch (error) {
      this.logger.error('Error completing prayer circle:', error);
      throw error;
    }
  }

  // Create matches from completed prayer circle
  async createCircleMatches(circleId: string) {
    try {
      const circle = await this.prisma.prayerCircle.findUnique({
        where: { id: circleId },
        include: {
          members: {
            include: { user: true },
          },
        },
      });

      if (!circle) return;

      const members = circle.members;
      const matches: any[] = [];

      // Check compatibility between all member pairs
      for (let i = 0; i < members.length; i++) {
        for (let j = i + 1; j < members.length; j++) {
          const userA = members[i];
          const userB = members[j];

          // Check if they're already matched
          const existingMatch = await this.prisma.match.findUnique({
            where: {
              userAId_userBId: {
                userAId: userA.userId,
                userBId: userB.userId,
              },
            },
          });

          if (existingMatch) continue;

          // Check AI compatibility
          const compatibility = await this.aiService.analyzeCompatibility(
            userA.userId,
            userB.userId,
          );

          if (compatibility.overallScore >= 75) {
            // Create match
            const match = await this.prisma.match.create({
              data: {
                userAId: userA.userId,
                userBId: userB.userId,
                matchType: 'PRAYER_CIRCLE_MATCH',
                status: 'MATCHED',
                circleId,
                aiCompatibilityScore: compatibility.overallScore,
                aiInsights: compatibility.insights,
                aiRecommendations: compatibility.recommendations,
                messagingUnlocked: true, // Prayer circle completion unlocks messaging
                messagingUnlockedAt: new Date(),
              },
            });

            matches.push(match);

            // Send match notifications
            await Promise.all([
              this.notificationsService.createNotification({
                recipientId: userA.userId,
                type: 'NEW_MATCH',
                title: 'New Prayer Circle Match!',
                message: `You matched with ${userB.user.firstName || userB.user.username} through prayer!`,
                data: {
                  matchId: match.id,
                  matchedUserId: userB.userId,
                  compatibility: compatibility.overallScore,
                },
              }),
              this.notificationsService.createNotification({
                recipientId: userB.userId,
                type: 'NEW_MATCH',
                title: 'New Prayer Circle Match!',
                message: `You matched with ${userA.user.firstName || userA.user.username} through prayer!`,
                data: {
                  matchId: match.id,
                  matchedUserId: userA.userId,
                  compatibility: compatibility.overallScore,
                },
              }),
            ]);
          }
        }
      }

      return matches;
    } catch (error) {
      this.logger.error('Error creating circle matches:', error);
      throw error;
    }
  }

  // Get user's journey progress
  async getUserJourneyProgress(userId: string) {
    try {
      const progress = await this.prisma.journeyProgress.findUnique({
        where: { userId },
        include: {
          user: {
            include: {
              spiritualPaths: {
                include: { path: true },
              },
              prayerCircles: {
                include: { circle: true },
              },
              pathCompletions: {
                include: { path: true },
              },
              circleCompletions: {
                include: { circle: true },
              },
            },
          },
        },
      });

      if (!progress) {
        // Create initial progress
        return await this.prisma.journeyProgress.create({
          data: { userId },
          include: {
            user: {
              include: {
                spiritualPaths: {
                  include: { path: true },
                },
                prayerCircles: {
                  include: { circle: true },
                },
                pathCompletions: {
                  include: { path: true },
                },
                circleCompletions: {
                  include: { circle: true },
                },
              },
            },
          },
        });
      }

      return progress;
    } catch (error) {
      this.logger.error('Error fetching user journey progress:', error);
      throw error;
    }
  }

  // Get user's matches from journey
  async getUserJourneyMatches(userId: string) {
    try {
      const matches = await this.prisma.match.findMany({
        where: {
          OR: [{ userAId: userId }, { userBId: userId }],
          status: 'MATCHED',
          matchType: {
            in: ['PRAYER_CIRCLE_MATCH', 'JOURNEY_PATH_MATCH'],
          },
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
            },
          },
          path: true,
          circle: true,
        },
        orderBy: { matchedAt: 'desc' },
      });

      return matches.map((match) => ({
        ...match,
        matchedUser: match.userAId === userId ? match.userB : match.userA,
        matchSource:
          match.matchType === 'PRAYER_CIRCLE_MATCH'
            ? { type: 'Prayer Circle', name: match.circle?.name }
            : { type: 'Spiritual Path', name: match.path?.name },
      }));
    } catch (error) {
      this.logger.error('Error fetching user journey matches:', error);
      throw error;
    }
  }
}
