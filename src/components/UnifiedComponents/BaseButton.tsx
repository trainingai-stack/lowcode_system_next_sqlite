"use client";

import type { ComponentConfig, ButtonProps } from '@/types/builder';
import { useProps } from '@/hooks/useComponentProps';
import { applyComponentStyle, buttonVariantClasses, buttonSizeClasses } from '@/lib/builder/styles';
import Button from '@/components/shadcnui/button';

export interface BaseButtonProps {
  component: ComponentConfig;
  isSelected?: boolean;
  onSelect?: (e: React.MouseEvent) => void;
  isEditorMode?: boolean;
}

export function BaseButton({ component }: BaseButtonProps) {
  const props = useProps<ButtonProps>(component);
  const { style } = component;
  const { text, variant, size, link } = props;

  const buttonContent = (
    <Button variant={variant} className={buttonSizeClasses[size]}>
      {text}
    </Button>
  );

  return (
    <div className={applyComponentStyle(style)}>
      {link ? (
        <a href={link} target="_blank" rel="noopener noreferrer">
          {buttonContent}
        </a>
      ) : (
        buttonContent
      )}
    </div>
  );
}

BaseButton.displayName = 'BaseButton';
