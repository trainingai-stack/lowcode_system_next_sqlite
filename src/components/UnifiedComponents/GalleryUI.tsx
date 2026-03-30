"use client";

import type { ComponentConfig } from "@/types/builder";
import { useComponentProps } from "@/hooks/useComponentProps";
import type { GalleryProps } from "@/lib/builder/componentSchemas";

interface GalleryUIProps {
  component: ComponentConfig;
}

export function GalleryUI({ component }: GalleryUIProps) {
  const { props, style, classes } = useComponentProps<"gallery">(component);
  const { images } = props as GalleryProps;

  return (
    <div className={`${style?.padding || "py-8"}`}>
      <div className={`grid ${classes.gridColumns} gap-4`}>
        {images?.map((image, idx: number) => (
          <div key={idx} className="overflow-hidden rounded-lg">
            <img
              src={image.url}
              alt={image.title || `图片 ${idx + 1}`}
              className="h-48 w-full object-cover hover:scale-105 transition-transform"
            />
            {image.title && (
              <p className="mt-2 text-center text-sm font-medium">{image.title}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
