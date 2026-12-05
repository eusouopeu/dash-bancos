import { ArrowDownTrayIcon } from '@heroicons/react/24/outline'
import { INSTITUTIONS, RAW_DATA, YEARS, institutionById, type YearData } from '../data'
import { formatBRLBillions, formatPercent } from '../format'
import { COR_INSTITUICAO } from '../cores'
import { Tabela } from '../components/padrao'
import { PageHeader } from '../layout/PageHeader'

interface Column {
  key: string
  /** Rótulo enxuto usado na tela — abreviado quando precisa caber ao lado da unidade. */
  label: string
  /** Nome por extenso, para o cabeçalho do CSV. Cai para `label` quando não abreviado. */
  fullLabel?: string
  /** Unidade da coluna — fica ao lado do rótulo, na mesma linha do cabeçalho. */
  unit?: string
  /** Valor exibido na tela, já formatado em pt-BR. */
  format: (r: YearData) => string
  /** Valor levado para o CSV: número cru em pt-BR, sem unidade nem separador de milhar. */
  csv: (r: YearData) => string
}

/** Em R$ bilhões, com a unidade no valor (não no cabeçalho). */
const bi = (valueInMillions: number) => formatBRLBillions(valueInMillions)

const pct = (value: number | undefined) => (value === undefined ? '—' : formatPercent(value))

/** Decimal com vírgula e sem separador de milhar — o que o Excel em pt-BR lê como número. */
const rawNumber = (value: number | undefined, digits: number) =>
  value === undefined ? '' : value.toFixed(digits).replace('.', ',')

const COLUMNS: Column[] = [
  {
    key: 'institution',
    label: 'Instituição',
    format: (r) => institutionById(r.institution).shortName,
    csv: (r) => institutionById(r.institution).name,
  },
  {
    key: 'lucroLiquido',
    label: 'LL',
    fullLabel: 'Lucro líquido',
    unit: 'R$ bi',
    format: (r) => bi(r.lucroLiquido),
    csv: (r) => rawNumber(r.lucroLiquido / 1000, 1),
  },
  {
    key: 'patrimonioLiquido',
    label: 'PL',
    fullLabel: 'Patrimônio líquido',
    unit: 'R$ bi',
    format: (r) => bi(r.patrimonioLiquido),
    csv: (r) => rawNumber(r.patrimonioLiquido / 1000, 1),
  },
  {
    key: 'ativosTotais',
    label: 'Ativos totais',
    unit: 'R$ bi',
    format: (r) => bi(r.ativosTotais),
    csv: (r) => rawNumber(r.ativosTotais / 1000, 1),
  },
  {
    key: 'carteiraCredito',
    label: 'Carteira de crédito',
    unit: 'R$ bi',
    format: (r) => bi(r.carteiraCredito),
    csv: (r) => rawNumber(r.carteiraCredito / 1000, 1),
  },
  { key: 'roe', label: 'ROE', unit: '%', format: (r) => pct(r.roe), csv: (r) => rawNumber(r.roe * 100, 2) },
  { key: 'roa', label: 'ROA', unit: '%', format: (r) => pct(r.roa), csv: (r) => rawNumber(r.roa * 100, 2) },
  {
    key: 'eficiencia',
    label: 'Eficiência',
    unit: '%',
    format: (r) => pct(r.eficiencia),
    csv: (r) => rawNumber(r.eficiencia === undefined ? undefined : r.eficiencia * 100, 2),
  },
  {
    key: 'inadimplencia',
    label: 'Inadimplência',
    unit: '%',
    format: (r) => pct(r.inadimplencia),
    csv: (r) => rawNumber(r.inadimplencia === undefined ? undefined : r.inadimplencia * 100, 2),
  },
]

/**
 * Ponto e vírgula como separador e BOM no início: é o que faz o Excel em português
 * abrir o arquivo já com as colunas separadas e os acentos corretos.
 */
function downloadCsv(year: number, rows: YearData[]) {
  const header = COLUMNS.map((c) => {
    const label = c.fullLabel ?? c.label
    return c.unit ? `${label} (${c.unit})` : label
  })
  const body = rows.map((r) => COLUMNS.map((c) => c.csv(r)))
  const csv = [header, ...body].map((line) => line.join(';')).join('\r\n')

  const blob = new Blob([`﻿${csv}`], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `indicadores-${year}.csv`
  link.click()
  // Revogar no mesmo tick cancela o download em alguns navegadores.
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function YearTable({ year }: { year: number }) {
  const rows = RAW_DATA.filter((r) => r.year === year).sort(
    (a, b) =>
      INSTITUTIONS.findIndex((i) => i.id === a.institution) -
      INSTITUTIONS.findIndex((i) => i.id === b.institution),
  )

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-titulo font-bold text-texto">
          <span className="rotulo mr-3 align-middle">Exercício</span>
          {year}
        </h2>
        <button
          onClick={() => downloadCsv(year, rows)}
          className="toque no-print flex h-controle cursor-pointer items-center gap-2 rounded-controle border border-borda-forte bg-superficie px-controle-x text-apoio font-semibold text-texto-sub transition-colors hover:border-primaria hover:text-primaria"
        >
          <ArrowDownTrayIcon className="h-4 w-4" />
          Baixar CSV
        </button>
      </div>

      <Tabela>
        <table className="tabela">
          <caption className="sr-only">Indicadores financeiros das três instituições em {year}</caption>
          <thead>
            <tr>
              {COLUMNS.map((col) => (
                <th key={col.key} scope="col" className={col.unit ? 'num' : ''}>
                  {col.fullLabel ?? col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const inst = institutionById(r.institution)
              return (
                <tr key={r.institution}>
                  {COLUMNS.map((col) => {
                    const isLabel = col.key === 'institution'
                    return (
                      <td key={col.key} className={isLabel ? 'whitespace-nowrap' : 'num'}>
                        {isLabel && (
                          <span
                            className="mr-2 inline-block h-2 w-2 rounded-full align-middle"
                            style={{ backgroundColor: COR_INSTITUICAO[inst.id] }}
                            aria-hidden
                          />
                        )}
                        {col.format(r)}
                      </td>
                    )
                  })}
                </tr>
              )
            })}
          </tbody>
        </table>
      </Tabela>
    </section>
  )
}

export function TabelaDeIndicadores() {
  return (
    <>
      <PageHeader
        rotulo="Base completa"
        title="Tabela de Indicadores"
        subtitle="Um quadro por exercício, com as três instituições lado a lado"
        meta="Célula vazia (—) significa dado não divulgado"
      />
      <main className="mx-auto max-w-6xl space-y-12 px-6 py-8 pb-24 lg:px-10 lg:pb-12">
        {[...YEARS].reverse().map((year) => (
          <YearTable key={year} year={year} />
        ))}
      </main>
    </>
  )
}
