import { Link } from 'react-router'
import GraphRenderer from '../components/GraphRenderer'

export default function GraphPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <nav className="text-sm text-slate-500">
        <Link to="/" className="hover:text-ink">
          Accueil
        </Link>{' '}
        / <span className="text-ink">Graphe</span>
      </nav>

      <header className="mt-4">
        <p className="text-sm uppercase tracking-[0.3em] text-wave">Vue d'ensemble</p>
        <h1 className="mt-2 text-3xl font-semibold text-ink">Graphe des dépendances</h1>
        <p className="mt-2 max-w-xl text-slate-600">
          Visualisez toutes les relations entre les {11} éléments de configuration de votre CMDB.
          Cliquez sur un nœud pour accéder à sa fiche.
        </p>
      </header>

      <div className="mt-8">
        <GraphRenderer />
      </div>
    </div>
  )
}
