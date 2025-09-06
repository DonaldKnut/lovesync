export const emailConfig = {
  // Company Information
  company: {
    name: process.env.COMPANY_NAME || 'LoveSync',
    supportEmail: process.env.SUPPORT_EMAIL || 'support@lovesync.com',
    baseUrl: process.env.APP_URL || 'http://localhost:3000',
    address: {
      street: '123 Faith Avenue',
      city: 'Spiritual City',
      state: 'SC',
      zip: '12345',
      country: 'USA',
    },
  },

  // Email Templates
  templates: {
    verification: {
      name: 'verify-email',
      subject: 'Verify Your Account',
      expiresIn: '24 hours',
    },
    welcome: {
      name: 'welcome-email',
      subject: 'Welcome to LoveSync! Start Your Faith Journey',
    },
    newMatch: {
      name: 'new-match-email',
      subject: 'New Match on LoveSync!',
    },
    prayerRequest: {
      name: 'prayer-request-email',
      subject: 'Prayer Request Received',
    },
    passwordReset: {
      name: 'password-reset-email',
      subject: 'Reset Your Password',
      expiresIn: '1 hour',
    },
    profileReminder: {
      name: 'profile-reminder-email',
      subject: 'Complete Your Profile for Better Matches',
    },
    weeklySummary: {
      name: 'weekly-summary-email',
      subject: 'Your Weekly Faith Journey Summary',
    },
  },

  // Email Settings
  settings: {
    from: {
      name: process.env.EMAIL_FROM_NAME || 'LoveSync Team',
      email: process.env.EMAIL_FROM_EMAIL || 'noreply@lovesync.com',
    },
    replyTo: process.env.EMAIL_REPLY_TO || 'support@lovesync.com',
    maxRetries: 3,
    retryDelay: 5000, // 5 seconds
    batchSize: 50,
  },

  // Notification Preferences
  notifications: {
    email: {
      newMatch: true,
      prayerRequest: true,
      profileReminder: true,
      weeklySummary: false, // Opt-in by default
      securityAlerts: true,
    },
    inApp: {
      newMatch: true,
      prayerRequest: true,
      profileView: true,
      messageReceived: true,
      faithMilestone: true,
    },
  },

  // Email Content Guidelines
  content: {
    maxSubjectLength: 60,
    maxPreviewLength: 150,
    includeUnsubscribeLink: true,
    includeCompanyLogo: true,
    includeSocialLinks: true,
    branding: {
      primaryColor: '#667eea',
      secondaryColor: '#764ba2',
      accentColor: '#10b981',
      textColor: '#1f2937',
      backgroundColor: '#f8fafc',
    },
  },

  // Template Variables
  variables: {
    common: [
      'username',
      'companyName',
      'supportEmail',
      'baseUrl',
      'currentYear',
      'unsubscribeUrl',
    ],
    verification: ['verificationUrl', 'expiresAt'],
    welcome: ['profileUrl', 'dashboardUrl', 'preferencesUrl'],
    newMatch: ['matchedUsername', 'matchId', 'compatibilityScore', 'matchUrl'],
    prayerRequest: ['requesterUsername', 'prayerMessage', 'prayerUrl'],
    passwordReset: ['resetUrl', 'expiresAt'],
    profileReminder: ['profileUrl', 'completionPercentage'],
    weeklySummary: ['summary', 'dashboardUrl'],
  },
};

export default emailConfig;







