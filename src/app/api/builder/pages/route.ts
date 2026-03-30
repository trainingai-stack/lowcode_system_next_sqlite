import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/database/dbClient";
import { createPageSchema } from "@/lib/builder/componentSchemas";
import { z } from "zod";

export async function GET() {
  try {
    const pages = await prisma.page.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        slug: true,
        description: true,
        isPublished: true,
        createdAt: true,
      },
    });
    return NextResponse.json(pages);
  } catch (error) {
    console.error("获取页面列表失败:", error);
    return NextResponse.json(
      { error: "获取页面列表失败" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const validatedData = createPageSchema.parse(body);

    const existingPage = await prisma.page.findUnique({
      where: { slug: validatedData.slug },
    });

    if (existingPage) {
      return NextResponse.json(
        { error: "页面 slug 已存在" },
        { status: 400 }
      );
    }

    const page = await prisma.page.create({
      data: {
        title: validatedData.title,
        slug: validatedData.slug,
        description: validatedData.description,
        components: JSON.stringify(validatedData.components),
        isPublished: false,
      },
    });

    return NextResponse.json(page, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "数据验证失败", details: error.issues },
        { status: 400 }
      );
    }

    console.error("创建页面失败:", error);
    return NextResponse.json(
      { error: "创建页面失败" },
      { status: 500 }
    );
  }
}
