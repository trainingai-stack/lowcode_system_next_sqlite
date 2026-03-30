import type { TextProps, ButtonProps, AvatarProps, DividerProps, SectionProps, SocialProps, ComponentStyle } from '@/types/builder';

// 文本组件样式
export const fontSizeClasses: Record<TextProps['fontSize'], string> = {
  sm: 'text-sm',
  base: 'text-base',
  lg: 'text-lg',
  xl: 'text-xl',
  '2xl': 'text-2xl',
};

export const fontWeightClasses: Record<TextProps['fontWeight'], string> = {
  normal: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
};

// 按钮组件样式
export const buttonVariantClasses: Record<ButtonProps['variant'], string> = {
  default: 'bg-primary text-primary-foreground hover:bg-primary/90',
  outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
  ghost: 'hover:bg-accent hover:text-accent-foreground',
  secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
};

export const buttonSizeClasses: Record<ButtonProps['size'], string> = {
  sm: 'h-9 px-3 text-sm',
  default: 'h-10 px-4 py-2',
  lg: 'h-11 px-8 text-lg',
};

// 头像组件样式
export const avatarSizeClasses: Record<AvatarProps['size'], string> = {
  sm: 'w-12 h-12',
  md: 'w-16 h-16',
  lg: 'w-24 h-24',
  xl: 'w-32 h-32',
};

export const avatarShapeClasses: Record<AvatarProps['shape'], string> = {
  circle: 'rounded-full',
  square: 'rounded-none',
  rounded: 'rounded-lg',
};

// 分割线样式
export const dividerStyleClasses: Record<DividerProps['style'], string> = {
  solid: 'border-solid',
  dashed: 'border-dashed',
  dotted: 'border-dotted',
};

// 区域组件样式
export const sectionPaddingClasses: Record<SectionProps['padding'], string> = {
  sm: 'py-6',
  md: 'py-12',
  lg: 'py-20',
};

// 社交链接样式
export const socialSizeClasses: Record<SocialProps['size'], string> = {
  sm: 'w-8 h-8 text-sm',
  md: 'w-10 h-10 text-base',
  lg: 'w-12 h-12 text-lg',
};

// 通用样式处理
export function applyComponentStyle(style?: ComponentStyle): string {
  const classes: string[] = [];
  
  if (style?.padding) classes.push(style.padding);
  if (style?.margin) classes.push(style.margin);
  if (style?.backgroundColor) classes.push(style.backgroundColor);
  if (style?.textAlign) classes.push(`text-${style.textAlign}`);
  
  return classes.join(' ');
}

// 网格列数样式
export function getGridColsClass(columns: number): string {
  const colMap: Record<number, string> = {
    1: 'grid-cols-1',
    2: 'grid-cols-2',
    3: 'grid-cols-3',
    4: 'grid-cols-4',
  };
  return colMap[columns] || colMap[3];
}
