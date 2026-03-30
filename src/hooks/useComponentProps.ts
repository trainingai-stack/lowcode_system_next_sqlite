"use client";

import { useMemo } from "react";
import type { ComponentConfig, ComponentType } from "@/types/builder";
import { validateAndDefaultProps } from "@/lib/builder/componentSchemas";
import { componentDefaults } from "@/lib/builder/defaults";
import {
  sizeClasses,
  shapeClasses,
  fontSizeClasses,
  fontWeightClasses,
  gridColumnsClasses,
  dividerStyleClasses,
  paddingClasses,
  textAlignClasses,
  platformIcons,
} from "@/lib/builder/styles";

export interface ProcessedComponentProps<T = Record<string, unknown>> {
  props: T;
  style: ComponentConfig["style"];
  classes: {
    size?: string;
    shape?: string;
    fontSize?: string;
    fontWeight?: string;
    gridColumns?: string;
    dividerStyle?: string;
    padding?: string;
    textAlign?: string;
  };
  platformIcons: typeof platformIcons;
}

export function useComponentProps<T extends ComponentType>(
  component: ComponentConfig
): ProcessedComponentProps {
  const { type, props: rawProps, style } = component;

  const processedProps = useMemo(() => {
    return validateAndDefaultProps(type, rawProps);
  }, [type, rawProps]);

  const classes = useMemo(() => {
    const result: ProcessedComponentProps["classes"] = {};

    switch (type) {
      case "avatar": {
        const avatarProps = processedProps as { size?: string; shape?: string };
        result.size = sizeClasses.avatar[avatarProps.size as keyof typeof sizeClasses.avatar] || sizeClasses.avatar.lg;
        result.shape = shapeClasses[avatarProps.shape as keyof typeof shapeClasses] || shapeClasses.circle;
        break;
      }

      case "text": {
        const textProps = processedProps as { fontSize?: string; fontWeight?: string };
        result.fontSize = fontSizeClasses[textProps.fontSize as keyof typeof fontSizeClasses] || fontSizeClasses.base;
        result.fontWeight = fontWeightClasses[textProps.fontWeight as keyof typeof fontWeightClasses] || fontWeightClasses.normal;
        break;
      }

      case "button": {
        const buttonProps = processedProps as { size?: string };
        result.size = buttonProps.size || "md";
        break;
      }

      case "gallery": {
        const galleryProps = processedProps as { columns?: number };
        result.gridColumns = gridColumnsClasses[galleryProps.columns as keyof typeof gridColumnsClasses] || gridColumnsClasses[2];
        break;
      }

      case "divider": {
        const dividerProps = processedProps as { style?: string };
        result.dividerStyle = dividerStyleClasses[dividerProps.style as keyof typeof dividerStyleClasses] || dividerStyleClasses.solid;
        break;
      }

      case "section": {
        const sectionProps = processedProps as { padding?: string };
        result.padding = paddingClasses[sectionProps.padding as keyof typeof paddingClasses] || paddingClasses.md;
        break;
      }

      case "social": {
        const socialProps = processedProps as { size?: string };
        result.size = sizeClasses.social[socialProps.size as keyof typeof sizeClasses.social] || sizeClasses.social.md;
        break;
      }
    }

    if (style?.textAlign) {
      result.textAlign = textAlignClasses[style.textAlign as keyof typeof textAlignClasses];
    }

    return result;
  }, [type, processedProps, style]);

  return {
    props: processedProps,
    style,
    classes,
    platformIcons,
  };
}

export function useValidatedComponent<T extends ComponentType>(
  component: ComponentConfig
): {
  isValid: boolean;
  validatedComponent: ComponentConfig;
  errors: string[];
} {
  const result = useMemo(() => {
    const defaults = componentDefaults[component.type as ComponentType];
    
    const validatedComponent: ComponentConfig = {
      id: component.id,
      type: component.type,
      props: { ...defaults?.props, ...component.props },
      style: { ...defaults?.style, ...component.style },
    };

    return {
      isValid: true,
      validatedComponent,
      errors: [],
    };
  }, [component]);

  return result;
}
