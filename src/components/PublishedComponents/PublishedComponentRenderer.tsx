// 发布页面组件渲染器 - 纯服务端版本
// 此文件不包含任何 "use client" 指令，可安全用于服务端渲染

import type { ComponentConfig, HeroProps, AvatarProps, TextProps, ButtonProps, GalleryProps, ContactProps, SocialProps, DividerProps, CardProps, SectionProps, ComponentType } from '@/types/builder';
import { applyComponentStyle, fontSizeClasses, fontWeightClasses, buttonVariantClasses, buttonSizeClasses, avatarSizeClasses, avatarShapeClasses, dividerStyleClasses, sectionPaddingClasses, socialSizeClasses, getGridColsClass } from '@/lib/builder/styles';
import { componentDefaults } from '@/lib/builder/defaults';

// 简单的 props 合并函数（用于服务端，不使用 Zod）
function mergeProps<T extends Record<string, any>>(component: ComponentConfig): T {
  const defaults = componentDefaults[component.type]?.props || {};
  return {
    ...defaults,
    ...component.props,
  } as T;
}

// 静态 Hero 组件 - 服务端安全版本
function StaticHero({ component }: { component: ComponentConfig }) {
  const props = mergeProps<HeroProps>(component);
  const { style } = component;
  const { title, subtitle, backgroundImage, ctaText } = props;

  return (
    <div
      className={`${applyComponentStyle(style)} ${style?.backgroundColor || 'bg-gradient-to-r from-blue-500 to-purple-600'} text-gray-900`}
      style={backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : {}}
    >
      <div className="mx-auto max-w-4xl px-4 text-center">
        <h1 className="text-4xl font-bold text-gray-900">{title}</h1>
        {subtitle && <p className="mt-4 text-xl text-gray-700">{subtitle}</p>}
        {ctaText && (
          <button className="mt-8 rounded-lg bg-white px-8 py-3 font-semibold text-blue-600 hover:bg-gray-100">
            {ctaText}
          </button>
        )}
      </div>
    </div>
  );
}

// 静态 Avatar 组件 - 服务端安全版本
function StaticAvatar({ component }: { component: ComponentConfig }) {
  const props = mergeProps<AvatarProps>(component);
  const { style } = component;
  const { imageUrl, size, shape } = props;

  return (
    <div className={applyComponentStyle(style)}>
      <img
        src={imageUrl}
        alt="Avatar"
        className={`${avatarSizeClasses[size]} ${avatarShapeClasses[shape]} mx-auto object-cover`}
      />
    </div>
  );
}

// 静态 Text 组件 - 服务端安全版本
function StaticText({ component }: { component: ComponentConfig }) {
  const props = mergeProps<TextProps>(component);
  const { style } = component;
  const { content, fontSize, fontWeight, color } = props;

  return (
    <div className={applyComponentStyle(style)}>
      <p
        className={`${fontSizeClasses[fontSize]} ${fontWeightClasses[fontWeight]} ${color || 'text-gray-700'}`}
      >
        {content}
      </p>
    </div>
  );
}

// 静态 Button 组件 - 服务端安全版本
function StaticButton({ component }: { component: ComponentConfig }) {
  const props = mergeProps<ButtonProps>(component);
  const { style } = component;
  const { text, variant, size, link } = props;

  const buttonContent = (
    <button className={`${buttonVariantClasses[variant]} ${buttonSizeClasses[size]} rounded-md font-medium transition-colors`}>
      {text}
    </button>
  );

  return (
    <div className={applyComponentStyle(style)}>
      {link ? (
        <a href={link} target="_blank" rel="noopener noreferrer">
          {buttonContent}
        </a>
      ) : (
        buttonContent
      )}
    </div>
  );
}

// 静态 Gallery 组件 - 服务端安全版本
function StaticGallery({ component }: { component: ComponentConfig }) {
  const props = mergeProps<GalleryProps>(component);
  const { style } = component;
  const { images = [], columns = 3 } = props;

  return (
    <div className={applyComponentStyle(style)}>
      <div className={`grid ${getGridColsClass(columns)} gap-4`}>
        {images.map((image, index) => (
          <div key={index} className="relative overflow-hidden rounded-lg">
            <img
              src={image.url}
              alt={image.title || `Image ${index + 1}`}
              className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
            />
            {image.title && (
              <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white p-2 text-sm">
                {image.title}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// 静态 Contact 组件 - 服务端安全版本
function StaticContact({ component }: { component: ComponentConfig }) {
  const props = mergeProps<ContactProps>(component);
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

// 静态 Social 组件 - 服务端安全版本
function StaticSocial({ component }: { component: ComponentConfig }) {
  const props = mergeProps<SocialProps>(component);
  const { style } = component;
  const { links = [], size = 'md' } = props;

  const socialIcons: Record<string, string> = {
    twitter: '🐦',
    github: '🐙',
    linkedin: '💼',
    instagram: '📷',
    youtube: '📺',
  };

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

// 静态 Divider 组件 - 服务端安全版本
function StaticDivider({ component }: { component: ComponentConfig }) {
  const props = mergeProps<DividerProps>(component);
  const { style } = component;
  const { style: dividerStyle, color = 'border-gray-300' } = props;

  return (
    <div className={applyComponentStyle(style)}>
      <hr className={`border-t-2 ${dividerStyleClasses[dividerStyle]} ${color}`} />
    </div>
  );
}

// 静态 Card 组件 - 服务端安全版本
function StaticCard({ component }: { component: ComponentConfig }) {
  const props = mergeProps<CardProps>(component);
  const { style } = component;
  const { title, description, image, link } = props;

  const cardContent = (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {image && (
        <img src={image} alt={title} className="w-full h-48 object-cover" />
      )}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </div>
  );

  return (
    <div className={applyComponentStyle(style)}>
      {link ? (
        <a href={link} target="_blank" rel="noopener noreferrer">
          {cardContent}
        </a>
      ) : (
        cardContent
      )}
    </div>
  );
}

// 静态 Section 组件 - 服务端安全版本
function StaticSection({ component }: { component: ComponentConfig }) {
  const props = mergeProps<SectionProps>(component);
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

type StaticComponent = React.ComponentType<{ component: ComponentConfig }>;

const componentMap: Record<ComponentType, StaticComponent> = {
  hero: StaticHero,
  avatar: StaticAvatar,
  text: StaticText,
  button: StaticButton,
  gallery: StaticGallery,
  contact: StaticContact,
  social: StaticSocial,
  divider: StaticDivider,
  card: StaticCard,
  section: StaticSection,
};

export interface PublishedComponentRendererProps {
  component: ComponentConfig;
}

export function PublishedComponentRenderer({ component }: PublishedComponentRendererProps) {
  const Component = componentMap[component.type];

  if (!Component) {
    return null;
  }

  return <Component component={component} />;
}
