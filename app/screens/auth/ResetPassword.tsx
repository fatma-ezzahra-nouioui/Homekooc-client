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
import { LinearGradient } from "expo-linear-gradient";
import { scale, verticalScale } from "react-native-size-matters";
import { Colors } from "@/constants/Colors";
import SignUpButton from "@/components/Buttons/PrimaryButton";
import { useRouter } from "expo-router";
import InternationalPhoneNumber, {
  ICountry,
} from "react-native-international-phone-number";
import { Controller, useForm } from "react-hook-form";
import { Ionicons } from "@expo/vector-icons";
import AuthInput from "@/components/Inputs/AuthInput";

export default function ResetPasswordScreen() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmpassword, setConfirmPassword] = useState("");
  const [secure, setSecure] = useState(true);
  const [confirmsecure, setConfirmSecure] = useState(true);

  const [selectedCountry, setSelectedCountry] = useState<ICountry | null>(null);
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      password: "",
      confirmPassword: "",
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
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={26} color="black" />
            </TouchableOpacity>
            <View style={styles.card}>
              <View style={styles.forgetRow}>
                <Text style={styles.forgetText}>Reset Password </Text>
              </View>
              <Text style={styles.guestText}>
                Please set a new password and confirm it
              </Text>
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
              <Controller
                name="confirmPassword"
                control={control}
                rules={{ required: "Confirm Password is required" }}
                render={({ field: { onChange, value } }) => (
                  <>
                    <AuthInput
                      placeholder="Confirm Password *"
                      secure={confirmsecure}
                      toggleSecure={() => setConfirmSecure((prev) => !prev)}
                      value={confirmpassword}
                      onChangeText={setConfirmPassword}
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
              <SignUpButton
                onPress={() => {
                  router.push("/screens/auth/Verification");
                }}
                title="Reset Password"
              />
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
    marginTop: verticalScale(10),
    marginBottom: verticalScale(40),
    fontFamily: "PlusJakartaSans_400Regular",
    lineHeight: scale(14),
    textAlign: "center",
    width: "100%",
  },
  backButton: {
    position: "absolute",
    top: verticalScale(50),
    left: scale(25),
    zIndex: 10,
    padding: scale(6),
  },
});
