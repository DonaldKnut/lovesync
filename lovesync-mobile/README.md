# LoveSync Mobile App

A beautiful React Native dating app for Christians, built with Expo and TypeScript.

## 🚀 Features

- **Beautiful Onboarding Flow** - Prayer-guided connection theme
- **Authentication** - Login and registration with your NestJS backend
- **Modern UI** - Warm color palette with smooth animations
- **Cross-platform** - Works on both iOS and Android
- **TypeScript** - Full type safety throughout the app

## 🛠️ Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Navigation**: React Navigation v6
- **State Management**: React Context
- **Styling**: StyleSheet with custom design system
- **Backend Integration**: REST API client for NestJS backend

## 📱 Screens

1. **Splash Screen** - LoveSync logo with sleek typography
2. **Onboarding Screens** - Prayer-guided connection messaging
3. **Login Screen** - Email/password authentication
4. **Register Screen** - Account creation with validation

## 🎨 Design System

### Colors

- **Primary**: #E74C3C (Reddish-orange)
- **Secondary**: #8B4545 (Medium brown)
- **Accent**: #5C2D2D (Dark brown/maroon)
- **Light Background**: #F8F5F0 (Light beige)
- **Dark Background**: #2C1810 (Dark brown/black)

### Typography

- **Font Family**: System fonts (iOS/Android)
- **Sizes**: 12px to 48px scale
- **Weights**: Regular, Medium, Bold

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI: `npm install -g @expo/cli`
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

### Installation

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the development server:**

   ```bash
   npm start
   ```

3. **Run on device/simulator:**

   ```bash
   # iOS
   npm run ios

   # Android
   npm run android

   # Web (for testing)
   npm run web
   ```

## 🔧 Configuration

### Backend Integration

Update the API base URL in `src/services/api.ts`:

```typescript
const API_BASE_URL = "http://your-backend-url:3000";
```

### Environment Variables

Create a `.env` file in the root directory:

```env
API_BASE_URL=http://localhost:3000
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
├── constants/          # Colors, typography, etc.
├── contexts/           # React Context providers
├── navigation/         # Navigation configuration
├── screens/           # App screens
│   ├── SplashScreen.tsx
│   ├── OnboardingScreen.tsx
│   ├── LoginScreen.tsx
│   └── RegisterScreen.tsx
└── services/          # API client and services
    └── api.ts
```

## 🎯 Key Features Implemented

### ✅ Completed

- [x] Expo project setup with TypeScript
- [x] Beautiful onboarding flow with Cloudinary logo
- [x] Login and registration screens
- [x] Navigation between screens
- [x] API client for backend integration
- [x] Authentication context and state management
- [x] Responsive design system
- [x] Sleek typography for LoveSync branding

### 🔄 Next Steps

- [ ] Connect to your NestJS backend
- [ ] Add form validation
- [ ] Implement error handling and alerts
- [ ] Add loading states
- [ ] Create main app screens (discovery, matches, messages)
- [ ] Add push notifications
- [ ] Implement image upload for profiles

## 🎨 Customization

### Colors

Update colors in `src/constants/colors.ts` to match your brand.

### Typography

Modify font settings in `src/constants/typography.ts`.

### Images

Replace placeholder images with your actual assets.

## 📱 Testing

### iOS Simulator

1. Install Xcode
2. Open iOS Simulator
3. Run `npm run ios`

### Android Emulator

1. Install Android Studio
2. Create an Android Virtual Device (AVD)
3. Run `npm run android`

### Physical Device

1. Install Expo Go app on your device
2. Scan the QR code from the terminal
3. The app will load on your device

## 🚀 Deployment

### Expo Build Service (EAS)

```bash
# Install EAS CLI
npm install -g eas-cli

# Configure project
eas build:configure

# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android
```

### App Store Submission

1. Build the app with EAS
2. Download the build
3. Submit to App Store Connect (iOS) or Google Play Console (Android)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support or questions:

- Create an issue in this repository
- Check the Expo documentation: https://docs.expo.dev/

---

**LoveSync** - Where Faith Meets Love ❤️



