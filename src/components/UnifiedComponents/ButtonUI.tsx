"use client";

import type { ComponentConfig } from "@/types/builder";
import { useComponentProps } from "@/hooks/useComponentProps";
import Button from "@/components/shadcnui/button";
import type { ButtonProps } from "@/lib/builder/componentSchemas";

interface ButtonUIProps {
  component: ComponentConfig;
}

const buttonSizeMap: Record<string, "default" | "sm" | "lg"> = {
  sm: "sm",
  md: "default",
  lg: "lg",
};

export function ButtonUI({ component }: ButtonUIProps) {
  const { props, style } = useComponentProps<"button">(component);
  const { text, variant, size } = props as ButtonProps;

  const mappedSize = buttonSizeMap[size] || "default";

  return (
    <div className={`${style?.padding || "py-4"} ${style?.textAlign === "center" ? "text-center" : ""}`}>
      <Button variant={variant} size={mappedSize}>
        {text}
      </Button>
    </div>
  );
}
