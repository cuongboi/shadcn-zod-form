import * as z from "zod";
import type { BaseFieldConfig } from "../../types";
import { FieldTypes } from "@thietcn/formindex";

export const ZOD_FIELD_CONFIG_SYMBOL = Symbol("GetFieldConfig");

export function fieldConfig<
  AdditionalRenderable = null,
  BuildFieldTypes = FieldTypes,
  FieldWrapper = any,
  CustomData = Record<string, any>,
>(
  config: BaseFieldConfig<
    AdditionalRenderable,
    BuildFieldTypes,
    FieldWrapper,
    CustomData
  >
): z.core.CheckFn<BuildFieldTypes> {
  const refinementFunction = () => {};

  refinementFunction[ZOD_FIELD_CONFIG_SYMBOL] = config;

  return refinementFunction;
}

export function getFieldConfigInZodStack(
  schema: z.ZodType
): BaseFieldConfig | undefined {
  const checks = schema._zod.def.checks;
  if (checks) {
    for (const check of checks) {
      const checkFn = check._zod.check;
      if (ZOD_FIELD_CONFIG_SYMBOL in checkFn) {
        return checkFn[ZOD_FIELD_CONFIG_SYMBOL] as BaseFieldConfig;
      }
    }
  }

  if ("innerType" in schema._zod.def) {
    return getFieldConfigInZodStack(schema._zod.def.innerType as z.ZodType);
  }

  return undefined;
}
