import { items, relations } from '../data/cmdb'
import GraphNode from './GraphNode'

// Column order: left → right
const COLUMN_ORDER = ['application', 'service', 'database', 'server']

const COLUMN_LABELS = {
  application: 'Applications',
  service: 'Services',
  database: 'Bases de données',
  server: 'Serveurs',
}

// Accent colours per column header
const COLUMN_HEADER_STYLES = {
  application: 'text-cyan-600 border-cyan-200 bg-cyan-50',
  service: 'text-violet-600 border-violet-200 bg-violet-50',
  database: 'text-amber-600 border-amber-200 bg-amber-50',
  server: 'text-slate-600 border-slate-200 bg-slate-50',
}

// Group items by type
function groupByType(itemList) {
  return COLUMN_ORDER.reduce((acc, type) => {
    acc[type] = itemList.filter((i) => i.type === type)
    return acc
  }, {})
}

/**
 * GraphView
 *
 * Renders a horizontal graph with four columns:
 *   Applications → Services → Databases → Servers
 *
 * Retired items are shown with reduced opacity (see GraphNode).
 * Items without any relations remain visible in their column.
 */
export default function GraphView() {
  const groups = groupByType(items)

  return (
    <div className="w-full overflow-x-auto pb-4">
      {/* Relation summary (small screen fallback hint) */}
      <p className="mb-4 text-xs text-slate-400 sm:hidden">
        Faites défiler horizontalement pour voir toutes les colonnes.
      </p>

      {/* Column grid — horizontal, left to right */}
      <div className="flex gap-6 min-w-max">
        {COLUMN_ORDER.map((type, colIndex) => {
          const colItems = groups[type]
          const headerStyle = COLUMN_HEADER_STYLES[type]

          return (
            <div key={type} className="flex flex-col gap-4">
              {/* Column header */}
              <div
                className={`rounded-xl border px-4 py-2 text-center text-sm font-semibold uppercase tracking-wide ${headerStyle}`}
              >
                {COLUMN_LABELS[type]}
                <span className="ml-2 rounded-full bg-white/60 px-1.5 py-0.5 text-xs font-normal">
                  {colItems.length}
                </span>
              </div>

              {/* Nodes in this column */}
              <div className="flex flex-col gap-4">
                {colItems.length > 0 ? (
                  colItems.map((item) => <GraphNode key={item.id} item={item} />)
                ) : (
                  <div className="flex h-20 w-52 items-center justify-center rounded-2xl border border-dashed border-slate-200 text-xs text-slate-400">
                    Aucun élément
                  </div>
                )}
              </div>

              {/* Arrow connector between columns (not on the last column) */}
              {colIndex < COLUMN_ORDER.length - 1 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute"
                  /* Visual connector is handled via CSS arrow on the row wrapper below */
                />
              )}
            </div>
          )
        })}
      </div>

      {/* Relation legend */}
      <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-slate-100 pt-4 text-xs text-slate-500">
        <span className="font-medium uppercase tracking-wide text-slate-400">Relations :</span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-6 bg-slate-400" />
          dépend de
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-6 bg-wave" />
          est hébergé sur
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-6 bg-violet-400" />
          communique avec
        </span>
        <span className="ml-auto text-slate-400">
          {relations.length} relation{relations.length > 1 ? 's' : ''} au total
        </span>
      </div>
    </div>
  )
}
