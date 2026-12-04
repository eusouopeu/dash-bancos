import { useMemo, useState } from 'react'
import brazilMap from '@svg-maps/brazil'
import { formatNumber } from '../format'

interface BrazilPresenceMapProps {
  dataByUF: Record<string, number>
  color: string
  noDataColor?: string
  /** Rótulo da unidade contada (ex.: "agências", "pontos de atendimento"). */
  unitLabel?: string
}

/** Mistura a cor sobre a superfície conforme a intensidade (0–1, escala raiz para destacar diferenças menores). */
function colorFor(value: number, max: number, color: string) {
  if (max <= 0) return 'var(--borda)'
  // Teto de 82%: o estado mais denso não chega à cor pura, e o mapa não vira um borrão.
  const t = Math.round(Math.sqrt(value / max) * 82)
  return `color-mix(in srgb, ${color} ${t}%, var(--superficie))`
}

export function BrazilPresenceMap({
  dataByUF,
  color,
  noDataColor = 'var(--borda)',
  unitLabel = 'agências',
}: BrazilPresenceMapProps) {
  const [hovered, setHovered] = useState<{ name: string; value: number | undefined } | null>(null)
  const max = useMemo(() => Math.max(0, ...Object.values(dataByUF)), [dataByUF])

  return (
    <div className="relative">
      <svg viewBox={brazilMap.viewBox} className="mx-auto h-auto w-full max-w-[220px]">
        {brazilMap.locations.map((loc) => {
          const value = dataByUF[loc.id.toUpperCase()]
          const fill = value === undefined ? noDataColor : colorFor(value, max, color)
          return (
            <path
              key={loc.id}
              d={loc.path}
              fill={fill}
              stroke="var(--superficie)"
              strokeWidth={1}
              onMouseEnter={() => setHovered({ name: loc.name, value })}
              onMouseLeave={() => setHovered(null)}
              className="transition-opacity hover:opacity-80"
            >
              <title>
                {loc.name}
                {value !== undefined ? `: ${formatNumber(value)} ${unitLabel}` : ': sem dado'}
              </title>
            </path>
          )
        })}
      </svg>

      {hovered && (
        <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 whitespace-nowrap rounded-controle border border-borda-card bg-superficie px-3 py-1 text-micro font-semibold text-texto shadow-camada">
          {hovered.name}
          {hovered.value !== undefined ? `: ${formatNumber(hovered.value)} ${unitLabel}` : ': sem dado'}
        </div>
      )}

      <div className="mt-3 flex items-center justify-center gap-2 font-mono text-micro text-texto-sub">
        <span>menos</span>
        <span className="flex h-2 w-16 overflow-hidden rounded-marca">
          {[0.15, 0.35, 0.55, 0.75, 1].map((t) => (
            <span key={t} className="flex-1" style={{ backgroundColor: colorFor(t * max, max, color) }} />
          ))}
        </span>
        <span>mais {unitLabel}</span>
      </div>
    </div>
  )
}
