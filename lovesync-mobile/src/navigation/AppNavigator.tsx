import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { AuthProvider, useAuth } from "../contexts/AuthContext";
import SplashScreen from "../screens/SplashScreen";
import OnboardingScreen from "../screens/OnboardingScreen";
import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import ClientOnboardingScreen from "../screens/ClientOnboardingScreen";

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: {
    step: number;
  };
  Login: undefined;
  Register: undefined;
  ClientOnboarding: undefined;
  MainApp: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

function AppNavigatorContent() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentOnboardingStep, setCurrentOnboardingStep] = useState(0);
  const { login, register, isAuthenticated } = useAuth();

  const onboardingData = [
    {
      image:
        "https://res.cloudinary.com/dtj8ddr0t/image/upload/v1757012616/Screenshot_2025-06-24_at_11.18.03_PM_f5qggw.png",
      title: "Prayer-guided\nconnection before\nemotional intimacy",
      subtitle:
        "Build meaningful relationships rooted in faith and shared values",
    },
    {
      image:
        "https://res.cloudinary.com/dtj8ddr0t/image/upload/v1757012616/smile_tv1t6u.png",
      title: "Mentor-endorsed\nprofiles for\nadded trust",
      subtitle: "Community-verified profiles ensure authentic connections",
    },
    {
      image:
        "https://res.cloudinary.com/dtj8ddr0t/image/upload/v1757012616/Screenshot_2025-06-24_at_11.18.03_PM_f5qggw.png",
      title: "Safe, respectful\nconversations\nthat matter",
      subtitle: "Connect with like-minded individuals in a secure environment",
    },
  ];

  const handleSplashFinish = () => {
    setIsLoading(false);
  };

  const handleLogin = async (email: string, password: string) => {
    try {
      await login(email, password);
      // Navigation will be handled by auth state change
    } catch (error) {
      console.error("Login failed:", error);
      // Handle error (show alert, etc.)
    }
  };

  const handleRegister = async (
    username: string,
    email: string,
    password: string,
    confirmPassword: string
  ) => {
    if (password !== confirmPassword) {
      console.error("Passwords do not match");
      return;
    }

    try {
      await register(username, email, password);
      // After successful registration, user will need to complete profile
      // Navigation to ClientOnboarding will be handled by the screen
    } catch (error) {
      console.error("Registration failed:", error);
      // Handle error (show alert, etc.)
    }
  };

  const handleClientOnboardingComplete = (profileData: any) => {
    // Handle profile completion
    console.log("Profile completed:", profileData);
    // Navigate to main app or show success message
  };

  const handleClientOnboardingSkip = () => {
    // Handle skip - user can complete profile later
    console.log("Profile setup skipped");
    // Navigate to main app
  };

  if (isLoading) {
    return <SplashScreen onFinish={handleSplashFinish} />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Onboarding"
        screenOptions={{
          headerShown: false,
          gestureEnabled: false,
        }}
      >
        <Stack.Screen name="Onboarding">
          {({ navigation }) => (
            <OnboardingScreen
              images={onboardingData.map((item) => item.image)}
              titles={onboardingData.map((item) => item.title)}
              subtitle={onboardingData[currentOnboardingStep].subtitle}
              currentStep={currentOnboardingStep + 1}
              totalSteps={onboardingData.length}
              onSignIn={() => navigation.navigate("Login")}
              onCreateAccount={() => navigation.navigate("Register")}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Login">
          {({ navigation }) => (
            <LoginScreen
              onBack={() => navigation.goBack()}
              onLogin={handleLogin}
              onCreateAccount={() => navigation.navigate("Register")}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Register">
          {({ navigation }) => (
            <RegisterScreen
              onBack={() => navigation.goBack()}
              onRegister={handleRegister}
              onSignIn={() => navigation.navigate("Login")}
              onNavigateToClientOnboarding={() =>
                navigation.navigate("ClientOnboarding")
              }
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="ClientOnboarding">
          {({ navigation }) => (
            <ClientOnboardingScreen
              onComplete={handleClientOnboardingComplete}
              onSkip={handleClientOnboardingSkip}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function AppNavigator() {
  return (
    <AuthProvider>
      <AppNavigatorContent />
    </AuthProvider>
  );
}
