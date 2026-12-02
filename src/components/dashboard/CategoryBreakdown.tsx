import { Link } from "react-router-dom"
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { formatCurrency } from "../../utils/formatCurrency"

export interface CategorySpending {
  category: string
  amountInCents: number
}

interface CategoryBreakdownProps {
  data: CategorySpending[]
  hasSpending: boolean
}

export function CategoryBreakdown({
  data,
  hasSpending,
}: CategoryBreakdownProps) {
  return (
    <section className="dashboard-panel bg-white p-5 sm:p-6">
      <h2 className="text-lg font-semibold text-slate-900">
        Despesas por categoria
      </h2>
      {hasSpending ? (
        <div
          className="mt-4 h-72"
          role="img"
          aria-label="Gráfico de barras das despesas deste mês por categoria"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 8, right: 12, bottom: 36, left: 8 }}
            >
              <CartesianGrid
                stroke="var(--color-vermilion-100)"
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis
                dataKey="category"
                angle={-25}
                height={60}
                interval={0}
                textAnchor="end"
                tick={{ fontSize: 11, fill: "#64748b" }}
                axisLine={{ stroke: "#ffd1a5" }}
                tickLine={{ stroke: "#ffd1a5" }}
              />
              <YAxis
                width={88}
                tickFormatter={(value) => formatCurrency(Number(value))}
                tick={{ fontSize: 11, fill: "#64748b" }}
                axisLine={{ stroke: "#ffd1a5" }}
                tickLine={{ stroke: "#ffd1a5" }}
              />
              <Tooltip
                cursor={false}
                content={({ active, payload, label }) => {
                  const amount = Number(payload?.[0]?.value ?? 0)
                  if (!active || amount <= 0) return null

                  return (
                    <div className="rounded-xl border border-vermilion-100 bg-white px-3 py-2 shadow-lg">
                      <p className="text-sm font-medium text-slate-900">
                        {label}
                      </p>
                      <p className="mt-1 text-sm text-slate-600">
                        {formatCurrency(amount)}
                      </p>
                    </div>
                  )
                }}
              />
              <Bar
                dataKey="amountInCents"
                fill="var(--color-vermilion-600)"
                className="dashboard-category-bars"
                maxBarSize={44}
                radius={[5, 5, 0, 0]}
                isAnimationActive={false}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="mt-5 flex min-h-64 flex-col items-center justify-center px-6 text-center">
          <svg
            aria-hidden="true"
            className="mb-3 h-10 w-10 text-vermilion-600"
            viewBox="0 0 40 40"
            fill="none"
          >
            <path
              d="M7 32V8m0 24h27"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="2"
            />
            <path
              d="m12 26 6-7 5 4 9-11"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
            />
            <circle cx="32" cy="12" r="2" fill="currentColor" />
          </svg>
          <p className="text-pretty font-semibold text-slate-900">
            Ainda não existem despesas neste mês
          </p>
          <p className="mt-1 max-w-sm text-sm text-slate-600">
            Adicione uma despesa para ver como os seus gastos se distribuem
            pelas categorias.
          </p>
          <Link
            to="/expenses"
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-vermilion-600 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-vermilion-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vermilion-700 focus-visible:ring-offset-2"
          >
            Adicionar despesa
            <svg
              aria-hidden="true"
              className="size-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      )}
    </section>
  )
}

export default CategoryBreakdown
