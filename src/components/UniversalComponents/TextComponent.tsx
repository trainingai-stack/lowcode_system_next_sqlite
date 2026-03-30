"use client";

import type { ComponentConfig, TextProps } from "@/types/builder";
import { useComponentProps } from "@/hooks/useComponentProps";
import {
  textFontSizeClasses,
  textFontWeightClasses,
  getTextAlignClass,
} from "@/lib/styles/componentStyles";

interface TextComponentProps {
  component: ComponentConfig;
}

export function TextComponent({ component }: TextComponentProps) {
  const { props, style } = useComponentProps<TextProps>(component);
  const { content, fontSize, fontWeight, color } = props;

  const sizeClass = textFontSizeClasses[fontSize] || textFontSizeClasses.base;
  const weightClass = textFontWeightClasses[fontWeight] || textFontWeightClasses.normal;
  const alignClass = getTextAlignClass(style?.textAlign);
  const colorClass = color || "text-gray-700";

  return (
    <div className={`${style?.padding || "py-4"} ${alignClass}`}>
      <p className={`${sizeClass} ${weightClass} ${colorClass}`}>{content}</p>
    </div>
  );
}

export default TextComponent;
