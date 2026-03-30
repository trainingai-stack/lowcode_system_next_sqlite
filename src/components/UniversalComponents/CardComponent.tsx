"use client";

import type { ComponentConfig, CardProps } from "@/types/builder";
import { useComponentProps } from "@/hooks/useComponentProps";

interface CardComponentProps {
  component: ComponentConfig;
}

export function CardComponent({ component }: CardComponentProps) {
  const { props, style } = useComponentProps<CardProps>(component);
  const { title, description, image, link } = props;

  const cardContent = (
    <div
      className={`${style?.padding || "p-4"} rounded-lg border border-gray-200 bg-white hover:shadow-lg transition-shadow duration-300`}
    >
      {image && (
        <img
          src={image}
          alt={title}
          className="mb-4 h-48 w-full rounded-lg object-cover"
        />
      )}
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 text-gray-600">{description}</p>
    </div>
  );

  return (
    <div className={`${style?.padding || "p-4"}`}>
      {link ? (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
        >
          {cardContent}
        </a>
      ) : (
        cardContent
      )}
    </div>
  );
}

export default CardComponent;
