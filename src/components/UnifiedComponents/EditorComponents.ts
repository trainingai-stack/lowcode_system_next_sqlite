"use client";

// 编辑器模式组件（带交互功能）
// 此文件只能在客户端组件中导入

import { withEditorInteraction } from './withEditorInteraction';

import { BaseHero } from './BaseHero';
import { BaseAvatar } from './BaseAvatar';
import { BaseText } from './BaseText';
import { BaseButton } from './BaseButton';
import { BaseGallery } from './BaseGallery';
import { BaseContact } from './BaseContact';
import { BaseSocial } from './BaseSocial';
import { BaseDivider } from './BaseDivider';
import { BaseCard } from './BaseCard';
import { BaseSection } from './BaseSection';

import type { ComponentType } from '@/types/builder';
import type { UnifiedComponentProps, UnifiedComponent } from './types';

// 包装后的编辑器组件（带交互功能）
export const EditorHero = withEditorInteraction(BaseHero);
export const EditorAvatar = withEditorInteraction(BaseAvatar);
export const EditorText = withEditorInteraction(BaseText);
export const EditorButton = withEditorInteraction(BaseButton);
export const EditorGallery = withEditorInteraction(BaseGallery);
export const EditorContact = withEditorInteraction(BaseContact);
export const EditorSocial = withEditorInteraction(BaseSocial);
export const EditorDivider = withEditorInteraction(BaseDivider);
export const EditorCard = withEditorInteraction(BaseCard);
export const EditorSection = withEditorInteraction(BaseSection);

// 编辑器模式组件映射
export const editorComponentMap: Record<ComponentType, UnifiedComponent> = {
  hero: EditorHero,
  avatar: EditorAvatar,
  text: EditorText,
  button: EditorButton,
  gallery: EditorGallery,
  contact: EditorContact,
  social: EditorSocial,
  divider: EditorDivider,
  card: EditorCard,
  section: EditorSection,
};

// 重新导出基础组件
export {
  BaseHero,
  BaseAvatar,
  BaseText,
  BaseButton,
  BaseGallery,
  BaseContact,
  BaseSocial,
  BaseDivider,
  BaseCard,
  BaseSection,
};

export { withEditorInteraction } from './withEditorInteraction';
export type { EditorInteractionProps, WithEditorInteractionOptions } from './withEditorInteraction';
