import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
  Image,
} from "react-native";
import InternationalPhoneNumber, {
  ICountry,
} from "react-native-international-phone-number";
import { LinearGradient } from "expo-linear-gradient";
import { scale, verticalScale } from "react-native-size-matters";
import { DarkLogo } from "@/components/SvgExport";
import { Colors } from "@/constants/Colors";
import AuthInput from "@/components/Inputs/AuthInput";
import { Ionicons } from "@expo/vector-icons";
import SignInButton from "@/components/Buttons/PrimaryButton";
import { useRouter } from "expo-router";
import { useForm, Controller } from "react-hook-form";

export default function LoginScreen() {
  const [password, setPassword] = useState("");
  const [secure, setSecure] = useState(true);
  const router = useRouter();
  const [selectedCountry, setSelectedCountry] = useState<ICountry | null>(null);
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      password: "",
      mobileNumber: "",
    },
  });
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
            <View style={styles.card}>
              <View style={styles.logoContainer}>
                <DarkLogo />
              </View>

              <Controller
                name="mobileNumber"
                control={control}
                rules={{ required: "Mobile number is required" }}
                render={({ field: { value } }) => (
                  <>
                    <InternationalPhoneNumber
                      value={value}
                      defaultCountry="GB"
                      placeholder={" Enter your Number"}
                      onChangePhoneNumber={(number) =>
                        setValue("mobileNumber", number)
                      }
                      selectedCountry={selectedCountry}
                      selectionColor="black"
                      onChangeSelectedCountry={setSelectedCountry}
                      phoneInputStyles={{
                        container: {
                          borderWidth: 1,
                          borderColor: Colors.default.backgroundColor,
                          borderRadius: 12,
                          paddingHorizontal: scale(14),
                          paddingVertical:
                            Platform.OS === "ios" ? scale(8) : scale(4),
                          backgroundColor: "#ffffff",
                          flexDirection: "row",
                          alignItems: "center",
                          marginBottom: verticalScale(18),
                        },
                        flag: { opacity: 0 },
                        flagContainer: {
                          backgroundColor: "white",
                          marginRight: 20,
                        },
                        callingCode: {
                          marginLeft: -80,
                          color: Colors.default.secondaryText,
                          fontWeight: "light",
                        },
                        input: {
                          color: "black",
                        },
                        caret: {
                          color: Colors.default.secondaryText,
                          fontSize: 10,
                        },
                      }}
                    />
                  </>
                )}
              />
              <Controller
                name="password"
                control={control}
                rules={{ required: "Password is required" }}
                render={({ field: { onChange, value } }) => (
                  <>
                    <AuthInput
                      placeholder="Password *"
                      secure={secure}
                      toggleSecure={() => setSecure((prev) => !prev)}
                      value={password}
                      onChangeText={setPassword}
                      leftIcon={
                        <Ionicons
                          name="lock-closed"
                          size={18}
                          color={Colors.default.backgroundColor}
                        />
                      }
                    />
                  </>
                )}
              />
              <View style={styles.rowBetween}>
                <TouchableOpacity></TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    router.push("/screens/auth/ForgotPassword");
                  }}
                >
                  <Text style={styles.forgotText}>Forgot password?</Text>
                </TouchableOpacity>
              </View>
              <SignInButton onPress={() => {}} />

              <View style={styles.orContainer}>
                <View style={styles.orLine} />
                <Text style={styles.orText}>or</Text>
                <View style={styles.orLine} />
              </View>

              <View style={styles.faceIdRow}>
                <Image
                  source={require("@/assets/images/Icons/faceId.png")}
                  style={{
                    width: scale(50),
                    height: scale(50),
                    backgroundColor: "#f9f9f9ff",
                    borderRadius: 5,
                  }}
                />
              </View>

              <TouchableOpacity style={styles.googleButton}>
                <Image
                  source={require("@/assets/images/Icons/Logo-google.png")}
                  style={{ width: 20, height: 20 }}
                />
                <Text style={styles.googleText}>Continue with Google</Text>
              </TouchableOpacity>

              <View style={styles.signupRow}>
                <Text style={styles.signInSmall}>Don’t have an account. </Text>
                <TouchableOpacity
                  onPress={() => {
                    router.push("/screens/auth/SignUp");
                  }}
                >
                  <Text style={styles.signUpText}>Sign Up Here</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={styles.guestContainer}
                onPress={() => {
                  router.push("/(tabs)");
                }}
              >
                <Text style={styles.guestText}>Continue as </Text>
                <Text style={[styles.guestText, styles.guestBold]}>Guest</Text>
              </TouchableOpacity>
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
    paddingVertical: scale(90),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 10,
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 28,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 22,
  },
  forgotText: {
    fontSize: scale(10),
    fontFamily: "PlusJakartaSans_500Medium",
    color: Colors.default.backgroundColor,
  },
  signInButton: {
    backgroundColor: Colors.default.backgroundColor,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    marginBottom: 18,
  },
  signInText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#ffffff",
  },
  orContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#f0f0f0",
  },
  orText: {
    marginHorizontal: 8,
    fontSize: 12,
    color: "#b0b0b0",
  },
  faceIdRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 16,
  },
  signInSmall: {
    fontSize: 12,
    color: Colors.default.secondaryText,
  },
  otpText: {
    fontSize: 12,
    color: Colors.default.backgroundColor,
    textDecorationLine: "underline",
  },
  googleButton: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#eeeeee",
    paddingVertical: 10,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    backgroundColor: "#f5f4f4ff",
  },
  googleText: {
    fontSize: 14,
    color: "#40444bff",
    marginLeft: 8,
  },
  signupRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 12,
  },
  signUpText: {
    fontSize: 12,
    color: Colors.default.backgroundColor,
    textDecorationLine: "underline",
  },
  guestContainer: {
    flexDirection: "row",
    justifyContent: "center",
  },
  guestText: {
    fontSize: 12,
    color: Colors.default.secondaryText,
  },
  guestBold: {
    fontWeight: "600",
  },
});
