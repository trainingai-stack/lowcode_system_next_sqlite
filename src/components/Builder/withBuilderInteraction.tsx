"use client";

import React, { useCallback } from "react";
import type { ComponentConfig } from "@/types/builder";
import { useBuilderContext } from "./BuilderProvider";
import { isComponentEmptyOrDefault } from "@/hooks/useComponentProps";
import { builderStyles } from "@/lib/styles/componentStyles";

// 编辑器交互包装器的 props
export interface WithBuilderInteractionProps {
  component: ComponentConfig;
  index: number;
  totalCount: number;
}

// 原始组件的 props（不包含编辑器相关的）
export interface BaseComponentProps {
  component: ComponentConfig;
}

// 高阶组件类型
export function withBuilderInteraction<P extends BaseComponentProps>(
  WrappedComponent: React.ComponentType<P>
): React.FC<WithBuilderInteractionProps> {
  return function BuilderInteractionWrapper({
    component,
    index,
    totalCount,
  }: WithBuilderInteractionProps) {
    const {
      selectedComponentId,
      selectComponent,
      moveComponentUp,
      moveComponentDown,
      removeComponent,
    } = useBuilderContext();

    const isSelected = selectedComponentId === component.id;
    const isEmptyOrDefault = isComponentEmptyOrDefault(component);

    // 处理点击选中
    const handleClick = useCallback(
      (e: React.MouseEvent) => {
        e.stopPropagation();
        selectComponent(component.id);
      },
      [component.id, selectComponent]
    );

    // 处理上移
    const handleMoveUp = useCallback(
      (e: React.MouseEvent) => {
        e.stopPropagation();
        if (index > 0) {
          moveComponentUp(component.id);
        }
      },
      [index, component.id, moveComponentUp]
    );

    // 处理下移
    const handleMoveDown = useCallback(
      (e: React.MouseEvent) => {
        e.stopPropagation();
        if (index < totalCount - 1) {
          moveComponentDown(component.id);
        }
      },
      [index, totalCount, component.id, moveComponentDown]
    );

    // 处理删除
    const handleDelete = useCallback(
      (e: React.MouseEvent) => {
        e.stopPropagation();
        removeComponent(component.id);
      },
      [component.id, removeComponent]
    );

    // 构建容器类名
    const containerClassName = [
      builderStyles.container,
      builderStyles.baseBorder,
      isSelected ? builderStyles.selected : "",
      !isSelected && isEmptyOrDefault ? builderStyles.empty : "",
      !isSelected && !isEmptyOrDefault ? builderStyles.hover : "",
    ]
      .filter(Boolean)
      .join(" ");

    // 构建组件 props - 使用类型断言
    const componentProps = { component } as P;

    return (
      <div className={containerClassName} onClick={handleClick}>
        {/* 选中时的控制按钮 */}
        {isSelected && (
          <div className={builderStyles.controls}>
            <button
              onClick={handleMoveUp}
              disabled={index === 0}
              className={
                index === 0
                  ? builderStyles.controlButtonDisabled
                  : builderStyles.controlButton
              }
              title="上移"
            >
              ↑
            </button>
            <button
              onClick={handleMoveDown}
              disabled={index === totalCount - 1}
              className={
                index === totalCount - 1
                  ? builderStyles.controlButtonDisabled
                  : builderStyles.controlButton
              }
              title="下移"
            >
              ↓
            </button>
            <button
              onClick={handleDelete}
              className={`${builderStyles.controlButton} hover:bg-red-50 hover:text-red-600`}
              title="删除"
            >
              ×
            </button>
          </div>
        )}

        {/* 空内容提示 */}
        {isEmptyOrDefault && !isSelected && (
          <div className={builderStyles.emptyBadge}>请编辑内容</div>
        )}

        {/* 渲染实际组件 */}
        <WrappedComponent {...componentProps} />
      </div>
    );
  };
}

export default withBuilderInteraction;
