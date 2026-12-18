import { formatINR } from './format'

export interface FieldConfig {
  label: string
  min: number
  max: number
  step: number
  prefix?: string
  suffix?: string
  wholeNumber?: boolean
  format: (value: number) => string
}

export const amountField: FieldConfig = {
  label: 'Loan amount',
  min: 10_000,
  max: 1_00_00_000,
  step: 10_000,
  prefix: '₹',
  format: formatINR,
}

export const rateField: FieldConfig = {
  label: 'Interest rate',
  min: 0,
  max: 36,
  step: 0.1,
  suffix: '% a year',
  format: (value) => `${value}%`,
}

export const tenureField: FieldConfig = {
  label: 'Tenure',
  min: 6,
  max: 360,
  step: 1,
  suffix: 'months',
  wholeNumber: true,
  format: (value) => `${value} months`,
}

// People often paste amounts with commas, like 5,00,000.
export function parseInput(value: string) {
  const cleaned = value.replace(/[,\s]/g, '')
  return cleaned === '' ? NaN : Number(cleaned)
}

// Returns an error message, or an empty string when the value is valid.
export function validateField(value: string, field: FieldConfig) {
  const number = parseInput(value)

  if (value.trim() === '') return 'This field is required'
  if (Number.isNaN(number)) return 'Enter a valid number'
  if (number < field.min) return `Minimum is ${field.format(field.min)}`
  if (number > field.max) return `Maximum is ${field.format(field.max)}`
  if (field.wholeNumber && !Number.isInteger(number)) return 'Enter a whole number'

  return ''
}
