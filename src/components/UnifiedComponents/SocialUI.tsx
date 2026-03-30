"use client";

import type { ComponentConfig } from "@/types/builder";
import { useComponentProps } from "@/hooks/useComponentProps";
import type { SocialProps } from "@/lib/builder/componentSchemas";

interface SocialUIProps {
  component: ComponentConfig;
}

export function SocialUI({ component }: SocialUIProps) {
  const { props, style, classes, platformIcons } = useComponentProps<"social">(component);
  const { links } = props as SocialProps;

  return (
    <div className={`${style?.padding || "py-8"} ${style?.textAlign === "center" ? "text-center" : ""}`}>
      <div className="flex gap-4 justify-center">
        {links?.map((link, idx: number) => (
          <a
            key={idx}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${classes.size} flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300 transition-colors`}
            title={link.platform}
          >
            {platformIcons[link.platform]}
          </a>
        ))}
      </div>
    </div>
  );
}
