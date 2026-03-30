"use client";

import type { ComponentConfig, AvatarProps } from '@/types/builder';
import { useProps } from '@/hooks/useComponentProps';
import { applyComponentStyle, avatarSizeClasses, avatarShapeClasses } from '@/lib/builder/styles';

export interface BaseAvatarProps {
  component: ComponentConfig;
  isSelected?: boolean;
  onSelect?: (e: React.MouseEvent) => void;
  isEditorMode?: boolean;
}

export function BaseAvatar({ component }: BaseAvatarProps) {
  const props = useProps<AvatarProps>(component);
  const { style } = component;
  const { imageUrl, size, shape } = props;

  return (
    <div className={applyComponentStyle(style)}>
      <img
        src={imageUrl}
        alt="Avatar"
        className={`${avatarSizeClasses[size]} ${avatarShapeClasses[shape]} mx-auto object-cover`}
      />
    </div>
  );
}

BaseAvatar.displayName = 'BaseAvatar';
