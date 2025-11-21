import { Button } from "react-native-paper";
import {
  StyleSheet,
  View,
  Image,
  ImageSourcePropType,
  Text,
  ActivityIndicator,
} from "react-native";
import { Colors } from "@/constants/Colors";
import { scale } from "react-native-size-matters";

type CustomButtonProps = {
  onPress: () => void;
  title: string | React.ReactNode; 
  mode?: "contained" | "outlined";
  style?: object;
  labelStyle?: object;
  marginTop?: number;
  loading?: boolean;
  iconSource?: ImageSourcePropType;
  disabled?: boolean;
  isLoadingScreen?: boolean;
};

const CustomButton: React.FC<CustomButtonProps> = ({
  onPress,
  title,
  mode = "contained",
  style,
  labelStyle,
  marginTop = 0,
  loading,
  iconSource,
  disabled,
  isLoadingScreen,
}) => {
  return (
    <Button
      mode={mode}
      onPress={onPress}
      style={[
        styles.button,
        mode === "contained" ? styles.containedButton : styles.outlinedButton,
        { marginTop },
        style,
        (loading || disabled) && styles.disabledStyle,
      ]}
      labelStyle={[styles.buttonText, labelStyle]}
      contentStyle={styles.content}
      disabled={loading || disabled || isLoadingScreen}
    >
      <View style={styles.innerContent}>
        {iconSource && <Image source={iconSource} style={styles.icon} />}

        {isLoadingScreen ? (

          <ActivityIndicator color="white" />
        ) : typeof title === "string" ? (
          <Text
            style={[
              styles.buttonText,
              mode === "outlined" && styles.outlinedButtonText,
            ]}
          >
            {title}
          </Text>
        ) : (
          title
        )}
      </View>
    </Button>
  );
};

const styles = StyleSheet.create({
  disabledStyle: {
    opacity: 0.6,
  },

  button: {
    height: scale(44),
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: "center",
  },
  containedButton: {
    backgroundColor: Colors.default.backgroundColor,
  },
  outlinedButton: {
    backgroundColor: "white",
    borderColor: Colors.default.backgroundColor,
  },
  content: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  innerContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  buttonText: {
    fontSize: scale(16),
    textAlign: "center",
    fontFamily: "PlusJakartaSans_500Medium",
    color: "white",
  },
  outlinedButtonText: {
    color: Colors.default.backgroundColor,
  },
  icon: {
    width: 20,
    height: 20,
    marginRight: 8,
    resizeMode: "contain",
  },
});

export default CustomButton;
