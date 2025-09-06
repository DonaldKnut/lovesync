import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { AIService } from '../ai/ai.service';

@Injectable()
export class FaithInteractionsService {
  private readonly logger = new Logger(FaithInteractionsService.name);

  constructor(
    private prisma: PrismaService,
    private notificationsService: NotificationsService,
    private aiService: AIService,
  ) {}

  // Start a prayer partnership (engaging alternative to fasting)
  async startPrayerPartnership(
    userAId: string,
    userBId: string,
    prayerTopics: string[],
  ) {
    try {
      // Check if match exists
      const match = await this.prisma.match.findFirst({
        where: {
          OR: [
            { userAId, userBId },
            { userAId: userBId, userBId: userAId },
          ],
          status: 'MATCHED',
        },
      });

      if (!match) {
        throw new Error('Match not found');
      }

      // Create prayer partnership
      const partnership = await this.prisma.prayerPartnership.create({
        data: {
          userAId,
          userBId,
          prayerTopics,
          status: 'ACTIVE',
        },
      });

      // Update match with prayer partnership status
      await this.prisma.match.update({
        where: { id: match.id },
        data: {
          prayerPartnershipStarted: true,
          prayerPartnershipDate: new Date(),
        },
      });

      // Send notifications
      const [userA, userB] = await Promise.all([
        this.prisma.user.findUnique({ where: { id: userAId } }),
        this.prisma.user.findUnique({ where: { id: userBId } }),
      ]);

      if (!userA || !userB) {
        throw new Error('Users not found');
      }

      await this.notificationsService.createNotification({
        recipientId: userBId,
        type: 'PRAYER_PARTNER_REQUEST',
        title: 'Prayer Partnership Started!',
        message: `${userA.firstName || userA.username} wants to pray with you about: ${prayerTopics.join(', ')}`,
        data: { partnershipId: partnership.id, prayerTopics },
      });

      return {
        partnership,
        message:
          'Prayer partnership started successfully! You can now pray together and unlock messaging.',
        nextSteps: [
          'Pray together for 3 days',
          'Share spiritual insights',
          'Complete faith milestones',
          'Unlock messaging after spiritual connection',
        ],
      };
    } catch (error) {
      this.logger.error('Error starting prayer partnership:', error);
      throw error;
    }
  }

  // Complete a faith milestone (engaging progression system)
  async completeFaithMilestone(
    userAId: string,
    userBId: string,
    milestoneType: string,
    title: string,
    description: string,
  ) {
    try {
      const milestone = await this.prisma.faithMilestone.create({
        data: {
          userAId,
          userBId,
          milestoneType: milestoneType as any,
          title,
          description,
          completedAt: new Date(),
          isVerified: true,
        },
      });

      // Update match with milestone count
      await this.prisma.match.updateMany({
        where: {
          OR: [
            { userAId, userBId },
            { userAId: userBId, userBId: userAId },
          ],
        },
        data: {
          faithMilestonesCompleted: {
            increment: 1,
          },
        },
      });

      // Check if messaging should be unlocked
      await this.checkAndUnlockMessaging(userAId, userBId);

      // Send notification
      const [userA, userB] = await Promise.all([
        this.prisma.user.findUnique({ where: { id: userAId } }),
        this.prisma.user.findUnique({ where: { id: userBId } }),
      ]);

      if (!userA || !userB) {
        throw new Error('Users not found');
      }

      await this.notificationsService.createNotification({
        recipientId: userBId,
        type: 'FAITH_MILESTONE',
        title: 'Faith Milestone Completed!',
        message: `${userA.firstName || userA.username} completed: ${title}`,
        data: { milestoneId: milestone.id, milestoneType },
      });

      return {
        milestone,
        message:
          'Faith milestone completed! Continue building your spiritual connection.',
      };
    } catch (error) {
      this.logger.error('Error completing faith milestone:', error);
      throw error;
    }
  }

