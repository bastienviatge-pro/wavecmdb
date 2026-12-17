import GraphVisualization from '../components/GraphVisualization'
import { items, relations } from '../data/cmdb'

export default function GraphPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      {/* ── Page header ──────────────────────────────────────────────────── */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-ink">
          Graphe des dépendances
        </h1>
        <p className="mt-2 text-slate-500">
          {items.length} éléments de configuration ·{' '}
          {relations.length} relations — vue statique organisée par type
        </p>
      </div>

      {/* ── Graph ────────────────────────────────────────────────────────── */}
      <GraphVisualization />

      {/* ── Legend ───────────────────────────────────────────────────────── */}
      <div className="mt-6 flex flex-wrap gap-6 text-sm text-slate-600">
        {/* Node types */}
        <div className="flex flex-col gap-1">
          <span className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Type de CI
          </span>
          {[
            { label: 'Application', bg: '#dbeafe', border: '#3b82f6', text: '#1d4ed8' },
            { label: 'Service',     bg: '#dcfce7', border: '#16a34a', text: '#15803d' },
            { label: 'Base de données', bg: '#fef3c7', border: '#d97706', text: '#92400e' },
            { label: 'Serveur',     bg: '#f3e8ff', border: '#9333ea', text: '#6b21a8' },
          ].map(({ label, bg, border, text }) => (
            <span
              key={label}
              className="inline-flex items-center gap-2 rounded px-2 py-0.5"
              style={{ background: bg, border: `1.5px solid ${border}`, color: text, fontWeight: 600 }}
            >
              {label}
            </span>
          ))}
        </div>

        {/* Relation types */}
        <div className="flex flex-col gap-1">
          <span className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Type de relation
          </span>
          {[
            { label: 'dépend de',      color: '#dc2626', dash: 'none'   },
            { label: 'hébergé sur',    color: '#2563eb', dash: '6px 3px' },
            { label: 'communique avec', color: '#7c3aed', dash: '3px 3px' },
          ].map(({ label, color, dash }) => (
            <span key={label} className="inline-flex items-center gap-2">
              <svg width="32" height="10" aria-hidden="true">
                <line
                  x1="0" y1="5" x2="28" y2="5"
                  stroke={color}
                  strokeWidth="2"
                  strokeDasharray={dash === 'none' ? undefined : dash}
                />
                <polygon points="24,2 32,5 24,8" fill={color} />
              </svg>
              <span style={{ color }}>{label}</span>
            </span>
          ))}
          <span className="mt-1 inline-flex items-center gap-2 text-slate-400">
            <svg width="32" height="10" aria-hidden="true">
              <rect x="0" y="2" width="32" height="6" rx="2" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="5 3" />
            </svg>
            <span className="italic">retiré (opacité réduite)</span>
          </span>
        </div>
      </div>
    </main>
  )
}
