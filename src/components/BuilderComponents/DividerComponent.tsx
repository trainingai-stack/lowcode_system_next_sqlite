"use client";

import type { ComponentConfig } from "@/types/builder";
import { DividerUI } from "@/components/UnifiedComponents";
import { withBuilderInteraction } from "@/components/UnifiedComponents";

interface DividerComponentProps {
  component: ComponentConfig;
  isSelected: boolean;
  onSelect: (e: React.MouseEvent) => void;
}

const DividerComponent = withBuilderInteraction(DividerUI);

export { DividerComponent, DividerUI };
