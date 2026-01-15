import React from "react";
import { Controller } from "react-hook-form";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import UserAvatar from "./user-avatar";

const SelectInput = ({ control, name, label, placeholder, options = [] }) => {
  return (
    <Controller
      name={name}
      control={control}
      rules={{ required: "Doctor is required" }}
      render={({ field, fieldState }) => (
        <Field>
          <FieldLabel>{label}</FieldLabel>

          <Select value={field.value} onValueChange={field.onChange}>
            <SelectTrigger>
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>

            <SelectContent>
              {options.map((op) => (
                <SelectItem key={op.id} value={String(op.id)}>
                  <UserAvatar image={op.imagePath} name={op.fullName} />
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {fieldState.error && (
            <p className="text-sm text-red-500">{fieldState.error.message}</p>
          )}
        </Field>
      )}
    />
  );
};
export default SelectInput;
