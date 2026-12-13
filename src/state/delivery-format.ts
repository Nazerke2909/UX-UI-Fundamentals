export function formatPickupUnit(unit: string) {
  return unit.split(' · ')[0]
}

export function formatPickupWindow(date: string, window: string) {
  const dateLabel = date.startsWith('Tomorrow') ? 'Tomorrow' : 'Today'
  return `${dateLabel}, ${window}`
}

export function formatParcelSummary(
  packageSize: string,
  weight: string,
  category: string,
) {
  const size = packageSize.split(' · ')[0]
  const categoryLabel =
    category === 'Books & documents' ? 'Books' : category
  return `${size} · ${weight} · ${categoryLabel}`
}
