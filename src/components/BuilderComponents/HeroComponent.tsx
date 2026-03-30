"use client";

import type { ComponentConfig } from "@/types/builder";
import { HeroUI } from "@/components/UnifiedComponents";
import { withBuilderInteraction } from "@/components/UnifiedComponents";

interface HeroComponentProps {
  component: ComponentConfig;
  isSelected: boolean;
  onSelect: (e: React.MouseEvent) => void;
}

const HeroComponent = withBuilderInteraction(HeroUI);

export { HeroComponent, HeroUI };
