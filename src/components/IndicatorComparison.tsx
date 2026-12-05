import { INSTITUTIONS, type NumericIndicatorKey, type YearData } from '../data'
import { formatPercent } from '../format'
import { COR_INSTITUICAO } from '../cores'
import { Cartao, Info, type Textura } from './padrao'

export interface ComparisonRow {
  label: string
  key: NumericIndicatorKey
  /** Exercício de referência exibido para este indicador (pode diferir do exercício selecionado no topo). */
  year: number
  /** 'max' = maior é melhor (rentabilidade); 'min' = menor é melhor (eficiência, inadimplência). */
  better: 'max' | 'min'
  /** 'percent' (padrão) formata o decimal como %; 'index' mostra o valor bruto, para indicadores que não são um percentual (ex.: índice de reclamações). */
  format?: 'percent' | 'index'
  hint?: string
}

/* Textura: um cartão por linha da grade de duas colunas, alternando lado e variação do pontilhado. */
const TEXTURAS: (Textura | undefined)[] = ['pontos-b', undefined, undefined, 'pontos-c', 'pontos-a', undefined]

interface IndicatorComparisonProps {
  rows: ComparisonRow[]
  data: YearData[]
}

/** Fórmula e leitura de cada indicador, para o popover de ajuda ao lado do título. */
const INDICATOR_INFO: Record<
  'roe' | 'roa' | 'eficiencia' | 'inadimplencia' | 'basileia' | 'indiceReclamacoes',
  { formula: string; explanation: string }
> = {
  roe: {
    formula: 'Lucro Líquido ÷ Patrimônio Líquido × 100',
    explanation:
      'Quanto maior o ROE, mais resultado a instituição gera para cada real de capital próprio (dos acionistas ou dos cooperados).',
  },
  roa: {
    formula: 'Lucro Líquido ÷ Ativos Totais × 100',
    explanation: 'Quanto maior o ROA, mais eficiente a instituição é em transformar o total de ativos que administra em resultado.',
  },
  eficiencia: {
    formula: 'Despesas Administrativas ÷ Receitas Operacionais × 100',
    explanation: 'Quanto menor o índice de eficiência, menor a parcela da receita consumida pela estrutura antes de virar resultado.',
  },
  inadimplencia: {
    formula: 'Carteira Vencida > 90 dias ÷ Carteira de Crédito × 100',
    explanation: 'Quanto menor a inadimplência, menor a parcela da carteira de crédito com pagamento em atraso há mais de 90 dias.',
  },
  basileia: {
    formula: 'Patrimônio de Referência ÷ Ativos Ponderados pelo Risco × 100',
    explanation: 'Quanto maior o índice de Basileia, maior o colchão de capital da instituição para absorver perdas inesperadas sem comprometer os depósitos.',
  },
  indiceReclamacoes: {
    formula: 'Reclamações Procedentes ÷ Clientes (milhões) — ranking trimestral do Bacen',
    explanation: 'Quanto menor o índice de reclamações, menos reclamações procedentes a instituição recebeu para cada milhão de clientes.',
  },
}

/**
 * Régua comparativa: cada indicador vira um cartão com três barras proporcionais, para que a distância
 * entre as instituições seja visível — não apenas legível. A barra vencedora é marcada
 * conforme a direção do indicador (maior ROE é bom; maior inadimplência não é).
 */
export function IndicatorComparison({ rows, data }: IndicatorComparisonProps) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {rows.map((row, i) => {
        const values = INSTITUTIONS.map((inst) => ({
          inst,
          value: data.find((d) => d.institution === inst.id && d.year === row.year)?.[row.key],
        }))
        const present = values.filter((v) => v.value !== undefined) as {
          inst: (typeof INSTITUTIONS)[number]
          value: number
        }[]
        const max = present.length ? Math.max(...present.map((v) => v.value)) : 0
        const best = present.length
          ? present.reduce((acc, cur) =>
              row.better === 'max'
                ? cur.value > acc.value
                  ? cur
                  : acc
                : cur.value < acc.value
                  ? cur
                  : acc,
            )
          : undefined

        const info = INDICATOR_INFO[row.key as keyof typeof INDICATOR_INFO]

        return (
          <Cartao key={row.key} textura={TEXTURAS[i]} className="p-6">
            <div className="mb-3">
              <h3 className="flex items-center gap-2 text-chamada font-semibold text-texto">
                {/* Sigla no tamanho do título; explicação da sigla e ano menores, na cor fraca. */}
                <span>
                  {row.label.split(' — ')[0]}{' '}
                  <span className="text-apoio font-normal text-texto-sub">
                    {row.label.includes(' — ') && <>— {row.label.split(' — ').slice(1).join(' — ')} </>}· {row.year}
                  </span>
                </span>
                <Info titulo={`O que é ${row.label}`}>
                  <span className="block text-apoio font-semibold text-texto">Fórmula</span>
                  <span className="mt-1 block">{info.formula}</span>
                  <span className="mt-3 block text-apoio font-semibold text-texto">Interpretação</span>
                  <span className="mt-1 block">{info.explanation}</span>
                  {row.hint && <span className="mt-2 block">{row.hint}</span>}
                  <span className="mt-2 block">Barra cheia = melhor desempenho no indicador.</span>
                </Info>
              </h3>
              <p className="mt-1 font-mono text-micro text-texto-sub">
                {row.better === 'max' ? 'maior é melhor' : 'menor é melhor'}
              </p>
            </div>

            <ul className="space-y-2">
              {values.map(({ inst, value }) => {
                const width = value !== undefined && max > 0 ? Math.max((value / max) * 100, 1.5) : 0
                const isBest = best && best.inst.id === inst.id
                return (
                  <li key={inst.id} className="flex items-center gap-3">
                    <span className={`w-12 shrink-0 text-apoio ${isBest ? 'font-semibold text-texto' : 'text-texto-sub'}`}>
                      {inst.shortName}
                    </span>
                    {/* Sem dado não ganha trilho cheio: uma faixa tracejada evita que a
                        ausência seja lida como zero. */}
                    {value === undefined ? (
                      <span className="h-4 flex-1 rounded-marca border border-dashed border-borda-forte" />
                    ) : (
                      <span className="relative h-4 flex-1 overflow-hidden rounded-marca bg-cinza-200">
                        <span
                          className={`absolute inset-y-0 left-0 rounded-marca transition-[width] duration-500 ease-out ${isBest ? 'barra-riscos' : ''}`}
                          style={{ width: `${width}%`, backgroundColor: COR_INSTITUICAO[inst.id] }}
                        />
                      </span>
                    )}
                    <span
                      className={`w-16 shrink-0 text-right font-mono text-apoio ${
                        value === undefined ? 'text-texto-sub' : isBest ? 'font-semibold text-texto' : 'text-texto-2'
                      }`}
                    >
                      {value === undefined
                        ? 'sem dado'
                        : row.format === 'index'
                          ? value.toLocaleString('pt-BR', { maximumFractionDigits: 1 })
                          : formatPercent(value)}
                    </span>
                  </li>
                )
              })}
            </ul>
          </Cartao>
        )
      })}
    </div>
  )
}
