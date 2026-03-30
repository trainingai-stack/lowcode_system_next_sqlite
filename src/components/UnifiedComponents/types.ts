// 统一组件类型定义

import type { ComponentConfig } from '@/types/builder';
import type { ReactNode } from 'react';

export type UnifiedComponentProps = {
  component: ComponentConfig;
  isSelected: boolean;
  onSelect?: (e: React.MouseEvent) => void;
  index?: number;
  totalCount?: number;
  isEditorMode?: boolean;
};

export type UnifiedComponent = React.ComponentType<UnifiedComponentProps>;

export type {
  EditorInteractionProps,
  WithEditorInteractionOptions,
} from './withEditorInteraction';
