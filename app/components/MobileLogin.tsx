import { MaterialIcons } from "@expo/vector-icons";
import { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

interface MobileLoginProps {
  onNext: (phoneNumber: string) => void;
}

export default function MobileLogin({ onNext }: MobileLoginProps) {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [error, setError] = useState("");

  const handleNext = () => {
    // Validate phone number (10 digits)
    const phoneRegex = /^[6-9]\d{9}$/;

    if (!phoneNumber.trim()) {
      setError("Please enter your mobile number");
      return;
    }

    if (!phoneRegex.test(phoneNumber)) {
      setError("Please enter a valid 10-digit mobile number");
      return;
    }

    setError("");
    onNext(phoneNumber);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.iconContainer}>
              <MaterialIcons name="phone" size={40} color="#0a7ea4" />
            </View>
            <Text style={styles.title}>Enter Your Mobile</Text>
            <Text style={styles.subtitle}>
              We'll send you an OTP to verify your number
            </Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            {/* Country Code + Phone Input */}
            <View style={styles.phoneInputContainer}>
              <View style={styles.countryCodeSection}>
                <Text style={styles.countryCode}>🇮🇳 +91</Text>
              </View>
              <TextInput
                style={styles.phoneInput}
                placeholder="Enter 10-digit number"
                placeholderTextColor="#999"
                keyboardType="phone-pad"
                value={phoneNumber}
                onChangeText={(text) => {
                  setPhoneNumber(text);
                  setError("");
                }}
                maxLength={10}
              />
            </View>

            {/* Error Message */}
            {error ? (
              <View style={styles.errorContainer}>
                <MaterialIcons name="error" size={16} color="#ff4444" />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            {/* Phone Number Format Hint */}
            <Text style={styles.hint}>
              Format: 10-digit mobile number starting with 6-9
            </Text>
          </View>

          {/* Button */}
          <TouchableOpacity
            style={[
              styles.button,
              phoneNumber.length === 10
                ? styles.buttonActive
                : styles.buttonInactive,
            ]}
            onPress={handleNext}
            disabled={phoneNumber.length !== 10}
          >
            <Text style={styles.buttonText}>Send OTP</Text>
            <MaterialIcons name="arrow-forward" size={20} color="#fff" />
          </TouchableOpacity>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              We respect your privacy. Your data is secure with us.
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: "space-between",
  },
  header: {
    alignItems: "center",
    marginTop: 40,
    marginBottom: 40,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#e6f4fe",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#000",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    lineHeight: 20,
  },
  form: {
    marginBottom: 24,
  },
  phoneInputContainer: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#ddd",
    overflow: "hidden",
    marginBottom: 16,
  },
  countryCodeSection: {
    paddingHorizontal: 16,
    justifyContent: "center",
    alignItems: "center",
    borderRightWidth: 1,
    borderRightColor: "#ddd",
  },
  countryCode: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
  },
  phoneInput: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: "#000",
  },
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffe6e6",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 12,
  },
  errorText: {
    color: "#ff4444",
    fontSize: 13,
    marginLeft: 8,
    flex: 1,
  },
  hint: {
    fontSize: 12,
    color: "#999",
    marginLeft: 4,
  },
  button: {
    flexDirection: "row",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
  buttonActive: {
    backgroundColor: "#0a7ea4",
  },
  buttonInactive: {
    backgroundColor: "#ccc",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
    marginRight: 8,
  },
  footer: {
    alignItems: "center",
  },
  footerText: {
    fontSize: 12,
    color: "#999",
    textAlign: "center",
    lineHeight: 18,
  },
});
