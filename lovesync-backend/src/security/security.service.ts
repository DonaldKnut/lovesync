import { Injectable, Logger, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Request } from 'express';

@Injectable()
export class SecurityService {
  private readonly logger = new Logger(SecurityService.name);

  constructor(private prisma: PrismaService) {}

  // Rate limiting implementation
  async checkRateLimit(
    userId: string | null,
    ipAddress: string,
    endpoint: string,
    method: string,
    limit: number = 100,
    windowMs: number = 15 * 60 * 1000, // 15 minutes
  ): Promise<boolean> {
    try {
      const windowStart = new Date(Date.now() - windowMs);

      // Clean up old rate limit records
      await this.prisma.rateLimit.deleteMany({
        where: {
          windowStart: {
            lt: windowStart,
          },
        },
      });

      // Check current rate limit
      const currentCount = await this.prisma.rateLimit.count({
        where: {
          userId: userId || null,
          ipAddress,
          endpoint,
          method,
          windowStart: {
            gte: windowStart,
          },
        },
      });

      if (currentCount >= limit) {
        // Log security event
        await this.logSecurityEvent({
          userId: userId || undefined,
          eventType: 'RATE_LIMIT_EXCEEDED',
          description: `Rate limit exceeded for ${method} ${endpoint}`,
          ipAddress,
          severity: 'HIGH',
        });

        return false; // Rate limit exceeded
      }

      // Increment rate limit counter
      const rateLimitData = {
        userId: userId || null,
        ipAddress,
        endpoint,
        method,
        count: 1,
        windowStart: new Date(),
      } as any;

      await this.prisma.rateLimit.upsert({
        where: {
          userId_ipAddress_endpoint_method: {
            userId: userId || null,
            ipAddress,
            endpoint,
            method,
          } as any,
        },
        update: {
          count: {
            increment: 1,
          },
        },
        create: rateLimitData,
      });

      return true; // Rate limit OK
    } catch (error) {
      this.logger.error('Error checking rate limit:', error);
      return true; // Allow request if rate limiting fails
    }
  }

  // Security event logging
  async logSecurityEvent(data: {
    userId?: string;
    eventType: string;
    description: string;
    ipAddress?: string;
    userAgent?: string;
    location?: string;
    severity?: string;
  }) {
    try {
      await this.prisma.securityEvent.create({
        data: {
          userId: data.userId || undefined,
          eventType: data.eventType as any,
          description: data.description,
          ipAddress: data.ipAddress,
          userAgent: data.userAgent,
          location: data.location,
          severity: data.severity || 'MEDIUM',
        },
      });

      this.logger.warn(
        `Security event logged: ${data.eventType} - ${data.description}`,
      );
    } catch (error) {
      this.logger.error('Error logging security event:', error);
    }
  }

  // Suspicious activity detection
  async detectSuspiciousActivity(
    userId: string,
    ipAddress: string,
    userAgent: string,
    action: string,
  ): Promise<boolean> {
    try {
      // Check for multiple failed login attempts
      const recentFailedLogins = await this.prisma.securityEvent.count({
        where: {
          userId,
          eventType: 'MULTIPLE_FAILED_ATTEMPTS',
          createdAt: {
            gte: new Date(Date.now() - 30 * 60 * 1000), // Last 30 minutes
          },
        },
      });

      if (recentFailedLogins > 5) {
        await this.logSecurityEvent({
          userId,
          eventType: 'SUSPICIOUS_LOGIN',
          description: `Multiple failed login attempts detected for user ${userId}`,
          ipAddress,
          userAgent,
          severity: 'HIGH',
        });
        return true;
      }

      // Check for unusual geographic activity
      const recentSessions = await this.prisma.userSession.findMany({
        where: {
          userId,
          isActive: true,
          createdAt: {
            gte: new Date(Date.now() - 24 * 60 * 60 * 1000), // Last 24 hours
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
        take: 5,
      });

      // Simple geographic anomaly detection (in real app, you'd use IP geolocation)
      if (recentSessions.length > 0) {
        const uniqueIPs = new Set(recentSessions.map((s) => s.ipAddress));
        if (uniqueIPs.size > 3) {
          await this.logSecurityEvent({
            userId,
            eventType: 'GEOGRAPHIC_ANOMALY',
            description: `Multiple IP addresses detected for user ${userId}`,
            ipAddress,
            userAgent,
            severity: 'MEDIUM',
          });
          return true;
        }
      }

      return false;
    } catch (error) {
      this.logger.error('Error detecting suspicious activity:', error);
      return false;
    }
  }

  // Session management
  async createUserSession(
    userId: string,
    sessionToken: string,
    deviceInfo: any,
    ipAddress: string,
    userAgent: string,
  ) {
    try {
      const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

      await this.prisma.userSession.create({
        data: {
          userId,
          sessionToken,
          deviceInfo,
          ipAddress,
          userAgent,
          expiresAt,
        },
      });

      // Clean up expired sessions
      await this.prisma.userSession.deleteMany({
        where: {
          expiresAt: {
            lt: new Date(),
          },
        },
      });
    } catch (error) {
      this.logger.error('Error creating user session:', error);
      throw error;
    }
  }

  async validateSession(sessionToken: string): Promise<boolean> {
    try {
      const session = await this.prisma.userSession.findUnique({
        where: { sessionToken },
      });

      if (!session || !session.isActive || session.expiresAt < new Date()) {
        return false;
      }

      // Update last activity
      await this.prisma.userSession.update({
        where: { id: session.id },
        data: { lastActivity: new Date() },
      });

      return true;
    } catch (error) {
      this.logger.error('Error validating session:', error);
      return false;
    }
  }

  async invalidateSession(sessionToken: string) {
    try {
      await this.prisma.userSession.update({
        where: { sessionToken },
        data: { isActive: false },
      });
    } catch (error) {
      this.logger.error('Error invalidating session:', error);
    }
  }

  // Get security events for a user
  async getUserSecurityEvents(userId: string) {
    return this.prisma.securityEvent.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  // Get security statistics
  async getSecurityStats() {
    const [totalEvents, resolvedEvents, highSeverityEvents] = await Promise.all(
      [
        this.prisma.securityEvent.count(),
        this.prisma.securityEvent.count({ where: { resolved: true } }),
        this.prisma.securityEvent.count({ where: { severity: 'HIGH' } }),
      ],
    );

    return {
      totalEvents,
      resolvedEvents,
      highSeverityEvents,
      resolutionRate:
        totalEvents > 0 ? (resolvedEvents / totalEvents) * 100 : 0,
    };
  }
}
