import * as React from "react";
import {
  Text as RNText,
  TextProps as RNTextProps,
  StyleSheet,
} from "react-native";

type TextVariant = "title" | "subtitle" | "body" | "caption";

export type TextProps = RNTextProps & {
  variant?: TextVariant;
  weight?: "regular" | "semibold" | "bold";
};

const variantStyles: Record<
  TextVariant,
  React.ComponentProps<typeof RNText>["style"]
> = {
  title: { fontSize: 24, fontWeight: "700" },
  subtitle: { fontSize: 18, fontWeight: "600" },
  body: { fontSize: 16 },
  caption: { fontSize: 12, color: "#6b7280" },
};

export function Text({ variant = "body", weight, style, ...rest }: TextProps) {
  return (
    <RNText
      style={[
        styles.base,
        variantStyles[variant],
        weight && { fontWeight: mapWeight(weight) },
        style,
      ]}
      {...rest}
    />
  );
}

function mapWeight(
  weight: NonNullable<TextProps["weight"]>
): "400" | "600" | "700" {
  switch (weight) {
    case "regular":
      return "400";
    case "semibold":
      return "600";
    case "bold":
      return "700";
  }
}

const styles = StyleSheet.create({
  base: {
    color: "#111827",
  },
});
