import { useEffect } from "react";
import {
  useForm,
  FormProvider,
  DefaultValues,
  FieldValues,
} from "react-hook-form";
import { AutoFormProps } from "../types";
import { AutoFormProvider } from "./context";
import { AutoFormField } from "./AutoFormField";
import { parseSchema, removeEmptyValues } from "./logic";
import { z, ZodObject } from "zod";
import { ZodProvider } from "./schema";
import { getDefaultValues } from "./schema/default-values";

export function AutoForm<T extends z.ZodTypeAny>({
  schema,
  onSubmit = () => {},
  defaultValues,
  values,
  children,
  uiComponents,
  formComponents,
  withSubmit = false,
  onFormInit = () => {},
  formProps = {},
}: AutoFormProps<T>) {
  if (schema instanceof ZodObject === false) {
    throw new Error("Invalid Schema");
  }

  type F = z.infer<T> extends FieldValues ? z.infer<T> : FieldValues;

  const parsedSchema = parseSchema(new ZodProvider(schema));
  const methods = useForm<F>({
    defaultValues: {
      ...(getDefaultValues(schema) as Partial<z.infer<T>>),
      ...defaultValues,
    } as DefaultValues<F>,
    values: values as F,
  });

  useEffect(() => {
    if (onFormInit) {
      onFormInit(methods);
    }
  }, [onFormInit, methods]);

  const handleSubmit = async (dataRaw: z.infer<T>) => {
    const data = removeEmptyValues(dataRaw);
    const validationResult = (schema as unknown as ZodObject).safeParse(data);
    if (validationResult.success) {
      await onSubmit(validationResult.data as z.infer<T>, methods);
    } else {
      methods.clearErrors();
      let isFocused: boolean = false;
      validationResult.error.issues.forEach((error) => {
        const path = error.path.join(".");
        methods.setError(
          path as any,
          {
            type: "custom",
            message: error.message,
          },
          { shouldFocus: !isFocused }
        );

        isFocused = true;

        const correctedPath = error.path?.slice?.(0, -1);
        if (correctedPath?.length > 0) {
          methods.setError(correctedPath.join(".") as any, {
            type: "custom",
            message: error.message,
          });
        }
      });
    }
  };

  return (
    <FormProvider {...methods}>
      <AutoFormProvider
        value={{
          schema: parsedSchema,
          uiComponents,
          formComponents,
        }}
      >
        <uiComponents.Form
          onSubmit={methods.handleSubmit(handleSubmit)}
          {...formProps}
        >
          {parsedSchema.fields.map((field) => (
            <AutoFormField key={field.key} field={field} path={[field.key]} />
          ))}
          {withSubmit && (
            <uiComponents.SubmitButton>Submit</uiComponents.SubmitButton>
          )}
          {children}
        </uiComponents.Form>
      </AutoFormProvider>
    </FormProvider>
  );
}
