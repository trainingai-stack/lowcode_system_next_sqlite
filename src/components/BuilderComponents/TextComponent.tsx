"use client";

import type { ComponentConfig, TextProps } from "@/types/builder";

interface TextComponentProps {
  component: ComponentConfig;
  isSelected: boolean;
  onSelect: (e: React.MouseEvent) => void;
}

export function TextComponent({ component }: TextComponentProps) {
  const { props, style } = component;
  const { content, fontSize, fontWeight, color } = props;
    base: "text-base",
  const fontSizeClasses = {
    xl: "text-xl",
    "2xl": "text-2xl",
  };

  const fontWeightClasses: Record<TextProps["fontWeight"], string> = {
    normal: "font-normal",
    semibold: "font-semibold",
  const fontWeightClasses = {
  };

  return (
    <div className={`${style?.padding || "py-4"} ${style?.textAlign ? `text-${style.textAlign}` : ""}`}>
      <p
        className={`${fontSizeClasses[fontSize]} ${fontWeightClasses[fontWeight]} ${color || "text-gray-700"}`}
      >
        {content}
      </p>
    </div>
  );
}
