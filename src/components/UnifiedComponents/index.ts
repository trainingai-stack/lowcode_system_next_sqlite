// 统一组件导出入口
// 注意：根据环境使用适当的导入方式：
// - 服务端渲染/发布页面: 使用 './StaticComponentRenderer' 或 './StaticComponents'
// - 编辑器/客户端: 使用 './UnifiedComponentRenderer' 或 './EditorComponents'

// 静态组件（可安全用于服务端）
export {
  StaticComponentRenderer,
} from './StaticComponentRenderer';
export {
  staticComponentMap,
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
} from './StaticComponents';

// 编辑器组件（仅客户端）
export {
  UnifiedComponentRenderer,
} from './UnifiedComponentRenderer';
export type { UnifiedComponentRendererProps } from './UnifiedComponentRenderer';

// 类型导出
export type {
  UnifiedComponentProps,
  UnifiedComponent,
} from './types';

// 注意: 以下导出包含客户端逻辑，只能在客户端组件中使用
// export * from './EditorComponents';
