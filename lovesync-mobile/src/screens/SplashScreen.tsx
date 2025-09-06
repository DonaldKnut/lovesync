import React, { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  StatusBar,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Colors } from "../constants/colors";
import { Typography } from "../constants/typography";

const { width, height } = Dimensions.get("window");

interface SplashScreenProps {
  onFinish: () => void;
}

export default function SplashScreen({ onFinish }: SplashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 3000); // Show splash for 3 seconds

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={Colors.lightBackground}
      />
      <LinearGradient
        colors={[Colors.lightBackground, Colors.lightBackground]}
        style={styles.gradient}
      >
        <View style={styles.logoContainer}>
          {/* Logo from Cloudinary */}
          <Image
            source={{
              uri: "https://res.cloudinary.com/dtj8ddr0t/image/upload/v1757010437/lovesync_a90iz2.png",
            }}
            style={styles.logo}
            resizeMode="contain"
          />

          {/* LoveSync text with sleek font */}
          <Text style={styles.appName}>LOVESYNC</Text>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logoContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  appName: {
    fontSize: Typography.fontSize["4xl"],
    fontWeight: Typography.fontWeight.bold,
    color: Colors.primary,
    letterSpacing: 2,
    fontFamily: Typography.fontFamily.bold,
    textAlign: "center",
  },
});



