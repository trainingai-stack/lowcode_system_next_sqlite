"use client";

import { useMemo } from 'react';
import type { ComponentConfig, ComponentType } from '@/types/builder';
import type { z } from 'zod';
import {
  heroSchema,
  avatarSchema,
  textSchema,
  buttonSchema,
  gallerySchema,
  contactSchema,
  socialSchema,
  dividerSchema,
  cardSchema,
  sectionSchema,
} from '@/lib/builder/schemas';
import { componentDefaults } from '@/lib/builder/defaults';

// Schema 映射
const schemaMap: Record<ComponentType, z.ZodObject<any>> = {
  hero: heroSchema,
  avatar: avatarSchema,
  text: textSchema,
  button: buttonSchema,
  gallery: gallerySchema,
  contact: contactSchema,
  social: socialSchema,
  divider: dividerSchema,
  card: cardSchema,
  section: sectionSchema,
};

export interface UseComponentPropsOptions {
  /** 是否启用验证警告 */
  warnOnValidation?: boolean;
}

export interface UseComponentPropsResult<T> {
  /** 验证和转换后的 props */
  props: T;
  /** 验证是否通过 */
  isValid: boolean;
  /** 验证错误信息 */
  errors: string[];
  /** 是否正在加载 */
  isLoading: boolean;
}

/**
 * 统一的组件 props 处理 Hook
 * 基于 Zod Schema 进行数据转换和校验
 * 
 * @param component - 组件配置
 * @param options - 配置选项
 * @returns 处理后的 props 和验证结果
 */
export function useComponentProps<T = Record<string, any>>(
  component: ComponentConfig,
  options: UseComponentPropsOptions = {}
): UseComponentPropsResult<T> {
  const { warnOnValidation = true } = options;

  const result = useMemo(() => {
    const { type, props, style } = component;
    
    // 获取对应 schema
    const schema = schemaMap[type];
    if (!schema) {
      return {
        props: props as T,
        isValid: true,
        errors: [],
        isLoading: false,
      };
    }

    // 获取默认值
    const defaults = componentDefaults[type]?.props || {};
    
    // 合并默认值和传入 props
    const mergedProps = {
      ...defaults,
      ...props,
    };

    // 验证
    const validationResult = schema.safeParse({
      id: component.id,
      type: component.type,
      props: mergedProps,
      style: component.style,
    });

    if (!validationResult.success) {
      const errors = validationResult.error.issues.map(
        (issue) => `${issue.path.join('.')}: ${issue.message}`
      );

      if (warnOnValidation && process.env.NODE_ENV === 'development') {
        console.warn(`[ComponentProps 验证警告] ${type}:`, errors);
      }

      // 即使验证失败，也返回合并后的数据
      return {
        props: mergedProps as T,
        isValid: false,
        errors,
        isLoading: false,
      };
    }

    return {
      props: validationResult.data.props as T,
      isValid: true,
      errors: [],
      isLoading: false,
    };
  }, [component, warnOnValidation]);

  return result;
}

/**
 * 简化版本的 Hook，只返回处理后的 props
 */
export function useProps<T = Record<string, any>>(component: ComponentConfig): T {
  const { props } = useComponentProps<T>(component);
  return props;
}

/**
 * 组件类型守卫
 */
export function isComponentType(type: string): type is ComponentType {
  return type in schemaMap;
}
