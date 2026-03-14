'use client';

import { Controller, Control, FieldPath, FieldValues } from 'react-hook-form';

interface InputFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  placeholder?: string;
}

export function InputField<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
}: InputFieldProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState: { error } }) => (
        <div className="space-y-2">
          <label className="form-label">{label}</label>
          <input
            {...field}
            type="text"
            placeholder={placeholder}
            className="form-input"
          />
          {error && <p className="text-sm text-red-500">{error.message}</p>}
        </div>
      )}
    />
  );
}
