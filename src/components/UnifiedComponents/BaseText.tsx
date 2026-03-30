"use client";

import type { ComponentConfig, TextProps } from '@/types/builder';
import { useProps } from '@/hooks/useComponentProps';
import { applyComponentStyle, fontSizeClasses, fontWeightClasses } from '@/lib/builder/styles';

export interface BaseTextProps {
  component: ComponentConfig;
  isSelected?: boolean;
  onSelect?: (e: React.MouseEvent) => void;
  isEditorMode?: boolean;
}

export function BaseText({ component }: BaseTextProps) {
  const props = useProps<TextProps>(component);
  const { style } = component;
  const { content, fontSize, fontWeight, color } = props;

  return (
    <div className={applyComponentStyle(style)}>
      <p
        className={`${fontSizeClasses[fontSize]} ${fontWeightClasses[fontWeight]} ${color || 'text-gray-700'}`}
      >
        {content}
      </p>
    </div>
  );
}

BaseText.displayName = 'BaseText';
