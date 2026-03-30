"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Button from "@/components/shadcnui/button";
interface Page {
  id: string;
  title: string;
  slug: string;
  description?: string;
  createdAt: string;
export default function BuilderListPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPages();
  }, []);

  const fetchPages = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/builder/pages");
      if (!response.ok) throw new Error("获取页面列表失败");
      const data = await response.json();
      setPages(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "获取页面列表失败");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("确定要删除这个页面吗？")) return;

    try {
      const response = await fetch(`/api/builder/pages/${id}`, {
  const handleDelete = async (id: string) => {
      alert(err instanceof Error ? err.message : "删除失败");
    }
  };

  const handleCreateNew = async () => {
    const title = prompt("请输入页面标题:");
    if (!title) return;

    const slug = prompt("请输入页面 slug (URL 路径):");
    if (!slug) return;

    try {
      const response = await fetch("/api/builder/pages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          slug,
          components: [],
        }),
      });

      if (!response.ok) throw new Error("创建失败");
      const newPage = await response.json();
      router.push(`/builder/${newPage.id}`);
    } catch (err) {
      alert(err instanceof Error ? err.message : "创建失败");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 pt-24">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">页面搭建</h1>
            <p className="mt-2 text-gray-600">创建和管理你的个人页面</p>
          </div>
          <Button onClick={handleCreateNew} size="lg">
                      <p className="mt-2 text-gray-600">{page.description}</p>
                    )}
                    <p className="mt-2 text-xs text-gray-500">
                      创建于: {new Date(page.createdAt).toLocaleDateString("zh-CN")}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/builder/${page.id}`}>
                      <Button variant="outline">编辑</Button>
                    </Link>
                    <Button
                      variant="destructive"
                      onClick={() => handleDelete(page.id)}
                    >
                      删除
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
