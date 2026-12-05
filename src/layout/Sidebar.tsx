import {
  BookOpenIcon,
  ClipboardDocumentListIcon,
  HomeIcon,
  LinkIcon,
} from '@heroicons/react/24/outline'
import { NavLink } from 'react-router-dom'
import { INSTITUTIONS } from '../data'
import { COR_INSTITUICAO } from '../cores'
import { ThemeToggle } from './ThemeToggle'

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
    items: [{ label: 'Panorama geral', to: '/', icon: HomeIcon, end: true }],
  },
  {
    title: 'Comparação',
    items: [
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

export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      <div className="mb-9 flex items-start justify-between gap-2 px-1">
        <div>
        <p className="rotulo">Análise comparativa</p>
        <p className="mt-2 text-corpo font-semibold leading-tight text-texto">
          Três modelos de
          <br />
          propriedade bancária
        </p>
        <p className="mt-2 font-mono text-micro text-texto-sub">2022 — 2025</p>
        </div>
        <ThemeToggle />
      </div>

      <nav className="flex flex-1 flex-col gap-7">
        {SECTIONS.map((section) => (
          <div key={section.title}>
            <p className="rotulo rotulo-barra mb-2 px-1">{section.title}</p>
            <ul className="space-y-0.5">
              {section.items.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      `group flex min-h-controle items-center gap-2 rounded-controle border px-controle-x py-1 text-apoio transition-colors ${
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
                        {item.label}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="mt-8 border-t border-borda pt-4">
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

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col overflow-y-auto border-r border-borda bg-barra px-4 py-8 lg:flex">
      <SidebarContent />
    </aside>
  )
}
