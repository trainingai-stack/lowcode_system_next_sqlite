"use client";

import type { ComponentConfig, GalleryProps } from '@/types/builder';
import { useProps } from '@/hooks/useComponentProps';
import { applyComponentStyle, getGridColsClass } from '@/lib/builder/styles';

export interface BaseGalleryProps {
  component: ComponentConfig;
  isSelected?: boolean;
  onSelect?: (e: React.MouseEvent) => void;
  isEditorMode?: boolean;
}

export function BaseGallery({ component }: BaseGalleryProps) {
  const props = useProps<GalleryProps>(component);
  const { style } = component;
  const { images = [], columns = 3 } = props;

  return (
    <div className={applyComponentStyle(style)}>
      <div className={`grid ${getGridColsClass(columns)} gap-4`}>
        {images.map((image, index) => (
          <div key={index} className="relative overflow-hidden rounded-lg">
            <img
              src={image.url}
              alt={image.title || `Image ${index + 1}`}
              className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
            />
            {image.title && (
              <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white p-2 text-sm">
                {image.title}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

BaseGallery.displayName = 'BaseGallery';
