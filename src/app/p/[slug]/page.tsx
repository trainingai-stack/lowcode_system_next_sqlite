import { Metadata } from "next";
import { notFound } from "next/navigation";
import prisma from "@/lib/database/dbClient";
import { PublishedComponentRenderer } from "@/components/PublishedComponents/PublishedComponentRenderer";
import type { ComponentConfig } from "@/types/builder";

interface PublishedPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PublishedPageProps): Promise<Metadata> {
  const { slug } = await params;

  const page = await prisma.page.findUnique({
    where: { slug },
  });

  if (!page) {
    return {
      title: "页面不存在",
    };
  }

  return {
    title: page.title,
    description: page.description || undefined,
  };
}

export const revalidate = 60;

export default async function PublishedPage({ params }: PublishedPageProps) {
  const { slug } = await params;

  const page = await prisma.page.findUnique({
    where: { slug },
  });

  if (!page) {
    notFound();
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

  return (
    <main className="min-h-screen bg-white">
      {components.map((component) => (
        <PublishedComponentRenderer
          key={component.id}
          component={component}
        />
      ))}
    </main>
  );
}
