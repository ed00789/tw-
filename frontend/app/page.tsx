import FilterPanel from '../components/FilterPanel';
import ProductCard from '../components/ProductCard';
import StatCard from '../components/StatCard';
import { listings, stats } from '../lib/mock';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-surface via-[#0b0f14] to-black px-6 pb-16 pt-10">
      <section className="mx-auto flex max-w-6xl flex-col gap-10">
        <header className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-white/40">
                Vinted Pulse
              </p>
              <h1 className="text-3xl font-semibold md:text-4xl">
                Pilotage premium pour l’achat-revente
              </h1>
              <p className="mt-3 max-w-xl text-white/60">
                Branchez un lien de recherche Vinted, suivez les nouveautés en temps réel et déclenchez
                un achat assisté en 1 clic tout en respectant les CGU.
              </p>
            </div>
            <button className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-white/80">
              Nouvelle alerte
            </button>
          </div>
          <div className="glass flex flex-col gap-3 rounded-3xl border border-white/10 p-6">
            <label className="text-xs uppercase text-white/50">
              Lien de recherche Vinted
            </label>
            <div className="flex flex-col gap-3 md:flex-row">
              <input
                className="flex-1 rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm"
                placeholder="https://www.vinted.fr/vetements?search_text=...
"
              />
              <button className="rounded-2xl bg-accent px-5 py-3 text-sm font-medium shadow-glow">
                Lancer le scraping
              </button>
            </div>
            <p className="text-xs text-white/40">
              Scraping non intrusif, via Playwright, avec fréquence configurable.
            </p>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} {...stat} highlight={index === 1} />
          ))}
        </section>

        <section className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <FilterPanel />

          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-xl font-semibold">Annonces recommandées</h2>
              <div className="flex items-center gap-3 text-xs text-white/60">
                <span className="rounded-full border border-white/10 px-3 py-1">Auto-refresh: 10 min</span>
                <span className="rounded-full border border-white/10 px-3 py-1">Mode assistant</span>
              </div>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {listings.map((listing, index) => (
                <ProductCard key={listing.id} {...listing} priority={index === 0} />
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-6 rounded-3xl border border-white/10 bg-panel/80 p-6 md:grid-cols-3">
          <div>
            <p className="text-sm text-white/60">Achat rapide</p>
            <h3 className="mt-2 text-lg font-semibold">Redirection + pré-remplissage</h3>
            <p className="mt-3 text-sm text-white/60">
              Vous êtes redirigé sur Vinted pour finaliser l’achat. Aucun bypass de login ou paiement.
            </p>
          </div>
          <div>
            <p className="text-sm text-white/60">Alertes intelligentes</p>
            <h3 className="mt-2 text-lg font-semibold">Email + notifications</h3>
            <p className="mt-3 text-sm text-white/60">
              Recevez une alerte dès qu’un article correspond à vos critères enregistrés.
            </p>
          </div>
          <div>
            <p className="text-sm text-white/60">Admin panel</p>
            <h3 className="mt-2 text-lg font-semibold">Contrôle du scraping</h3>
            <p className="mt-3 text-sm text-white/60">
              Logs, fréquence et gestion utilisateurs centralisés.
            </p>
          </div>
        </section>
      </section>
    </main>
  );
}
