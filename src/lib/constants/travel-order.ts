export const PRESET_TRAVEL_PURPOSES = [
  {
    key: 'A',
    label: 'Ocular inspection and site validation',
  },
  {
    key: 'B',
    label: 'Land surveys and geotagging',
  },
  {
    key: 'C',
    label: 'Forest protection and law enforcement',
  },
] as const;

export const OTHER_PURPOSE_KEY = 'D' as const;

export interface Step4AdditionalInfoFields {
  salaryGrade: string;
  division: string;
  station: string;
  employmentStatus: string;
  office: string;
  signatoryStation: string;
  perDiems: string;
  appropriations: string;
  remarks: string;
  certification: string;
  contactNumber: string;
}

export type Step4FieldKey = keyof Step4AdditionalInfoFields;

export const STEP4_REQUIRED_FIELDS: ReadonlyArray<{
  key: Step4FieldKey;
  label: string;
}> = [
  { key: 'salaryGrade', label: 'Salary Grade' },
  { key: 'division', label: 'Division/Section/Unit' },
  { key: 'station', label: 'Station' },
  { key: 'employmentStatus', label: 'Employment Status' },
  { key: 'office', label: 'Office' },
  { key: 'signatoryStation', label: 'Signatory Station' },
  { key: 'perDiems', label: 'Per Diems/Expense Allowed' },
  { key: 'appropriations', label: 'Appropriations to which travel should be charged' },
  { key: 'remarks', label: 'Remarks or Special Instructions' },
  { key: 'certification', label: 'Certification' },
  { key: 'contactNumber', label: 'Contact Number' },
];

export interface Step4ValidationResult {
  isValid: boolean;
  missingKeys: Step4FieldKey[];
  missingLabels: string[];
  errorMessage: string;
}

/**
 * Validates that every Step 4 Additional Information field is filled out.
 * Supporting Documents (attachments) are intentionally optional and excluded.
 */
export function validateStep4AdditionalInfo(
  form: Partial<Record<Step4FieldKey, string | null | undefined>>
): Step4ValidationResult {
  const missingKeys: Step4FieldKey[] = [];
  const missingLabels: string[] = [];

  for (const field of STEP4_REQUIRED_FIELDS) {
    const rawValue = form[field.key];
    if (typeof rawValue !== 'string' || rawValue.trim().length === 0) {
      missingKeys.push(field.key);
      missingLabels.push(field.label);
    }
  }

  if (missingKeys.length === 0) {
    return {
      isValid: true,
      missingKeys: [],
      missingLabels: [],
      errorMessage: '',
    };
  }

  const errorMessage =
    missingLabels.length === 1
      ? `Please fill out the required field: ${missingLabels[0]}.`
      : `Please fill out all required Additional Information fields before proceeding: ${missingLabels.join(', ')}.`;

  return {
    isValid: false,
    missingKeys,
    missingLabels,
    errorMessage,
  };
}
