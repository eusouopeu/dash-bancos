import type { PresenceHighlight } from '../data'

interface PresenceHighlightsProps {
  items: PresenceHighlight[]
}

export function PresenceHighlights({ items }: PresenceHighlightsProps) {
  return (
    /* No desktop a lista ocupa toda a altura do cartão (que acompanha o mapa ao lado), com as linhas distribuídas. */
    <ul className="divide-y divide-borda lg:flex lg:flex-1 lg:flex-col lg:justify-between">
      {items.map((item) => (
        <li key={item.label} className="flex items-baseline justify-between gap-4 py-2.5 first:pt-0 lg:flex-1 lg:items-center lg:last:pb-0">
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
