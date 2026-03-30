"use client";

import type { ComponentConfig } from "@/types/builder";
import { HeroComponent } from "../BuilderComponents/HeroComponent";
import { AvatarComponent } from "../BuilderComponents/AvatarComponent";
import { TextComponent } from "../BuilderComponents/TextComponent";
import { ButtonComponent } from "../BuilderComponents/ButtonComponent";
import { GalleryComponent } from "../BuilderComponents/GalleryComponent";
import { ContactComponent } from "../BuilderComponents/ContactComponent";
import { SocialComponent } from "../BuilderComponents/SocialComponent";
import { DividerComponent } from "../BuilderComponents/DividerComponent";
import { CardComponent } from "../BuilderComponents/CardComponent";
import { SectionComponent } from "../BuilderComponents/SectionComponent";

interface PublishedComponentRendererProps {
  component: ComponentConfig;
}

export function PublishedComponentRenderer({ component }: PublishedComponentRendererProps) {
  const commonProps = {
    component,
    isSelected: false,
    onSelect: () => {},
  };

  switch (component.type) {
    case "hero":
      return <HeroComponent {...commonProps} />;
    case "avatar":
      return <AvatarComponent {...commonProps} />;
    case "text":
      return <TextComponent {...commonProps} />;
    case "button":
      return <ButtonComponent {...commonProps} />;
    case "gallery":
      return <GalleryComponent {...commonProps} />;
    case "contact":
      return <ContactComponent {...commonProps} />;
    case "social":
      return <SocialComponent {...commonProps} />;
    case "divider":
      return <DividerComponent {...commonProps} />;
    case "card":
      return <CardComponent {...commonProps} />;
    case "section":
      return <SectionComponent {...commonProps} />;
    default:
      return null;
  }
}
