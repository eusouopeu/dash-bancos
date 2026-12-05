import { useState } from 'react'
import { ArrowDownTrayIcon } from '@heroicons/react/24/outline'
import { InstitutionCard } from '../components/InstitutionCard'
import { IndicatorComparison, type ComparisonRow } from '../components/IndicatorComparison'
import { INSTITUTIONS, NETWORK_SNAPSHOTS, RAW_DATA, YEARS, tryDataFor } from '../data'
import { PageHeader } from '../layout/PageHeader'

/** Eficiência, inadimplência e Basileia usam 2024 fixo — é o exercício mais recente com dado do Sicoob para os três. */
const INDICATORS_YEAR = 2024
/** Reclamações usa 2023 fixo — último ano antes da provável mudança de patamar do Bacen em 2024, com dado do Sicoob. */
const RECLAMACOES_YEAR = 2023

function comparisonRowsFor(year: number): ComparisonRow[] {
  return [
    { label: 'ROE — retorno sobre patrimônio líquido', key: 'roe', year, better: 'max' },
    { label: 'ROA — retorno sobre ativos', key: 'roa', year, better: 'max' },
    { label: 'Índice de eficiência', key: 'eficiencia', year: INDICATORS_YEAR, better: 'min' },
    {
      label: 'Inadimplência acima de 90 dias',
      key: 'inadimplencia',
      year: INDICATORS_YEAR,
      better: 'min',
      hint: 'O índice do Sicoob usa o critério de ativos problemáticos (E–H), mais amplo que o de BB e Itaú — os valores não são comparáveis 1:1.',
    },
    {
      label: 'Índice de Basileia',
      key: 'basileia',
      year: INDICATORS_YEAR,
      better: 'max',
      hint: 'O índice do Sicoob é o "aglutinado" do sistema combinado — base de consolidação diferente do conglomerado prudencial de BB e Itaú.',
    },
    {
      label: 'Índice de reclamações (Bacen)',
      key: 'indiceReclamacoes',
      year: RECLAMACOES_YEAR,
      better: 'min',
      format: 'index',
      hint: 'Reclamações procedentes por milhão de clientes, ranking trimestral do Bacen (posição do 4º trimestre). A partir de 2024 o índice sobe abruptamente para BB e Itaú — provável mudança de metodologia do Bacen — por isso o comparativo usa 2023, o último ano estável com dado das três instituições.',
    },
  ]
}

export function PanoramaGeral() {
  const [year, setYear] = useState<number>(YEARS[YEARS.length - 1])

  return (
    <>
      <PageHeader
        rotulo={`Exercício ${year}`}
        title="Comparativo de Indicadores Financeiros"
        subtitle="Sicoob, Banco do Brasil e Itaú Unibanco — três modelos de propriedade, os mesmos indicadores"
      />

      <main className="space-y-6 px-6 py-8 pb-24 lg:px-10 lg:pb-12">
        <section className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {INSTITUTIONS.map((inst, i) => (
            <InstitutionCard
              key={inst.id}
              textura={i === 0 ? 'pontos-a' : undefined}
              institution={inst}
              latest={tryDataFor(inst.id, year)}
              year={year}
              agencias={NETWORK_SNAPSHOTS.find((n) => n.institution === inst.id)!.agencias}
            />
          ))}
        </section>

        <section>
          {/* Seletor de exercício e exportação na linha do título da seção. */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="titulo-especial">Indicadores</h2>
            <div className="no-print flex items-center gap-2">
              <label className="sr-only" htmlFor="ano">
                Exercício
              </label>
              <select
                id="ano"
                value={year}
                onChange={(e) => setYear(Number(e.target.value))}
                className="h-controle cursor-pointer rounded-controle border border-borda-forte bg-superficie px-controle-x text-campo font-semibold text-texto"
              >
                {YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
              <button
                onClick={() => window.print()}
                className="toque flex h-controle cursor-pointer items-center gap-2 rounded-controle bg-primaria px-controle-x text-apoio font-semibold text-sobre-primaria transition-colors hover:bg-primaria-forte"
              >
                Exportar
                <ArrowDownTrayIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
          <IndicatorComparison rows={comparisonRowsFor(year)} data={RAW_DATA} />
        </section>
      </main>
    </>
  )
}
