import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { INSTITUTIONS, RAW_DATA, YEARS, type NumericIndicatorKey } from '../data'
import { COR_INSTITUICAO } from '../cores'
import { Balao, GRAFICO, Legenda } from './padrao'

const RULE = GRAFICO.grade
const AXIS_TICK = GRAFICO.eixo

function buildSeries(indicator: NumericIndicatorKey, scale: number, digits = 2) {
  return YEARS.map((year) => {
    const row: Record<string, number | string> = { year }
    for (const inst of INSTITUTIONS) {
      const d = RAW_DATA.find((x) => x.institution === inst.id && x.year === year)
      const value = d?.[indicator]
      if (value !== undefined) row[inst.shortName] = Number((value * scale).toFixed(digits))
    }
    return row
  })
}

interface TooltipEntry {
  name: string
  value: number
  color: string
}

function ChartTooltip({
  active,
  payload,
  label,
  suffix,
}: {
  active?: boolean
  payload?: TooltipEntry[]
  label?: string | number
  suffix: string
}) {
  if (!active || !payload?.length) return null
  const ordered = [...payload].sort(
    (a, b) =>
      INSTITUTIONS.findIndex((i) => i.shortName === a.name) -
      INSTITUTIONS.findIndex((i) => i.shortName === b.name),
  )
  return (
    <Balao
      titulo={label}
      linhas={ordered.map((entry) => ({
        nome: entry.name,
        cor: entry.color,
        valor: `${Number(entry.value).toLocaleString('pt-BR')}${suffix}`,
      }))}
    />
  )
}

/** Legenda acima do gráfico, centralizada na linha. */
export function SeriesLegend() {
  return <Legenda itens={INSTITUTIONS.map((inst) => ({ nome: inst.shortName, cor: COR_INSTITUICAO[inst.id] }))} />
}

interface LineSeriesChartProps {
  indicator: NumericIndicatorKey
  scale: number
  valueSuffix: string
  height?: number
  digits?: number
}

function LineSeriesChart({
  indicator,
  scale,
  valueSuffix,
  height = 210,
  digits = 2,
}: LineSeriesChartProps) {
  const data = buildSeries(indicator, scale, digits)
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 10, right: 8, left: -8, bottom: 0 }}>
        <CartesianGrid stroke={RULE} vertical={false} />
        <XAxis
          dataKey="year"
          tick={AXIS_TICK}
          tickLine={false}
          axisLine={{ stroke: RULE }}
          dy={4}
        />
        <YAxis
          tick={AXIS_TICK}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => `${Number(v).toLocaleString('pt-BR')}${valueSuffix}`}
          width={52}
        />
        <Tooltip
          cursor={{ stroke: RULE, strokeWidth: 1 }}
          content={<ChartTooltip suffix={valueSuffix} />}
        />
        {INSTITUTIONS.map((inst) => (
          <Line
            key={inst.id}
            type="monotone"
            dataKey={inst.shortName}
            stroke={COR_INSTITUICAO[inst.id]}
            strokeWidth={2.5}
            connectNulls
            dot={false}
            activeDot={{ r: 4, strokeWidth: 2, stroke: 'var(--superficie)' }}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  )
}

export function EficienciaLineChart() {
  return <LineSeriesChart indicator="eficiencia" scale={100} valueSuffix="%" digits={1} />
}

export function ROALineChart() {
  return <LineSeriesChart indicator="roa" scale={100} valueSuffix="%" />
}

export function ROELineChart() {
  return <LineSeriesChart indicator="roe" scale={100} valueSuffix="%" digits={1} />
}

export function InadimplenciaLineChart() {
  return <LineSeriesChart indicator="inadimplencia" scale={100} valueSuffix="%" digits={1} />
}

export function BasileiaLineChart() {
  return <LineSeriesChart indicator="basileia" scale={100} valueSuffix="%" digits={1} />
}

export function CrescimentoCarteiraLineChart() {
  return <LineSeriesChart indicator="crescimentoCarteira" scale={100} valueSuffix="%" digits={1} />
}
