import { Link } from 'react-router'
import { TYPES } from '../data/cmdb'
import { EnvironmentBadge, StatusBadge } from './Badge'

// Type-specific accent colours (border-top + icon bg)
const TYPE_STYLES = {
  application: 'border-t-cyan-500',
  service: 'border-t-violet-500',
  database: 'border-t-amber-500',
  server: 'border-t-slate-500',
}

const TYPE_ICONS = {
  application: '⬡',
  service: '⚙',
  database: '🗄',
  server: '🖥',
}

export default function GraphNode({ item }) {
  const accent = TYPE_STYLES[item.type] ?? 'border-t-slate-300'
  const icon = TYPE_ICONS[item.type] ?? '●'
  const isRetired = item.status === 'retired'

  return (
    <article
      className={`
        relative flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white
        p-4 shadow-sm transition-shadow hover:shadow-md
        border-t-4 ${accent}
        ${isRetired ? 'opacity-50' : ''}
        w-52
      `}
    >
      {/* Icon + type */}
      <div className="flex items-center gap-1.5">
        <span className="text-base leading-none" aria-hidden="true">
          {icon}
        </span>
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          {TYPES[item.type]}
        </p>
      </div>

      {/* ID / name */}
      <h3 className="font-mono text-sm font-semibold text-ink leading-tight">
        <Link to={`/items/${item.id}`} className="transition-colors hover:text-wave">
          {item.id}
        </Link>
      </h3>

      {/* Description */}
      <p className="text-xs leading-relaxed text-slate-500 line-clamp-2">
        {item.description ?? 'Aucune description.'}
      </p>

      {/* Badges */}
      <div className="mt-auto flex flex-wrap gap-1 pt-1">
        <EnvironmentBadge value={item.environment} />
        <StatusBadge value={item.status} />
      </div>
    </article>
  )
}
