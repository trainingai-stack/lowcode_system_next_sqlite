"use client";

import type { ComponentConfig, SocialProps } from '@/types/builder';
import { useProps } from '@/hooks/useComponentProps';
import { applyComponentStyle, socialSizeClasses } from '@/lib/builder/styles';

export interface BaseSocialProps {
  component: ComponentConfig;
  isSelected?: boolean;
  onSelect?: (e: React.MouseEvent) => void;
  isEditorMode?: boolean;
}

const socialIcons: Record<string, string> = {
  twitter: '🐦',
  github: '🐙',
  linkedin: '💼',
  instagram: '📷',
  youtube: '📺',
};

export function BaseSocial({ component }: BaseSocialProps) {
  const props = useProps<SocialProps>(component);
  const { style } = component;
  const { links = [], size = 'md' } = props;

  return (
    <div className={applyComponentStyle(style)}>
      <div className="flex justify-center gap-4">
        {links.map((link, index) => (
          <a
            key={index}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${socialSizeClasses[size]} flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors text-gray-700`}
            title={link.platform}
          >
            {socialIcons[link.platform] || '🔗'}
          </a>
        ))}
      </div>
    </div>
  );
}

BaseSocial.displayName = 'BaseSocial';
