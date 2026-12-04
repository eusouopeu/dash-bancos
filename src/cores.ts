import type { InstitutionId } from './data'

/* Cor de cada instituição nos gráficos e no mapa: degraus da primária (séries 2 a 4), sem cores de marca. */
export const COR_INSTITUICAO: Record<InstitutionId, string> = {
  sicoob: 'var(--categoria-1)',
  bb: 'var(--categoria-2)',
  itau: 'var(--categoria-3)',
}
