"use client";

import type { ComponentConfig } from "@/types/builder";
import { useComponentProps } from "@/hooks/useComponentProps";
import type { SectionProps } from "@/lib/builder/componentSchemas";

interface SectionUIProps {
  component: ComponentConfig;
}

export function SectionUI({ component }: SectionUIProps) {
  const { props, style, classes } = useComponentProps<"section">(component);
  const { title, backgroundColor } = props as SectionProps;

  return (
    <div className={`${style?.padding || classes.padding} ${backgroundColor || "bg-gray-50"}`}>
      <div className="mx-auto max-w-4xl">
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        <div className="mt-4 text-gray-600">
          <p>区域内容将在此显示</p>
        </div>
      </div>
    </div>
  );
}
