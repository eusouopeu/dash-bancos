import type { ReactNode } from 'react'
import { SeriesLegend } from './ChartSection'
import { Cartao, CartaoGrafico, Info, Pilulas, type Textura } from './padrao'
import { institutionById, type InstitutionId } from '../data'

/* Peças comuns das páginas: alternância de instituição, painel com título e dica, e cartão de gráfico das séries. */

export function InstitutionToggle({
  value,
  onChange,
}: {
  value: InstitutionId
  onChange: (id: InstitutionId) => void
}) {
  return (
    <Pilulas
      rotulo="Instituição"
      valor={value}
      aoMudar={onChange}
      opcoes={(['sicoob', 'bb', 'itau'] as const).map((id) => ({ valor: id, rotulo: institutionById(id).shortName }))}
    />
  )
}

export function Panel({
  title,
  info,
  infoTitulo = 'Como ler',
  children,
  className = '',
  action,
  textura,
}: {
  title: string
  info?: ReactNode
  infoTitulo?: string
  children: ReactNode
  className?: string
  action?: ReactNode
  textura?: Textura
}) {
  return (
    <Cartao textura={textura} className={`flex flex-col p-6 ${className}`}>
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="flex items-center gap-2 text-chamada font-semibold text-texto">
            {title}
            {info && <Info titulo={infoTitulo}>{info}</Info>}
          </h2>
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      {children}
    </Cartao>
  )
}

export function ChartPanel({ title, unit, children, textura }: { title: string; unit: string; children: ReactNode; textura?: Textura }) {
  return (
    <CartaoGrafico titulo={title} conclusao={unit} textura={textura}>
      <SeriesLegend />
      {children}
    </CartaoGrafico>
  )
}
