"use client";

import type { ComponentConfig } from "@/types/builder";
import { SectionUI } from "@/components/UnifiedComponents";
import { withBuilderInteraction } from "@/components/UnifiedComponents";

interface SectionComponentProps {
  component: ComponentConfig;
  isSelected: boolean;
  onSelect: (e: React.MouseEvent) => void;
}

const SectionComponent = withBuilderInteraction(SectionUI);

export { SectionComponent, SectionUI };
