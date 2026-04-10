import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Colors } from "../constants/colors";
import { Typography } from "../constants/typography";

interface ClientOnboardingScreenProps {
  onComplete: (profileData: ProfileData) => void;
  onSkip: () => void;
}

interface ProfileData {
  firstName: string;
  lastName: string;
  age: string;
  denomination: string;
  bio: string;
  interests: string[];
  location: string;
}

export default function ClientOnboardingScreen({
  onComplete,
  onSkip,
}: ClientOnboardingScreenProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [profileData, setProfileData] = useState<ProfileData>({
    firstName: "",
    lastName: "",
    age: "",
    denomination: "",
    bio: "",
    interests: [],
    location: "",
  });

  const steps = [
    {
      title: "Tell us about yourself",
      subtitle: "Help us create your perfect profile",
      fields: ["firstName", "lastName", "age"],
    },
    {
      title: "Your faith journey",
      subtitle: "Share your spiritual background",
      fields: ["denomination", "bio"],
    },
    {
      title: "What you're looking for",
      subtitle: "Help us find your perfect match",
      fields: ["interests", "location"],
    },
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(profileData);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const updateField = (field: string, value: string) => {
    setProfileData({ ...profileData, [field]: value });
  };

  const renderStepContent = () => {
    const currentStepData = steps[currentStep];

    return (
      <View style={styles.stepContent}>
        <Text style={styles.stepTitle}>{currentStepData.title}</Text>
        <Text style={styles.stepSubtitle}>{currentStepData.subtitle}</Text>

        {currentStepData.fields.map((field) => (
          <View key={field} style={styles.inputContainer}>
            <Text style={styles.inputLabel}>
              {field === "firstName" && "First Name"}
              {field === "lastName" && "Last Name"}
              {field === "age" && "Age"}
              {field === "denomination" && "Denomination"}
              {field === "bio" && "Bio"}
              {field === "interests" && "Interests"}
              {field === "location" && "Location"}
            </Text>
            {field === "bio" ? (
              <TextInput
                style={[styles.input, styles.textArea]}
                value={profileData[field as keyof ProfileData] as string}
                onChangeText={(value) => updateField(field, value)}
                placeholder={`Enter your ${field}...`}
                placeholderTextColor={Colors.mediumText}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            ) : (
              <TextInput
                style={styles.input}
                value={profileData[field as keyof ProfileData] as string}
                onChangeText={(value) => updateField(field, value)}
                placeholder={`Enter your ${field}...`}
                placeholderTextColor={Colors.mediumText}
                autoCapitalize={
                  field === "firstName" || field === "lastName"
                    ? "words"
                    : "none"
                }
              />
            )}
            <View style={styles.inputUnderline} />
          </View>
        ))}
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <StatusBar
        barStyle="light-content"
        backgroundColor={Colors.darkBackground}
      />

      {/* Top section */}
      <View style={styles.topSection}>
        <LinearGradient
          colors={Colors.oceanGradient as [string, string]}
          style={styles.topGradient}
        >
          {/* Logo */}
          <View style={styles.logoContainer}>
            <Image
              source={{
                uri: "https://res.cloudinary.com/dtj8ddr0t/image/upload/v1757010437/lovesync_a90iz2.png",
              }}
              style={styles.logo}
              resizeMode="contain"
            />
            <Text style={styles.logoText}>LOVESYNC</Text>
          </View>

          {/* Progress indicator */}
          <View style={styles.progressContainer}>
            {steps.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.progressDot,
                  index <= currentStep
                    ? styles.progressDotActive
                    : styles.progressDotInactive,
                ]}
              />
            ))}
          </View>
        </LinearGradient>
      </View>

      {/* Bottom section */}
      <View style={styles.bottomSection}>
        <LinearGradient
          colors={Colors.cardGradient as [string, string]}
          style={styles.bottomGradient}
        >
          <ScrollView
            style={styles.scrollContainer}
            showsVerticalScrollIndicator={false}
          >
            {renderStepContent()}
          </ScrollView>

          {/* Navigation buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.skipButton} onPress={onSkip}>
              <Text style={styles.skipButtonText}>Skip for now</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
              <Text style={styles.nextButtonText}>
                {currentStep === steps.length - 1 ? "Complete Profile" : "Next"}
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topSection: {
    flex: 0.3,
  },
  topGradient: {
    flex: 1,
    position: "relative",
  },
  logoContainer: {
    position: "absolute",
    top: 60,
    left: 20,
    zIndex: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  logo: {
    width: 30,
    height: 30,
    marginRight: 8,
  },
  logoText: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.lightText,
    fontFamily: Typography.fontFamily.bold,
  },
  progressContainer: {
    position: "absolute",
    bottom: 30,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  progressDotActive: {
    backgroundColor: Colors.lightText,
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  progressDotInactive: {
    backgroundColor: "rgba(255, 255, 255, 0.3)",
  },
  bottomSection: {
    flex: 0.7,
  },
  bottomGradient: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  scrollContainer: {
    flex: 1,
  },
  stepContent: {
    paddingBottom: 20,
  },
  stepTitle: {
    fontSize: Typography.fontSize["2xl"],
    fontWeight: Typography.fontWeight.bold,
    color: Colors.darkText,
    fontFamily: Typography.fontFamily.bold,
    textAlign: "center",
    marginBottom: 8,
  },
  stepSubtitle: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.mediumText,
    fontFamily: Typography.fontFamily.medium,
    textAlign: "center",
    marginBottom: 30,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.darkText,
    fontFamily: Typography.fontFamily.medium,
    marginBottom: 8,
  },
  input: {
    fontSize: Typography.fontSize.base,
    color: Colors.darkText,
    fontFamily: Typography.fontFamily.regular,
    paddingVertical: 12,
    paddingHorizontal: 0,
    borderBottomWidth: 1,
    borderBottomColor: Colors.mediumText,
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  inputUnderline: {
    height: 1,
    backgroundColor: Colors.primary,
    marginTop: 4,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 20,
    paddingBottom: 30,
  },
  skipButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  skipButtonText: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.mediumText,
    fontFamily: Typography.fontFamily.medium,
  },
  nextButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 30,
    borderRadius: 25,
    shadowColor: Colors.primary,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  nextButtonText: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.lightText,
    fontFamily: Typography.fontFamily.bold,
  },
});
