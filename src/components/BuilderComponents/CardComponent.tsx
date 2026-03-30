"use client";

import type { ComponentConfig } from "@/types/builder";
import { CardUI } from "@/components/UnifiedComponents";
import { withBuilderInteraction } from "@/components/UnifiedComponents";

interface CardComponentProps {
  component: ComponentConfig;
  isSelected: boolean;
  onSelect: (e: React.MouseEvent) => void;
}

const CardComponent = withBuilderInteraction(CardUI);

export { CardComponent, CardUI };
