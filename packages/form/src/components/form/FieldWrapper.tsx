import {
    FormControl,
    FormDescription,
    FormItem,
    FormLabel,
    FormMessage,
} from "@thietcn/form/components/ui/form";
import React from "react";
import { FieldWrapperProps } from "../../types";

export const FieldWrapper: React.FC<FieldWrapperProps> = ({
  label,
  children,
  id,
  field,
  error,
}) => {
  if (field.type === "boolean") {
    return (
      <FormItem>
        <div className="flex items-center space-x-2">
          <FormControl>{children}</FormControl>
          <FormLabel>
            {label}
            {field.required && <span className="text-destructive"> *</span>}
          </FormLabel>
        </div>
        {field.fieldConfig?.description && (
          <FormDescription>{field.fieldConfig.description}</FormDescription>
        )}
        {error && <FormMessage>{error}</FormMessage>}
      </FormItem>
    );
  }

  return (
    <FormItem>
      <FormLabel>
        {label}
        {field.required && <span className="text-destructive"> *</span>}
      </FormLabel>
      <FormControl>{children}</FormControl>
      {field.fieldConfig?.description && (
        <FormDescription>{field.fieldConfig.description}</FormDescription>
      )}
      {error && <FormMessage>{error}</FormMessage>}
    </FormItem>
  );
};
