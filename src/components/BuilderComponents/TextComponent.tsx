"use client";

import type { ComponentConfig } from "@/types/builder";
import { TextUI } from "@/components/UnifiedComponents";
import { withBuilderInteraction } from "@/components/UnifiedComponents";

interface TextComponentProps {
  component: ComponentConfig;
  isSelected: boolean;
  onSelect: (e: React.MouseEvent) => void;
}

const TextComponent = withBuilderInteraction(TextUI);

export { TextComponent, TextUI };
