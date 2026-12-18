import type { EmiResult } from '../lib/emi'
import { formatINR, formatTenure } from '../lib/format'
import { AnimatedRupees } from './AnimatedRupees'

interface ResultSummaryProps {
  amount: number
  months: number
  result: EmiResult | null
}

export function ResultSummary({ amount, months, result }: ResultSummaryProps) {
  if (!result) {
    return (
      <section className="result" aria-label="Your EMI">
        <p className="result-empty">Enter valid loan details to see your EMI.</p>
      </section>
    )
  }

  const { emi, totalInterest, totalPayment } = result
  const interestShare = (totalInterest / totalPayment) * 100
  const repaidPerHundred = (totalPayment / amount) * 100

  return (
    <section className="result" aria-label="Your EMI">
      {/* Screen readers get the final values once, not every animation frame. */}
      <p className="sr-only" aria-live="polite">
        EMI {formatINR(emi)} a month. Total interest {formatINR(totalInterest)}.
      </p>

      <div className="result-content" aria-hidden="true">
        <p className="sentence">
          You’ll pay
          <strong className="emi">
            <AnimatedRupees value={emi} />
          </strong>
          every month for {formatTenure(months)}
        </p>

        <div className="split-bar">
          <div className="split-interest" style={{ width: `${interestShare}%` }} />
        </div>

        <dl className="breakdown">
          <div>
            <dt>Loan amount</dt>
            <dd>
              <AnimatedRupees value={amount} />
            </dd>
          </div>
          <div className="breakdown-interest">
            <dt>Total interest</dt>
            <dd>
              <AnimatedRupees value={totalInterest} />
            </dd>
          </div>
        </dl>

        <p className="takeaway">
          For every ₹100 you borrow, you pay back {formatINR(repaidPerHundred)}.
          That’s {formatINR(totalPayment)} in total.
        </p>
      </div>
    </section>
  )
}
