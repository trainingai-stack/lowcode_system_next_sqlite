"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { BuilderProvider } from "@/components/Builder/BuilderProvider";
import { Toolbar } from "@/components/Builder/Toolbar";
import { ComponentPanel } from "@/components/Builder/ComponentPanel";
import { Canvas } from "@/components/Builder/Canvas";
import { PropertyPanel } from "@/components/Builder/PropertyPanel";
import { useBuilderContext } from "@/components/Builder/BuilderProvider";
import type { ComponentConfig } from "@/types/builder";

interface PageData {
  id: string;
  title: string;
  slug: string;
  description?: string;
  components: ComponentConfig[];
  isPublished: boolean;
}

function BuilderEditorContent({ pageId, pageData, onRefresh }: { pageId: string; pageData: PageData; onRefresh: () => void }) {
  const { components } = useBuilderContext();
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const lastSavedComponents = useRef<string>(JSON.stringify(pageData.components));
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const saveToDatabase = useCallback(async (componentsToSave: ComponentConfig[], publish: boolean = false) => {
    if (!pageData) return;

    try {
      setSaveStatus("saving");
      const saveData = {
        title: pageData.title,
        slug: pageData.slug,
        description: pageData.description,
        components: JSON.stringify(componentsToSave),
        isPublished: publish ? true : pageData.isPublished,
      };

      const response = await fetch(`/api/builder/pages/${pageId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(saveData),
      });

      if (!response.ok) {
        throw new Error("保存失败");
      }

      lastSavedComponents.current = JSON.stringify(componentsToSave);
      setSaveStatus("saved");
      
      if (publish) {
        onRefresh();
      }
      
      setTimeout(() => setSaveStatus("idle"), 2000);
    } catch (err) {
      console.error("Auto save error:", err);
      setSaveStatus("error");
    }
  }, [pageId, pageData, onRefresh]);

  useEffect(() => {
    const currentComponentsStr = JSON.stringify(components);
    if (currentComponentsStr !== lastSavedComponents.current) {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
      saveTimeoutRef.current = setTimeout(() => {
        saveToDatabase(components);
      }, 500);
    }

    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [components, saveToDatabase]);

  const handleSave = async () => {
    if (!pageData) return;

    try {
      setIsSaving(true);
      await saveToDatabase(components);
      alert("页面已保存");
    } catch (err) {
      console.error("Save error:", err);
      alert(err instanceof Error ? err.message : "保存失败");
    } finally {
      setIsSaving(false);
    }
  };

  const handlePublish = async () => {
    if (!pageData) return;

    try {
      setIsSaving(true);
      await saveToDatabase(components, true);
      alert(pageData.isPublished ? "页面已更新发布！" : "页面已发布上线！");
    } catch (err) {
      console.error("Publish error:", err);
      alert(err instanceof Error ? err.message : "发布失败");
    } finally {
      setIsSaving(false);
    }
  };

  if (!pageData) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-gray-600">加载中...</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col pt-16">
      <Toolbar
        pageTitle={pageData.title}
        pageSlug={pageData.slug}
        isPublished={pageData.isPublished}
        onSave={handleSave}
        onPublish={handlePublish}
        isSaving={isSaving}
      />
      <div className="flex flex-1 overflow-hidden">
        <div className="w-64 overflow-y-auto">
          <ComponentPanel />
        </div>
        <div className="flex-1 overflow-y-auto">
          <Canvas />
        </div>
        <div className="w-80 overflow-y-auto">
          <PropertyPanel />
        </div>
      </div>
    </div>
  );
}

export default function BuilderEditorPage({
  params,
}: {
  params: Promise<{ pageId: string }>;
}) {
  const [pageId, setPageId] = useState<string | null>(null);
  const [pageData, setPageData] = useState<PageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    params.then((p) => setPageId(p.pageId));
  }, [params]);

  const fetchPage = useCallback(async () => {
    if (!pageId) return;

    try {
      setLoading(true);
      const response = await fetch(`/api/builder/pages/${pageId}`);
      if (!response.ok) throw new Error("获取页面失败");
      const data = await response.json();

      const parsedData = {
        ...data,
        components: typeof data.components === "string"
          ? JSON.parse(data.components)
          : data.components,
      };

      setPageData(parsedData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "获取页面失败");
    } finally {
      setLoading(false);
    }
  }, [pageId]);

  useEffect(() => {
    fetchPage();
  }, [fetchPage]);

  if (!pageId) {
    return <div>加载中...</div>;
  }

  if (error) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.href = "/builder"}
            className="text-blue-600 hover:underline"
          >
            返回列表
          </button>
        </div>
      </div>
    );
  }

  if (loading || !pageData) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-gray-600">加载中...</p>
      </div>
    );
  }

  return (
    <BuilderProvider initialComponents={pageData.components}>
      <BuilderEditorContent pageId={pageId} pageData={pageData} onRefresh={fetchPage} />
    </BuilderProvider>
  );
}
