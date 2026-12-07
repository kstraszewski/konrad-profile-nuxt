// Manual Codex usage snapshot confirmed by Konrad.
export const codexUsage = {
  totalTokens: 125_600_000_000,
  approximate: true,
  recordedAt: '2026-12-07',
  source: 'Codex usage total confirmed by Konrad',
} as const

export const formatCodexTokens = () => new Intl.NumberFormat('en-US', {
  notation: 'compact',
  maximumFractionDigits: 1,
}).format(codexUsage.totalTokens)
