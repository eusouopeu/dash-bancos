import type { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { SECTIONS } from './Sidebar'

interface PageHeaderProps {
  title: string
  subtitle?: string
  meta?: string
  rotulo?: string
  actions?: ReactNode
}

const ROTAS = SECTIONS.flatMap((s) => s.items.map((i) => i.to))

/* Cabeçalho da página em gray-50: rótulo, título com o número da aba em roxo, subtítulo e ações. */
export function PageHeader({ title, subtitle, meta, rotulo, actions }: PageHeaderProps) {
  const { pathname } = useLocation()
  const numero = ROTAS.indexOf(pathname) + 1
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-borda bg-barra pb-6 pl-6 pr-16 pt-8 lg:pl-10 lg:pr-20">
      <div className="min-w-0">
        {rotulo && <p className="titulo-especial mb-2">{rotulo}</p>}
        <h1 className="text-titulo-pagina font-bold text-texto">
          {numero > 0 && <span className="text-primaria">{numero}&nbsp;&nbsp;</span>}
          {title}
        </h1>
        {subtitle && <p className="mt-2 max-w-(--largura-leitura) text-chamada text-texto-sub">{subtitle}</p>}
        {meta && <p className="mt-1 font-mono text-micro text-texto-sub">{meta}</p>}
      </div>
      {actions && <div className="no-print flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}
