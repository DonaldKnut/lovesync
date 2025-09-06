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
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Colors } from "../constants/colors";
import { Typography } from "../constants/typography";

interface RegisterScreenProps {
  onBack: () => void;
  onRegister: (
    username: string,
    email: string,
    password: string,
    confirmPassword: string
  ) => void;
  onSignIn: () => void;
  onNavigateToClientOnboarding?: () => void;
}

export default function RegisterScreen({
  onBack,
  onRegister,
  onSignIn,
  onNavigateToClientOnboarding,
}: RegisterScreenProps) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const handleRegister = async () => {
    try {
      await onRegister(username, email, password, confirmPassword);
      // Navigate to client onboarding after successful registration
      if (onNavigateToClientOnboarding) {
        onNavigateToClientOnboarding();
      }
    } catch (error) {
      console.error("Registration failed:", error);
    }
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
          colors={Colors.sunsetGradient as [string, string]}
          style={styles.topGradient}
        >
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>

          <View style={styles.titleContainer}>
            <Text style={styles.title}>Create Account</Text>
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
            <View style={styles.formContainer}>
              {/* Username input */}
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Username</Text>
                <TextInput
                  style={styles.input}
                  value={username}
                  onChangeText={setUsername}
                  placeholder="Enter your username"
                  placeholderTextColor={Colors.mediumText}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <View style={styles.inputUnderline} />
              </View>

              {/* Email input */}
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Email</Text>
                <TextInput
                  style={styles.input}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Enter your email"
                  placeholderTextColor={Colors.mediumText}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <View style={styles.inputUnderline} />
              </View>

              {/* Password input */}
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Password</Text>
                <TextInput
                  style={styles.input}
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Enter your password"
                  placeholderTextColor={Colors.mediumText}
                  secureTextEntry
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <View style={styles.inputUnderline} />
              </View>

              {/* Confirm Password input */}
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Confirm Password</Text>
                <TextInput
                  style={styles.input}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  placeholder="Confirm your password"
                  placeholderTextColor={Colors.mediumText}
                  secureTextEntry
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <View style={styles.inputUnderline} />
              </View>

              {/* Terms and conditions checkbox */}
              <View style={styles.checkboxContainer}>
                <TouchableOpacity
                  style={[
                    styles.checkbox,
                    agreeToTerms && styles.checkboxChecked,
                  ]}
                  onPress={() => setAgreeToTerms(!agreeToTerms)}
                >
                  {agreeToTerms && <Text style={styles.checkmark}>✓</Text>}
                </TouchableOpacity>
                <Text style={styles.checkboxLabel}>
                  Agree to terms and conditions
                </Text>
              </View>

              {/* Sign up button */}
              <TouchableOpacity
                style={styles.signUpButton}
                onPress={handleRegister}
              >
                <Text style={styles.signUpButtonText}>Sign up</Text>
              </TouchableOpacity>

              {/* Already have account */}
              <View style={styles.signInContainer}>
                <Text style={styles.signInText}>Already have an account? </Text>
                <TouchableOpacity onPress={onSignIn}>
                  <Text style={styles.signInLink}>Sign in</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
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
    paddingHorizontal: 20,
    paddingTop: 60,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  backButton: {
    marginBottom: 30,
  },
  backArrow: {
    fontSize: Typography.fontSize["2xl"],
    color: Colors.primary,
    fontWeight: Typography.fontWeight.bold,
  },
  titleContainer: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    fontSize: Typography.fontSize["4xl"],
    fontWeight: Typography.fontWeight.bold,
    color: Colors.darkText,
    fontFamily: Typography.fontFamily.bold,
  },
  bottomSection: {
    flex: 0.7,
  },
  bottomGradient: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  scrollContainer: {
    flex: 1,
  },
  formContainer: {
    flex: 1,
    paddingBottom: 20,
  },
  inputContainer: {
    marginBottom: 25,
  },
  inputLabel: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.lightText,
    fontFamily: Typography.fontFamily.medium,
    marginBottom: 10,
  },
  input: {
    fontSize: Typography.fontSize.lg,
    color: Colors.lightText,
    fontFamily: Typography.fontFamily.regular,
    paddingVertical: 10,
  },
  inputUnderline: {
    height: 2,
    backgroundColor: Colors.primary,
    marginTop: 5,
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: Colors.lightText,
    borderRadius: 4,
    marginRight: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxChecked: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  checkmark: {
    color: Colors.lightText,
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.bold,
  },
  checkboxLabel: {
    fontSize: Typography.fontSize.base,
    color: Colors.lightText,
    fontFamily: Typography.fontFamily.regular,
    flex: 1,
  },
  signUpButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: 25,
    marginBottom: 20,
  },
  signUpButtonText: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.lightText,
    fontFamily: Typography.fontFamily.bold,
    textAlign: "center",
  },
  signInContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  signInText: {
    fontSize: Typography.fontSize.base,
    color: Colors.lightText,
    fontFamily: Typography.fontFamily.regular,
  },
  signInLink: {
    fontSize: Typography.fontSize.base,
    color: Colors.lightText,
    fontFamily: Typography.fontFamily.bold,
    fontWeight: Typography.fontWeight.bold,
  },
});
