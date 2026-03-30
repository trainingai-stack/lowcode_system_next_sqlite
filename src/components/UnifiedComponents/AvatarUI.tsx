"use client";

import type { ComponentConfig } from "@/types/builder";
import { useComponentProps } from "@/hooks/useComponentProps";
import type { AvatarProps } from "@/lib/builder/componentSchemas";

interface AvatarUIProps {
  component: ComponentConfig;
}

export function AvatarUI({ component }: AvatarUIProps) {
  const { props, style, classes } = useComponentProps<"avatar">(component);
  const { imageUrl } = props as AvatarProps;

  return (
    <div className={`${style?.padding || "py-8"} ${classes.textAlign || ""}`}>
      <img
        src={imageUrl}
        alt="avatar"
        className={`${classes.size} ${classes.shape} object-cover mx-auto`}
      />
    </div>
  );
}
