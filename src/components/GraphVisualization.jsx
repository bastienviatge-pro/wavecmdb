import { items, relations } from '../data/cmdb'

// ─── Layout constants ─────────────────────────────────────────────────────────
const COLUMNS = ['application', 'service', 'database', 'server']

const COLUMN_LABELS = {
  application: 'Application',
  service: 'Service',
  database: 'Base de données',
  server: 'Serveur',
}

const NODE_W = 148
const NODE_H = 46
const COL_GAP = 210
const COL_START_X = 160   // left-most column centre (room for same-column arcs)
const HEADER_H = 52
const ROW_START_Y = 90
const ROW_GAP = 120
const ARC_OFFSET = 60     // how far left the same-column arc bows

// ─── Visual styles ────────────────────────────────────────────────────────────
const TYPE_STYLE = {
  application: { bg: '#dbeafe', border: '#3b82f6', text: '#1d4ed8', laneBg: '#eff6ff' },
  service:     { bg: '#dcfce7', border: '#16a34a', text: '#15803d', laneBg: '#f0fdf4' },
  database:    { bg: '#fef3c7', border: '#d97706', text: '#92400e', laneBg: '#fffbeb' },
  server:      { bg: '#f3e8ff', border: '#9333ea', text: '#6b21a8', laneBg: '#faf5ff' },
}

