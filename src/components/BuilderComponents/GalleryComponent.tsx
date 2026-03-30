"use client";

import type { ComponentConfig } from "@/types/builder";
import { GalleryUI } from "@/components/UnifiedComponents";
import { withBuilderInteraction } from "@/components/UnifiedComponents";

interface GalleryComponentProps {
  component: ComponentConfig;
  isSelected: boolean;
  onSelect: (e: React.MouseEvent) => void;
}

const GalleryComponent = withBuilderInteraction(GalleryUI);

export { GalleryComponent, GalleryUI };
