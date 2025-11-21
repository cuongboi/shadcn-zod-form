import { createContext, useContext } from "react";
import { FormContextType } from "../types";

const FormContext = createContext<FormContextType | null>(null);

export const FormProvider = FormContext.Provider;

export function useForm() {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error("useForm must be used within an FormProvider");
  }
  return context;
}
