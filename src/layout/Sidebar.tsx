import {
  Bars3Icon,
  BookOpenIcon,
  ClipboardDocumentListIcon,
  HomeIcon,
  LinkIcon,
  MapIcon,
  PresentationChartLineIcon,
} from '@heroicons/react/24/outline'
import { NavLink } from 'react-router-dom'
import { INSTITUTIONS } from '../data'
import { COR_INSTITUICAO } from '../cores'

export interface NavItem {
  label: string
  to: string
  icon: typeof HomeIcon
  end?: boolean
}

interface NavSection {
  title: string
  items: NavItem[]
}

export const SECTIONS: NavSection[] = [
  {
    title: 'Visão geral',
    items: [
      { label: 'Panorama geral', to: '/', icon: HomeIcon, end: true },
      { label: 'Distribuição e atendimento', to: '/distribuicao-e-atendimento', icon: MapIcon },
      { label: 'Séries históricas', to: '/series-historicas', icon: PresentationChartLineIcon },
      { label: 'Tabela de indicadores', to: '/tabela-de-indicadores', icon: ClipboardDocumentListIcon },
    ],
  },
  {
    title: 'Sobre',
    items: [
      { label: 'Fontes de dados', to: '/fontes-de-dados', icon: LinkIcon },
      { label: 'Metodologia', to: '/metodologia', icon: BookOpenIcon },
    ],
  },
]

/* Barra lateral do desktop. Recolhida, mostra só os ícones, com o nome em dica ao passar o mouse. */
export function SidebarContent({ recolhida = false, alternar }: { recolhida?: boolean; alternar?: () => void }) {
  return (
    <>
      {alternar && (
        <button
          type="button"
          onClick={alternar}
          aria-expanded={!recolhida}
          aria-label={recolhida ? 'Abrir a barra lateral' : 'Recolher a barra lateral'}
          title={recolhida ? 'Abrir a barra lateral' : 'Recolher a barra lateral'}
          className="toque mb-6 flex h-controle w-controle shrink-0 cursor-pointer items-center justify-center rounded-controle text-texto-sub transition-colors hover:bg-borda/60 hover:text-texto"
        >
          <Bars3Icon className="h-5 w-5" aria-hidden />
        </button>
      )}
      <div className={`mb-9 px-1 ${recolhida ? 'hidden' : ''}`}>
        <div>
        <p className="rotulo rotulo-barra">Análise comparativa</p>
        <p className="mt-2 text-titulo font-bold leading-tight text-texto">
          Cooperativas financeiras como modelo bancário
        </p>
        <p className="mt-2 font-mono text-micro text-texto-sub">2022 — 2025</p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-7">
        {SECTIONS.map((section) => (
          <div key={section.title}>
            <p className={`rotulo rotulo-barra mb-2 px-1 ${recolhida ? 'sr-only' : ''}`}>{section.title}</p>
            <ul className="space-y-0.5">
              {section.items.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    title={recolhida ? item.label : undefined}
                    aria-label={recolhida ? item.label : undefined}
                    className={({ isActive }) =>
                      `group flex min-h-controle items-center gap-2 rounded-controle border py-1 text-apoio transition-colors ${recolhida ? 'justify-center px-0' : 'px-controle-x'} ${
                        isActive
                          ? "relative border-transparent bg-aba-ativa font-semibold text-primaria-forte before:absolute before:inset-y-1.5 before:left-0 before:w-[3px] before:rounded-full before:bg-primaria before:content-['']"
                          : 'border-transparent font-medium text-texto-2 hover:bg-borda/60 hover:text-texto'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <item.icon
                          className={`h-4.5 w-4.5 ${isActive ? 'text-primaria' : 'text-texto-sub group-hover:text-texto'}`}
                        />
                        {!recolhida && item.label}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className={`mt-8 border-t border-borda pt-4 ${recolhida ? 'hidden' : ''}`}>
        <p className="rotulo rotulo-barra mb-2 px-1">Legenda</p>
        <ul className="space-y-1.5 px-1">
          {INSTITUTIONS.map((inst) => (
            <li key={inst.id} className="flex items-center gap-2">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: COR_INSTITUICAO[inst.id] }}
              />
              <span className="text-apoio font-semibold text-texto">{inst.shortName}</span>
              <span className="truncate text-micro text-texto-sub">{inst.category}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export function Sidebar({ recolhida, alternar }: { recolhida: boolean; alternar: () => void }) {
  return (
    <aside
      className={`no-print sticky top-0 hidden h-screen shrink-0 flex-col overflow-y-auto border-r border-borda bg-barra py-6 transition-[width] duration-200 lg:flex ${
        recolhida ? 'w-16 items-center px-2' : 'w-64 px-4'
      }`}
    >
      <SidebarContent recolhida={recolhida} alternar={alternar} />
    </aside>
  )
}
