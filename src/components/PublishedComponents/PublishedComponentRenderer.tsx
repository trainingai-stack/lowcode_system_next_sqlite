"use client";

import type { ComponentConfig } from "@/types/builder";
import { UnifiedComponentRenderer } from "@/components/UnifiedComponents";

interface PublishedComponentRendererProps {
  component: ComponentConfig;
}

export function PublishedComponentRenderer({ component }: PublishedComponentRendererProps) {
  return (
    <UnifiedComponentRenderer
      component={component}
      isSelected={false}
      onSelect={() => {}}
      isEditMode={false}
    />
  );
}
