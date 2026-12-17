export default function Footer() {
  return (
    <footer id="about" className="mt-24 border-t border-slate-200 bg-mist">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-semibold tracking-tight text-ink">Wave</span>
            <span className="text-xl font-semibold tracking-tight text-wave">CMDB</span>
          </div>
          <p className="mt-3 text-sm text-slate-600">
            Le référentiel des éléments de configuration et de leurs relations, pour comprendre
            d'un coup d'œil ce qui dépend de quoi.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-ink">À propos</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>POC de démonstration</li>
            <li>Données entièrement fictives</li>
            <li>Base d'itérations pour waveagentdev</li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-ink">Vocabulaire</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>CI : élément de configuration</li>
            <li>Relation : dépend de, est hébergé sur, communique avec</li>
            <li>Environnements : production, préproduction, développement</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} WaveCMDB — Démo Wavestone
      </div>
    </footer>
  )
}
