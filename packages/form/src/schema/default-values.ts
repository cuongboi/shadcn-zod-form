import * as z from "zod";

export function getDefaultValueInZodStack(schema: z.ZodType): unknown | undefined {
  if (schema instanceof z.ZodDefault) {
    return schema._zod.def.defaultValue;
  } else if ("innerType" in schema._zod.def) {
    return getDefaultValueInZodStack(schema._zod.def.innerType as z.ZodType);
  }
  return undefined;
}

export function getDefaultValues<T extends z.core.$ZodObject>(
  schema: T
): Record<string, unknown> {
  const shape = schema._zod.def.shape;

  const defaultValues: Record<string, unknown> = {};

  for (const [key, field] of Object.entries(shape)) {
    const defaultValue = getDefaultValueInZodStack(field as z.ZodType);
    if (defaultValue !== undefined) {
      defaultValues[key] = defaultValue;
    }
  }

  return defaultValues;
}
