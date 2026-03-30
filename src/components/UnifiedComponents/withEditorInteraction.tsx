"use client";

import React from 'react';
import type { ComponentConfig } from '@/types/builder';
import { useBuilderContext } from '@/components/Builder/BuilderProvider';

export interface EditorInteractionProps {
  /** 组件配置 */
  component: ComponentConfig;
  /** 是否被选中 */
  isSelected: boolean;
  /** 选中回调 */
  onSelect?: (e: React.MouseEvent) => void;
  /** 组件索引（用于移动控制） */
  index?: number;
  /** 总组件数（用于移动控制） */
  totalCount?: number;
  /** 是否为编辑器模式 */
  isEditorMode?: boolean;
}

export interface WithEditorInteractionOptions {
  /** 是否显示空内容提示 */
  showEmptyIndicator?: boolean;
  /** 是否显示移动按钮 */
  showMoveControls?: boolean;
}

/**
 * 高阶组件：为组件添加编辑器交互功能
 * 包括：选中状态、移动控制、空内容提示等
 */
export function withEditorInteraction<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  options: WithEditorInteractionOptions = {}
) {
  const { showEmptyIndicator = true, showMoveControls = true } = options;

  const ComponentWithEditorInteraction: React.FC<P & EditorInteractionProps> = ({
    component,
    isSelected,
    onSelect,
    index,
    totalCount,
    isEditorMode = false,
    ...props
  }) => {
    // 如果不是编辑器模式，直接渲染原始组件
    if (!isEditorMode) {
      return <WrappedComponent component={component} {...(props as P)} />;
    }

    const builderContext = useBuilderContext();
    const { moveComponentUp, moveComponentDown } = builderContext || {};

    // 检查内容是否为空或默认值
    const isContentEmpty = checkContentEmpty(component);

    // 处理点击选中
    const handleClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      onSelect?.(e);
    };

    // 处理上移
    const handleMoveUp = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (index !== undefined && index > 0 && moveComponentUp) {
        moveComponentUp(component.id);
      }
    };

    // 处理下移
    const handleMoveDown = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (index !== undefined && totalCount !== undefined && index < totalCount - 1 && moveComponentDown) {
        moveComponentDown(component.id);
      }
    };

    // 基础样式类
    const baseClassName = `relative p-4 border-2 cursor-pointer transition-all ${
      isSelected
        ? 'border-blue-500 bg-blue-50'
        : isContentEmpty && showEmptyIndicator
        ? 'border-dashed border-orange-400 bg-orange-50/30'
        : 'border-transparent hover:border-gray-300'
    }`;

    return (
      <div className={baseClassName} onClick={handleClick}>
        {/* 移动控制按钮 */}
        {isSelected && showMoveControls && index !== undefined && totalCount !== undefined && (
          <div className="absolute right-2 top-2 z-10 flex gap-1">
            <button
              onClick={handleMoveUp}
              disabled={index === 0}
              className={`rounded bg-white px-2 py-1 text-xs shadow ${
                index === 0
                  ? 'cursor-not-allowed text-gray-300'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
              title="上移"
            >
              ↑
            </button>
            <button
              onClick={handleMoveDown}
              disabled={index === totalCount - 1}
              className={`rounded bg-white px-2 py-1 text-xs shadow ${
                index === totalCount - 1
                  ? 'cursor-not-allowed text-gray-300'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
              title="下移"
            >
              ↓
            </button>
          </div>
        )}

        {/* 空内容提示 */}
        {isContentEmpty && !isSelected && showEmptyIndicator && (
          <div className="absolute left-2 top-2 z-10 rounded bg-orange-100 px-2 py-0.5 text-xs text-orange-600">
            请编辑内容
          </div>
        )}

        {/* 包装的组件 */}
        <WrappedComponent
          component={component}
          isSelected={isSelected}
          onSelect={onSelect}
          {...(props as P)}
        />
      </div>
    );
  };

  ComponentWithEditorInteraction.displayName = `withEditorInteraction(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})`;

  return ComponentWithEditorInteraction;
}

/**
 * 检查组件内容是否为空或默认占位值
 */
function checkContentEmpty(component: ComponentConfig): boolean {
  const props = component.props;
  
  if (!props) return true;

  // 检查关键属性是否为空（空值检测，不包含默认的占位值）
  const emptyChecks: Record<string, (props: any) => boolean> = {
    hero: (p) => !p.title?.trim(),
    avatar: (p) => !p.imageUrl?.trim(),
    text: (p) => !p.content?.trim(),
    button: (p) => !p.text?.trim(),
    gallery: (p) => !p.images?.length || p.images.every((img: any) => !img.url?.trim()),
    contact: (p) => !p.email?.trim() && !p.phone?.trim() && !p.address?.trim(),
    social: (p) => !p.links?.length,
    card: (p) => !p.title?.trim() && !p.description?.trim(),
    section: (p) => !p.title?.trim(),
    divider: () => false, // divider 组件永远不为空
  };

  const checkFn = emptyChecks[component.type];
  if (checkFn) {
    return checkFn(props);
  }

  return false;
}
