import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { scale, verticalScale } from "react-native-size-matters";
import { Colors } from "@/constants/Colors";
import SignUpButton from "@/components/Buttons/PrimaryButton";
import { OtpInput } from "react-native-otp-entry";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function VerificationScreen() {
  const router = useRouter();
  return (
    <LinearGradient
      colors={[Colors.default.backgroundColor, "#ff7b6b"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.gradient}
    >
      <StatusBar barStyle="light-content" />
      <View style={styles.safe}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
          >
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={26} color="black" />
            </TouchableOpacity>

            <View style={styles.card}>
              <View style={styles.forgetRow}>
                <Text style={styles.forgetText}>OTP Verification </Text>
              </View>

              <Text style={styles.guestText}>
                {" "}
                We have sent an OTP to your phone number{" "}
              </Text>
              <OtpInput
                numberOfDigits={4}
                onTextChange={(text) => console.log("OTP:", text)}
                focusColor={Colors.default.backgroundColor}
                theme={{
                  pinCodeContainerStyle: styles.otpCircle,
                  pinCodeTextStyle: styles.otpText,
                }}
              />

              <View style={styles.resendRow}>
                <Text style={styles.resendText}>
                  If you didn't receive a code,{" "}
                </Text>
                <Text style={styles.resendLink}>Resend</Text>
              </View>

              <SignUpButton onPress={() => {router.push('/screens/auth/ResetPassword')}} title="Continue" />
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safe: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: scale(10),
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 32,
    paddingHorizontal: scale(24),
    marginTop: scale(10),
    paddingVertical: scale(200),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 10,
  },
  forgetText: {
    fontSize: scale(20),
    color: "black",
    fontFamily: "PlusJakartaSans_700Bold",
  },
  forgetRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 12,
  },
  guestContainer: {
    flexDirection: "row",
    justifyContent: "center",
  },
  guestText: {
    fontSize: scale(15),
    color: Colors.default.secondaryText,
    marginBottom: verticalScale(50),
    fontFamily: "PlusJakartaSans_400Regular",
    lineHeight: scale(14),
    textAlign: "center",
    width: "100%",
  },
  otpCircle: {
    width: scale(55),
    height: scale(55),
    borderRadius: scale(30),
    borderWidth: 1.5,
    borderColor: Colors.default.backgroundColor,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFF",
    marginHorizontal: scale(6),
  },

  otpText: {
    fontSize: scale(20),
    color: "#000",
    fontFamily: "PlusJakartaSans_700Bold",
  },

  resendRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: verticalScale(10),
    marginBottom: verticalScale(40),
  },

  resendText: {
    fontSize: scale(14),
    color: Colors.default.secondaryText,
    fontFamily: "PlusJakartaSans_400Regular",
  },

  resendLink: {
    fontSize: scale(14),
    color: Colors.default.backgroundColor,
    fontFamily: "PlusJakartaSans_700Bold",
  },
  backButton: {
    position: "absolute",
    top: verticalScale(50),
    left: scale(25),
    zIndex: 10,
    padding: scale(6),
  },
});
