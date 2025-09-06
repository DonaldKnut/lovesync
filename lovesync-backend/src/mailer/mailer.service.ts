import { Injectable, Logger } from '@nestjs/common';
import { MailerService as BaseMailer } from '@nestjs-modules/mailer';
import { ConfigService } from '@nestjs/config';

export interface EmailContext {
  username?: string;
  verificationUrl?: string;
  year?: number;
  [key: string]: any;
}

export interface EmailTemplate {
  subject: string;
  template: string;
  context: EmailContext;
}

@Injectable()
export class AppMailerService {
  private readonly logger = new Logger(AppMailerService.name);
  private readonly baseUrl: string;
  private readonly supportEmail: string;
  private readonly companyName: string;

  constructor(
    private readonly mailer: BaseMailer,
    private readonly configService: ConfigService,
  ) {
    this.baseUrl =
      this.configService.get<string>('APP_URL') || 'http://localhost:3000';
    this.supportEmail =
      this.configService.get<string>('SUPPORT_EMAIL') || 'support@lovesync.com';
    this.companyName =
      this.configService.get<string>('COMPANY_NAME') || 'LoveSync';
  }

  /**
   * Send verification email with professional template
   */
  async sendVerificationEmail(
    to: string,
    username: string,
    token: string,
  ): Promise<void> {
    try {
      const verificationUrl = `${this.baseUrl}/auth/verify?token=${token}`;
      const year = new Date().getFullYear();

      await this.sendEmail({
        to,
        subject: `Verify Your ${this.companyName} Account`,
        template: 'verify-email',
        context: {
          username,
          verificationUrl,
          year,
          companyName: this.companyName,
          supportEmail: this.supportEmail,
        },
      });

      this.logger.log(`Verification email sent successfully to ${to}`);
    } catch (error) {
      this.logger.error(`Failed to send verification email to ${to}:`, error);
      throw error;
    }
  }

  /**
   * Send welcome email after successful verification
   */
  async sendWelcomeEmail(to: string, username: string): Promise<void> {
    try {
      await this.sendEmail({
        to,
        subject: `Welcome to ${this.companyName}! Start Your Faith Journey`,
        template: 'welcome-email',
        context: {
          username,
          year: new Date().getFullYear(),
          companyName: this.companyName,
          supportEmail: this.supportEmail,
          dashboardUrl: `${this.baseUrl}/dashboard`,
          profileUrl: `${this.baseUrl}/profile`,
        },
      });

      this.logger.log(`Welcome email sent successfully to ${to}`);
    } catch (error) {
      this.logger.error(`Failed to send welcome email to ${to}:`, error);
      throw error;
    }
  }

  /**
   * Send new match notification email
   */
  async sendMatchNotificationEmail(
    to: string,
    username: string,
    matchedUsername: string,
    matchId: string,
    compatibilityScore: number,
  ): Promise<void> {
    try {
      await this.sendEmail({
        to,
        subject: `New Match on ${this.companyName}!`,
        template: 'new-match-email',
        context: {
          username,
          matchedUsername,
          matchId,
          compatibilityScore,
          year: new Date().getFullYear(),
          companyName: this.companyName,
          supportEmail: this.supportEmail,
          matchUrl: `${this.baseUrl}/matches/${matchId}`,
        },
      });

      this.logger.log(`Match notification email sent successfully to ${to}`);
    } catch (error) {
      this.logger.error(
        `Failed to send match notification email to ${to}:`,
        error,
      );
      throw error;
    }
  }

  /**
   * Send prayer request notification email
   */
  async sendPrayerRequestEmail(
    to: string,
    username: string,
    requesterUsername: string,
    prayerMessage: string,
  ): Promise<void> {
    try {
      await this.sendEmail({
        to,
        subject: `Prayer Request from ${requesterUsername}`,
        template: 'prayer-request-email',
        context: {
          username,
          requesterUsername,
          prayerMessage,
          year: new Date().getFullYear(),
          companyName: this.companyName,
          supportEmail: this.supportEmail,
        },
      });

      this.logger.log(`Prayer request email sent successfully to ${to}`);
    } catch (error) {
      this.logger.error(`Failed to send prayer request email to ${to}:`, error);
      throw error;
    }
  }

  /**
   * Send password reset email
   */
  async sendPasswordResetEmail(
    to: string,
    username: string,
    resetToken: string,
  ): Promise<void> {
    try {
      const resetUrl = `${this.baseUrl}/auth/reset-password?token=${resetToken}`;
      const year = new Date().getFullYear();

      await this.sendEmail({
        to,
        subject: `Reset Your ${this.companyName} Password`,
        template: 'password-reset-email',
        context: {
          username,
          resetUrl,
          year,
          companyName: this.companyName,
          supportEmail: this.supportEmail,
        },
      });

      this.logger.log(`Password reset email sent successfully to ${to}`);
    } catch (error) {
      this.logger.error(`Failed to send password reset email to ${to}:`, error);
      throw error;
    }
  }

  /**
   * Send profile completion reminder email
   */
  async sendProfileReminderEmail(to: string, username: string): Promise<void> {
    try {
      await this.sendEmail({
        to,
        subject: `Complete Your ${this.companyName} Profile for Better Matches`,
        template: 'profile-reminder-email',
        context: {
          username,
          year: new Date().getFullYear(),
          companyName: this.companyName,
          supportEmail: this.supportEmail,
          profileUrl: `${this.baseUrl}/profile/complete`,
        },
      });

      this.logger.log(`Profile reminder email sent successfully to ${to}`);
    } catch (error) {
      this.logger.error(
        `Failed to send profile reminder email to ${to}:`,
        error,
      );
      throw error;
    }
  }

  /**
   * Send weekly faith journey summary email
   */
  async sendWeeklySummaryEmail(
    to: string,
    username: string,
    summary: {
      newMatches: number;
      prayerRequests: number;
      faithMilestones: number;
      messagesReceived: number;
    },
  ): Promise<void> {
    try {
      await this.sendEmail({
        to,
        subject: `Your ${this.companyName} Weekly Faith Journey Summary`,
        template: 'weekly-summary-email',
        context: {
          username,
          summary,
          year: new Date().getFullYear(),
          companyName: this.companyName,
          supportEmail: this.supportEmail,
          dashboardUrl: `${this.baseUrl}/dashboard`,
        },
      });

      this.logger.log(`Weekly summary email sent successfully to ${to}`);
    } catch (error) {
      this.logger.error(`Failed to send weekly summary email to ${to}:`, error);
      throw error;
    }
  }

  /**
   * Generic email sending method
   */
  private async sendEmail(
    emailData: EmailTemplate & { to: string },
  ): Promise<void> {
    try {
      await this.mailer.sendMail({
        to: emailData.to,
        subject: emailData.subject,
        template: emailData.template,
        context: {
          ...emailData.context,
          currentYear: new Date().getFullYear(),
          companyName: this.companyName,
          supportEmail: this.supportEmail,
          baseUrl: this.baseUrl,
        },
      });
    } catch (error) {
      this.logger.error(`Failed to send email to ${emailData.to}:`, error);
      throw new Error(`Email delivery failed: ${error.message}`);
    }
  }

  /**
   * Get email template preview (for testing)
   */
  async getTemplatePreview(
    templateName: string,
    context: EmailContext,
  ): Promise<string> {
    try {
      // This would return the rendered HTML for preview purposes
      // Implementation depends on your template engine
      return `Template preview for ${templateName}`;
    } catch (error) {
      this.logger.error(
        `Failed to get template preview for ${templateName}:`,
        error,
      );
      throw error;
    }
  }
}
