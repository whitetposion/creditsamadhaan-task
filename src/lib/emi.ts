export interface EmiResult {
  emi: number
  totalInterest: number
  totalPayment: number
}

/**
 * Expects validated input: principal > 0, annualRate >= 0, months >= 1.
 * Results are not rounded. Rounding happens only when a value is displayed.
 */
export function calculateEmi(
  principal: number,
  annualRate: number,
  months: number,
): EmiResult {
  const monthlyRate = annualRate / 12 / 100

  // At 0% the standard formula becomes 0 / 0, so split the principal evenly.
  if (monthlyRate === 0) {
    return { emi: principal / months, totalInterest: 0, totalPayment: principal }
  }

  const growth = (1 + monthlyRate) ** months
  const emi = (principal * monthlyRate * growth) / (growth - 1)
  const totalPayment = emi * months

  return { emi, totalInterest: totalPayment - principal, totalPayment }
}
