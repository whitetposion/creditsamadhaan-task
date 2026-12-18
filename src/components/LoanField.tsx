import { useId, useState, type CSSProperties } from 'react'
import { parseInput, type FieldConfig } from '../lib/fields'
import { addCommas } from '../lib/format'

interface LoanFieldProps {
  field: FieldConfig
  value: string
  error: string
  hint?: string
  onChange: (value: string) => void
}

export function LoanField({ field, value, error, hint, onChange }: LoanFieldProps) {
  const id = useId()
  const [isFocused, setIsFocused] = useState(false)

  // Wait until the user leaves the field before showing an error.
  const showError = !isFocused && error !== ''

  const sliderValue = Math.min(Math.max(parseInput(value) || 0, field.min), field.max)
  const fill = ((sliderValue - field.min) / (field.max - field.min)) * 100

  // Commas are added after typing, so the cursor never jumps.
  function handleBlur() {
    setIsFocused(false)
    if (!error) onChange(addCommas(parseInput(value)))
  }

  return (
    <div className={showError ? 'field field-invalid' : 'field'}>
      <div className="field-top">
        <div>
          <label htmlFor={id}>{field.label}</label>
          <p className="field-message" id={`${id}-message`}>
            {showError ? error : hint}
          </p>
        </div>

        <div className="field-box">
          {field.prefix && <span aria-hidden="true">{field.prefix}</span>}
          <input
            id={id}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={handleBlur}
            aria-invalid={showError}
            aria-describedby={`${id}-message`}
          />
          {field.suffix && <span aria-hidden="true">{field.suffix}</span>}
        </div>
      </div>

      <input
        type="range"
        min={field.min}
        max={field.max}
        step={field.step}
        value={sliderValue}
        style={{ '--fill': `${fill}%` } as CSSProperties}
        onChange={(e) => onChange(addCommas(Number(e.target.value)))}
        aria-label={`${field.label} slider`}
        aria-valuetext={field.format(sliderValue)}
      />
      <div className="field-limits" aria-hidden="true">
        <span>{field.format(field.min)}</span>
        <span>{field.format(field.max)}</span>
      </div>
    </div>
  )
}
