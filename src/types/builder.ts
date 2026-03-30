export interface PageLayout {
  id: string;
  title: string;
  slug: string;
  description?: string;
  components: ComponentConfig[];
}

export type ComponentType =
  | "hero"
  | "avatar"
  | "text"
  | "button"
  | "gallery"
  | "contact"
  | "social"
  | "divider"
  | "card"
  | "section";

export interface ComponentStyle {
  padding?: string;
  margin?: string;
  backgroundColor?: string;
  textAlign?: "left" | "center" | "right";
}

export interface ComponentConfig {
  id: string;
  type: ComponentType;
  props: Record<string, any>;
  style?: ComponentStyle;
}

export interface HeroProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  ctaText?: string;
  ctaLink?: string;
}

export interface AvatarProps {
  imageUrl: string;
  size: "sm" | "md" | "lg" | "xl";
  shape: "circle" | "square" | "rounded";
}

export interface TextProps {
  content: string;
  fontSize: "sm" | "base" | "lg" | "xl" | "2xl";
  fontWeight: "normal" | "medium" | "semibold" | "bold";
  color?: string;
}

export interface ButtonProps {
  text: string;
  link?: string;
  variant: "default" | "outline" | "ghost" | "secondary";
  size: "default" | "sm" | "lg";
}

export interface GalleryProps {
  images: Array<{
    url: string;
    title?: string;
  }>;
  columns: number;
}

export interface ContactProps {
  email?: string;
  phone?: string;
  address?: string;
  showForm?: boolean;
}

export interface SocialProps {
  links: Array<{
    platform: "twitter" | "github" | "linkedin" | "instagram" | "youtube";
    url: string;
  }>;
  size: "sm" | "md" | "lg";
}

export interface DividerProps {
  style: "solid" | "dashed" | "dotted";
  color?: string;
}

export interface CardProps {
  title: string;
  description: string;
  image?: string;
  link?: string;
}

export interface SectionProps {
  title: string;
  backgroundColor?: string;
  padding: "sm" | "md" | "lg";
}

export interface BuilderState {
  components: ComponentConfig[];
  selectedComponentId: string | null;
  history: ComponentConfig[][];
  historyIndex: number;
}

export type BuilderAction =
  | { type: "ADD_COMPONENT"; payload: ComponentConfig }
  | { type: "REMOVE_COMPONENT"; payload: string }
  | { type: "UPDATE_COMPONENT"; payload: ComponentConfig }
  | { type: "REORDER_COMPONENTS"; payload: ComponentConfig[] }
  | { type: "SELECT_COMPONENT"; payload: string | null }
  | { type: "UNDO" }
  | { type: "REDO" }
  | { type: "MOVE_COMPONENT_UP"; payload: string }
  | { type: "MOVE_COMPONENT_DOWN"; payload: string }
  | { type: "DUPLICATE_COMPONENT"; payload: ComponentConfig };
