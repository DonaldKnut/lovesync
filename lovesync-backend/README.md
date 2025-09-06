# LoveSync - Christian Dating App Backend

A comprehensive Christian-focused dating application built with NestJS, designed to help people find meaningful connections based on shared faith and spiritual values.

## 🚀 Features

### Core Dating Features

- **Smart Matching Algorithm**: Faith-based compatibility scoring
- **Swipe System**: Like, Pass, Super Like, and Prayer Request options
- **Real-time Chat**: Messaging between matched users
- **Profile Management**: Comprehensive user profiles with faith details
- **Photo Management**: Multiple photos with primary photo selection
- **Discovery Queue**: Location and preference-based user discovery

### Christian-Specific Features

- **Prayer-First Approach**: Option to prioritize prayer before dating
- **Faith-Based Matching**: Denomination, faith level, and spiritual goals matching
- **Spiritual Mentorship**: Mentor endorsement system
- **Church Integration**: Local church discovery and affiliation
- **Testimonies**: Faith-based testimonial sharing
- **Prayer Partnerships**: Connect users for prayer support

### Advanced Features

- **Notifications System**: Real-time notifications for matches, messages, and events
- **User Verification**: Profile verification system
- **Safety Features**: User reporting and blocking
- **Event System**: Christian events and gatherings
- **AI Insights**: Compatibility insights and relationship guidance
- **Premium Features**: Premium subscription support

## 🛠 Tech Stack

- **Framework**: NestJS (Node.js)
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT with Passport
- **Email**: Nodemailer with Handlebars templates
- **API Documentation**: Swagger/OpenAPI
- **Validation**: Class-validator
- **File Upload**: Multer

## 📋 Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database
- npm or yarn

## 🚀 Quick Start

### 1. Clone and Install

```bash
git clone <repository-url>
cd lovesync-backend
npm install
```

### 2. Environment Setup

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/lovesync"

# JWT
JWT_SECRET="your-super-secret-jwt-key"

# Email (Gmail)
MAIL_USER="your-email@gmail.com"
MAIL_PASS="your-app-password"

# App
PORT=3000
NODE_ENV=development
```

### 3. Database Setup

```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev

# (Optional) Seed database
npx prisma db seed
```

### 4. Start the Application

```bash
# Development
npm run start:dev

# Production
npm run build
npm run start:prod
```

The API will be available at `http://localhost:3000`
API Documentation: `http://localhost:3000/api/docs`

## 📚 API Endpoints

### Authentication

- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `GET /auth/verify` - Email verification

### User Management

- `GET /users/profile` - Get user profile
- `PUT /users/profile` - Update profile
- `POST /users/profile/complete` - Complete profile
- `GET /users/preferences` - Get preferences
- `PUT /users/preferences` - Update preferences
- `GET /users/discovery` - Get discovery queue
- `POST /users/photos` - Upload photo
- `GET /users/stats` - Get user statistics

### Dating Features

- `POST /swipes` - Swipe on a user
- `GET /swipes/matches` - Get user matches
- `GET /swipes/history` - Get swipe history
- `POST /swipes/matches/:id/unmatch` - Unmatch with user

### Messaging

- `POST /messages` - Send message
- `GET /messages/conversations` - Get conversations
- `GET /messages/conversation/:id` - Get conversation messages
- `POST /messages/conversation/:id/read` - Mark as read

### Safety & Moderation

- `POST /users/report` - Report a user
- `POST /users/block` - Block a user
- `GET /users/blocks` - Get blocked users

## 🏗 Project Structure

```
src/
├── auth/                 # Authentication module
│   ├── guards/          # JWT guards
│   ├── strategies/      # Passport strategies
│   └── dto/            # Auth DTOs
├── users/               # User management
│   ├── dto/            # User DTOs
│   ├── users.controller.ts
│   └── users.service.ts
├── swipes/              # Dating functionality
│   ├── dto/            # Swipe DTOs
│   ├── swipes.controller.ts
│   └── swipes.service.ts
├── messages/            # Chat functionality
│   ├── dto/            # Message DTOs
│   ├── messages.controller.ts
│   └── messages.service.ts
├── notifications/       # Notification system
├── prisma/             # Database schema and migrations
├── mailer/             # Email functionality
└── templates/          # Email templates
```

## 🔧 Configuration

### Database Configuration

The app uses Prisma ORM with PostgreSQL. Configure your database connection in the `.env` file.

### Email Configuration

Configure Gmail SMTP settings for email verification and notifications.

### JWT Configuration

Set a strong JWT secret for secure authentication.

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## 📦 Deployment

### Docker Deployment

```bash
# Build image
docker build -t lovesync-backend .

# Run container
docker run -p 3000:3000 lovesync-backend
```

### Environment Variables for Production

- Set `NODE_ENV=production`
- Use strong JWT secrets
- Configure production database
- Set up proper email credentials

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:

- Create an issue in the repository
- Contact the development team
- Check the API documentation at `/api/docs`

## 🎯 Roadmap

- [ ] Mobile app development
- [ ] Video calling integration
- [ ] Advanced AI matching
- [ ] Church partnership features
- [ ] Event management system
- [ ] Premium subscription features
- [ ] Safety verification system
- [ ] Community features

---

**LoveSync** - Connecting Hearts Through Faith ❤️
