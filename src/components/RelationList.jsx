import { Link } from 'react-router'
import { ENVIRONMENTS, RELATION_TYPES, TYPES, getItemById } from '../data/cmdb'

// direction « outgoing » : ce CI est la source ; « incoming » : ce CI est la cible.
export default function RelationList({ title, relations, direction }) {
  return (
    <section>
      <h2 className="text-xl font-semibold text-ink">
        {title} <span className="text-slate-400">({relations.length})</span>
      </h2>

      {relations.length === 0 ? (
        <p className="mt-3 text-sm text-slate-500">Aucune relation.</p>
      ) : (
        <ul className="mt-4 divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white">
          {relations.map((relation) => {
            const otherId = direction === 'outgoing' ? relation.target : relation.source
            const other = getItemById(otherId)
            const { label, inverse } = RELATION_TYPES[relation.type]
            return (
              <li
                key={`${relation.source}|${relation.type}|${relation.target}`}
                className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-3 text-sm"
              >
                <span className="w-44 shrink-0 text-slate-500">
                  {direction === 'outgoing' ? label : inverse}
                </span>
                <Link
                  to={`/items/${otherId}`}
                  className="font-mono font-medium text-wave hover:underline"
                >
                  {otherId}
                </Link>
                {other && (
                  <span className="text-slate-400">
                    {TYPES[other.type]} · {ENVIRONMENTS[other.environment]}
                  </span>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
