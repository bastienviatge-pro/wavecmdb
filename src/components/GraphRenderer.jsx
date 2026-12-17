import { useState } from 'react'
import { useNavigate } from 'react-router'
import { items, relations, RELATION_TYPES } from '../data/cmdb'

// ─── Constants ───────────────────────────────────────────────────────────────

const W = 900
const H = 560
const R = 34 // node radius

const TYPE_COLORS = {
  application: '#0e7490',
  service: '#7c3aed',
  database: '#ea580c',
  server: '#16a34a',
}

const TYPE_LABELS = {
  application: 'Application',
  service: 'Service',
  database: 'Base de données',
  server: 'Serveur',
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

/**
 * Split a long id into ≤2 display lines at the hyphen closest to the midpoint.
 */
function splitLabel(id) {
  if (id.length <= 11) return [id]
  const half = id.length / 2
  let best = -1
  let bestDist = Infinity
  for (let i = 0; i < id.length; i++) {
    if (id[i] === '-') {
      const dist = Math.abs(i + 0.5 - half)
      if (dist < bestDist) {
        bestDist = dist
        best = i
      }
    }
  }
  if (best === -1) {
    const m = Math.ceil(id.length / 2)
    return [id.slice(0, m), id.slice(m)]
  }
  return [id.slice(0, best), id.slice(best + 1)]
}

/**
 * Simple force-directed layout — runs once at module load (deterministic).
 * Uses circular initialisation + repulsion/spring/gravity iterations.
 */
function computeLayout() {
  const n = items.length
  const pos = items.map((_, i) => ({
    x: W / 2 + Math.cos((2 * Math.PI * i) / n - Math.PI / 2) * 220,
    y: H / 2 + Math.sin((2 * Math.PI * i) / n - Math.PI / 2) * 190,
    vx: 0,
    vy: 0,
  }))
  const idx = Object.fromEntries(items.map((item, i) => [item.id, i]))

  for (let iter = 0; iter < 500; iter++) {
    const alpha = iter < 300 ? 1 - iter / 300 : 0

    // Repulsion between all node pairs
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const dx = pos[j].x - pos[i].x
        const dy = pos[j].y - pos[i].y
        const d2 = Math.max(dx * dx + dy * dy, 1)
        const d = Math.sqrt(d2)
        const f = (9000 / d2) * alpha
        pos[i].vx -= (dx / d) * f
        pos[i].vy -= (dy / d) * f
        pos[j].vx += (dx / d) * f
        pos[j].vy += (dy / d) * f
      }
    }

    // Spring attraction along edges (ideal distance 160 px)
    for (const { source, target } of relations) {
      const si = idx[source]
      const ti = idx[target]
      if (si == null || ti == null) continue
      const dx = pos[ti].x - pos[si].x
      const dy = pos[ti].y - pos[si].y
      const d = Math.sqrt(dx * dx + dy * dy) || 1
      const f = ((d - 160) / d) * 0.3 * alpha
      pos[si].vx += dx * f
      pos[si].vy += dy * f
      pos[ti].vx -= dx * f
      pos[ti].vy -= dy * f
    }

    // Gravity toward canvas centre
    for (let i = 0; i < n; i++) {
      pos[i].vx += (W / 2 - pos[i].x) * 0.012 * alpha
      pos[i].vy += (H / 2 - pos[i].y) * 0.012 * alpha
    }

    // Integrate velocity + clamp to canvas bounds
    for (let i = 0; i < n; i++) {
      pos[i].x = Math.max(R + 10, Math.min(W - R - 10, pos[i].x + pos[i].vx))
      pos[i].y = Math.max(R + 10, Math.min(H - R - 10, pos[i].y + pos[i].vy))
      pos[i].vx *= 0.72
      pos[i].vy *= 0.72
    }
  }

  return pos
}

const layout = computeLayout()
const nodeIndex = Object.fromEntries(items.map((item, i) => [item.id, i]))

// ─── Component ────────────────────────────────────────────────────────────────

