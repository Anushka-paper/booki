'use client';

import { Controller, Control, FieldPath, FieldValues } from 'react-hook-form';
import { X } from 'lucide-react';
import { LucideIcon } from 'lucide-react';

interface FileUploadFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  acceptTypes: string[];
  icon: LucideIcon;
  placeholder: string;
  hint: string;
}

export function FileUploadField<T extends FieldValues>({
  control,
  name,
  label,
  acceptTypes,
  icon: Icon,
  placeholder,
  hint,
}: FileUploadFieldProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange }, fieldState: { error } }) => {
        const file = (value && typeof value === 'object' && 'name' in value) ? (value as any) : null;
        const fileName = file ? (file as any).name : '';

        return (
          <div className="space-y-2">
            {label && <label className="form-label">{label}</label>}

            <input
              type="file"
              accept={acceptTypes.join(',')}
              onChange={(e) => {
                const selectedFile = e.target.files?.[0];
                if (selectedFile) {
                  onChange(selectedFile);
                }
              }}
              className="hidden"
              id={`file-input-${name}`}
            />

            <label
              htmlFor={`file-input-${name}`}
              className={`upload-dropzone ${file ? 'upload-dropzone-uploaded' : ''}`}
            >
              {!file ? (
                <>
                  <Icon className="upload-dropzone-icon" />
                  <p className="upload-dropzone-text">{placeholder}</p>
                  <p className="upload-dropzone-hint">{hint}</p>
                </>
              ) : (
                <div className="flex items-center justify-between w-full px-4">
                  <span className="text-lg font-medium text-[#663820]">{fileName}</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onChange(undefined);
                    }}
                    className="upload-dropzone-remove"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              )}
            </label>

            {error && <p className="text-sm text-red-500">{error.message}</p>}
          </div>
        );
      }}
    />
  );
}
