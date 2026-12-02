import { NavLink, Outlet } from 'react-router-dom'
import { AlertTriangle, CheckSquare, LayoutDashboard, Menu, Settings, X } from 'lucide-react'
import { useState } from 'react'
import { useApp } from '../../context/AppContext'

const NAV = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/deadlines', label: 'Deadlines', icon: AlertTriangle },
  { to: '/completed', label: 'Completed', icon: CheckSquare },
  { to: '/settings', label: 'Settings', icon: Settings },
] as const

function NavItem({ to, label, icon: Icon, onClick }: (typeof NAV)[number] & { onClick?: () => void }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
          isActive
            ? 'bg-red-950/80 text-red-200'
            : 'text-zinc-400 hover:bg-panic-surface-2 hover:text-zinc-100'
        }`
      }
      end={to === '/'}
    >
      <Icon className="size-4 shrink-0" aria-hidden />
      {label}
    </NavLink>
  )
}

export function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { storageError } = useApp()

  return (
    <div className="flex min-h-full flex-col bg-panic-bg lg:flex-row">
      <aside className="hidden w-56 shrink-0 border-r border-panic-border bg-panic-surface p-4 lg:block">
        <Brand />
        <nav className="mt-8 space-y-1">
          {NAV.map((item) => (
            <NavItem key={item.to} {...item} />
          ))}
        </nav>
      </aside>

      <header className="flex items-center justify-between border-b border-panic-border bg-panic-surface px-4 py-3 lg:hidden">
        <Brand compact />
        <button
          type="button"
          className="rounded-lg border border-panic-border p-2 text-zinc-300"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </header>

      {mobileOpen && (
        <nav className="border-b border-panic-border bg-panic-surface px-4 py-3 lg:hidden">
          {NAV.map((item) => (
            <NavItem key={item.to} {...item} onClick={() => setMobileOpen(false)} />
          ))}
        </nav>
      )}

      <main className="flex-1 p-4 pb-20 lg:pb-6 lg:p-8">
        {storageError && (
          <p className="mb-4 rounded border border-amber-800 bg-amber-950/40 px-3 py-2 text-sm text-amber-200">
            Could not save to local storage. Copy anything important before you close the tab.
          </p>
        )}
        <Outlet />
      </main>

      <nav
        className="fixed bottom-0 left-0 right-0 flex justify-around border-t border-panic-border bg-panic-surface py-2 lg:hidden"
        aria-label="Mobile navigation"
      >
        {NAV.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-2 text-[10px] ${
                isActive ? 'text-red-400' : 'text-zinc-500'
              }`
            }
          >
            <Icon className="size-5" aria-hidden />
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}

function Brand({ compact }: { compact?: boolean }) {
  return (
    <div>
      <p className="text-lg font-black tracking-tight text-red-500">PANIC MODE</p>
      {!compact && (
        <p className="mt-1 text-xs text-panic-muted">Your deadlines aren&apos;t waiting.</p>
      )}
    </div>
  )
}
