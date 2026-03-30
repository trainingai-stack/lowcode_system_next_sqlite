import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/database/dbClient";
import { updatePageSchema } from "@/lib/builder/schemas";
import { componentDefaults } from "@/lib/builder/defaults";
import { z } from "zod";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const page = await prisma.page.findUnique({
      where: { id },
    });

    if (!page) {
      return NextResponse.json(
        { error: "页面不存在" },
        { status: 404 }
      );
    }

    return NextResponse.json(page);
  } catch (error) {
    console.error("获取页面失败:", error);
    return NextResponse.json(
      { error: "获取页面失败" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    let processedBody = { ...body };
    if (typeof processedBody.components === "string") {
      try {
        processedBody.components = JSON.parse(processedBody.components);
      } catch (e) {
        console.error("Failed to parse components JSON:", e);
        processedBody.components = [];
      }
    }

    // 合并组件默认值，确保校验通过
    if (Array.isArray(processedBody.components)) {
      processedBody.components = processedBody.components.map((comp: any) => {
        const componentType = comp.type as keyof typeof componentDefaults;
        const defaults = { ...componentDefaults[componentType] };
        return {
          ...comp,
          props: {
            ...defaults.props,
            ...comp.props,
          },
          style: {
            ...defaults.style,
            ...comp.style,
          },
        };
      });
    }

    const validatedData = updatePageSchema.parse(processedBody);

    const existingPage = await prisma.page.findUnique({
      where: { id },
    });

    if (!existingPage) {
      return NextResponse.json(
        { error: "页面不存在" },
        { status: 404 }
      );
    }

    if (validatedData.slug && validatedData.slug !== existingPage.slug) {
      const slugExists = await prisma.page.findUnique({
        where: { slug: validatedData.slug },
      });

      if (slugExists) {
        return NextResponse.json(
          { error: "页面 slug 已存在" },
          { status: 400 }
        );
      }
    }

    const updateData: any = {};
    if (validatedData.title) updateData.title = validatedData.title;
    if (validatedData.slug) updateData.slug = validatedData.slug;
    if (validatedData.description !== undefined) updateData.description = validatedData.description;
    if (validatedData.components) {
      updateData.components = typeof validatedData.components === "string"
        ? validatedData.components
        : JSON.stringify(validatedData.components);
    }
    if (body.isPublished !== undefined) {
      updateData.isPublished = body.isPublished;
    }

    const updatedPage = await prisma.page.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json(updatedPage);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "数据验证失败", details: error.issues },
        { status: 400 }
      );
    }

    console.error("更新页面失败:", error);
    return NextResponse.json(
      { error: "更新页面失败" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const existingPage = await prisma.page.findUnique({
      where: { id },
    });

    if (!existingPage) {
      return NextResponse.json(
        { error: "页面不存在" },
        { status: 404 }
      );
    }

    await prisma.page.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("删除页面失败:", error);
    return NextResponse.json(
      { error: "删除页面失败" },
      { status: 500 }
    );
  }
}
