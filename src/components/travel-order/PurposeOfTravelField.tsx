'use client';

import React, { useId, useRef, useState } from 'react';
import { PRESET_TRAVEL_PURPOSES } from '@/lib/constants/travel-order';

interface PurposeOfTravelFieldProps {
  value: string;
  onChange: (value: string) => void;
  labelClassName?: string;
}

const PRESET_LABELS: ReadonlySet<string> = new Set(
  PRESET_TRAVEL_PURPOSES.map((choice) => choice.label)
);

export function PurposeOfTravelField({
  value,
  onChange,
  labelClassName = 'block text-[11px] font-semibold text-[#86868B] uppercase tracking-wider mb-1.5',
}: PurposeOfTravelFieldProps) {
  const groupName = useId();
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

  const handleSelectPreset = (presetLabel: string) => {
    setOthersActive(false);
    onChange(presetLabel);
  };

  const handleSelectOthers = () => {
    setOthersActive(true);
    onChange(customPurpose);
    requestAnimationFrame(() => {
      textareaRef.current?.focus();
    });
  };

  const handleCustomChange = (nextText: string) => {
    setOthersActive(true);
    setCustomPurpose(nextText);
    onChange(nextText);
  };

  return (
    <fieldset className="space-y-2.5">
      <legend className={labelClassName}>Purpose of Travel *</legend>

      <div
        role="radiogroup"
        aria-label="Purpose of Travel"
        className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
      >
        {PRESET_TRAVEL_PURPOSES.map((choice) => {
          const isSelected = !isOthersSelected && value === choice.label;
          return (
            <label
              key={choice.key}
              className={`group flex items-center gap-3 p-3 rounded-[8px] border cursor-pointer transition-all select-none focus-within:ring-2 focus-within:ring-[#1B4332]/40 ${
                isSelected
                  ? 'border-[#1B4332] bg-emerald-50/70 ring-2 ring-[#1B4332]/15 text-[#1B4332]'
                  : 'border-[#E5E5E7] bg-white hover:bg-[#F5F5F7] text-[#1D1D1F]'
              }`}
            >
              <input
                type="radio"
                name={groupName}
                value={choice.label}
                checked={isSelected}
                onChange={() => handleSelectPreset(choice.label)}
                className="sr-only"
              />
              <span className="text-[13px] font-medium leading-snug flex-1">
                {choice.label}
              </span>
              <span
                aria-hidden="true"
                className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                  isSelected
                    ? 'border-[#1B4332] bg-[#1B4332]'
                    : 'border-[#D1D1D6] bg-white'
                }`}
              >
                {isSelected && (
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                )}
              </span>
            </label>
          );
        })}

        {/* Others option */}
        <label
          className={`group flex items-center gap-3 p-3 rounded-[8px] border cursor-pointer transition-all select-none focus-within:ring-2 focus-within:ring-[#1B4332]/40 ${
            isOthersSelected
              ? 'border-[#1B4332] bg-emerald-50/70 ring-2 ring-[#1B4332]/15 text-[#1B4332]'
              : 'border-[#E5E5E7] bg-white hover:bg-[#F5F5F7] text-[#1D1D1F]'
          }`}
        >
          <input
            type="radio"
            name={groupName}
            value="__OTHER__"
            checked={isOthersSelected}
            onChange={handleSelectOthers}
            className="sr-only"
          />
          <span className="text-[13px] font-medium leading-snug flex-1">
            Others <span className="text-[12px] font-normal text-[#86868B]">(Specify manually)</span>
          </span>
          <span
            aria-hidden="true"
            className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
              isOthersSelected
                ? 'border-[#1B4332] bg-[#1B4332]'
                : 'border-[#D1D1D6] bg-white'
            }`}
          >
            {isOthersSelected && (
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
            )}
          </span>
        </label>
      </div>

      {isOthersSelected && (
        <div className="pt-1">
          <label
            htmlFor={`${groupName}-custom-purpose`}
            className="block text-[11px] font-medium text-[#86868B] mb-1"
          >
            Specify Purpose of Travel *
          </label>
          <textarea
            id={`${groupName}-custom-purpose`}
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
    </fieldset>
  );
}
