import { useState, type ReactNode } from 'react'
import { ArrowDownTrayIcon } from '@heroicons/react/24/outline'
import { InstitutionCard } from '../components/InstitutionCard'
import {
  BasileiaLineChart,
  CrescimentoCarteiraLineChart,
  EficienciaLineChart,
  InadimplenciaLineChart,
  ROALineChart,
  ROELineChart,
  SeriesLegend,
} from '../components/ChartSection'
import { IndicatorComparison, type ComparisonRow } from '../components/IndicatorComparison'
import { PresenceHighlights } from '../components/PresenceHighlights'
import { BrazilPresenceMap } from '../components/BrazilPresenceMap'
import {
  INSTITUTIONS,
  NETWORK_SNAPSHOTS,
  PRESENCE_HIGHLIGHTS,
  RAW_DATA,
  YEARS,
  institutionById,
  tryDataFor,
  type InstitutionId,
} from '../data'
import { formatNumber } from '../format'
import { PageHeader } from '../layout/PageHeader'
import { Cartao, CartaoGrafico, Info, Pilulas } from '../components/padrao'

const REDE_NOTES: Record<InstitutionId, string> = {
  sicoob: 'Único dos três que divulga número de cooperados; municípios atendidos por BB e Itaú são estimados (ver metodologia).',
  bb: 'Clientes segundo critério do Banco Central (CPF/CNPJ únicos) — não é o número de correntistas que o próprio banco divulga.',
  itau: 'Clientes segundo critério do Banco Central (CPF/CNPJ únicos) — não é o número de correntistas que o próprio banco divulga.',
}

function InstitutionToggle({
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

function Panel({
  title,
  info,
  infoTitulo = 'Como ler',
  children,
  className = '',
  action,
}: {
  title: string
  info?: ReactNode
  infoTitulo?: string
  children: ReactNode
  className?: string
  action?: ReactNode
}) {
  return (
    <Cartao className={`flex flex-col p-6 ${className}`}>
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

function ChartPanel({ title, unit, children }: { title: string; unit: string; children: ReactNode }) {
  return (
    <CartaoGrafico titulo={title} conclusao={unit}>
      <SeriesLegend />
      {children}
    </CartaoGrafico>
  )
}

export function PanoramaGeral() {
  const [year, setYear] = useState<number>(YEARS[YEARS.length - 1])
  const [mapInstitution, setMapInstitution] = useState<InstitutionId>('sicoob')
  const [redeInstitution, setRedeInstitution] = useState<InstitutionId>('sicoob')


  const highlights = PRESENCE_HIGHLIGHTS.filter((h) => h.institution === redeInstitution)
  const snapshot = NETWORK_SNAPSHOTS.find((n) => n.institution === mapInstitution)!
  const dataByUF = Object.fromEntries(snapshot.porUF.map((u) => [u.uf, u.count]))

  return (
    <>
      <PageHeader
        rotulo={`Exercício ${year}`}
        title="Comparativo de Indicadores Financeiros"
        subtitle="Sicoob, Banco do Brasil e Itaú Unibanco — três modelos de propriedade, os mesmos indicadores"
        actions={
          <>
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
          </>
        }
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
          <h2 className="titulo-especial mb-4">Indicadores</h2>
          <IndicatorComparison rows={comparisonRowsFor(year)} data={RAW_DATA} />
        </section>

        <section>
          <h2 className="titulo-especial mb-4">Distribuição e atendimento</h2>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Panel
              title="Mapa de presença"
              infoTitulo="Sobre os dados"
              info={`${formatNumber(snapshot.agencias)} ${snapshot.unitLabel} em ${formatNumber(snapshot.municipios)} municípios · ${snapshot.asOf}, ${snapshot.source}.`}
              action={<InstitutionToggle value={mapInstitution} onChange={setMapInstitution} />}
            >
              <BrazilPresenceMap
                dataByUF={dataByUF}
                color="var(--primaria)"
                unitLabel={snapshot.unitLabel}
              />
            </Panel>

            <Panel
              title="Rede de atendimento"
              info={REDE_NOTES[redeInstitution]}
              action={<InstitutionToggle value={redeInstitution} onChange={setRedeInstitution} />}
            >
              <PresenceHighlights items={highlights} />
            </Panel>
          </div>
        </section>

        <div>
          <p className="titulo-especial mb-4">Séries históricas · {YEARS[0]}–{YEARS[YEARS.length - 1]}</p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            <ChartPanel title="ROA" unit="% ao ano">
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
            <ChartPanel title="Índice de Basileia" unit="% — maior é melhor">
              <BasileiaLineChart />
            </ChartPanel>
            <ChartPanel title="Crescimento da carteira de crédito" unit="% ao ano">
              <CrescimentoCarteiraLineChart />
            </ChartPanel>
          </div>
        </div>
      </main>
    </>
  )
}
