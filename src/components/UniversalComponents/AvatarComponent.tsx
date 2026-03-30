"use client";

import type { ComponentConfig, AvatarProps } from "@/types/builder";
import { useComponentProps } from "@/hooks/useComponentProps";
import {
  avatarSizeClasses,
  avatarShapeClasses,
  getTextAlignClass,
} from "@/lib/styles/componentStyles";

interface AvatarComponentProps {
  component: ComponentConfig;
}

export function AvatarComponent({ component }: AvatarComponentProps) {
  const { props, style } = useComponentProps<AvatarProps>(component);
  const { imageUrl, size, shape } = props;

  const sizeClass = avatarSizeClasses[size] || avatarSizeClasses.lg;
  const shapeClass = avatarShapeClasses[shape] || avatarShapeClasses.circle;
  const alignClass = getTextAlignClass(style?.textAlign);

  return (
    <div className={`${style?.padding || "py-8"} ${alignClass}`}>
      <img
        src={imageUrl}
        alt="avatar"
        className={`${sizeClass} ${shapeClass} object-cover mx-auto`}
      />
    </div>
  );
}

export default AvatarComponent;
