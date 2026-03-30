"use client";

import type { ComponentConfig } from "@/types/builder";
import { universalComponentMap } from "./index";
import { withBuilderInteraction } from "@/components/Builder/withBuilderInteraction";
import type { ComponentType } from "react";

interface UniversalComponentRendererProps {
  component: ComponentConfig;
  // 编辑器模式相关属性
  mode?: "builder" | "published";
  index?: number;
  totalCount?: number;
}

// 编辑器交互组件的 props 类型
interface BuilderComponentProps {
  component: ComponentConfig;
  index: number;
  totalCount: number;
}

// 预先生成带交互的组件映射（避免在 render 中创建）
const builderComponentMap: Record<
  string,
  ComponentType<BuilderComponentProps>
> = {};

// 为每个组件创建带交互的版本
for (const [type, Component] of Object.entries(universalComponentMap)) {
  builderComponentMap[type] = withBuilderInteraction(Component);
}

export function UniversalComponentRenderer({
  component,
  mode = "published",
  index = 0,
  totalCount = 1,
}: UniversalComponentRendererProps) {
  // 编辑器模式：使用预先生成的带交互的组件
  if (mode === "builder") {
    const ComponentWithInteraction = builderComponentMap[component.type];
    if (!ComponentWithInteraction) {
      console.warn(`Unknown component type: ${component.type}`);
      return null;
    }
    return (
      <ComponentWithInteraction
        component={component}
        index={index}
        totalCount={totalCount}
      />
    );
  }

  // 发布模式：直接渲染
  const Component = universalComponentMap[component.type];
  if (!Component) {
    console.warn(`Unknown component type: ${component.type}`);
    return null;
  }

  return <Component component={component} />;
}

export default UniversalComponentRenderer;
