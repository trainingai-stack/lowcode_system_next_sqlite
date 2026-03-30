"use client";

import { useMemo } from "react";
import { z } from "zod";
import type { ComponentConfig, ComponentType } from "@/types/builder";
import { componentDefaults } from "@/lib/builder/defaults";

// Hero 组件 schema
const heroPropsSchema = z.object({
  title: z.string().default("欢迎来到我的页面"),
  subtitle: z.string().optional(),
  backgroundImage: z.string().optional(),
  ctaText: z.string().optional(),
  ctaLink: z.string().optional(),
});

// Avatar 组件 schema
const avatarPropsSchema = z.object({
  imageUrl: z.string().default("https://via.placeholder.com/200"),
  size: z.enum(["sm", "md", "lg", "xl"]).default("lg"),
  shape: z.enum(["circle", "square", "rounded"]).default("circle"),
});

// Text 组件 schema
const textPropsSchema = z.object({
  content: z.string().default("这是一段文本内容"),
  fontSize: z.enum(["sm", "base", "lg", "xl", "2xl"]).default("base"),
  fontWeight: z.enum(["normal", "medium", "semibold", "bold"]).default("normal"),
  color: z.string().default("text-gray-700"),
});

// Button 组件 schema
const buttonPropsSchema = z.object({
  text: z.string().default("点击按钮"),
  link: z.string().optional(),
  variant: z.enum(["default", "outline", "ghost", "secondary"]).default("default"),
  size: z.enum(["default", "sm", "lg"]).default("default"),
});

// Gallery 组件 schema
const galleryImageSchema = z.object({
  url: z.string().optional(),
  title: z.string().optional(),
});

const galleryPropsSchema = z.object({
  images: z.array(galleryImageSchema).default([
    { url: "https://via.placeholder.com/300", title: "图片 1" },
    { url: "https://via.placeholder.com/300", title: "图片 2" },
    { url: "https://via.placeholder.com/300", title: "图片 3" },
  ]),
  columns: z.number().min(1).max(4).default(3),
});

// Contact 组件 schema
const contactPropsSchema = z.object({
  email: z.string().optional(),
  phone: z.string().optional(),
  address: z.string().optional(),
  showForm: z.boolean().default(false),
});

// Social 组件 schema
const socialLinkSchema = z.object({
  platform: z.enum(["twitter", "github", "linkedin", "instagram", "youtube"]),
  url: z.string().optional(),
});

const socialPropsSchema = z.object({
  links: z.array(socialLinkSchema).default([
    { platform: "twitter", url: "https://twitter.com" },
    { platform: "github", url: "https://github.com" },
    { platform: "linkedin", url: "https://linkedin.com" },
  ]),
  size: z.enum(["sm", "md", "lg"]).default("md"),
});

// Divider 组件 schema
const dividerPropsSchema = z.object({
  style: z.enum(["solid", "dashed", "dotted"]).default("solid"),
  color: z.string().default("border-gray-300"),
});

// Card 组件 schema
const cardPropsSchema = z.object({
  title: z.string().default("卡片标题"),
  description: z.string().default("这是卡片的描述内容"),
  image: z.string().optional(),
  link: z.string().optional(),
});

// Section 组件 schema
const sectionPropsSchema = z.object({
  title: z.string().default("区域标题"),
  backgroundColor: z.string().default("bg-gray-50"),
  padding: z.enum(["sm", "md", "lg"]).default("md"),
});

// Schema 映射表
const propsSchemas: Record<ComponentType, z.ZodType<Record<string, unknown>>> = {
  hero: heroPropsSchema,
  avatar: avatarPropsSchema,
  text: textPropsSchema,
  button: buttonPropsSchema,
  gallery: galleryPropsSchema,
  contact: contactPropsSchema,
  social: socialPropsSchema,
  divider: dividerPropsSchema,
  card: cardPropsSchema,
  section: sectionPropsSchema,
};

// 校验结果类型
export interface ValidationResult<T> {
  success: boolean;
  data: T;
  errors: string[];
}

// 解析和校验 props
export function parseComponentProps<T>(
  componentType: ComponentType,
  props: Record<string, unknown>
): ValidationResult<T> {
  const schema = propsSchemas[componentType];
  
  if (!schema) {
    return {
      success: false,
      data: props as T,
      errors: [`未知的组件类型: ${componentType}`],
    };
  }

  const result = schema.safeParse(props);

  if (result.success) {
    return {
      success: true,
      data: result.data as T,
      errors: [],
    };
  } else {
    // 如果有错误，返回默认值
    const defaults = componentDefaults[componentType]?.props || {};
    return {
      success: false,
      data: { ...defaults, ...props } as T,
      errors: result.error.issues.map((e) => `${e.path.join(".")}: ${e.message}`),
    };
  }
}

// Hook: 使用组件 props
export function useComponentProps<T>(
  component: ComponentConfig
): {
  props: T;
  style: ComponentConfig["style"];
  isValid: boolean;
  errors: string[];
} {
  return useMemo(() => {
    const validation = parseComponentProps<T>(component.type, component.props);
    return {
      props: validation.data,
      style: component.style,
      isValid: validation.success,
      errors: validation.errors,
    };
  }, [component.type, component.props, component.style]);
}

// Hook: 批量校验组件
export function useValidateComponents(components: ComponentConfig[]): {
  validComponents: ComponentConfig[];
  invalidComponents: Array<{ component: ComponentConfig; errors: string[] }>;
} {
  return useMemo(() => {
    const valid: ComponentConfig[] = [];
    const invalid: Array<{ component: ComponentConfig; errors: string[] }> = [];

    for (const component of components) {
      const result = parseComponentProps(component.type, component.props);
      if (result.success) {
        valid.push(component);
      } else {
        invalid.push({ component, errors: result.errors });
      }
    }

    return { validComponents: valid, invalidComponents: invalid };
  }, [components]);
}

// 检查组件是否为空或默认值
export function isComponentEmptyOrDefault(component: ComponentConfig): boolean {
  const defaultConfig = componentDefaults[component.type];
  if (!defaultConfig) return false;

  const props = component.props;
  const defaultProps = defaultConfig.props;

  for (const key of Object.keys(props)) {
    const value = props[key];
    const defaultValue = defaultProps[key];

    if (typeof value === "string" && (!value || value.trim() === "")) {
      return true;
    }

    if (typeof value === "string" && typeof defaultValue === "string") {
      if (value !== defaultValue && value.trim() !== "") {
        return false;
      }
    } else if (JSON.stringify(value) !== JSON.stringify(defaultValue)) {
      if (Array.isArray(value) && value.length > 0) {
        return false;
      }
    }
  }

  return true;
}

// 导出所有 schemas 供外部使用
export {
  heroPropsSchema,
  avatarPropsSchema,
  textPropsSchema,
  buttonPropsSchema,
  galleryPropsSchema,
  contactPropsSchema,
  socialPropsSchema,
  dividerPropsSchema,
  cardPropsSchema,
  sectionPropsSchema,
  propsSchemas,
};
