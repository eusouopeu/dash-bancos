import type { PresenceHighlight } from '../data'

interface PresenceHighlightsProps {
  items: PresenceHighlight[]
}

export function PresenceHighlights({ items }: PresenceHighlightsProps) {
  return (
    <ul className="divide-y divide-borda">
      {items.map((item) => (
        <li key={item.label} className="flex items-baseline justify-between gap-4 py-2.5 first:pt-0">
          <span className="text-apoio leading-snug text-texto-sub">{item.label}</span>
          <span className="flex shrink-0 items-baseline gap-1.5 text-right">
            <span className="text-corpo font-semibold text-texto">{item.stat}</span>
            <span className="font-mono text-micro text-texto-sub">{item.asOf}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}
