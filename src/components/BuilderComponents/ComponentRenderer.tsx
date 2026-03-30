"use client";

/**
 * 已弃用：请使用 UnifiedComponentRenderer 替代
 * 此文件仅用于向后兼容
 */

import type { ComponentConfig } from '@/types/builder';
import { UnifiedComponentRenderer } from '@/components/UnifiedComponents';

interface ComponentRendererProps {
  component: ComponentConfig;
  isSelected: boolean;
  onSelect: (id: string) => void;
  index: number;
  totalCount: number;
}

export function ComponentRenderer({
  component, isSelected, onSelect, index, totalCount }: ComponentRendererProps) {
  return (
    <UnifiedComponentRenderer
      component={component}
      isEditorMode={true}
      isSelected={isSelected}
      onSelect={onSelect}
      index={index}
      totalCount={totalCount}
    />
  );
}
