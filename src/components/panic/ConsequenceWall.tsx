export function ConsequenceWall({ consequences, title }: { consequences: string; title?: string }) {
  const lines = consequences
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)

  return (
    <div className="rounded-lg border border-red-900/60 bg-red-950/30 p-4">
      <p className="mb-2 text-xs font-bold uppercase tracking-widest text-red-400">
        {title ?? 'If you miss this'}
      </p>
      <ul className="space-y-2 text-sm leading-relaxed text-red-100">
        {lines.map((line, i) => (
          <li key={i} className="flex gap-2">
            <span className="text-red-500" aria-hidden>
              —
            </span>
            <span>{line}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
