import React from "react";
import {
  TextInput,
  View,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from "react-native";

export type InputProps = {
  value: string;
  onChangeText?: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  style?: ViewStyle;
  inputStyle?: TextStyle;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  editable?: boolean;
  testID?: string;
};

export function Input({
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
  style,
  inputStyle,
  leftIcon,
  rightIcon,
  editable = true,
  testID,
}: InputProps) {
  return (
    <View style={[styles.container, style]}>
      {leftIcon}
      <TextInput
        testID={testID}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry}
        editable={editable}
        style={[styles.input, inputStyle]}
        placeholderTextColor="#9ca3af"
      />
      {rightIcon}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 44,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    backgroundColor: "#ffffff",
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#111827",
    paddingVertical: 10,
  },
});
