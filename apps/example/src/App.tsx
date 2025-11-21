import "./index.css";
import {
  AutoForm,
  buildFieldConfig,
  ShadCNForm,
  type FieldTypes,
} from "@thietcn/form";

import z from "zod/v4";

const fieldConfig = buildFieldConfig<
  FieldTypes,
  {
    // You can define custom props here
    isImportant?: boolean;
  }
>();
// Define your form schema using zod
const formSchema = z.object({
  username: z
    .string({
      error: "Username is required.",
    })
    // You can use zod's built-in validation as normal
    .min(2, {
      error: "Username must be at least 2 characters.",
    }),
  password: z
    .string({
      error: "Password is required.",
    })
    // Use the "describe" method to set the label
    // If no label is set, the field name will be used
    // and un-camel-cased
    .describe("Your secure password")
    .min(8, {
      error: "Password must be at least 8 characters.",
    })
    // You can add additional config for how to render this field
    // using fieldConfig
    .check(
      fieldConfig<React.ReactNode, "string">({
        description: "We recommend to use a strong password.",
        inputProps: {
          type: "password",
        },
        customData: {
          // You can add custom data here
          isImportant: true,
        },
      })
    ),
  favouriteNumber: z.coerce // When using numbers and dates, you must use coerce
    .number({
      error: "Favourite number must be a number.",
    })
    .min(1, {
      error: "Favourite number must be at least 1.",
    })
    .max(10, {
      error: "Favourite number must be at most 10.",
    })
    .default(5) // You can set a default value
    .optional(),
  acceptTerms: z
    .boolean()
    .describe("Accept terms and conditions.")
    .refine((value) => value, {
      error: "You must accept the terms and conditions.",
      path: ["acceptTerms"],
    }),
  // Date will show a date picker
  birthday: z.coerce.date().optional(),
  // Enum will show a select
  color: z.enum(["red", "green", "blue"]),
  // You can use sub-objects that will be rendered with their own title
  guestDetails: z.object({
    name: z.string(),
    age: z.coerce.number(),
  }),
});

export function App() {
  return (
    <div className="container mx-auto p-8 text-center relative z-10">
      <ShadCNForm
        schema={formSchema}
        onSubmit={(data) => {
          console.log(data);
        }}
        withSubmit
      />
    </div>
  );
}

export default App;
