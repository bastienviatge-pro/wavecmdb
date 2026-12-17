import { Link } from 'react-router'
import { TYPES, getRelationsOf } from '../data/cmdb'
import { EnvironmentBadge, StatusBadge } from './Badge'

export default function CiCard({ item }) {
  const { outgoing, incoming } = getRelationsOf(item.id)
  const relationCount = outgoing.length + incoming.length

  return (
    <article className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          {TYPES[item.type]}
        </p>
        <div className="flex flex-wrap justify-end gap-2">
          <EnvironmentBadge value={item.environment} />
          <StatusBadge value={item.status} />
        </div>
      </div>

      <h3 className="mt-4 font-mono text-lg font-semibold text-ink">
        <Link to={`/items/${item.id}`} className="transition-colors hover:text-wave">
          {item.id}
        </Link>
      </h3>
      <p className="mt-1 mb-6 text-sm leading-relaxed text-slate-600">
        {item.description ?? 'Aucune description.'}
      </p>

      <div className="mt-auto flex items-end justify-between gap-4 border-t border-slate-100 pt-4">
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-500">Responsable</p>
          <p className="text-sm font-medium text-ink">{item.owner ?? '—'}</p>
          <p className="mt-1 text-xs text-slate-500">
            {relationCount} relation{relationCount > 1 ? 's' : ''}
          </p>
        </div>
        <Link
          to={`/items/${item.id}`}
          className="rounded-full bg-wave px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-wave-dark"
        >
          Voir la fiche
        </Link>
      </div>
    </article>
  )
}
