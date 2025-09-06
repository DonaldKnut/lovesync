import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Colors } from "../constants/colors";
import { Typography } from "../constants/typography";

const { width, height } = Dimensions.get("window");

interface OnboardingScreenProps {
  images: string[];
  titles: string[];
  subtitle: string;
  currentStep: number;
  totalSteps: number;
  onSignIn: () => void;
  onCreateAccount: () => void;
}

export default function OnboardingScreen({
  images,
  titles,
  subtitle,
  currentStep,
  totalSteps,
  onSignIn,
  onCreateAccount,
}: OnboardingScreenProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);
  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={Colors.darkBackground}
      />

      {/* Top section with image */}
      <View style={styles.topSection}>
        <LinearGradient
          colors={Colors.backgroundGradient as [string, string]}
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

          {/* Background image swiper */}
          <ScrollView
            ref={scrollViewRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(event) => {
              const index = Math.round(
                event.nativeEvent.contentOffset.x / width
              );
              setActiveIndex(index);
            }}
            style={styles.swiper}
          >
            {images.map((image, index) => (
              <View key={index} style={styles.slideContainer}>
                <Image
                  source={{ uri: image }}
                  style={styles.backgroundImage}
                  resizeMode="cover"
                />
                {/* Overlay text */}
                <View style={styles.overlay}>
                  <Text style={styles.overlayTitle}>{titles[index]}</Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </LinearGradient>
      </View>

      {/* Bottom section */}
      <View style={styles.bottomSection}>
        <LinearGradient
          colors={Colors.cardGradient as [string, string]}
          style={styles.bottomGradient}
        >
          {/* Progress dots */}
          <View style={styles.progressContainer}>
            {Array.from({ length: images.length }, (_, index) => (
              <View
                key={index}
                style={[
                  styles.progressDot,
                  index === activeIndex
                    ? styles.progressDotActive
                    : styles.progressDotInactive,
                ]}
              />
            ))}
          </View>

          {/* Subtitle */}
          <Text style={styles.subtitle}>{subtitle}</Text>

          {/* Sign in button */}
          <TouchableOpacity style={styles.signInButton} onPress={onSignIn}>
            <Text style={styles.signInButtonText}>Sign in</Text>
          </TouchableOpacity>

          {/* Create account link */}
          <TouchableOpacity onPress={onCreateAccount}>
            <Text style={styles.createAccountText}>Or Create Account →</Text>
          </TouchableOpacity>
        </LinearGradient>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topSection: {
    flex: 0.7,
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
  backgroundImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  overlay: {
    position: "absolute",
    bottom: 100,
    left: 20,
    right: 20,
  },
  overlayTitle: {
    fontSize: Typography.fontSize["3xl"],
    fontWeight: Typography.fontWeight.bold,
    color: Colors.lightText,
    fontFamily: Typography.fontFamily.bold,
    lineHeight: Typography.lineHeight.tight * Typography.fontSize["3xl"],
  },
  bottomSection: {
    flex: 0.3,
  },
  bottomGradient: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  swiper: {
    flex: 1,
  },
  slideContainer: {
    width: width,
    flex: 1,
    position: "relative",
  },
  progressContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 20,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  progressDotActive: {
    backgroundColor: Colors.primary,
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  progressDotInactive: {
    backgroundColor: Colors.mediumText,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  subtitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.darkText,
    fontFamily: Typography.fontFamily.medium,
    textAlign: "center",
    marginBottom: 30,
    lineHeight: Typography.lineHeight.normal * Typography.fontSize.lg,
  },
  signInButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 18,
    borderRadius: 30,
    marginBottom: 15,
    shadowColor: Colors.primary,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  signInButtonText: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.lightText,
    fontFamily: Typography.fontFamily.bold,
    textAlign: "center",
  },
  createAccountText: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.darkText,
    fontFamily: Typography.fontFamily.medium,
    textAlign: "center",
  },
});
