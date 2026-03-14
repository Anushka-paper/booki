'use client';

import { Controller, Control, FieldPath, FieldValues } from 'react-hook-form';
import { voiceOptions, voiceCategories } from '@/lib/constants';

interface VoiceSelectorFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
}

export function VoiceSelectorField<T extends FieldValues>({
  control,
  name,
  label,
}: VoiceSelectorFieldProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange }, fieldState: { error } }) => (
        <div className="space-y-4">
          <label className="form-label">{label}</label>

          <div className="space-y-4">
            {/* Male Voices */}
            <div>
              <h3 className="text-base font-semibold text-[#212a3b] mb-3">Male Voices</h3>
              <div className="grid grid-cols-3 gap-3">
                {voiceCategories.male.map((voiceKey) => {
                  const voice = voiceOptions[voiceKey as keyof typeof voiceOptions];
                  const isSelected = value === voice.id;

                  return (
                    <label
                      key={voice.id}
                      className={`voice-selector-option ${
                        isSelected
                          ? 'voice-selector-option-selected'
                          : 'voice-selector-option-default'
                      } flex flex-col`}
                    >
                      <input
                        type="radio"
                        name="voice"
                        value={voice.id}
                        checked={isSelected}
                        onChange={() => onChange(voice.id)}
                        className="hidden"
                      />
                      <span className="font-semibold text-[#212a3b]">{voice.name}</span>
                      <span className="text-xs text-[#3d485e] mt-1">{voice.description}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Female Voices */}
            <div>
              <h3 className="text-base font-semibold text-[#212a3b] mb-3">Female Voices</h3>
              <div className="grid grid-cols-3 gap-3">
                {voiceCategories.female.map((voiceKey) => {
                  const voice = voiceOptions[voiceKey as keyof typeof voiceOptions];
                  const isSelected = value === voice.id;

                  return (
                    <label
                      key={voice.id}
                      className={`voice-selector-option ${
                        isSelected
                          ? 'voice-selector-option-selected'
                          : 'voice-selector-option-default'
                      } flex flex-col`}
                    >
                      <input
                        type="radio"
                        name="voice"
                        value={voice.id}
                        checked={isSelected}
                        onChange={() => onChange(voice.id)}
                        className="hidden"
                      />
                      <span className="font-semibold text-[#212a3b]">{voice.name}</span>
                      <span className="text-xs text-[#3d485e] mt-1">{voice.description}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {error && <p className="text-sm text-red-500">{error.message}</p>}
        </div>
      )}
    />
  );
}
