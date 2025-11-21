import { z } from "zod";
import { BooleanField } from "./components/fields/BooleanField";
import { DateField } from "./components/fields/DateField";
import { NumberField } from "./components/fields/NumberField";
import { SelectField } from "./components/fields/SelectField";
import { StringField } from "./components/fields/StringField";
import { ErrorMessage } from "./components/form/ErrorMessage";
import { FieldWrapper } from "./components/form/FieldWrapper";
import { Form } from "./components/form/Form";
import { SubmitButton } from "./components/form/SubmitButton";
import { ArrayElementWrapper } from "./components/wrappers/ArrayElementWrapper";
import { ArrayWrapper } from "./components/wrappers/ArrayWrapper";
import { ObjectWrapper } from "./components/wrappers/ObjectWrapper";
import { Form as BaseForm } from "./core";
import "./styles/globals.css";
import { ExtendableFormProps, FormUIComponents } from "./types";

const ShadCNUIComponents: FormUIComponents = {
  Form,
  FieldWrapper,
  ErrorMessage,
  SubmitButton,
  ObjectWrapper,
  ArrayWrapper,
  ArrayElementWrapper,
};

export const ShadcnFormFieldComponents = {
  string: StringField,
  number: NumberField,
  boolean: BooleanField,
  date: DateField,
  select: SelectField,
} as const;
export type FieldTypes = keyof typeof ShadcnFormFieldComponents;

export function ShadCNForm<T extends z.ZodObject<z.ZodRawShape>>({
  uiComponents,
  formComponents,
  ...props
}: ExtendableFormProps<T>) {
  return (
    <BaseForm
      {...props}
      uiComponents={{ ...ShadCNUIComponents, ...uiComponents }}
      formComponents={{ ...ShadcnFormFieldComponents, ...formComponents }}
    />
  );
}

export * from "./core";
export * from "./types";

