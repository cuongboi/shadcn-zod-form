import { FieldTypes } from "@thietcn/formindex";
import * as z from "zod";
import type { BaseFieldConfig } from "../types";

export function fieldConfig<
  AdditionalRenderable = null,
  BuildFieldTypes = FieldTypes,
  FieldWrapper = unknown,
  CustomData = Record<string, unknown>,
>(
  schema: z.ZodType,
  config: BaseFieldConfig<
    AdditionalRenderable,
    BuildFieldTypes,
    FieldWrapper,
    CustomData
  >
): z.ZodType {
  return schema.meta({ fieldConfig: config });
}

export function getFieldConfigInZodStack(
  schema: z.ZodType
): BaseFieldConfig | undefined {
  const meta = schema.meta();
  if (meta?.fieldConfig) {
    return meta.fieldConfig as BaseFieldConfig;
  }

  if ("innerType" in schema._def) {
    return getFieldConfigInZodStack(schema._def.innerType as z.ZodType);
  }

  return undefined;
}
