import { items, relations } from '../data/cmdb'
import CiCard from '../components/CiCard'

const sortedItems = [...items].sort((a, b) => a.id.localeCompare(b.id))

const stats = [
  { label: 'CI référencés', value: items.length },
  { label: 'Relations', value: relations.length },
  { label: 'En production', value: items.filter((i) => i.environment === 'prod').length },
  { label: 'Retirés', value: items.filter((i) => i.status === 'retired').length },
]

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-ink via-slate-800 to-wave-dark">
        <div className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Patrimoine IT · démo</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight text-white sm:text-6xl">
            Votre système d'information, cartographié.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/80">
            Applications, services, bases de données et serveurs : retrouvez chaque élément de
            configuration et ce qui le relie au reste.
          </p>

          <dl className="mt-10 grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-white/10 px-5 py-4 backdrop-blur">
                <dd className="text-3xl font-semibold text-white">{stat.value}</dd>
                <dt className="mt-1 text-xs uppercase tracking-wide text-white/70">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="items" className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-wave">Éléments</p>
            <h2 className="mt-2 text-3xl font-semibold text-ink">
              {items.length} éléments de configuration
            </h2>
          </div>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {sortedItems.map((item) => (
            <CiCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </>
  )
}
