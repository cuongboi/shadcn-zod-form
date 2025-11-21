import { Checkbox } from "@thietcn/form/components/ui/checkbox";
import React from "react";
import { FormFieldProps } from "../../types";

export const BooleanField: React.FC<FormFieldProps> = ({
  field,
  inputProps,
  id,
}) => {
  const { key, ...props } = inputProps;

  return (
    <Checkbox
      id={id}
      onCheckedChange={(checked) => {
        // react-hook-form expects an event object
        const event = {
          target: {
            name: field.key,
            value: checked,
          },
        };
        props.onChange(event);
      }}
      checked={props.value}
      {...props}
    />
  );
};
