import * as z from "zod";
import { SchemaProvider } from "../core/schema-provider";
import { ParsedSchema, SchemaValidation } from "../types";
import { getDefaultValues } from "./default-values";
import { parseSchema } from "./schema-parser";
  
export class ZodProvider<T extends z.ZodRawShape>
  implements SchemaProvider<z.infer<z.ZodObject<T>>>
{
  /**
   * Provider to use Zod schemas for Form
   *
   * @param schema - Zod schema to use for validation
   */
  constructor(private schema: z.ZodObject<T>) {
    if (!schema) {
      throw new Error("ZodProvider: schema is required");
    }
  }

  parseSchema(): ParsedSchema {
    return parseSchema(this.schema);
  }

  validateSchema(values: z.infer<z.ZodObject<T>>): SchemaValidation {
    try {
      const data = z.parse(this.schema, values);
      return { success: true, data } as const;
    } catch (error) {
      if (error instanceof z.ZodError) {
        return {
          success: false,
          errors: error.issues.map((error) => ({
            path: error.path as string[],
            message: error.message,
          })),
        } as const;
      }
      throw error;
    }
  }

  getDefaultValues(): Record<string, any> {
    return getDefaultValues(this.schema);
  }
}
