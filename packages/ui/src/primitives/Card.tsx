import React from "react";
import { View, StyleSheet, ViewProps, ViewStyle } from "react-native";

export type CardProps = ViewProps & {
  elevated?: boolean;
  padding?: number;
  style?: ViewStyle;
};

export function Card({
  children,
  elevated = true,
  padding = 16,
  style,
  ...rest
}: CardProps) {
  return (
    <View
      {...rest}
      style={[styles.base, elevated && styles.shadow, { padding }, style]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 16,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  shadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
});
