import { Outlet } from "react-router-dom"
import { useApp } from "../../context/useApp"
import { Header } from "./Header"

export function Layout() {
  const { storageError } = useApp()

  return (
    <div className="min-h-screen bg-canvas text-slate-900 md:flex">
      <Header />
      <main className="min-w-0 flex-1">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          {storageError && (
            <p
              className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
              role="alert"
            >
              {storageError}
            </p>
          )}
          <Outlet />
        </div>
      </main>
    </div>
  )
}
