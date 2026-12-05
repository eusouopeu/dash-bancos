import type { Institution, YearData } from '../data'
import { formatBRLBillions, formatNumber } from '../format'
import { COR_INSTITUICAO } from '../cores'
import { Cartao, type Textura } from './padrao'

interface InstitutionCardProps {
  institution: Institution
  latest: YearData | undefined
  year: number
  /** Nº de agências/pontos de atendimento — de `NETWORK_SNAPSHOTS`, não varia por exercício. */
  agencias: number
}

const bilhoes = (valueInMillions: number) =>
  (valueInMillions / 1_000).toLocaleString('pt-BR', { maximumFractionDigits: 1 })

/* Valor em R$ bilhões com o símbolo e o sufixo em metade do tamanho do número. */
function Reais({ milhoes }: { milhoes: number }) {
  return (
    <>
      <span className="text-unidade font-semibold">R$&nbsp;</span>
      {bilhoes(milhoes)}
      <span className="text-unidade font-semibold">&nbsp;bi</span>
    </>
  )
}

/* Indicador da instituição: rótulo, nome, número-chave (ativos totais) e o detalhe abaixo. */
export function InstitutionCard({ institution, latest, year, agencias, textura }: InstitutionCardProps & { textura?: Textura }) {
  return (
    <Cartao textura={textura} className="flex flex-col p-6 @container">
      <p className="rotulo rotulo-barra flex items-center gap-2">
        <span aria-hidden className="h-2 w-2 rounded-full" style={{ backgroundColor: COR_INSTITUICAO[institution.id] }} />
        {institution.category}
      </p>
      <p className="mt-2 text-subtitulo font-semibold text-texto">{institution.name}</p>

      {latest ? (
        <>
          <p className="mt-4 font-mono text-micro font-semibold uppercase text-texto-sub">Ativos totais</p>
          <p className="mt-1 text-numero-chave font-bold text-texto">
            <Reais milhoes={latest.ativosTotais} />
          </p>
          <dl className="mt-4 grid grid-cols-1 gap-4 border-t border-borda pt-4 @[288px]:grid-cols-[35%_65%]">
            <div>
              <dt className="font-mono text-micro uppercase text-texto-sub">Agências</dt>
              <dd className="mt-1 text-subtitulo font-semibold text-texto">{formatNumber(agencias)}</dd>
            </div>
            <div>
              <dt className="font-mono text-micro uppercase text-texto-sub">Carteira de crédito</dt>
              <dd className="mt-1 text-subtitulo font-semibold text-texto">{formatBRLBillions(latest.carteiraCredito)}</dd>
            </div>
          </dl>
        </>
      ) : (
        <p className="mt-4 border-t border-borda pt-4 text-micro text-texto-sub">
          Sem dado de fechamento auditado para {year} — ver metodologia.
        </p>
      )}
    </Cartao>
  )
}
