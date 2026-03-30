"use client";

import type { ComponentConfig, SocialProps } from "@/types/builder";
import { useComponentProps } from "@/hooks/useComponentProps";
import {
  socialSizeClasses,
  socialPlatformIcons,
  getTextAlignClass,
} from "@/lib/styles/componentStyles";

interface SocialComponentProps {
  component: ComponentConfig;
}

export function SocialComponent({ component }: SocialComponentProps) {
  const { props, style } = useComponentProps<SocialProps>(component);
  const { links, size } = props;

  const sizeClass = socialSizeClasses[size] || socialSizeClasses.md;
  const alignClass = getTextAlignClass(style?.textAlign);

  // 过滤掉没有 URL 的链接
  const validLinks = links?.filter((link) => link.url) || [];

  return (
    <div className={`${style?.padding || "py-8"} ${alignClass}`}>
      <div className="flex gap-4 justify-center">
        {validLinks.map((link, idx) => (
          <a
            key={idx}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${sizeClass} flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300 transition-colors text-gray-700`}
            title={link.platform}
          >
            {socialPlatformIcons[link.platform] || "🔗"}
          </a>
        ))}
      </div>
    </div>
  );
}

export default SocialComponent;
