// 统一组件导出
// 这些组件可以在编辑器和发布场景中使用

export { HeroComponent } from "./HeroComponent";
export { AvatarComponent } from "./AvatarComponent";
export { TextComponent } from "./TextComponent";
export { ButtonComponent } from "./ButtonComponent";
export { GalleryComponent } from "./GalleryComponent";
export { ContactComponent } from "./ContactComponent";
export { SocialComponent } from "./SocialComponent";
export { DividerComponent } from "./DividerComponent";
export { CardComponent } from "./CardComponent";
export { SectionComponent } from "./SectionComponent";

// 组件映射表（用于动态渲染）
import type { ComponentType, ComponentConfig } from "@/types/builder";
import type { ComponentType as ReactComponentType } from "react";

import { HeroComponent } from "./HeroComponent";
import { AvatarComponent } from "./AvatarComponent";
import { TextComponent } from "./TextComponent";
import { ButtonComponent } from "./ButtonComponent";
import { GalleryComponent } from "./GalleryComponent";
import { ContactComponent } from "./ContactComponent";
import { SocialComponent } from "./SocialComponent";
import { DividerComponent } from "./DividerComponent";
import { CardComponent } from "./CardComponent";
import { SectionComponent } from "./SectionComponent";

interface BaseComponentProps {
  component: ComponentConfig;
}

export const universalComponentMap: Record<
  ComponentType,
  ReactComponentType<BaseComponentProps>
> = {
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
