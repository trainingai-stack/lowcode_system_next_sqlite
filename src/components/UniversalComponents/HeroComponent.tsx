"use client";

import type { ComponentConfig, HeroProps } from "@/types/builder";
import { useComponentProps } from "@/hooks/useComponentProps";

interface HeroComponentProps {
  component: ComponentConfig;
}

export function HeroComponent({ component }: HeroComponentProps) {
  const { props, style } = useComponentProps<HeroProps>(component);
  const { title, subtitle, backgroundImage, ctaText, ctaLink } = props;

  const backgroundStyle = backgroundImage
    ? { backgroundImage: `url(${backgroundImage})`, backgroundSize: "cover", backgroundPosition: "center" }
    : {};

  return (
    <div
      className={`${style?.padding || "py-20"} ${style?.backgroundColor || "bg-gradient-to-r from-blue-500 to-purple-600"} text-white`}
      style={backgroundStyle}
    >
      <div className="mx-auto max-w-4xl px-4 text-center">
        <h1 className="text-4xl font-bold">{title}</h1>
        {subtitle && <p className="mt-4 text-xl opacity-90">{subtitle}</p>}
        {ctaText && (
          <a
            href={ctaLink || "#"}
            className="mt-8 inline-block rounded-lg bg-white px-8 py-3 font-semibold text-blue-600 hover:bg-gray-100 transition-colors"
          >
            {ctaText}
          </a>
        )}
      </div>
    </div>
  );
}

export default HeroComponent;
