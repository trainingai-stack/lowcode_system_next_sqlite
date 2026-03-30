import z from "zod";
import type { ComponentType } from "@/types/builder";
import { componentDefaults } from "./defaults";

const styleSchema = z.object({
  padding: z.string().optional(),
  margin: z.string().optional(),
  backgroundColor: z.string().optional(),
  textAlign: z.enum(["left", "center", "right"]).optional(),
});

const baseComponentSchema = z.object({
  id: z.string(),
  type: z.string(),
  style: styleSchema.optional(),
});

export const heroSchema = baseComponentSchema.extend({
  type: z.literal("hero"),
  props: z.object({
    title: z.string().default("欢迎来到我的页面"),
    subtitle: z.string().optional(),
    backgroundImage: z.string().optional(),
    ctaText: z.string().optional(),
    ctaLink: z.string().optional(),
  }),
});

export const avatarSchema = baseComponentSchema.extend({
  type: z.literal("avatar"),
  props: z.object({
    imageUrl: z.string().default("https://via.placeholder.com/200"),
    size: z.enum(["sm", "md", "lg", "xl"]).default("lg"),
    shape: z.enum(["circle", "square", "rounded"]).default("circle"),
  }),
});

export const textSchema = baseComponentSchema.extend({
  type: z.literal("text"),
  props: z.object({
    content: z.string().default("这是一段文本内容"),
    fontSize: z.enum(["sm", "base", "lg", "xl", "2xl"]).default("base"),
    fontWeight: z.enum(["normal", "medium", "semibold", "bold"]).default("normal"),
    color: z.string().optional(),
  }),
});

export const buttonSchema = baseComponentSchema.extend({
  type: z.literal("button"),
  props: z.object({
    text: z.string().default("点击按钮"),
    link: z.string().optional(),
    variant: z.enum(["default", "outline", "ghost", "secondary"]).default("default"),
    size: z.enum(["sm", "md", "lg"]).default("md"),
  }),
});

export const gallerySchema = baseComponentSchema.extend({
  type: z.literal("gallery"),
  props: z.object({
    images: z.array(
      z.object({
        url: z.string().optional(),
        title: z.string().optional(),
      })
    ).default([]),
    columns: z.number().min(1).max(4).default(3),
  }),
});

export const contactSchema = baseComponentSchema.extend({
  type: z.literal("contact"),
  props: z.object({
    email: z.string().optional(),
    phone: z.string().optional(),
    address: z.string().optional(),
    showForm: z.boolean().default(false),
  }),
});

export const socialSchema = baseComponentSchema.extend({
  type: z.literal("social"),
  props: z.object({
    links: z.array(
      z.object({
        platform: z.enum(["twitter", "github", "linkedin", "instagram", "youtube"]),
        url: z.string().optional(),
      })
    ).default([]),
    size: z.enum(["sm", "md", "lg"]).default("md"),
  }),
});

export const dividerSchema = baseComponentSchema.extend({
  type: z.literal("divider"),
  props: z.object({
    style: z.enum(["solid", "dashed", "dotted"]).default("solid"),
    color: z.string().optional(),
  }),
});

export const cardSchema = baseComponentSchema.extend({
  type: z.literal("card"),
  props: z.object({
    title: z.string().default("卡片标题"),
    description: z.string().default("这是卡片的描述内容"),
    image: z.string().optional(),
    link: z.string().optional(),
  }),
});

export const sectionSchema = baseComponentSchema.extend({
  type: z.literal("section"),
  props: z.object({
    title: z.string().default("区域标题"),
    backgroundColor: z.string().optional(),
    padding: z.enum(["sm", "md", "lg"]).default("md"),
  }),
});

export const componentSchema = z.union([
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
]);

export const pageSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, "页面标题不能为空"),
  slug: z.string().min(1, "页面 slug 不能为空"),
  description: z.string().optional(),
  components: z.array(componentSchema),
});

export const createPageSchema = z.object({
  title: z.string().min(1, "页面标题不能为空"),
  slug: z.string().min(1, "页面 slug 不能为空"),
  description: z.string().optional(),
  components: z.array(componentSchema).default([]),
});

export const updatePageSchema = z.object({
  title: z.string().min(1, "页面标题不能为空").optional(),
  slug: z.string().min(1, "页面 slug 不能为空").optional(),
  description: z.string().nullable().optional(),
  components: z.union([
    z.array(componentSchema),
    z.string()
  ]).optional(),
});

export const schemaMap = {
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
} as const;

export type HeroProps = z.infer<typeof heroSchema>["props"];
export type AvatarProps = z.infer<typeof avatarSchema>["props"];
export type TextProps = z.infer<typeof textSchema>["props"];
export type ButtonProps = z.infer<typeof buttonSchema>["props"];
export type GalleryProps = z.infer<typeof gallerySchema>["props"];
export type ContactProps = z.infer<typeof contactSchema>["props"];
export type SocialProps = z.infer<typeof socialSchema>["props"];
export type DividerProps = z.infer<typeof dividerSchema>["props"];
export type CardProps = z.infer<typeof cardSchema>["props"];
export type SectionProps = z.infer<typeof sectionSchema>["props"];

export function validateAndDefaultProps(
  type: ComponentType,
  props: Record<string, unknown>
): Record<string, unknown> {
  const schema = schemaMap[type];
  if (!schema) {
    return props;
  }
  
  const defaults = componentDefaults[type]?.props || {};
  const mergedProps = { ...defaults, ...props };
  
  const result = schema.safeParse({ ...props, id: "temp", props: mergedProps });
  if (result.success) {
    return result.data.props;
  }
  
  return mergedProps;
}