export default function GraphRenderer() {
  const navigate = useNavigate()
  const [hoveredId, setHoveredId] = useState(null)

  return (
    <div className="overflow-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        width="100%"
        style={{ minHeight: 360 }}
        role="img"
        aria-label="Graphe des dépendances CMDB"
      >
        <defs>
          <marker
            id="cmdb-arrow"
            markerWidth="8"
            markerHeight="6"
            refX="7"
            refY="3"
            orient="auto"
          >
            <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
          </marker>
        </defs>

        {/* ── Edges ── */}
        {relations.map((rel, i) => {
          const si = nodeIndex[rel.source]
          const ti = nodeIndex[rel.target]
          if (si == null || ti == null) return null
          const sx = layout[si].x
          const sy = layout[si].y
          const tx = layout[ti].x
          const ty = layout[ti].y
          const dx = tx - sx
          const dy = ty - sy
          const d = Math.sqrt(dx * dx + dy * dy) || 1
          // Clip line endpoints to circle boundaries
          const x1 = sx + (dx / d) * (R + 2)
          const y1 = sy + (dy / d) * (R + 2)
          const x2 = tx - (dx / d) * (R + 9)
          const y2 = ty - (dy / d) * (R + 9)
          const mx = (x1 + x2) / 2
          const my = (y1 + y2) / 2
          const label = RELATION_TYPES[rel.type]?.label ?? rel.type
          const lw = label.length * 5.6 + 12

          return (
            <g key={`edge-${i}`}>
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#cbd5e1"
                strokeWidth="1.5"
                markerEnd="url(#cmdb-arrow)"
              />
              {/* Edge label with white background */}
              <rect
                x={mx - lw / 2}
                y={my - 9}
                width={lw}
                height={17}
                rx="4"
                fill="white"
                stroke="#e2e8f0"
                strokeWidth="1"
              />
              <text
                x={mx}
                y={my + 4.5}
                textAnchor="middle"
                fontSize="10"
                fontFamily="ui-sans-serif, system-ui, sans-serif"
                fill="#64748b"
              >
                {label}
              </text>
            </g>
          )
        })}

        {/* ── Nodes ── */}
        {items.map((item, i) => {
          const { x, y } = layout[i]
          const color = TYPE_COLORS[item.type] ?? '#64748b'
          const isRetired = item.status === 'retired'
          const isHovered = hoveredId === item.id
          const lines = splitLabel(item.id)
          const lineH = 11

          return (
            <g
              key={item.id}
              transform={`translate(${x},${y})`}
              style={{ cursor: 'pointer' }}
              onClick={() => navigate(`/items/${item.id}`)}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') navigate(`/items/${item.id}`)
              }}
              role="button"
              aria-label={`Voir la fiche de ${item.id}`}
              tabIndex={0}
            >
              {/* Hover glow ring */}
              {isHovered && <circle r={R + 7} fill={color} opacity="0.18" />}

              {/* Main node circle */}
              <circle
                r={R}
                fill={isRetired ? '#f1f5f9' : color}
                stroke={isRetired ? '#94a3b8' : 'none'}
                strokeWidth={isRetired ? '2' : '0'}
                strokeDasharray={isRetired ? '4 2' : undefined}
                opacity={isRetired ? 0.65 : 1}
              />

              {/* ID label (1 or 2 lines) */}
              {lines.map((line, li) => (
                <text
                  key={li}
                  textAnchor="middle"
                  y={(li - (lines.length - 1) / 2) * lineH + 3.5}
                  fontSize="9"
                  fontFamily="ui-monospace, 'Cascadia Code', monospace"
                  fontWeight="600"
                  fill={isRetired ? '#64748b' : '#fff'}
                >
                  {line}
                </text>
              ))}
            </g>
          )
        })}
      </svg>

      {/* ── Legend ── */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-100 px-6 py-4 text-sm text-slate-600">
        {Object.entries(TYPE_COLORS).map(([type, color]) => (
          <span key={type} className="flex items-center gap-1.5">
            <span
              className="inline-block h-3 w-3 flex-shrink-0 rounded-full"
              style={{ backgroundColor: color }}
            />
            {TYPE_LABELS[type]}
          </span>
        ))}
        <span className="flex items-center gap-1.5">
          <span
            className="inline-block h-3 w-3 flex-shrink-0 rounded-full bg-slate-100"
            style={{ border: '1.5px dashed #94a3b8' }}
          />
          Retiré
        </span>
      </div>
    </div>
  )
}
