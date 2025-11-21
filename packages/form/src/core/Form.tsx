import { useEffect } from "react";
import {
  DefaultValues,
  Path,
  FormProvider as ReactHookFormProvider,
  useForm
} from "react-hook-form";
import { z, ZodObject, ZodRawShape } from "zod";
import { ZodProvider } from "../schema";
import { getDefaultValues } from "../schema/default-values";
import { FormProps } from "../types";
import { FormField } from "./FormField";
import { FormProvider } from "./context";
import { parseSchema, removeEmptyValues } from "./logic";

export function Form<T extends ZodObject<ZodRawShape>, R extends z.infer<T>>({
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
}: FormProps<T, R>) {
  const parsedSchema = parseSchema(new ZodProvider(schema));
  const methods = useForm<R>({
    defaultValues: {
      ...getDefaultValues(schema),
      ...defaultValues,
    } as DefaultValues<R>,
    values: values as R,
  });

  useEffect(() => {
    if (onFormInit) {
      onFormInit(methods);
    }
  }, [onFormInit, methods]);

  const handleSubmit = async (dataRaw: R) => {
    const data = removeEmptyValues(dataRaw);
    const validationResult = schema.safeParse(data);
    type ErrorPath =  `root.${string}` | "root" | Path<R>

    if (validationResult.success) {
      await onSubmit(validationResult.data as R, methods);
    } else {
      methods.clearErrors();
      let isFocused: boolean = false;
      validationResult.error.issues.forEach((error) => {
        const path = error.path.join(".");
        methods.setError(
          path as ErrorPath,
          {
            type: "custom",
            message: error.message,
          },
          { shouldFocus: !isFocused }
        );

        isFocused = true;

        const correctedPath = error.path?.slice?.(0, -1);
        if (correctedPath?.length > 0) {
          methods.setError(correctedPath.join(".") as ErrorPath, {
            type: "custom",
            message: error.message,
          });
        }
      });
    }
  };

  return (
    <ReactHookFormProvider {...methods}>
      <FormProvider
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
            <FormField key={field.key} field={field} path={[field.key]} />
          ))}
          {withSubmit && (
            <uiComponents.SubmitButton>Submit</uiComponents.SubmitButton>
          )}
          {children}
        </uiComponents.Form>
      </FormProvider>
    </ReactHookFormProvider>
  );
}
