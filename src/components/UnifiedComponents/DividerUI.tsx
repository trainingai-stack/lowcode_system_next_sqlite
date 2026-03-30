"use client";

import type { ComponentConfig } from "@/types/builder";
import { useComponentProps } from "@/hooks/useComponentProps";
import type { DividerProps } from "@/lib/builder/componentSchemas";

interface DividerUIProps {
  component: ComponentConfig;
}

export function DividerUI({ component }: DividerUIProps) {
  const { props, style, classes } = useComponentProps<"divider">(component);
  const { color } = props as DividerProps;

  return (
    <div className={`${style?.margin || "my-8"}`}>
      <hr className={`border-t-2 ${classes.dividerStyle} ${color || "border-gray-300"}`} />
    </div>
  );
}
