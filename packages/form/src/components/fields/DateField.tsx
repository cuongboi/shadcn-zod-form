import { Input } from "@thietcn/form/components/ui/input";
import React from "react";
import { FormFieldProps } from "../../types";

export const DateField: React.FC<FormFieldProps> = ({
  inputProps,
  id,
}) => {
  const { key, ...props } = inputProps;

  return <Input id={id} type="date" {...props} />;
};
