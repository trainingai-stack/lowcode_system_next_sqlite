import type { ComponentConfig } from "@/types/builder";
import type { ComponentType } from "react";

// 导入所有组件（用于服务端渲染）
import { HeroComponent } from "@/components/UniversalComponents/HeroComponent";
import { AvatarComponent } from "@/components/UniversalComponents/AvatarComponent";
import { TextComponent } from "@/components/UniversalComponents/TextComponent";
import { ButtonComponent } from "@/components/UniversalComponents/ButtonComponent";
import { GalleryComponent } from "@/components/UniversalComponents/GalleryComponent";
import { ContactComponent } from "@/components/UniversalComponents/ContactComponent";
import { SocialComponent } from "@/components/UniversalComponents/SocialComponent";
import { DividerComponent } from "@/components/UniversalComponents/DividerComponent";
import { CardComponent } from "@/components/UniversalComponents/CardComponent";
import { SectionComponent } from "@/components/UniversalComponents/SectionComponent";

interface BaseComponentProps {
  component: ComponentConfig;
}

// 组件映射表（服务端渲染版本）
const publishedComponentMap: Record<string, ComponentType<BaseComponentProps>> = {
  hero: HeroComponent,
  avatar: AvatarComponent,
  text: TextComponent,
  button: ButtonComponent,
  gallery: GalleryComponent,
  contact: ContactComponent,
  social: SocialComponent,
  divider: DividerComponent,
  card: CardComponent,
  section: SectionComponent,
};

interface PublishedComponentRendererProps {
  component: ComponentConfig;
}

// 这是一个服务端组件，支持 SSR
export function PublishedComponentRenderer({ component }: PublishedComponentRendererProps) {
  const Component = publishedComponentMap[component.type];

  if (!Component) {
    console.warn(`Unknown component type: ${component.type}`);
    return null;
  }

  // 直接渲染，不需要 "use client" 包装
  return <Component component={component} />;
}

export default PublishedComponentRenderer;
