const rupees = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

export function formatINR(value: number) {
  return rupees.format(value)
}

export function addCommas(value: number) {
  return value.toLocaleString('en-IN')
}

export function formatTenure(months: number) {
  const years = Math.floor(months / 12)
  const rest = months % 12
  const parts = []

  if (years > 0) parts.push(`${years} ${years === 1 ? 'year' : 'years'}`)
  if (rest > 0) parts.push(`${rest} ${rest === 1 ? 'month' : 'months'}`)

  return parts.join(' ')
}
