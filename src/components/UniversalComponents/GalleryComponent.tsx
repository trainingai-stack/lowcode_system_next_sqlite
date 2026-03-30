"use client";

import type { ComponentConfig, GalleryProps } from "@/types/builder";
import { useComponentProps } from "@/hooks/useComponentProps";
import { galleryGridClasses } from "@/lib/styles/componentStyles";

interface GalleryComponentProps {
  component: ComponentConfig;
}

export function GalleryComponent({ component }: GalleryComponentProps) {
  const { props, style } = useComponentProps<GalleryProps>(component);
  const { images, columns } = props;

  const gridClass = galleryGridClasses[columns] || galleryGridClasses[3];

  // 过滤掉没有 URL 的图片
  const validImages = images?.filter((img) => img.url) || [];

  return (
    <div className={`${style?.padding || "py-8"}`}>
      <div className={`grid ${gridClass} gap-4`}>
        {validImages.map((image, idx) => (
          <div key={idx} className="overflow-hidden rounded-lg">
            <img
              src={image.url}
              alt={image.title || `图片 ${idx + 1}`}
              className="h-48 w-full object-cover hover:scale-105 transition-transform duration-300"
            />
            {image.title && (
              <p className="mt-2 text-center text-sm font-medium text-gray-700">
                {image.title}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default GalleryComponent;
