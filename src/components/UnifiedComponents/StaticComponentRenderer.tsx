// 无交互的纯渲染组件（用于 SSR / 发布页面）
// 不包含任何编辑器交互逻辑，仅渲染内容
// 此文件可安全地在服务端导入

import type { ComponentConfig } from '@/types/builder';
import { staticComponentMap } from './StaticComponents';

export function StaticComponentRenderer({ component }: { component: ComponentConfig }) {
  const Component = staticComponentMap[component.type];

  if (!Component) {
    return null;
  }

  // 服务端渲染时，使用纯静态组件
  return <Component component={component} />;
}

StaticComponentRenderer.displayName = 'StaticComponentRenderer';
