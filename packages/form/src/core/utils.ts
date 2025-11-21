import { clsx, type ClassValue } from "clsx";
import React, { type ReactNode } from "react";
import { twMerge } from "tailwind-merge";
import { z } from "zod/v4";
import { FieldTypes } from "..";
import { fieldConfig } from "../schema";
import type { BaseFieldConfig } from "../types";
import { FieldWrapperProps } from "../types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function buildFieldConfig<
  BuildFieldTypes extends FieldTypes,
  CustomData = Record<string, any>,
>(): (
  schema: z.ZodType,
  config: BaseFieldConfig<
    ReactNode,
    BuildFieldTypes,
    React.ComponentType<FieldWrapperProps>,
    CustomData
  >
) => z.ZodType {
  return (schema, config) =>
    fieldConfig<
      ReactNode,
      BuildFieldTypes,
      React.ComponentType<FieldWrapperProps>,
      CustomData
    >(schema, config);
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
