"use client";

import type { ComponentConfig, DividerProps } from '@/types/builder';
import { useProps } from '@/hooks/useComponentProps';
import { applyComponentStyle, dividerStyleClasses } from '@/lib/builder/styles';

export interface BaseDividerProps {
  component: ComponentConfig;
  isSelected?: boolean;
  onSelect?: (e: React.MouseEvent) => void;
  isEditorMode?: boolean;
}

export function BaseDivider({ component }: BaseDividerProps) {
  const props = useProps<DividerProps>(component);
  const { style } = component;
  const { style: dividerStyle, color = 'border-gray-300' } = props;

  return (
    <div className={applyComponentStyle(style)}>
      <hr className={`border-t-2 ${dividerStyleClasses[dividerStyle]} ${color}`} />
    </div>
  );
}

BaseDivider.displayName = 'BaseDivider';
