"use client";

import type { ComponentConfig } from "@/types/builder";
import { useBuilderContext } from "@/components/Builder/BuilderProvider";
import { UnifiedComponentRenderer } from "@/components/UnifiedComponents";

interface ComponentRendererProps {
  component: ComponentConfig;
  isSelected: boolean;
  onSelect: (id: string) => void;
  index: number;
  totalCount: number;
}

export function ComponentRenderer({
  component,
  isSelected,
  onSelect,
  index,
  totalCount,
}: ComponentRendererProps) {
  const { moveComponentUp, moveComponentDown } = useBuilderContext();

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect(component.id);
  };

  const handleMoveUp = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (index > 0) {
      moveComponentUp(component.id);
    }
  };

  const handleMoveDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (index < totalCount - 1) {
      moveComponentDown(component.id);
    }
  };

  return (
    <UnifiedComponentRenderer
      component={component}
      isSelected={isSelected}
      onSelect={handleClick}
      index={index}
      totalCount={totalCount}
      onMoveUp={handleMoveUp}
      onMoveDown={handleMoveDown}
      isEditMode={true}
    />
  );
}
