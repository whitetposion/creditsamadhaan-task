import { useAnimatedNumber } from '../hooks/useAnimatedNumber'
import { formatINR } from '../lib/format'

export function AnimatedRupees({ value }: { value: number }) {
  const displayed = useAnimatedNumber(value)
  return <>{formatINR(displayed)}</>
}
