import type { InstitutionId } from './data'

/* Cor de cada instituição nos gráficos e no mapa: degraus da primária (séries 2 a 4), sem cores de marca. */
export const COR_INSTITUICAO: Record<InstitutionId, string> = {
  sicoob: 'var(--serie-2)',
  bb: 'var(--serie-3)',
  itau: 'var(--serie-4)',
}
