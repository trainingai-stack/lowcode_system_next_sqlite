"use client";

import type { ComponentConfig } from "@/types/builder";
import { ContactUI } from "@/components/UnifiedComponents";
import { withBuilderInteraction } from "@/components/UnifiedComponents";

interface ContactComponentProps {
  component: ComponentConfig;
  isSelected: boolean;
  onSelect: (e: React.MouseEvent) => void;
}

const ContactComponent = withBuilderInteraction(ContactUI);

export { ContactComponent, ContactUI };
