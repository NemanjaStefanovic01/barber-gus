const priceFormatter = new Intl.NumberFormat('sr-RS')

/** 1600 -> "1.600 RSD" */
export function formatPrice(priceRsd: number) {
  return `${priceFormatter.format(priceRsd)} RSD`
}

/** 30 -> "30 min" */
export function formatDuration(minutes: number) {
  return `${minutes} min`
}

/** 2328 -> "2.300+" */
export function formatCountRoundedDown(value: number, step = 100) {
  return `${priceFormatter.format(Math.floor(value / step) * step)}+`
}
