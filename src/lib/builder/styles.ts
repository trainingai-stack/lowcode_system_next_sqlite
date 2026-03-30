export const sizeClasses = {
  avatar: {
    sm: "w-24 h-24",
    md: "w-32 h-32",
    lg: "w-48 h-48",
    xl: "w-64 h-64",
  },
  social: {
    sm: "w-8 h-8 text-sm",
    md: "w-10 h-10 text-base",
    lg: "w-12 h-12 text-lg",
  },
  button: {
    sm: "sm",
    md: "default",
    lg: "lg",
  },
} as const;

export const shapeClasses = {
  circle: "rounded-full",
  rounded: "rounded-lg",
  square: "rounded-none",
} as const;

export const fontSizeClasses = {
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl",
} as const;

export const fontWeightClasses = {
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
} as const;

export const variantClasses = {
  default: "default",
  outline: "outline",
  ghost: "ghost",
  secondary: "secondary",
} as const;

export const gridColumnsClasses = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
} as const;

export const dividerStyleClasses = {
  solid: "border-solid",
  dashed: "border-dashed",
  dotted: "border-dotted",
} as const;

export const paddingClasses = {
  sm: "py-4 px-4",
  md: "py-8 px-6",
  lg: "py-12 px-8",
} as const;

export const platformIcons: Record<string, string> = {
  twitter: "𝕏",
  github: "⚙️",
  linkedin: "in",
  instagram: "📷",
  youtube: "▶️",
};

export const textAlignClasses = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
} as const;

export type AvatarSize = keyof typeof sizeClasses.avatar;
export type AvatarShape = keyof typeof shapeClasses;
export type FontSize = keyof typeof fontSizeClasses;
export type FontWeight = keyof typeof fontWeightClasses;
export type ButtonVariant = keyof typeof variantClasses;
export type ButtonSize = keyof typeof sizeClasses.button;
export type GridColumns = keyof typeof gridColumnsClasses;
export type DividerStyle = keyof typeof dividerStyleClasses;
export type Padding = keyof typeof paddingClasses;
export type TextAlign = keyof typeof textAlignClasses;
export type SocialSize = keyof typeof sizeClasses.social;
