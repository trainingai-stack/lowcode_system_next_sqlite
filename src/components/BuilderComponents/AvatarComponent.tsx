"use client";

import type { ComponentConfig } from "@/types/builder";
import { AvatarUI } from "@/components/UnifiedComponents";
import { withBuilderInteraction } from "@/components/UnifiedComponents";

interface AvatarComponentProps {
  component: ComponentConfig;
  isSelected: boolean;
  onSelect: (e: React.MouseEvent) => void;
}

const AvatarComponent = withBuilderInteraction(AvatarUI);

export { AvatarComponent, AvatarUI };
