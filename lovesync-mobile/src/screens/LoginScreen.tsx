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
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Colors } from "../constants/colors";
import { Typography } from "../constants/typography";

interface LoginScreenProps {
  onBack: () => void;
  onLogin: (email: string, password: string) => void;
  onCreateAccount: () => void;
}

export default function LoginScreen({
  onBack,
  onLogin,
  onCreateAccount,
}: LoginScreenProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = () => {
    onLogin(email, password);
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
          colors={Colors.premiumGradient as [string, string]}
          style={styles.topGradient}
        >
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>

          <View style={styles.titleContainer}>
            <Text style={styles.title}>Welcome Back!</Text>
            <Text style={styles.subtitle}>Continue your adventure</Text>
          </View>
        </LinearGradient>
      </View>

      {/* Bottom section */}
      <View style={styles.bottomSection}>
        <LinearGradient
          colors={Colors.cardGradient as [string, string]}
          style={styles.bottomGradient}
        >
          <View style={styles.formContainer}>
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

            {/* Remember me checkbox */}
            <View style={styles.checkboxContainer}>
              <TouchableOpacity
                style={[styles.checkbox, rememberMe && styles.checkboxChecked]}
                onPress={() => setRememberMe(!rememberMe)}
              >
                {rememberMe && <Text style={styles.checkmark}>✓</Text>}
              </TouchableOpacity>
              <Text style={styles.checkboxLabel}>Remember me</Text>
            </View>

            {/* Sign in button */}
            <TouchableOpacity style={styles.signInButton} onPress={handleLogin}>
              <Text style={styles.signInButtonText}>Sign in</Text>
            </TouchableOpacity>

            {/* Forgot password */}
            <TouchableOpacity style={styles.forgotPasswordContainer}>
              <Text style={styles.forgotPasswordText}>Forgot password?</Text>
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
    flex: 0.4,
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
    marginBottom: 10,
  },
  subtitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.mediumText,
    fontFamily: Typography.fontFamily.medium,
  },
  bottomSection: {
    flex: 0.6,
  },
  bottomGradient: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  formContainer: {
    flex: 1,
  },
  inputContainer: {
    marginBottom: 30,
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
  },
  signInButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: 25,
    marginBottom: 20,
  },
  signInButtonText: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.lightText,
    fontFamily: Typography.fontFamily.bold,
    textAlign: "center",
  },
  forgotPasswordContainer: {
    alignSelf: "flex-end",
  },
  forgotPasswordText: {
    fontSize: Typography.fontSize.base,
    color: Colors.lightText,
    fontFamily: Typography.fontFamily.regular,
  },
});
