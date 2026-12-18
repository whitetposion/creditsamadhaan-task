import { useState } from 'react'
import { calculateEmi } from '../lib/emi'
import {
  amountField,
  parseInput,
  rateField,
  tenureField,
  validateField,
} from '../lib/fields'
import { formatTenure } from '../lib/format'
import { LoanField } from './LoanField'
import { ResultSummary } from './ResultSummary'

export function EmiCalculator() {
  const [amount, setAmount] = useState('5,00,000')
  const [rate, setRate] = useState('10.5')
  const [tenure, setTenure] = useState('36')

  const amountError = validateField(amount, amountField)
  const rateError = validateField(rate, rateField)
  const tenureError = validateField(tenure, tenureField)

  const principal = parseInput(amount)
  const months = parseInput(tenure)

  const isValid = !amountError && !rateError && !tenureError
  const result = isValid ? calculateEmi(principal, parseInput(rate), months) : null

  return (
    <main className="calculator">
      <div className="inputs">
        <h1>Loan EMI calculator</h1>
        <p className="intro">Drag or type. Lender fees not included.</p>

        <LoanField
          field={amountField}
          value={amount}
          error={amountError}
          onChange={setAmount}
        />
        <LoanField
          field={rateField}
          value={rate}
          error={rateError}
          onChange={setRate}
        />
        <LoanField
          field={tenureField}
          value={tenure}
          error={tenureError}
          hint={tenureError ? '' : formatTenure(months)}
          onChange={setTenure}
        />
      </div>

      <ResultSummary amount={principal} months={months} result={result} />
    </main>
  )
}
