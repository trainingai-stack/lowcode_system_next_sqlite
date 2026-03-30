"use client";

import type { ComponentConfig, DividerProps } from "@/types/builder";
import { useComponentProps } from "@/hooks/useComponentProps";
import { dividerStyleClasses } from "@/lib/styles/componentStyles";

interface DividerComponentProps {
  component: ComponentConfig;
}

export function DividerComponent({ component }: DividerComponentProps) {
  const { props, style } = useComponentProps<DividerProps>(component);
  const { style: dividerStyle, color } = props;

  const styleClass = dividerStyleClasses[dividerStyle] || dividerStyleClasses.solid;
  const colorClass = color || "border-gray-300";

  return (
    <div className={`${style?.margin || "my-8"}`}>
      <hr className={`border-t-2 ${styleClass} ${colorClass}`} />
    </div>
  );
}

export default DividerComponent;
