"use client";

import React, { forwardRef, useMemo } from "react";
import type { ComponentConfig } from "@/types/builder";
import { componentDefaults } from "@/lib/builder/defaults";

export interface WithBuilderInteractionProps {
  component: ComponentConfig;
  isSelected: boolean;
  onSelect: (e: React.MouseEvent) => void;
  index?: number;
  totalCount?: number;
  onMoveUp?: (e: React.MouseEvent) => void;
  onMoveDown?: (e: React.MouseEvent) => void;
  onDelete?: (e: React.MouseEvent) => void;
}

export interface ComponentUIProps {
  component: ComponentConfig;
}

export interface BuilderContextValue {
  isEditMode: boolean;
  isSelected: boolean;
  onSelect: (e: React.MouseEvent) => void;
  onMoveUp?: (e: React.MouseEvent) => void;
  onMoveDown?: (e: React.MouseEvent) => void;
  onDelete?: (e: React.MouseEvent) => void;
  index?: number;
  totalCount?: number;
}

export const BuilderContext = React.createContext<BuilderContextValue>({
  isEditMode: false,
  isSelected: false,
  onSelect: () => {},
});

export function useBuilderContext() {
  return React.useContext(BuilderContext);
}

function isContentEmptyOrDefault(component: ComponentConfig): boolean {
  const defaultConfig = componentDefaults[component.type];
  if (!defaultConfig) return false;

  const props = component.props;
  const defaultProps = defaultConfig.props;

  for (const key of Object.keys(props)) {
    const value = props[key];
    const defaultValue = defaultProps[key];

    if (typeof value === "string" && (!value || value.trim() === "")) {
      return true;
    }

    if (typeof value === "string" && typeof defaultValue === "string") {
      if (value !== defaultValue && value.trim() !== "") {
        return false;
      }
    } else if (JSON.stringify(value) !== JSON.stringify(defaultValue)) {
      if (Array.isArray(value) && value.length > 0) {
        return false;
      }
    }
  }

  return true;
}

interface WrapperComponentProps extends WithBuilderInteractionProps {
  UIComponent: React.ComponentType<ComponentUIProps>;
}

const WrapperComponent = forwardRef<HTMLDivElement, WrapperComponentProps>(
  (props, ref) => {
    const {
      UIComponent,
      component,
      isSelected,
      onSelect,
      index = 0,
      totalCount = 1,
      onMoveUp,
      onMoveDown,
      onDelete,
    } = props;

    const isEmptyOrDefault = useMemo(
      () => isContentEmptyOrDefault(component),
      [component]
    );

    const baseClassName = `relative p-4 border-2 cursor-pointer transition-all ${
      isSelected
        ? "border-blue-500 bg-blue-50"
        : isEmptyOrDefault
        ? "border-dashed border-orange-400 bg-orange-50/30"
        : "border-transparent hover:border-gray-300"
    }`;

    const handleClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      onSelect(e);
    };

    const handleMoveUp = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (index > 0 && onMoveUp) {
        onMoveUp(e);
      }
    };

    const handleMoveDown = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (index < totalCount - 1 && onMoveDown) {
        onMoveDown(e);
      }
    };

    const handleDelete = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (onDelete) {
        onDelete(e);
      }
    };

    const contextValue: BuilderContextValue = {
      isEditMode: true,
      isSelected,
      onSelect: handleClick,
      onMoveUp: handleMoveUp,
      onMoveDown: handleMoveDown,
      onDelete: handleDelete,
      index,
      totalCount,
    };

    return (
      <div ref={ref} className={baseClassName} onClick={handleClick}>
        <BuilderContext.Provider value={contextValue}>
          {isSelected && (
            <div className="absolute right-2 top-2 z-10 flex gap-1">
              <button
                onClick={handleMoveUp}
                disabled={index === 0}
                className={`rounded bg-white px-2 py-1 text-xs shadow ${
                  index === 0
                    ? "cursor-not-allowed text-gray-300"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
                title="上移"
              >
                ↑
              </button>
              <button
                onClick={handleMoveDown}
                disabled={index === totalCount - 1}
                className={`rounded bg-white px-2 py-1 text-xs shadow ${
                  index === totalCount - 1
                    ? "cursor-not-allowed text-gray-300"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
                title="下移"
              >
                ↓
              </button>
            </div>
          )}
          {isEmptyOrDefault && !isSelected && (
            <div className="absolute left-2 top-2 z-10 rounded bg-orange-100 px-2 py-0.5 text-xs text-orange-600">
              请编辑内容
            </div>
          )}
          <UIComponent component={component} />
        </BuilderContext.Provider>
      </div>
    );
  }
);

WrapperComponent.displayName = "WrapperComponent";

export function withBuilderInteraction(
  UIComponent: React.ComponentType<ComponentUIProps>
) {
  const WrappedComponent = forwardRef<HTMLDivElement, WithBuilderInteractionProps>(
    (props, ref) => {
      return <WrapperComponent ref={ref} {...props} UIComponent={UIComponent} />;
    }
  );

  WrappedComponent.displayName = `withBuilderInteraction(${UIComponent.displayName || UIComponent.name || "Component"})`;

  return WrappedComponent;
}

export function createRenderableComponent(
  UIComponent: React.ComponentType<ComponentUIProps>
) {
  const EditableComponent = withBuilderInteraction(UIComponent);

  const RenderableComponent = forwardRef<HTMLDivElement, WithBuilderInteractionProps>(
    (props, ref) => {
      return <EditableComponent ref={ref} {...props} />;
    }
  );

  RenderableComponent.displayName = `RenderableComponent(${UIComponent.displayName || UIComponent.name || "Component"})`;

  return RenderableComponent;
}
