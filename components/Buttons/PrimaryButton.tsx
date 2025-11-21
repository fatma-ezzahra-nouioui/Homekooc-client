//Sign In Red Button 
import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { Colors } from "@/constants/Colors";

type Props = {
  title?: string;
  onPress?: () => void;
};

export default function SignInButton({ title = "Sign In", onPress }: Props) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.default.backgroundColor,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    marginBottom: 18,
  },
  text: {
    fontSize: 16,
    fontWeight: "600",
    color: "#ffffff",
  },
});
