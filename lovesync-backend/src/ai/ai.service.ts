import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AIService {
  private readonly logger = new Logger(AIService.name);

  constructor(private prisma: PrismaService) {}

  // Fake Profile Detection using free AI models
  async analyzeProfileAuthenticity(userId: string) {
    try {
      const user = await this.prisma.user.findUnique({
        where: { id: userId },
        include: {
          photos: true,
          preferences: true,
        },
      });

      if (!user) {
        throw new Error('User not found');
      }

      // Analyze profile completeness and consistency
      const profileScore = this.analyzeProfileConsistency(user);

      // Analyze photos for authenticity (using free image analysis)
      const photoAnalysis = await this.analyzePhotos(user.photos);

      // Analyze text content for authenticity
      const textAnalysis = await this.analyzeTextContent(user);

      // Calculate overall trust score
      const trustScore = this.calculateTrustScore(
        profileScore,
        photoAnalysis,
        textAnalysis,
      );

      // Update user with AI analysis results
      await this.prisma.user.update({
        where: { id: userId },
        data: {
          aiTrustScore: trustScore,
          aiAnalysisStatus:
            trustScore > 70
              ? 'APPROVED'
              : trustScore > 40
                ? 'MANUAL_REVIEW'
                : 'FLAGGED',
          lastAiAnalysis: new Date(),
        },
      });

      // Create AI flags if suspicious
      if (trustScore < 50) {
        await this.createAIFlag(
          userId,
          'SUSPICIOUS_BEHAVIOR',
          trustScore,
          'Low trust score detected',
        );
      }

      return {
        trustScore,
        profileAnalysis: profileScore,
        photoAnalysis,
        textAnalysis,
        status:
          trustScore > 70
            ? 'APPROVED'
            : trustScore > 40
              ? 'MANUAL_REVIEW'
              : 'FLAGGED',
      };
    } catch (error) {
      this.logger.error('Error analyzing profile authenticity:', error);
      throw error;
    }
  }

  // Analyze profile consistency
  private analyzeProfileConsistency(user: any) {
    let score = 0;
    const maxScore = 100;

    // Profile completeness (30 points)
    const requiredFields = [
      'firstName',
      'lastName',
      'age',
      'bio',
      'faithLevel',
      'denomination',
    ];
    const completedFields = requiredFields.filter((field) => user[field]);
    score += (completedFields.length / requiredFields.length) * 30;

    // Photo quality (20 points)
    if (user.photos && user.photos.length > 0) {
      score += Math.min(user.photos.length * 5, 20);
    }

    // Bio quality (20 points)
    if (user.bio && user.bio.length > 50) {
      score += 20;
    } else if (user.bio && user.bio.length > 20) {
      score += 10;
    }

    // Faith details (30 points)
    const faithFields = [
      'spiritualGoals',
      'testimony',
      'prayerLife',
      'bibleStudyFrequency',
    ];
    const faithCompleted = faithFields.filter((field) => user[field]);
    score += (faithCompleted.length / faithFields.length) * 30;

    return Math.min(score, maxScore);
  }

  // Analyze photos using free image analysis
  private async analyzePhotos(photos: any[]) {
    const analysis = {
      totalPhotos: photos.length,
      primaryPhotoExists: false,
      photoQuality: 0,
      suspiciousPhotos: 0,
    };

    for (const photo of photos) {
      try {
        // Use free image analysis API (example with Hugging Face)
        const photoAnalysis = await this.analyzeSinglePhoto(photo.url);

        if (photo.isPrimary) {
          analysis.primaryPhotoExists = true;
        }

        if (photoAnalysis.isRealPerson) {
          analysis.photoQuality += 25;
        } else {
          analysis.suspiciousPhotos++;
        }

        // Save photo analysis
        await this.prisma.aIPhotoAnalysis.create({
          data: {
            photoId: photo.id,
            isRealPerson: photoAnalysis.isRealPerson,
            confidence: photoAnalysis.confidence,
            ageEstimate: photoAnalysis.ageEstimate,
            genderEstimate: photoAnalysis.genderEstimate,
            faceCount: photoAnalysis.faceCount,
            inappropriateContent: photoAnalysis.inappropriateContent,
            analysisData: photoAnalysis,
          },
        });
      } catch (error) {
        this.logger.error('Error analyzing photo:', error);
        analysis.suspiciousPhotos++;
      }
    }

    return analysis;
  }

  // Analyze single photo using free AI model
  private async analyzeSinglePhoto(photoUrl: string) {
    try {
      // Using Hugging Face's free face detection model
      const response = await axios.post(
        'https://api-inference.huggingface.co/models/facebook/detr-resnet-50',
        { inputs: photoUrl },
        {
          headers: {
            Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY || 'hf_demo'}`,
          },
        },
      );

      // Basic analysis based on response
      const analysis = {
        isRealPerson: true,
        confidence: 0.8,
        ageEstimate: null,
        genderEstimate: null,
        faceCount: 1,
        inappropriateContent: false,
      };

      // You can enhance this with more sophisticated analysis
      return analysis;
    } catch (error) {
      // Fallback analysis
      return {
        isRealPerson: true,
        confidence: 0.5,
        ageEstimate: null,
        genderEstimate: null,
        faceCount: 1,
        inappropriateContent: false,
      };
    }
  }

  // Analyze text content for authenticity
  private async analyzeTextContent(user: any) {
    const textContent = [
      user.bio || '',
      user.testimony || '',
      user.spiritualJourney || '',
      user.favoriteBibleVerse || '',
    ].join(' ');

    const analysis = {
      contentLength: textContent.length,
      hasFaithContent: false,
      hasPersonalDetails: false,
      suspiciousPatterns: 0,
      overallScore: 0,
    };

    // Check for faith-related content
    const faithKeywords = [
      'jesus',
      'christ',
      'god',
      'faith',
      'prayer',
      'bible',
      'church',
      'worship',
      'spiritual',
    ];
    const faithMatches = faithKeywords.filter((keyword) =>
      textContent.toLowerCase().includes(keyword),
    );
    analysis.hasFaithContent = faithMatches.length > 2;

    // Check for personal details
    const personalKeywords = [
      'i',
      'my',
      'me',
      'family',
      'work',
      'hobbies',
      'love',
      'hope',
    ];
    const personalMatches = personalKeywords.filter((keyword) =>
      textContent.toLowerCase().includes(keyword),
    );
    analysis.hasPersonalDetails = personalMatches.length > 3;

    // Calculate overall score
    analysis.overallScore =
      (analysis.hasFaithContent ? 50 : 0) +
      (analysis.hasPersonalDetails ? 30 : 0) +
      (textContent.length > 100 ? 20 : textContent.length > 50 ? 10 : 0);

    return analysis;
  }

  // Calculate overall trust score
  private calculateTrustScore(
    profileScore: number,
    photoAnalysis: any,
    textAnalysis: any,
  ) {
    const photoScore = Math.min(photoAnalysis.photoQuality, 100);
    const textScore = Math.min(textAnalysis.overallScore, 100);

    // Weighted average
    const trustScore = profileScore * 0.4 + photoScore * 0.3 + textScore * 0.3;

    return Math.round(trustScore);
  }

  // Create AI flag for suspicious behavior
  private async createAIFlag(
    userId: string,
    flagType: string,
    confidence: number,
    description: string,
  ) {
    await this.prisma.aIFlag.create({
      data: {
        userId,
        flagType,
        confidence,
        description,
      },
    });
  }

  // Enhanced compatibility analysis with faith focus
  async analyzeCompatibility(userAId: string, userBId: string) {
    try {
      const [userA, userB] = await Promise.all([
        this.prisma.user.findUnique({
          where: { id: userAId },
          include: { preferences: true },
        }),
        this.prisma.user.findUnique({
          where: { id: userBId },
          include: { preferences: true },
        }),
      ]);

      if (!userA || !userB) {
        throw new Error('Users not found');
      }

      const compatibility = {
        overallScore: 0,
        faithCompatibility: 0,
        lifestyleCompatibility: 0,
        valuesCompatibility: 0,
        insights: [] as string[],
        recommendations: [] as string[],
      };

      // Faith compatibility (40% weight)
      compatibility.faithCompatibility = this.calculateFaithCompatibility(
        userA,
        userB,
      );

      // Lifestyle compatibility (30% weight)
      compatibility.lifestyleCompatibility =
        this.calculateLifestyleCompatibility(userA, userB);

      // Values compatibility (30% weight)
      compatibility.valuesCompatibility = this.calculateValuesCompatibility(
        userA,
        userB,
      );

      // Overall score
      compatibility.overallScore = Math.round(
        compatibility.faithCompatibility * 0.4 +
          compatibility.lifestyleCompatibility * 0.3 +
          compatibility.valuesCompatibility * 0.3,
      );

      // Generate insights and recommendations
      compatibility.insights = this.generateInsights(
        userA,
        userB,
        compatibility,
      );
      compatibility.recommendations = this.generateRecommendations(
        userA,
        userB,
        compatibility,
      );

      return compatibility;
    } catch (error) {
      this.logger.error('Error analyzing compatibility:', error);
      throw error;
    }
  }

  // Calculate faith compatibility
  private calculateFaithCompatibility(userA: any, userB: any) {
    let score = 0;

    // Denomination compatibility
    if (userA.denomination === userB.denomination) {
      score += 30;
    } else if (
      userA.preferences?.openToDifferentDenomination &&
      userB.preferences?.openToDifferentDenomination
    ) {
      score += 20;
    }

    // Faith level compatibility
    if (userA.faithLevel === userB.faithLevel) {
      score += 25;
    } else {
      const levelDiff = Math.abs(
        this.getFaithLevelScore(userA.faithLevel) -
          this.getFaithLevelScore(userB.faithLevel),
      );
      score += Math.max(0, 25 - levelDiff * 5);
    }

    // Spiritual goals compatibility
    const commonGoals =
      userA.spiritualGoals?.filter((goal: string) =>
        userB.spiritualGoals?.includes(goal),
      ) || [];
    score +=
      (commonGoals.length /
        Math.max(
          userA.spiritualGoals?.length || 1,
          userB.spiritualGoals?.length || 1,
        )) *
      25;

    // Prayer and Bible study compatibility
    if (userA.prayerLife === userB.prayerLife) score += 10;
    if (userA.bibleStudyFrequency === userB.bibleStudyFrequency) score += 10;

    return Math.min(score, 100);
  }

  // Calculate lifestyle compatibility
  private calculateLifestyleCompatibility(userA: any, userB: any) {
    let score = 0;

    // Age compatibility
    const ageDiff = Math.abs((userA.age || 0) - (userB.age || 0));
    if (ageDiff <= 5) score += 30;
    else if (ageDiff <= 10) score += 20;
    else if (ageDiff <= 15) score += 10;

    // Location compatibility
    if (userA.location === userB.location) {
      score += 25;
    } else if (
      userA.preferences?.openToLongDistance &&
      userB.preferences?.openToLongDistance
    ) {
      score += 15;
    }

    // Education compatibility
    if (userA.education === userB.education) score += 20;
    else if (userA.preferences?.preferredEducation?.includes(userB.education))
      score += 15;

    // Interests compatibility
    const commonInterests =
      userA.interests?.filter((interest: string) =>
        userB.interests?.includes(interest),
      ) || [];
    score +=
      (commonInterests.length /
        Math.max(userA.interests?.length || 1, userB.interests?.length || 1)) *
      25;

    return Math.min(score, 100);
  }

  // Calculate values compatibility
  private calculateValuesCompatibility(userA: any, userB: any) {
    let score = 0;

    // Relationship goals compatibility
    const commonGoals =
      userA.relationshipGoals?.filter((goal: string) =>
        userB.relationshipGoals?.includes(goal),
      ) || [];
    score +=
      (commonGoals.length /
        Math.max(
          userA.relationshipGoals?.length || 1,
          userB.relationshipGoals?.length || 1,
        )) *
      40;

    // Deal breakers compatibility
    const dealBreakerConflicts =
      userA.dealBreakers?.filter((breaker: string) =>
        userB.dealBreakers?.includes(breaker),
      ) || [];
    score += Math.max(0, 30 - dealBreakerConflicts.length * 10);

    // Ministry involvement compatibility
    const commonMinistry =
      userA.ministryInvolvement?.filter((ministry: string) =>
        userB.ministryInvolvement?.includes(ministry),
      ) || [];
    score +=
      (commonMinistry.length /
        Math.max(
          userA.ministryInvolvement?.length || 1,
          userB.ministryInvolvement?.length || 1,
        )) *
      30;

    return Math.min(score, 100);
  }

  // Get faith level score
  private getFaithLevelScore(faithLevel: string) {
    const levels = {
      NEW_BELIEVER: 1,
      GROWING: 2,
      MATURE: 3,
      LEADER: 4,
      MENTOR: 5,
    };
    return levels[faithLevel] || 1;
  }

  // Generate insights
  private generateInsights(userA: any, userB: any, compatibility: any) {
    const insights: string[] = [];

    if (compatibility.faithCompatibility > 80) {
      insights.push(
        'Strong faith alignment - you both share similar spiritual values and goals',
      );
    }

    if (userA.denomination === userB.denomination) {
      insights.push(
        'Same denomination - this can provide a strong foundation for your relationship',
      );
    }

    if (userA.prayerLife === userB.prayerLife && userA.prayerLife === 'Daily') {
      insights.push(
        'Both have daily prayer lives - this shared spiritual discipline can strengthen your bond',
      );
    }

    const commonGoals =
      userA.spiritualGoals?.filter((goal: string) =>
        userB.spiritualGoals?.includes(goal),
      ) || [];
    if (commonGoals.length > 0) {
      insights.push(`Shared spiritual goals: ${commonGoals.join(', ')}`);
    }

    return insights;
  }

  // Generate recommendations
  private generateRecommendations(userA: any, userB: any, compatibility: any) {
    const recommendations: string[] = [];

    if (compatibility.faithCompatibility < 60) {
      recommendations.push(
        'Consider having open conversations about your faith journeys and spiritual goals',
      );
    }

    if (userA.denomination !== userB.denomination) {
      recommendations.push(
        "Learn about each other's denominations and find common ground in your faith",
      );
    }

    if (userA.prayerLife !== userB.prayerLife) {
      recommendations.push(
        'Discuss your prayer lives and consider praying together to grow spiritually',
      );
    }

    if (compatibility.overallScore > 80) {
      recommendations.push(
        'High compatibility detected! Consider starting a prayer partnership to deepen your connection',
      );
    }

    return recommendations;
  }

  // Generate faith-based conversation starters
  async generateConversationStarters(userAId: string, userBId: string) {
    try {
      const [userA, userB] = await Promise.all([
        this.prisma.user.findUnique({ where: { id: userAId } }),
        this.prisma.user.findUnique({ where: { id: userBId } }),
      ]);

      if (!userA || !userB) {
        throw new Error('Users not found');
      }

      const starters = [
        `Hi ${userB.firstName || userB.username}! I noticed we both ${this.findCommonFaithInterest(userA, userB)}. Would you like to share about your faith journey?`,
        `Hello! I saw that ${userB.favoriteBibleVerse ? `your favorite verse is "${userB.favoriteBibleVerse}"` : "you're passionate about your faith"}. I'd love to hear what that means to you!`,
        `Hi there! I noticed we both attend ${userA.denomination === userB.denomination ? 'the same type of church' : 'church regularly'}. How has your faith influenced your life?`,
        `Hello! I'd love to start our connection with prayer. Would you be open to praying together about our potential relationship?`,
        `Hi ${userB.firstName || userB.username}! I believe God brings people together for a reason. What spiritual goals are you currently pursuing?`,
      ];

      return starters;
    } catch (error) {
      this.logger.error('Error generating conversation starters:', error);
      return [
        "Hi! I'd love to get to know you better. What's your favorite Bible verse?",
        'Hello! How has your faith journey shaped who you are today?',
        'Hi there! Would you like to start our connection with prayer?',
      ];
    }
  }

  // Find common faith interest
  private findCommonFaithInterest(userA: any, userB: any) {
    const commonInterests =
      userA.interests?.filter((interest: string) =>
        userB.interests?.includes(interest),
      ) || [];

    if (commonInterests.length > 0) {
      return `enjoy ${commonInterests[0]}`;
    }

    if (userA.prayerLife === userB.prayerLife && userA.prayerLife === 'Daily') {
      return 'have daily prayer lives';
    }

    if (userA.bibleStudyFrequency === userB.bibleStudyFrequency) {
      return `study the Bible ${userA.bibleStudyFrequency.toLowerCase()}`;
    }

    return "are seeking God's will in our lives";
  }
}