const EDGE_STYLE = {
  depends_on:  { color: '#dc2626', dash: '',      label: 'dépend de'   },
  hosted_on:   { color: '#2563eb', dash: '6 3',   label: 'hébergé sur' },
  connects_to: { color: '#7c3aed', dash: '3 3',   label: 'communique'  },
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function buildNodeMap() {
  const map = {}
  COLUMNS.forEach((type, colIdx) => {
    items
      .filter((item) => item.type === type)
      .forEach((item, rowIdx) => {
        map[item.id] = {
          cx: COL_START_X + colIdx * COL_GAP,
          cy: HEADER_H + ROW_START_Y + rowIdx * ROW_GAP,
          item,
        }
      })
  })
  return map
}

/**
 * Returns the SVG cubic-bezier path and the midpoint coordinates for the label.
 *
 * Same column  → arc bowing to the left (exits / enters left edge of nodes).
 * Diff columns → S-curve from right edge of source to left edge of target.
 */
function buildEdgePath(src, tgt) {
  if (src.cx === tgt.cx) {
    // ── Same-column arc ──────────────────────────────────────────────────────
    const sx = src.cx - NODE_W / 2
    const sy = src.cy
    const ex = tgt.cx - NODE_W / 2
    const ey = tgt.cy
    const ctrlX = sx - ARC_OFFSET
    // Midpoint of cubic bezier at t=0.5 when P1.x = P2.x = ctrlX
    const mx = (sx + 6 * ctrlX + ex) / 8
    const my = (sy + ey) / 2
    return {
      d: `M ${sx} ${sy} C ${ctrlX} ${sy}, ${ctrlX} ${ey}, ${ex} ${ey}`,
      lx: mx,
      ly: my,
    }
  }

  // ── Cross-column bezier ────────────────────────────────────────────────────
  const sx = src.cx + NODE_W / 2
  const sy = src.cy
  const ex = tgt.cx - NODE_W / 2
  const ey = tgt.cy
  const dx = (ex - sx) * 0.45
  return {
    d: `M ${sx} ${sy} C ${sx + dx} ${sy}, ${ex - dx} ${ey}, ${ex} ${ey}`,
    lx: (sx + ex) / 2,
    ly: (sy + ey) / 2 - 12,
  }
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function GraphVisualization() {
  const nodeMap = buildNodeMap()

  const maxRows = Math.max(
    ...COLUMNS.map((type) => items.filter((i) => i.type === type).length),
  )
  const svgWidth  = COL_START_X + (COLUMNS.length - 1) * COL_GAP + NODE_W / 2 + 50
  const svgHeight = HEADER_H + ROW_START_Y + (maxRows - 1) * ROW_GAP + NODE_H / 2 + 50

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <svg
        width={svgWidth}
        height={svgHeight}
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        aria-label="Graphe des dépendances CMDB"
        role="img"
        style={{ display: 'block' }}
      >
        <defs>
          {/* Arrowhead markers — one per relation type to match edge colour */}
          {Object.entries(EDGE_STYLE).map(([type, cfg]) => (
            <marker
              key={type}
              id={`arrowhead-${type}`}
              markerWidth="10"
              markerHeight="8"
              refX="10"
              refY="4"
              orient="auto"
              markerUnits="userSpaceOnUse"
            >
              <path d="M 0 0 L 10 4 L 0 8 Z" fill={cfg.color} />
            </marker>
          ))}
        </defs>

        {/* ── Column lanes & headers ────────────────────────────────────────── */}
        {COLUMNS.map((type, colIdx) => {
          const cx    = COL_START_X + colIdx * COL_GAP
          const style = TYPE_STYLE[type]
          const laneX = cx - NODE_W / 2 - 14
          const laneW = NODE_W + 28
          return (
            <g key={type}>
              {/* Soft background lane */}
              <rect
                x={laneX}
                y={0}
                width={laneW}
                height={svgHeight}
                fill={style.laneBg}
                rx={10}
              />
              {/* Header highlight */}
              <rect
                x={laneX + 4}
                y={6}
                width={laneW - 8}
                height={HEADER_H - 12}
                fill={style.border}
                rx={8}
                opacity={0.15}
              />
              <text
                x={cx}
                y={HEADER_H / 2 + 5}
                textAnchor="middle"
                fontSize="13"
                fontWeight="700"
                fill={style.text}
                fontFamily="system-ui, sans-serif"
              >
                {COLUMN_LABELS[type]}
              </text>
            </g>
          )
        })}

        {/* ── Edges (drawn beneath nodes) ───────────────────────────────────── */}
        {relations.map((rel, idx) => {
          const src = nodeMap[rel.source]
          const tgt = nodeMap[rel.target]
          if (!src || !tgt) return null

          const cfg         = EDGE_STYLE[rel.type]
          const { d, lx, ly } = buildEdgePath(src, tgt)
          const labelW      = cfg.label.length * 6 + 10

          return (
            <g key={idx}>
              <path
                d={d}
                fill="none"
                stroke={cfg.color}
                strokeWidth="1.5"
                strokeDasharray={cfg.dash}
                markerEnd={`url(#arrowhead-${rel.type})`}
                opacity={0.8}
              />
              {/* White pill behind label for readability */}
              <rect
                x={lx - labelW / 2}
                y={ly - 10}
                width={labelW}
                height={13}
                fill="white"
                opacity={0.9}
                rx={3}
              />
              <text
                x={lx}
                y={ly}
                textAnchor="middle"
                fontSize="10"
                fontWeight="500"
                fill={cfg.color}
                fontFamily="system-ui, sans-serif"
              >
                {cfg.label}
              </text>
            </g>
          )
        })}

        {/* ── Nodes ─────────────────────────────────────────────────────────── */}
        {Object.values(nodeMap).map(({ cx, cy, item }) => {
          const style   = TYPE_STYLE[item.type]
          const retired = item.status === 'retired'

          return (
            <g key={item.id} opacity={retired ? 0.5 : 1}>
              <rect
                x={cx - NODE_W / 2}
                y={cy - NODE_H / 2}
                width={NODE_W}
                height={NODE_H}
                rx={8}
                fill={style.bg}
                stroke={style.border}
                strokeWidth={2}
                strokeDasharray={retired ? '5 3' : ''}
              />
              <text
                x={cx}
                y={cy + (retired ? -4 : 5)}
                textAnchor="middle"
                fontSize="12"
                fontWeight="600"
                fill={style.text}
                fontFamily="system-ui, sans-serif"
              >
                {item.id}
              </text>
              {retired && (
                <text
                  x={cx}
                  y={cy + 10}
                  textAnchor="middle"
                  fontSize="9"
                  fill="#94a3b8"
                  fontStyle="italic"
                  fontFamily="system-ui, sans-serif"
                >
                  retiré
                </text>
              )}
            </g>
          )
        })}
      </svg>
    </div>
  )
}
