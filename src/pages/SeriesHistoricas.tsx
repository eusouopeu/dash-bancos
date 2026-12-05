import {
  BasileiaLineChart,
  CrescimentoCarteiraLineChart,
  EficienciaLineChart,
  InadimplenciaLineChart,
  ROALineChart,
  ROELineChart,
} from '../components/ChartSection'
import { ChartPanel } from '../components/Paineis'
import { YEARS } from '../data'
import { PageHeader } from '../layout/PageHeader'

/* Textura: um cartão por linha da grade, alternando as variações do pontilhado (design-standards.md). */
export function SeriesHistoricas() {
  return (
    <>
      <PageHeader
        title="Séries históricas"
        subtitle={`Como os indicadores das três instituições evoluíram de ${YEARS[0]} a ${YEARS[YEARS.length - 1]}`}
      />
      <main className="space-y-6 px-6 py-8 pb-24 lg:px-10 lg:pb-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          <ChartPanel title="ROA" unit="% ao ano" textura="pontos-a">
            <ROALineChart />
          </ChartPanel>
          <ChartPanel title="ROE" unit="% ao ano">
            <ROELineChart />
          </ChartPanel>
          <ChartPanel title="Índice de eficiência" unit="% — menor é melhor">
            <EficienciaLineChart />
          </ChartPanel>
          <ChartPanel title="Inadimplência > 90 dias" unit="% da carteira">
            <InadimplenciaLineChart />
          </ChartPanel>
          <ChartPanel title="Índice de Basileia" unit="% — maior é melhor" textura="pontos-c">
            <BasileiaLineChart />
          </ChartPanel>
          <ChartPanel title="Crescimento da carteira de crédito" unit="% ao ano">
            <CrescimentoCarteiraLineChart />
          </ChartPanel>
        </div>
      </main>
    </>
  )
}
