"use client";

import type { ComponentConfig, ContactProps } from '@/types/builder';
import { useProps } from '@/hooks/useComponentProps';
import { applyComponentStyle } from '@/lib/builder/styles';

export interface BaseContactProps {
  component: ComponentConfig;
  isSelected?: boolean;
  onSelect?: (e: React.MouseEvent) => void;
  isEditorMode?: boolean;
}

export function BaseContact({ component }: BaseContactProps) {
  const props = useProps<ContactProps>(component);
  const { style } = component;
  const { email, phone, address, showForm } = props;

  return (
    <div className={applyComponentStyle(style)}>
      <div className="max-w-2xl mx-auto">
        <div className="space-y-4">
          {email && (
            <div className="flex items-center justify-center gap-2">
              <span className="text-gray-500">📧</span>
              <a href={`mailto:${email}`} className="text-blue-600 hover:underline">
                {email}
              </a>
            </div>
          )}
          {phone && (
            <div className="flex items-center justify-center gap-2">
              <span className="text-gray-500">📞</span>
              <a href={`tel:${phone}`} className="text-blue-600 hover:underline">
                {phone}
              </a>
            </div>
          )}
          {address && (
            <div className="flex items-center justify-center gap-2">
              <span className="text-gray-500">📍</span>
              <span className="text-gray-700">{address}</span>
            </div>
          )}
        </div>

        {showForm && (
          <form className="mt-8 space-y-4 max-w-md mx-auto">
            <input
              type="text"
              placeholder="您的姓名"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="email"
              placeholder="您的邮箱"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <textarea
              placeholder="您的留言"
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
              发送消息
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

BaseContact.displayName = 'BaseContact';