  // Start a spiritual conversation (alternative to regular messaging)
  async startSpiritualConversation(
    userAId: string,
    userBId: string,
    topic: string,
  ) {
    try {
      const conversation = await this.prisma.spiritualConversation.create({
        data: {
          userAId,
          userBId,
          topic,
          isCompleted: false,
        },
      });

      // Send notification
      const [userA, userB] = await Promise.all([
        this.prisma.user.findUnique({ where: { id: userAId } }),
        this.prisma.user.findUnique({ where: { id: userBId } }),
      ]);

      if (!userA || !userB) {
        throw new Error('Users not found');
      }

      await this.notificationsService.createNotification({
        recipientId: userBId,
        type: 'PRAYER_PARTNER_REQUEST',
        title: 'Spiritual Conversation Invitation',
        message: `${userA.firstName || userA.username} wants to have a spiritual conversation about: ${topic}`,
        data: { conversationId: conversation.id, topic },
      });

      return {
        conversation,
        message:
          'Spiritual conversation started! This is a great way to connect on a deeper level.',
        suggestedTopics: [
          'Your faith journey',
          'Favorite Bible verses',
          'Spiritual goals',
          'Church involvement',
          'Prayer life',
          'Ministry experiences',
        ],
      };
    } catch (error) {
      this.logger.error('Error starting spiritual conversation:', error);
      throw error;
    }
  }

  // Complete spiritual conversation
  async completeSpiritualConversation(
    conversationId: string,
    notes: string,
    duration: number,
  ) {
    try {
      const conversation = await this.prisma.spiritualConversation.update({
        where: { id: conversationId },
        data: {
          notes,
          duration,
          isCompleted: true,
          completedAt: new Date(),
        },
      });

      // Update match with conversation count
      await this.prisma.match.updateMany({
        where: {
          OR: [
            { userAId: conversation.userAId, userBId: conversation.userBId },
            { userAId: conversation.userBId, userBId: conversation.userAId },
          ],
        },
        data: {
          spiritualConversationsCompleted: {
            increment: 1,
          },
        },
      });

      // Check if messaging should be unlocked
      await this.checkAndUnlockMessaging(
        conversation.userAId,
        conversation.userBId,
      );

      return {
        conversation,
        message:
          'Spiritual conversation completed! Your connection is growing stronger.',
      };
    } catch (error) {
      this.logger.error('Error completing spiritual conversation:', error);
      throw error;
    }
  }

  // Check and unlock messaging based on faith interactions
  private async checkAndUnlockMessaging(userAId: string, userBId: string) {
    try {
      const match = await this.prisma.match.findFirst({
        where: {
          OR: [
            { userAId, userBId },
            { userAId: userBId, userBId: userAId },
          ],
        },
      });

      if (!match || match.messagingUnlocked) {
        return;
      }

      // Check if requirements are met for messaging unlock
      const requirements = await this.getMessagingRequirements(match);

      if (requirements.canUnlock) {
        await this.prisma.match.update({
          where: { id: match.id },
          data: {
            messagingUnlocked: true,
            messagingUnlockedAt: new Date(),
          },
        });

        // Send notifications to both users
        const [userA, userB] = await Promise.all([
          this.prisma.user.findUnique({ where: { id: userAId } }),
          this.prisma.user.findUnique({ where: { id: userBId } }),
        ]);

        if (!userA || !userB) {
          throw new Error('Users not found');
        }

        await Promise.all([
          this.notificationsService.createNotification({
            recipientId: userAId,
            type: 'NEW_MATCH',
            title: 'Messaging Unlocked!',
            message: `You can now message ${userB.firstName || userB.username}! Your spiritual connection has been established.`,
            data: { matchId: match.id, unlocked: true },
          }),
          this.notificationsService.createNotification({
            recipientId: userBId,
            type: 'NEW_MATCH',
            title: 'Messaging Unlocked!',
            message: `You can now message ${userA.firstName || userA.username}! Your spiritual connection has been established.`,
            data: { matchId: match.id, unlocked: true },
          }),
        ]);
      }
    } catch (error) {
      this.logger.error('Error checking messaging unlock:', error);
    }
  }

