"use client";

import type { ComponentConfig, SectionProps } from '@/types/builder';
import { useProps } from '@/hooks/useComponentProps';
import { applyComponentStyle, sectionPaddingClasses } from '@/lib/builder/styles';

export interface BaseSectionProps {
  component: ComponentConfig;
  isSelected?: boolean;
  onSelect?: (e: React.MouseEvent) => void;
  isEditorMode?: boolean;
}

export function BaseSection({ component }: BaseSectionProps) {
  const props = useProps<SectionProps>(component);
  const { style } = component;
  const { title, backgroundColor, padding } = props;

  return (
    <section
      className={`${sectionPaddingClasses[padding]} ${backgroundColor || 'bg-gray-50'}`}
    >
      <div className="max-w-6xl mx-auto px-4">
        {title && (
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">{title}</h2>
        )}
        <div className={applyComponentStyle(style)}>
          {/* Section content area - can be extended with nested components */}
        </div>
      </div>
    </section>
  );
}

BaseSection.displayName = 'BaseSection';
