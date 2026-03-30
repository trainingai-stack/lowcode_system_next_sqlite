"use client";

import type { ComponentConfig, SectionProps } from "@/types/builder";
import { useComponentProps } from "@/hooks/useComponentProps";
import { sectionPaddingClasses } from "@/lib/styles/componentStyles";

interface SectionComponentProps {
  component: ComponentConfig;
}

export function SectionComponent({ component }: SectionComponentProps) {
  const { props, style } = useComponentProps<SectionProps>(component);
  const { title, backgroundColor, padding } = props;

  const paddingClass = sectionPaddingClasses[padding] || sectionPaddingClasses.md;
  const bgClass = backgroundColor || "bg-gray-50";

  return (
    <div className={`${style?.padding || paddingClass} ${bgClass}`}>
      <div className="mx-auto max-w-4xl">
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        <div className="mt-4 text-gray-600">
          <p>区域内容将在此显示</p>
        </div>
      </div>
    </div>
  );
}

export default SectionComponent;
