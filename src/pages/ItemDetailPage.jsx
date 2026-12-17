import { Link, useParams } from 'react-router'
import { TYPES, getItemById, getRelationsOf } from '../data/cmdb'
import { EnvironmentBadge, StatusBadge } from '../components/Badge'
import RelationList from '../components/RelationList'

export default function ItemDetailPage() {
  const { id } = useParams()
  const item = getItemById(id)

  if (!item) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="text-3xl font-semibold text-ink">Élément introuvable</h1>
        <p className="mt-3 text-slate-600">
          Ce CI n'existe pas ou n'est plus référencé dans la CMDB.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-full bg-ink px-6 py-2 text-sm font-medium text-white"
        >
          Retour aux éléments
        </Link>
      </div>
    )
  }

  const { outgoing, incoming } = getRelationsOf(item.id)

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <nav className="text-sm text-slate-500">
        <Link to="/" className="hover:text-ink">
          Accueil
        </Link>{' '}
        / <span className="font-mono text-ink">{item.id}</span>
      </nav>

      <header className="mt-4 flex flex-wrap items-center gap-4">
        <h1 className="font-mono text-3xl font-semibold text-ink sm:text-4xl">{item.id}</h1>
        <EnvironmentBadge value={item.environment} />
        <StatusBadge value={item.status} />
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div className="space-y-10">
          <section>
            <h2 className="text-xl font-semibold text-ink">À propos de cet élément</h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              {item.description ?? 'Aucune description.'}
            </p>
          </section>

          <RelationList title="Relations sortantes" relations={outgoing} direction="outgoing" />
          <RelationList title="Relations entrantes" relations={incoming} direction="incoming" />
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <section className="rounded-2xl bg-mist p-6">
            <h2 className="text-xl font-semibold text-ink">Fiche d'identité</h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="text-slate-500">Type</dt>
                <dd className="mt-0.5 font-medium text-ink">{TYPES[item.type]}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Responsable</dt>
                <dd className="mt-0.5 font-medium text-ink">{item.owner ?? '—'}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Relations</dt>
                <dd className="mt-0.5 font-medium text-ink">
                  {outgoing.length} sortante{outgoing.length > 1 ? 's' : ''} · {incoming.length}{' '}
                  entrante{incoming.length > 1 ? 's' : ''}
                </dd>
              </div>
            </dl>
          </section>
        </aside>
      </div>
    </div>
  )
}
