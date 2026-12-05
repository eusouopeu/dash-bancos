import type { ComponentType, ReactNode, SVGProps } from 'react'
import {
  ArrowTrendingUpIcon,
  ChartPieIcon,
  ChatBubbleLeftRightIcon,
  ExclamationTriangleIcon,
  FlagIcon,
  GlobeAmericasIcon,
  ScaleIcon,
  ShieldCheckIcon,
} from '@heroicons/react/24/outline'
import { ArrowDownIcon, ArrowUpIcon } from '@heroicons/react/20/solid'
import { ASSUMPTIONS, FORMULAS, LIMITATIONS, type Formula } from '../data'
import { COR_INSTITUICAO } from '../cores'
import { Selo } from '../components/padrao'
import { PageHeader } from '../layout/PageHeader'

type Icon = ComponentType<SVGProps<SVGSVGElement>>

const ICONS: Record<Formula['icon'], Icon> = {
  trending: ArrowTrendingUpIcon,
  pie: ChartPieIcon,
  scale: ScaleIcon,
  warning: ExclamationTriangleIcon,
  flag: FlagIcon,
  globe: GlobeAmericasIcon,
  shield: ShieldCheckIcon,
  chat: ChatBubbleLeftRightIcon,
}

/** Cabeçalho de bloco: filete à esquerda, título e uma linha dizendo o que vem abaixo. */
function SectionHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <header>
      <h2 className="text-titulo font-bold text-texto">{title}</h2>
      <p className="mt-2 max-w-(--largura-leitura) text-corpo text-texto-sub">{subtitle}</p>
    </header>
  )
}

/** Razão escrita como fração: numerador sobre um traço, denominador embaixo. */
function Fraction({ numerator, denominator, factor }: Pick<Formula, 'numerator' | 'denominator' | 'factor'>) {
  return (
    <div className="flex items-center justify-center gap-2.5 rounded-controle bg-fundo px-4 py-5">
      <div className="text-center font-mono text-apoio leading-relaxed text-texto">
        <span className="block border-b border-borda-forte px-2 pb-1">{numerator}</span>
        <span className="block px-2 pt-1">{denominator}</span>
      </div>
      {factor && <span className="font-mono text-micro text-texto-sub">{factor}</span>}
    </div>
  )
}

function DirectionBadge({ better }: { better: Formula['better'] }) {
  const isMax = better === 'max'
  const Arrow = isMax ? ArrowUpIcon : ArrowDownIcon
  return (
    <Selo tom="medio" className="gap-1">
      <Arrow className="h-3 w-3" />
      {isMax ? 'maior é melhor' : 'menor é melhor'}
    </Selo>
  )
}

function FormulaCard({ formula }: { formula: Formula }) {
  const Icon = ICONS[formula.icon]
  return (
    <article className="flex flex-col rounded-card border border-borda-card bg-superficie p-6">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-chamada font-semibold leading-snug text-texto">{formula.name}</h3>
          {formula.abbr && (
            <p className="mt-0.5 font-mono text-micro text-texto-sub">{formula.abbr}</p>
          )}
        </div>
        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primaria" aria-hidden />
      </div>

      <Fraction
        numerator={formula.numerator}
        denominator={formula.denominator}
        factor={formula.factor}
      />

      <p className="mt-4 text-apoio leading-relaxed text-texto-sub">{formula.meaning}</p>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-borda pt-4">
        <span className="font-mono text-micro text-texto-sub">{formula.unit}</span>
        <DirectionBadge better={formula.better} />
      </div>
    </article>
  )
}

/** Lista de marcadores com o ponto na cor do bloco. */
function BulletList({ items, color }: { items: string[]; color: string }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span
            className="mt-[7px] h-1 w-1 shrink-0 rounded-full"
            style={{ backgroundColor: color }}
            aria-hidden
          />
          <p className="text-apoio leading-relaxed text-texto-sub">{item}</p>
        </li>
      ))}
    </ul>
  )
}

function Block({ children }: { children: ReactNode }) {
  return <div className="space-y-4">{children}</div>
}

export function Metodologia() {
  return (
    <>
      <PageHeader
        rotulo="Como ler os números"
        title="Metodologia"
        subtitle="As contas, as escolhas por trás delas e o que este comparativo não consegue afirmar"
      />
      <main className="mx-auto max-w-4xl space-y-12 px-6 py-8 pb-24 lg:px-10 lg:pb-12">
        <Block>
          <SectionHeader
            title="Fórmulas"
            subtitle="Os nove indicadores calculados neste painel, com a definição exata usada, a unidade do resultado e o sentido da leitura."
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {FORMULAS.map((f) => (
              <FormulaCard key={f.name} formula={f} />
            ))}
          </div>
        </Block>

        <Block>
          <SectionHeader
            title="Premissas"
            subtitle="As escolhas de cálculo que precisam estar explícitas para o comparativo se sustentar."
          />
          <div className="space-y-4">
            {ASSUMPTIONS.map((group) => {
              const color = group.institution
                ? COR_INSTITUICAO[group.institution]
                : 'var(--texto-sub)'
              return (
                <section key={group.title} className="rounded-card border border-borda-card bg-superficie p-6">
                  <div className="mb-4 border-b border-borda pb-3.5">
                    <h3 className="flex items-center gap-2 text-chamada font-semibold text-texto">
                      {group.institution && (
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: color }}
                          aria-hidden
                        />
                      )}
                      {group.title}
                    </h3>
                    <p className="mt-1 text-apoio leading-relaxed text-texto-sub">{group.scope}</p>
                  </div>
                  <BulletList items={group.items} color={color} />
                </section>
              )
            })}
          </div>
        </Block>

        <Block>
          <SectionHeader
            title="Limitações"
            subtitle="O que este comparativo não consegue afirmar, e por quê."
          />
          <section className="rounded-card border border-borda-card bg-superficie p-6">
            <BulletList items={LIMITATIONS} color="var(--primaria)" />
          </section>
        </Block>
      </main>
    </>
  )
}
