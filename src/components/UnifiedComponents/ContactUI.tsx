"use client";

import type { ComponentConfig } from "@/types/builder";
import { useComponentProps } from "@/hooks/useComponentProps";
import type { ContactProps } from "@/lib/builder/componentSchemas";

interface ContactUIProps {
  component: ComponentConfig;
}

export function ContactUI({ component }: ContactUIProps) {
  const { props, style } = useComponentProps<"contact">(component);
  const { email, phone, address } = props as ContactProps;

  return (
    <div className={`${style?.padding || "py-8"} ${style?.textAlign === "center" ? "text-center" : ""}`}>
      <h3 className="text-lg font-semibold mb-4">联系方式</h3>
      <div className="space-y-2 text-gray-700">
        {email && (
          <p>
            📧 <a href={`mailto:${email}`} className="text-blue-600 hover:underline">{email}</a>
          </p>
        )}
        {phone && (
          <p>
            📱 <a href={`tel:${phone}`} className="text-blue-600 hover:underline">{phone}</a>
          </p>
        )}
        {address && (
          <p>
            📍 {address}
          </p>
        )}
      </div>
    </div>
  );
}
