"use client";

// 统一组件渲染器 - 客户端版本
// 支持编辑器和发布两种模式

import type { ComponentConfig } from '@/types/builder';
import { editorComponentMap } from './EditorComponents';
import { staticComponentMap } from './StaticComponents';

export interface UnifiedComponentRendererProps {
  /** 组件配置 */
  component: ComponentConfig;
  /** 是否为编辑器模式 */
  isEditorMode?: boolean;
  /** 是否被选中（仅编辑器模式） */
  isSelected?: boolean;
  /** 选中回调（仅编辑器模式） */
  onSelect?: (id: string) => void;
  /** 组件索引（仅编辑器模式） */
  index?: number;
  /** 总组件数（仅编辑器模式） */
  totalCount?: number;
}

/**
 * 统一组件渲染器
 * 根据模式自动选择使用发布版组件还是编辑器版组件
 */
export function UnifiedComponentRenderer({
  component,
  isEditorMode = false,
  isSelected = false,
  onSelect,
  index,
  totalCount,
}: UnifiedComponentRendererProps) {
  // 根据模式选择组件映射表
  const Component: React.ComponentType<any> = isEditorMode
    ? editorComponentMap[component.type]
    : staticComponentMap[component.type];

  if (!Component) {
    if (process.env.NODE_ENV === 'development') {
      console.warn(`[UnifiedComponentRenderer] 未知组件类型: ${component.type}`);
    }
    return null;
  }

  // 处理选中事件
  const handleSelect = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect?.(component.id);
  };

  return (
    <Component
      component={component}
      isSelected={isSelected}
      onSelect={handleSelect}
      index={index}
      totalCount={totalCount}
      isEditorMode={isEditorMode}
    />
  );
}

UnifiedComponentRenderer.displayName = 'UnifiedComponentRenderer';
