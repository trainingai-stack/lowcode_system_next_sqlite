"use client";

import type { ComponentConfig, ButtonProps } from "@/types/builder";
import { useComponentProps } from "@/hooks/useComponentProps";
import { getTextAlignClass } from "@/lib/styles/componentStyles";
import Button from "@/components/shadcnui/button";

interface ButtonComponentProps {
  component: ComponentConfig;
}

export function ButtonComponent({ component }: ButtonComponentProps) {
  const { props, style } = useComponentProps<ButtonProps>(component);
  const { text, link, variant, size } = props;

  const alignClass = getTextAlignClass(style?.textAlign);

  const buttonElement = (
    <Button variant={variant} size={size}>
      {text}
    </Button>
  );

  return (
    <div className={`${style?.padding || "py-4"} ${alignClass}`}>
      {link ? (
        <a href={link} target="_blank" rel="noopener noreferrer">
          {buttonElement}
        </a>
      ) : (
        buttonElement
      )}
    </div>
  );
}

export default ButtonComponent;
