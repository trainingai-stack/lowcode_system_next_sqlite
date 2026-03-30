"use client";

import Button from "@/components/shadcnui/button";
import Link from "next/link";

interface ToolbarProps {
  pageTitle: string;
  pageSlug: string;
  isPublished: boolean;
  onSave: () => void;
  onPublish: () => void;
  isSaving: boolean;
}

export function Toolbar({ pageTitle, pageSlug, isPublished, onSave, onPublish, isSaving }: ToolbarProps) {
  return (
    <div className="border-b border-gray-200 bg-white px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">{pageTitle}</h1>
          <p className="text-sm text-gray-500">
            编辑页面
            {isPublished && (
              <span className="ml-2 inline-flex items-center rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-800">
                已发布
              </span>
            )}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {isPublished && (
            <Link
              href={`/p/${pageSlug}`}
              target="_blank"
              className="text-sm text-blue-600 hover:underline"
            >
              查看线上页面 →
            </Link>
          )}
          <Button onClick={onSave} disabled={isSaving} variant="outline">
            {isSaving ? "保存中..." : "保存"}
          </Button>
          <Button onClick={onPublish} disabled={isSaving}>
            {isPublished ? "更新发布" : "发布上线"}
          </Button>
        </div>
      </div>
    </div>
  );
}
