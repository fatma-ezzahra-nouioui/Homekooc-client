import React from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TextInputProps,
  TouchableOpacity,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { scale, verticalScale } from "react-native-size-matters";
import { Colors } from "@/constants/Colors";

interface AppInputProps extends TextInputProps {
  secure?: boolean;
  toggleSecure?: () => void;
  wrapperStyle?: object;
  containerStyle?: object;
  leftIcon?: React.ReactNode;
}

export default function AuthInput({
  secure,
  toggleSecure,
  wrapperStyle,
  containerStyle,
  leftIcon,
  ...props
}: AppInputProps) {
  return (
    <View style={[styles.inputContainer, containerStyle]}>
      <View style={[styles.inputWrapper, wrapperStyle]}>
        {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}

        <TextInput
          {...props}
          style={styles.input}
          placeholderTextColor="#b0b0b0"
          secureTextEntry={secure}
        />

        {toggleSecure && (
          <TouchableOpacity onPress={toggleSecure} style={styles.eyeIcon}>
            <Ionicons
              name={secure ? "eye-off-outline" : "eye-outline"}
              size={20}
              color="#b0b0b0"
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    marginBottom: verticalScale(18),
  },
  inputWrapper: {
    borderWidth: 1,
    borderColor: Colors.default.backgroundColor,
    borderRadius: 12,
    paddingHorizontal: scale(14),
    paddingVertical: Platform.OS === "ios" ? scale(12) : scale(4),
    backgroundColor: "#ffffff",
    flexDirection: "row",
    alignItems: "center",
  },
  input: {
    flex: 1,
    fontSize: scale(12),
    color: "#333333",
    fontFamily: "PlusJakartaSans_500Medium",
  },
  eyeIcon: {
    marginLeft: scale(8),
  },
  leftIcon: {
    marginRight: scale(8),
  },
});
