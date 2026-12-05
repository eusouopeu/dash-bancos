import { useState } from 'react'
import { PresenceHighlights } from '../components/PresenceHighlights'
import { BrazilPresenceMap } from '../components/BrazilPresenceMap'
import { InstitutionToggle, Panel } from '../components/Paineis'
import { NETWORK_SNAPSHOTS, PRESENCE_HIGHLIGHTS, type InstitutionId } from '../data'
import { formatNumber } from '../format'
import { PageHeader } from '../layout/PageHeader'

const REDE_NOTES: Record<InstitutionId, string> = {
  sicoob: 'Único dos três que divulga número de cooperados; municípios atendidos por BB e Itaú são estimados (ver metodologia).',
  bb: 'Clientes segundo critério do Banco Central (CPF/CNPJ únicos) — não é o número de correntistas que o próprio banco divulga.',
  itau: 'Clientes segundo critério do Banco Central (CPF/CNPJ únicos) — não é o número de correntistas que o próprio banco divulga.',
}

export function DistribuicaoEAtendimento() {
  const [mapInstitution, setMapInstitution] = useState<InstitutionId>('sicoob')
  const [redeInstitution, setRedeInstitution] = useState<InstitutionId>('sicoob')
  const highlights = PRESENCE_HIGHLIGHTS.filter((h) => h.institution === redeInstitution)
  const snapshot = NETWORK_SNAPSHOTS.find((n) => n.institution === mapInstitution)!
  const dataByUF = Object.fromEntries(snapshot.porUF.map((u) => [u.uf, u.count]))

  return (
    <>
      <PageHeader
        title="Distribuição e atendimento"
        subtitle="Onde estão os pontos de atendimento de cada instituição e o tamanho da rede"
      />
      <main className="space-y-6 px-6 py-8 pb-24 lg:px-10 lg:pb-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Panel
            title="Mapa de presença"
            infoTitulo="Sobre os dados"
            info={`${formatNumber(snapshot.agencias)} ${snapshot.unitLabel} em ${formatNumber(snapshot.municipios)} municípios · ${snapshot.asOf}, ${snapshot.source}.`}
            action={<InstitutionToggle value={mapInstitution} onChange={setMapInstitution} />}
            textura="pontos-b"
          >
            <BrazilPresenceMap dataByUF={dataByUF} color="var(--primaria)" unitLabel={snapshot.unitLabel} />
          </Panel>

          <Panel
            title="Rede de atendimento"
            info={REDE_NOTES[redeInstitution]}
            action={<InstitutionToggle value={redeInstitution} onChange={setRedeInstitution} />}
          >
            <PresenceHighlights items={highlights} />
          </Panel>
        </div>
      </main>
    </>
  )
}
