// 统一组件样式系统
// 集中管理所有组件的样式映射，避免重复定义

// Avatar 组件样式
export const avatarSizeClasses: Record<string, string> = {
  sm: "w-24 h-24",
  md: "w-32 h-32",
  lg: "w-48 h-48",
  xl: "w-64 h-64",
};

export const avatarShapeClasses: Record<string, string> = {
  circle: "rounded-full",
  rounded: "rounded-lg",
  square: "rounded-none",
};

// Text 组件样式
export const textFontSizeClasses: Record<string, string> = {
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl",
};

export const textFontWeightClasses: Record<string, string> = {
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
};

// Button 组件样式 (shadcn 已提供，这里用于扩展)
export const buttonVariantClasses: Record<string, string> = {
  default: "bg-primary text-primary-foreground hover:bg-primary/90",
  outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
  ghost: "hover:bg-accent hover:text-accent-foreground",
  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
};

export const buttonSizeClasses: Record<string, string> = {
  default: "h-10 px-4 py-2",
  sm: "h-9 rounded-md px-3",
  lg: "h-11 rounded-md px-8",
};

// Gallery 组件样式
export const galleryGridClasses: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
};

// Social 组件样式
export const socialSizeClasses: Record<string, string> = {
  sm: "w-8 h-8 text-sm",
  md: "w-10 h-10 text-base",
  lg: "w-12 h-12 text-lg",
};

export const socialPlatformIcons: Record<string, string> = {
  twitter: "𝕏",
  github: "⚙️",
  linkedin: "in",
  instagram: "📷",
  youtube: "▶️",
};

// Divider 组件样式
export const dividerStyleClasses: Record<string, string> = {
  solid: "border-solid",
  dashed: "border-dashed",
  dotted: "border-dotted",
};

// Section 组件样式
export const sectionPaddingClasses: Record<string, string> = {
  sm: "py-4 px-4",
  md: "py-8 px-6",
  lg: "py-12 px-8",
};

// 通用工具样式
export const textAlignClasses: Record<string, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

// 编辑器模式下的样式
export const builderStyles = {
  // 选中状态
  selected: "border-blue-500 bg-blue-50",
  // 默认/空内容状态
  empty: "border-dashed border-orange-400 bg-orange-50/30",
  // 悬停状态
  hover: "hover:border-gray-300",
  // 基础边框
  baseBorder: "border-2 border-transparent",
  // 容器基础样式
  container: "relative p-4 cursor-pointer transition-all",
  // 控制按钮容器
  controls: "absolute right-2 top-2 z-10 flex gap-1",
  // 控制按钮
  controlButton: "rounded bg-white px-2 py-1 text-xs shadow text-gray-700 hover:bg-gray-100",
  controlButtonDisabled: "rounded bg-white px-2 py-1 text-xs shadow cursor-not-allowed text-gray-300",
  // 空内容提示
  emptyBadge: "absolute left-2 top-2 z-10 rounded bg-orange-100 px-2 py-0.5 text-xs text-orange-600",
};

// 获取文本对齐样式
export function getTextAlignClass(align?: string): string {
  if (!align) return "";
  return textAlignClasses[align] || "";
}

// 获取padding样式（简化版，实际使用Tailwind类名）
export function getPaddingClass(padding?: string): string {
  return padding || "";
}
