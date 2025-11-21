import type { BaseFieldConfig } from "../types";
import { fieldConfig } from "./schema";
import React, { type ReactNode } from "react";
import { FieldWrapperProps } from "../types";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { z } from "zod/v4";
import { FieldTypes } from "..";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function buildFieldConfig<
  BuildFieldTypes extends FieldTypes,
  CustomData = Record<string, any>,
>(): (
  config: BaseFieldConfig<
    ReactNode,
    BuildFieldTypes,
    React.ComponentType<FieldWrapperProps>,
    CustomData
  >
) => z.core.CheckFn<BuildFieldTypes> {
  return (config) =>
    fieldConfig<
      ReactNode,
      BuildFieldTypes,
      React.ComponentType<FieldWrapperProps>,
      CustomData
    >(config);
}

export function getPathInObject(obj: any, path: string[]): any {
  let current = obj;
  for (const key of path) {
    current = current[key];

    if (current === undefined) {
      return undefined;
    }
  }
  return current;
}
