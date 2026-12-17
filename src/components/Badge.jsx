import { ENVIRONMENTS, STATUSES } from '../data/cmdb'

const ENVIRONMENT_STYLES = {
  prod: 'bg-red-100 text-red-800',
  staging: 'bg-amber-100 text-amber-800',
  dev: 'bg-emerald-100 text-emerald-800',
}

const STATUS_STYLES = {
  active: 'bg-emerald-100 text-emerald-800',
  planned: 'bg-blue-100 text-blue-800',
  retired: 'bg-slate-200 text-slate-600',
}

const BASE = 'inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold'

export function EnvironmentBadge({ value }) {
  return (
    <span className={`${BASE} ${ENVIRONMENT_STYLES[value] ?? 'bg-slate-100 text-slate-600'}`}>
      {ENVIRONMENTS[value] ?? value}
    </span>
  )
}

export function StatusBadge({ value }) {
  return (
    <span className={`${BASE} ${STATUS_STYLES[value] ?? 'bg-slate-100 text-slate-600'}`}>
      {STATUSES[value] ?? value}
    </span>
  )
}
