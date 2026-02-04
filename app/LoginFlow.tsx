import { useState } from "react";
import { StyleSheet, View } from "react-native";
import MobileLogin from "./components/MobileLogin";
import OTPVerification from "./components/OTPVerification";
import { useAuth } from "./context/AuthContext";

export default function LoginFlow() {
  const [step, setStep] = useState<"mobile" | "otp">("mobile");
  const [phoneNumber, setPhoneNumber] = useState("");
  const { login } = useAuth();

  const handleMobileNext = (phone: string) => {
    setPhoneNumber(phone);
    setStep("otp");
  };

  const handleOtpVerified = () => {
    login(phoneNumber);
  };

  const handleBack = () => {
    setStep("mobile");
    setPhoneNumber("");
  };

  return (
    <View style={styles.container}>
      {step === "mobile" ? (
        <MobileLogin onNext={handleMobileNext} />
      ) : (
        <OTPVerification
          phoneNumber={phoneNumber}
          onVerified={handleOtpVerified}
          onBack={handleBack}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
