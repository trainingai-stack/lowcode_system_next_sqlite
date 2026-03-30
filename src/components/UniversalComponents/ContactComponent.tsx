"use client";

import type { ComponentConfig, ContactProps } from "@/types/builder";
import { useComponentProps } from "@/hooks/useComponentProps";
import { getTextAlignClass } from "@/lib/styles/componentStyles";

interface ContactComponentProps {
  component: ComponentConfig;
}

export function ContactComponent({ component }: ContactComponentProps) {
  const { props, style } = useComponentProps<ContactProps>(component);
  const { email, phone, address } = props;

  const alignClass = getTextAlignClass(style?.textAlign);

  return (
    <div className={`${style?.padding || "py-8"} ${alignClass}`}>
      <h3 className="text-lg font-semibold mb-4 text-gray-900">联系方式</h3>
      <div className="space-y-2 text-gray-700">
        {email && (
          <p>
            <span className="mr-2">📧</span>
            <a href={`mailto:${email}`} className="text-blue-600 hover:underline">
              {email}
            </a>
          </p>
        )}
        {phone && (
          <p>
            <span className="mr-2">📱</span>
            <a href={`tel:${phone}`} className="text-blue-600 hover:underline">
              {phone}
            </a>
          </p>
        )}
        {address && (
          <p>
            <span className="mr-2">📍</span>
            {address}
          </p>
        )}
      </div>
    </div>
  );
}

export default ContactComponent;
