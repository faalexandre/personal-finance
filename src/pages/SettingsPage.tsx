import { useState } from "react"
import { BudgetForm } from "../components/settings/BudgetForm"
import { useApp } from "../context/useApp"
import { formatCurrency } from "../utils/formatCurrency"
import {
  clearStoredFinanceData,
  readStoredFinanceBackup,
} from "../utils/storage"

export function SettingsPage() {
  const { expenses, persistenceEnabled } = useApp()
  const [backupExported, setBackupExported] = useState(false)
  const [recoveryError, setRecoveryError] = useState<string | null>(null)
  const totalSpentInCents = expenses.reduce(
    (total, expense) => total + expense.amountInCents,
    0,
  )

  function handleExportBackup() {
    setRecoveryError(null)

    try {
      const rawData = readStoredFinanceBackup()
      if (rawData === null) {
        setRecoveryError("Não foram encontrados dados guardados para exportar.")
        return
      }

      const downloadUrl = URL.createObjectURL(
        new Blob([rawData], { type: "text/plain;charset=utf-8" }),
      )
      const link = document.createElement("a")
      link.href = downloadUrl
      link.download = `copia-financas-${new Date().toISOString().slice(0, 10)}.txt`
      link.click()
      window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000)
      setBackupExported(true)
    } catch (error) {
      console.error("Não foi possível exportar a cópia dos dados financeiros.", error)
      setRecoveryError("Não foi possível exportar os dados guardados.")
    }
  }

  function handleResetStoredData() {
    if (!backupExported) return
    if (
      !window.confirm(
        "Isto apaga os dados guardados neste navegador. Confirma que exportou a cópia e pretende continuar?",
      )
    ) {
      return
    }

    const error = clearStoredFinanceData()
    if (error) {
      setRecoveryError(error)
      return
    }

    window.location.reload()
  }

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Definições
        </h1>
        <p className="mt-2 text-slate-600">
          Defina o limite de despesas que pretende acompanhar todos os meses.
        </p>
      </header>
      <BudgetForm />
      {!persistenceEnabled && (
        <section
          className="max-w-xl space-y-4 rounded-2xl border border-amber-200 bg-amber-50 p-5"
          aria-labelledby="recovery-title"
        >
          <div>
            <h2
              id="recovery-title"
              className="text-lg font-semibold text-amber-950"
            >
              Recuperar dados guardados
            </h2>
            <p className="mt-1 text-sm text-amber-900">
              Os dados originais não foram alterados. Exporte uma cópia antes
              de repor o armazenamento e começar com dados vazios.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              className="min-h-11 rounded-xl border border-amber-300 bg-white px-4 py-2.5 text-sm font-semibold text-amber-950 hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2"
              type="button"
              onClick={handleExportBackup}
            >
              Exportar cópia dos dados
            </button>
            <button
              className="min-h-11 rounded-xl bg-amber-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-amber-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              type="button"
              disabled={!backupExported}
              onClick={handleResetStoredData}
            >
              Repor armazenamento
            </button>
          </div>
          {backupExported && (
            <p className="text-sm text-amber-900" role="status">
              Cópia exportada. Pode repor o armazenamento se desejar.
            </p>
          )}
          {recoveryError && (
            <p className="text-sm text-rose-700" role="alert">
              {recoveryError}
            </p>
          )}
        </section>
      )}
      <section className="max-w-xl space-y-4" aria-labelledby="statistics-title">
        <h2
          id="statistics-title"
          className="text-lg font-semibold text-slate-900"
        >
          Resumo geral
        </h2>
        <dl className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-2">
          <div>
            <dt className="text-sm font-medium text-slate-500">
              Despesas registadas
            </dt>
            <dd className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
              {expenses.length.toLocaleString("pt-AO")}
            </dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-slate-500">
              Total gasto até agora
            </dt>
            <dd className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
              {formatCurrency(totalSpentInCents)}
            </dd>
          </div>
        </dl>
      </section>
    </div>
  )
}
