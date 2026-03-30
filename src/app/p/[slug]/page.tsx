import { Metadata } from "next";
import { notFound } from "next/navigation";
import prisma from "@/lib/database/dbClient";
import { PublishedComponentRenderer } from "@/components/PublishedComponents/PublishedComponentRenderer";
import type { ComponentConfig } from "@/types/builder";

interface PublishedPageProps {
  params: Promise<{ slug: string }>;
}

// 页面数据缓存
let pageCache: Map<string, { page: any; components: ComponentConfig[]; timestamp: number }> = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5分钟缓存

// 组件默认值缓存
let componentDefaultsCache: Map<string, ComponentConfig> = new Map();

async function getPageData(slug: string) {
  const cached = pageCache.get(slug);
  const now = Date.now();
  
  if (cached && now - cached.timestamp < CACHE_DURATION) {
    return cached;
  }

  const page = await prisma.page.findUnique({
    where: { slug },
    select: {
      id: true,
      title: true,
      slug: true,
      description: true,
      components: true,
    },
  });

  if (!page) {
    return null;
  }

  let components: ComponentConfig[] = [];
  if (typeof page.components === "string") {
    try {
      components = JSON.parse(page.components) as ComponentConfig[];
    } catch {
      components = [];
    }
  } else if (Array.isArray(page.components)) {
    components = JSON.parse(JSON.stringify(page.components)) as ComponentConfig[];
  }

  const result = { page, components, timestamp: now };
  pageCache.set(slug, result);
  return result;
}

export async function generateMetadata({ params }: PublishedPageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getPageData(slug);

  if (!data) {
    return {
      title: "页面不存在",
    };
  }

  return {
    title: data.page.title,
    description: data.page.description || undefined,
  };
}

export const revalidate = 60;

export default async function PublishedPage({ params }: PublishedPageProps) {
  const { slug } = await params;
  const data = await getPageData(slug);

  if (!data) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      {data.components.map((component) => (
        <PublishedComponentRenderer
          key={component.id}
          component={component}
        />
      ))}
    </main>
  );
}
