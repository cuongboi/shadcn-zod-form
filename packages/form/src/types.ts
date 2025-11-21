import React, { type ReactNode } from "react";
import { FieldValues, UseFormReturn } from "react-hook-form";
import type { z, ZodObject } from "zod";

export type Renderable<AdditionalRenderable = null> =
  | string
  | number
  | boolean
  | null
  | undefined
  | AdditionalRenderable;

export interface BaseFieldConfig<
  AdditionalRenderable = null,
  FieldTypes = string,
  FieldWrapper = any,
  CustomData = Record<string, any>,
> {
  description?: Renderable<AdditionalRenderable>;
  inputProps?: Record<string, any>;
  label?: Renderable<AdditionalRenderable>;
  fieldType?: FieldTypes;
  order?: number;
  fieldWrapper?: FieldWrapper;
  customData?: CustomData;
}

export interface ParsedField<AdditionalRenderable = null, FieldTypes = string> {
  key: string;
  type: string;
  required: boolean;
  default?: any;
  description?: Renderable;
  fieldConfig?: BaseFieldConfig<AdditionalRenderable, FieldTypes>;

  // Field-specific
  options?: [string, string][]; // [value, label] for enums
  schema?: ParsedField<AdditionalRenderable, FieldTypes>[]; // For objects and arrays
}

export interface ParsedSchema<
  AdditionalRenderable = null,
  FieldTypes = string,
> {
  fields: ParsedField<AdditionalRenderable, FieldTypes>[];
}

export type SuccessfulSchemaValidation = {
  success: true;
  data: any;
};
export type SchemaValidationError = {
  path: (string | number)[];
  message: string;
};
export type ErrorSchemaValidation = {
  success: false;
  errors: SchemaValidationError[];
};
export type SchemaValidation =
  | SuccessfulSchemaValidation
  | ErrorSchemaValidation;

export interface AutoFormProps<T extends z.ZodTypeAny> {
  schema: T;
  onSubmit?: (
    values: z.infer<T> extends FieldValues ? z.infer<T> : FieldValues,
    form: UseFormReturn<
      z.infer<T> extends FieldValues ? z.infer<T> : FieldValues,
      any,
      z.infer<T> extends FieldValues ? z.infer<T> : FieldValues
    >
  ) => void | Promise<void>;

  defaultValues?: Partial<
    z.infer<T> extends FieldValues ? z.infer<T> : FieldValues
  >;
  values?: Partial<z.infer<T> extends FieldValues ? z.infer<T> : FieldValues>;

  children?: ReactNode;
  uiComponents: AutoFormUIComponents;
  formComponents: AutoFormFieldComponents;
  withSubmit?: boolean;
  onFormInit?: (
    form: UseFormReturn<
      z.infer<T> extends FieldValues ? z.infer<T> : FieldValues,
      any,
      z.infer<T>
    >
  ) => void;
  formProps?: React.ComponentProps<"form"> | Record<string, any>;
}

export interface AutoFormUIComponents {
  Form: React.ComponentType<React.ComponentProps<"form">>;
  FieldWrapper: React.ComponentType<FieldWrapperProps>;
  ErrorMessage: React.ComponentType<{ error: string }>;
  SubmitButton: React.ComponentType<{ children: ReactNode }>;
  ObjectWrapper: React.ComponentType<ObjectWrapperProps>;
  ArrayWrapper: React.ComponentType<ArrayWrapperProps>;
  ArrayElementWrapper: React.ComponentType<ArrayElementWrapperProps>;
}

export interface AutoFormFieldComponents {
  [key: string]: React.ComponentType<AutoFormFieldProps>;
}

export interface FieldWrapperProps {
  label: Renderable<ReactNode>;
  error?: Renderable<ReactNode>;
  children: ReactNode;
  id: string;
  field: ParsedField;
}

export interface ArrayWrapperProps {
  label: Renderable<ReactNode>;
  children: ReactNode;
  field: ParsedField;
  onAddItem: () => void;
}

export interface ArrayElementWrapperProps {
  children: ReactNode;
  onRemove: () => void;
  index: number;
}

export interface ObjectWrapperProps {
  label: Renderable<ReactNode>;
  children: ReactNode;
  field: ParsedField;
}

export interface AutoFormFieldProps {
  label: Renderable<ReactNode>;
  field: ParsedField;
  value: any;
  error?: string;
  id: string;
  path: string[];
  inputProps: any;
}

export interface AutoFormContextType {
  schema: ParsedSchema;
  uiComponents: AutoFormUIComponents;
  formComponents: AutoFormFieldComponents;
}

export type FieldConfig<
  FieldTypes = string,
  CustomData = Record<string, any>,
> = BaseFieldConfig<
  ReactNode,
  FieldTypes,
  React.ComponentType<FieldWrapperProps>,
  CustomData
>;

export type ExtendableAutoFormProps<
  T extends z.ZodTypeAny<NonNullable<unknown>>,
> = Omit<AutoFormProps<T>, "uiComponents" | "formComponents"> & {
  uiComponents?: Partial<AutoFormUIComponents>;
  formComponents?: Partial<AutoFormFieldComponents>;
};

export interface AutoFormContextType {
  schema: ParsedSchema;
  uiComponents: AutoFormUIComponents;
  formComponents: AutoFormFieldComponents;
}
