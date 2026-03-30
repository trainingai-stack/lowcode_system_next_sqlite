"use client";

import type { ComponentConfig } from "@/types/builder";
import { ButtonUI } from "@/components/UnifiedComponents";
import { withBuilderInteraction } from "@/components/UnifiedComponents";

interface ButtonComponentProps {
  component: ComponentConfig;
  isSelected: boolean;
  onSelect: (e: React.MouseEvent) => void;
}

const ButtonComponent = withBuilderInteraction(ButtonUI);

export { ButtonComponent, ButtonUI };
