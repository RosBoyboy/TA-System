'use client';

import React, { useId, useRef, useState } from 'react';
import { PRESET_TRAVEL_PURPOSES } from '@/lib/constants/travel-order';

interface PurposeOfTravelFieldProps {
  value: string;
  onChange: (value: string) => void;
  labelClassName?: string;
}

const OTHER_OPTION_VALUE = '__OTHER__';

const PRESET_LABELS: ReadonlySet<string> = new Set(
  PRESET_TRAVEL_PURPOSES.map((choice) => choice.label)
);

export function PurposeOfTravelField({
  value,
  onChange,
  labelClassName = 'block text-[11px] font-semibold text-[#86868B] uppercase tracking-wider mb-1.5',
}: PurposeOfTravelFieldProps) {
  const fieldId = useId();
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const isPresetValue = PRESET_LABELS.has(value);
  const [othersActive, setOthersActive] = useState<boolean>(
    () => value.trim().length > 0 && !PRESET_LABELS.has(value)
  );
  const [customPurpose, setCustomPurpose] = useState<string>(() =>
    value.trim().length > 0 && !PRESET_LABELS.has(value) ? value : ''
  );

  // Derive whether "Others" is currently selected:
  // Active if user explicitly picked Others, OR if an external custom value (e.g. draft) is present.
  const isOthersSelected = othersActive || (value.trim().length > 0 && !isPresetValue);
  const selectValue = isOthersSelected
    ? OTHER_OPTION_VALUE
    : isPresetValue
      ? value
      : '';

  const handleSelectChange = (nextValue: string) => {
    if (nextValue === OTHER_OPTION_VALUE) {
      setOthersActive(true);
      onChange(customPurpose);
      requestAnimationFrame(() => {
        textareaRef.current?.focus();
      });
      return;
    }

    setOthersActive(false);
    onChange(nextValue);
  };

  const handleCustomChange = (nextText: string) => {
    setOthersActive(true);
    setCustomPurpose(nextText);
    onChange(nextText);
  };

  return (
    <div className="space-y-2.5">
      <div>
        <label htmlFor={`${fieldId}-select`} className={labelClassName}>
          Purpose of Travel *
        </label>
        <select
          id={`${fieldId}-select`}
          required
          value={selectValue}
          onChange={(e) => handleSelectChange(e.target.value)}
          className="w-full h-8 px-2.5 text-[13px] text-[#1D1D1F] bg-white border border-[#E5E5E7] rounded-[6px] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/20 focus:border-[#1B4332] cursor-pointer"
        >
          <option value="">Select purpose of travel...</option>
          {PRESET_TRAVEL_PURPOSES.map((choice) => (
            <option key={choice.key} value={choice.label}>
              {choice.label}
            </option>
          ))}
          <option value={OTHER_OPTION_VALUE}>Others (Specify manually)</option>
        </select>
      </div>

      {isOthersSelected && (
        <div>
          <label
            htmlFor={`${fieldId}-custom-purpose`}
            className="block text-[11px] font-medium text-[#86868B] mb-1"
          >
            Specify Purpose of Travel *
          </label>
          <textarea
            id={`${fieldId}-custom-purpose`}
            ref={textareaRef}
            rows={3}
            required
            value={isPresetValue ? customPurpose : value}
            onChange={(e) => handleCustomChange(e.target.value)}
            placeholder="Describe the purpose of your travel..."
            className="w-full p-2.5 text-[13px] text-[#1D1D1F] bg-white border border-[#E5E5E7] rounded-[6px] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/20 focus:border-[#1B4332]"
          />
        </div>
      )}
    </div>
  );
}
