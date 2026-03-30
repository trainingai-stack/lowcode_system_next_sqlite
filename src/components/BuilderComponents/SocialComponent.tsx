"use client";

import type { ComponentConfig } from "@/types/builder";
import { SocialUI } from "@/components/UnifiedComponents";
import { withBuilderInteraction } from "@/components/UnifiedComponents";

interface SocialComponentProps {
  component: ComponentConfig;
  isSelected: boolean;
  onSelect: (e: React.MouseEvent) => void;
}

const SocialComponent = withBuilderInteraction(SocialUI);

export { SocialComponent, SocialUI };
