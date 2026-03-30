"use client";

import type { ComponentConfig } from "@/types/builder";
import { useComponentProps } from "@/hooks/useComponentProps";
import type { TextProps } from "@/lib/builder/componentSchemas";

interface TextUIProps {
  component: ComponentConfig;
}

export function TextUI({ component }: TextUIProps) {
  const { props, style, classes } = useComponentProps<"text">(component);
  const { content, color } = props as TextProps;

  return (
    <div className={`${style?.padding || "py-4"} ${classes.textAlign || ""}`}>
      <p
        className={`${classes.fontSize} ${classes.fontWeight} ${color || "text-gray-700"}`}
      >
        {content}
      </p>
    </div>
  );
}
