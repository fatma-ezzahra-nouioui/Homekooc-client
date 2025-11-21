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
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { scale, verticalScale } from "react-native-size-matters";
import { DarkLogo } from "@/components/SvgExport";
import { Colors } from "@/constants/Colors";
import AuthInput from "@/components/Inputs/AuthInput";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import SignUpButton from "@/components/Buttons/PrimaryButton";
import { useRouter } from "expo-router";
import InternationalPhoneNumber, {
  ICountry,
} from "react-native-international-phone-number";
import { Controller, useForm } from "react-hook-form";
export default function SignUpScreen() {
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [secure, setSecure] = useState(true);
  const [remember, setRemember] = useState(false);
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
      email: "",
      fullName: "",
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
                name="fullName"
                control={control}
                rules={{ required: "full Name is required" }}
                render={({ field: { onChange, value } }) => (
                  <>
                    <AuthInput
                      placeholder="Full Name"
                      value={emailOrPhone}
                      onChangeText={setEmailOrPhone}
                    />
                  </>
                )}
              />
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
                name="email"
                control={control}
                rules={{ required: "email is required" }}
                render={({ field: { onChange, value } }) => (
                  <>
                    <AuthInput
                      placeholder="Email"
                      value={emailOrPhone}
                      onChangeText={setEmailOrPhone}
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
                <TouchableOpacity
                  style={styles.termsRow}
                  onPress={() => setRemember((prev) => !prev)}
                  activeOpacity={0.7}
                >
                  <View
                    style={[
                      styles.checkbox,
                      remember && styles.checkboxChecked,
                    ]}
                  >
                    {remember && (
                      <MaterialIcons name="check" size={14} color="#ffffff" />
                    )}
                  </View>
                  <Text style={styles.termsText}>
                    I agree on{" "}
                    <Text
                      style={{
                        color: Colors.default.backgroundColor,
                        fontSize: scale(11),
                        fontFamily: "PlusJakartaSans_600SemiBold",
                      }}
                    >
                      terms and conditions
                    </Text>
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity />
              </View>
              <SignUpButton onPress={() => {}} title="Sign Up" />

              <View style={styles.signupRow}>
                <Text style={styles.signInSmall}>
                  Already have an account ?{" "}
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    router.push("/screens/auth/Login");
                  }}
                >
                  <Text style={styles.signUpText}>Sign In Here</Text>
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
  termsRow: { flexDirection: "row", alignItems: "center" },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#d3d3d3",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 6,
  },
  checkboxChecked: {
    backgroundColor: Colors.default.backgroundColor,
    borderColor: Colors.default.backgroundColor,
  },
  termsText: {
    fontSize: scale(11),
    color: Colors.default.secondaryText,
    fontFamily: "PlusJakartaSans_600SemiBold",
  },
  signInSmall: {
    fontSize: 12,
    color: Colors.default.secondaryText,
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
    fontSize: scale(10),
    color: Colors.default.secondaryText,
    fontFamily: "PlusJakartaSans_400Regular",
    lineHeight: scale(14),
  },
  guestBold: {
    fontSize: scale(11),
    fontFamily: "PlusJakartaSans_700Bold",
    lineHeight: scale(14),
  },
});
