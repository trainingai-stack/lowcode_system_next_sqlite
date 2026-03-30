"use client";

import type { ComponentConfig } from "@/types/builder";
import { withBuilderInteraction, WithBuilderInteractionProps } from "./withBuilderInteraction";
import { HeroUI } from "./HeroUI";
import { AvatarUI } from "./AvatarUI";
import { TextUI } from "./TextUI";
import { ButtonUI } from "./ButtonUI";
import { GalleryUI } from "./GalleryUI";
import { ContactUI } from "./ContactUI";
import { SocialUI } from "./SocialUI";
import { DividerUI } from "./DividerUI";
import { CardUI } from "./CardUI";
import { SectionUI } from "./SectionUI";

const HeroComponent = withBuilderInteraction(HeroUI);
const AvatarComponent = withBuilderInteraction(AvatarUI);
const TextComponent = withBuilderInteraction(TextUI);
const ButtonComponent = withBuilderInteraction(ButtonUI);
const GalleryComponent = withBuilderInteraction(GalleryUI);
const ContactComponent = withBuilderInteraction(ContactUI);
const SocialComponent = withBuilderInteraction(SocialUI);
const DividerComponent = withBuilderInteraction(DividerUI);
const CardComponent = withBuilderInteraction(CardUI);
const SectionComponent = withBuilderInteraction(SectionUI);

interface UnifiedComponentRendererProps extends WithBuilderInteractionProps {
  isEditMode?: boolean;
}

export function UnifiedComponentRenderer({
  component,
  isSelected,
  onSelect,
  index = 0,
  totalCount = 1,
  onMoveUp,
  onMoveDown,
  isEditMode = true,
}: UnifiedComponentRendererProps) {
  const commonProps = {
    component,
    isSelected,
    onSelect,
    index,
    totalCount,
    onMoveUp,
    onMoveDown,
  };

  if (!isEditMode) {
    switch (component.type) {
      case "hero":
        return <HeroUI component={component} />;
      case "avatar":
        return <AvatarUI component={component} />;
      case "text":
        return <TextUI component={component} />;
      case "button":
        return <ButtonUI component={component} />;
      case "gallery":
        return <GalleryUI component={component} />;
      case "contact":
        return <ContactUI component={component} />;
      case "social":
        return <SocialUI component={component} />;
      case "divider":
        return <DividerUI component={component} />;
      case "card":
        return <CardUI component={component} />;
      case "section":
        return <SectionUI component={component} />;
      default:
        return null;
    }
  }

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

export { HeroUI, AvatarUI, TextUI, ButtonUI, GalleryUI, ContactUI, SocialUI, DividerUI, CardUI, SectionUI };