  // Get messaging requirements and progress
  async getMessagingRequirements(match: any) {
    const requirements = {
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

    // Check prayer partnership
    const partnership = await this.prisma.prayerPartnership.findFirst({
      where: {
        OR: [
          { userAId: match.userAId, userBId: match.userBId },
          { userAId: match.userBId, userBId: match.userAId },
        ],
        status: 'ACTIVE',
      },
    });

    if (partnership) {
      requirements.prayerPartnership = true;
      requirements.progress.prayerPartnership = 100;
    }

    // Check faith milestones
    const milestones = await this.prisma.faithMilestone.count({
      where: {
        OR: [
          { userAId: match.userAId, userBId: match.userBId },
          { userAId: match.userBId, userBId: match.userAId },
        ],
        isVerified: true,
      },
    });

    requirements.faithMilestones = milestones;
    requirements.progress.faithMilestones = Math.min(
      (milestones / 2) * 100,
      100,
    ); // 2 milestones = 100%

    // Check spiritual conversations
    const conversations = await this.prisma.spiritualConversation.count({
      where: {
        OR: [
          { userAId: match.userAId, userBId: match.userBId },
          { userAId: match.userBId, userBId: match.userAId },
        ],
        isCompleted: true,
      },
    });

    requirements.spiritualConversations = conversations;
    requirements.progress.spiritualConversations = Math.min(
      (conversations / 1) * 100,
      100,
    ); // 1 conversation = 100%

    // Check if can unlock (need at least 2 of 3 requirements)
    const completedRequirements = [
      requirements.prayerPartnership,
      requirements.faithMilestones >= 2,
      requirements.spiritualConversations >= 1,
    ].filter(Boolean).length;

    requirements.canUnlock = completedRequirements >= 2;

    return requirements;
  }

  // Get faith interaction suggestions
  async getFaithInteractionSuggestions(userAId: string, userBId: string) {
    try {
      const [userA, userB] = await Promise.all([
        this.prisma.user.findUnique({ where: { id: userAId } }),
        this.prisma.user.findUnique({ where: { id: userBId } }),
      ]);

      const suggestions = {
        prayerTopics: [
          "God's guidance for our relationship",
          'Spiritual growth and maturity',
          'Shared ministry opportunities',
          'Family and future plans',
          'Challenges in our faith journey',
          "Gratitude for God's blessings",
        ],
        faithMilestones: [
          {
            type: 'PRAYER_TOGETHER',
            title: 'Pray Together',
            description:
              "Spend time in prayer together, seeking God's guidance",
          },
          {
            type: 'BIBLE_STUDY',
            title: 'Bible Study Session',
            description:
              'Study a passage of Scripture together and discuss its meaning',
          },
          {
            type: 'CHURCH_VISIT',
            title: 'Attend Church Together',
            description:
              "Visit each other's churches or attend a service together",
          },
          {
            type: 'SPIRITUAL_CONVERSATION',
            title: 'Deep Spiritual Talk',
            description:
              'Have a meaningful conversation about your faith journeys',
          },
        ],
        spiritualConversationTopics: [
          'How has your faith shaped your life decisions?',
          'What spiritual challenges have you overcome?',
          'How do you see God working in your life?',
          'What are your spiritual goals for the future?',
          'How do you practice your faith daily?',
          'What role does prayer play in your life?',
        ],
      };

      return suggestions;
    } catch (error) {
      this.logger.error('Error getting faith interaction suggestions:', error);
      throw error;
    }
  }

  // Get user's faith interaction history
  async getFaithInteractionHistory(userId: string) {
    try {
      const [prayerPartnerships, faithMilestones, spiritualConversations] =
        await Promise.all([
          this.prisma.prayerPartnership.findMany({
            where: {
              OR: [{ userAId: userId }, { userBId: userId }],
            },
            include: {
              userA: {
                select: {
                  id: true,
                  firstName: true,
                  lastName: true,
                  username: true,
                },
              },
              userB: {
                select: {
                  id: true,
                  firstName: true,
                  lastName: true,
                  username: true,
                },
              },
            },
          }),
          this.prisma.faithMilestone.findMany({
            where: {
              OR: [{ userAId: userId }, { userBId: userId }],
            },
            include: {
              userA: {
                select: {
                  id: true,
                  firstName: true,
                  lastName: true,
                  username: true,
                },
              },
              userB: {
                select: {
                  id: true,
                  firstName: true,
                  lastName: true,
                  username: true,
                },
              },
            },
          }),
          this.prisma.spiritualConversation.findMany({
            where: {
              OR: [{ userAId: userId }, { userBId: userId }],
            },
            include: {
              userA: {
                select: {
                  id: true,
                  firstName: true,
                  lastName: true,
                  username: true,
                },
              },
              userB: {
                select: {
                  id: true,
                  firstName: true,
                  lastName: true,
                  username: true,
                },
              },
            },
          }),
        ]);

      return {
        prayerPartnerships,
        faithMilestones,
        spiritualConversations,
        totalInteractions:
          prayerPartnerships.length +
          faithMilestones.length +
          spiritualConversations.length,
      };
    } catch (error) {
      this.logger.error('Error getting faith interaction history:', error);
      throw error;
    }
  }
}
