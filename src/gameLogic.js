export function calculateRoundScore(basePoints, cardBonus = 0, shieldActive = false) {
  const adjusted = basePoints + cardBonus
  if (shieldActive) {
    return Math.max(0, adjusted - 15)
  }
  return adjusted
}
