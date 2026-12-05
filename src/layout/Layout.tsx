import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { BottomNav } from './BottomNav'
import { Sidebar } from './Sidebar'
import { ThemeToggle } from './ThemeToggle'

const CHAVE_BARRA = 'dash-bancos:barra-recolhida'

function barraSalva(): boolean {
  try {
    return localStorage.getItem(CHAVE_BARRA) === '1'
  } catch {
    return false
  }
}

export function Layout() {
  const [recolhida, setRecolhida] = useState(barraSalva)

  function alternar() {
    setRecolhida((r) => {
      try {
        localStorage.setItem(CHAVE_BARRA, r ? '0' : '1')
      } catch {
        /* navegação privada */
      }
      return !r
    })
  }

  return (
    <div className="flex min-h-screen bg-fundo">
      <Sidebar recolhida={recolhida} alternar={alternar} />
      <div className="min-w-0 flex-1">
        <Outlet />
        <BottomNav />
      </div>
      {/* Tema: botão-ícone com fundo, fixo no canto superior direito da tela. */}
      <div className="no-print fixed right-4 top-4 z-50 lg:right-6 lg:top-6">
        <ThemeToggle />
      </div>
    </div>
  )
}
