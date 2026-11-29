import { ArrowRight, Calculator as CalcIcon, Fence, Layers, Percent, Ruler, Sprout } from 'lucide-react';
import { Link } from 'react-router';
import { TOOLS, TOOLS_FAQ, toolByPath, type ToolId } from '../data/tools';
import { usePageMeta } from '../components/usePageMeta';
import { PageHeader } from '../components/PageHeader';
import { AppCta } from '../components/AppLink';
import { IconTile } from '../components/FeatureCard';
import { Calculator } from '../components/tools/Calculators';
import { EmbedSnippet } from '../components/tools/EmbedSnippet';
import { FAQ } from '../components/FAQ';
import { Container } from '../components/ui';
import NotFoundPage from './NotFoundPage';

const ICONS: Record<ToolId, typeof Ruler> = { surface: Ruler, volume: Layers, cloture: Fence, marge: Percent, coefficient: Sprout };

/** Sommaire des outils gratuits. */
export function ToolsIndexPage() {
  usePageMeta('/outils');
  return (
    <>
      <PageHeader
        eyebrow="Outils gratuits"
        title="Calculateurs pour paysagistes"
        intro="Des outils simples pour vos métrés et vos prix : surfaces, volumes, clôtures, marges. Gratuits, sans inscription, utilisables sur le chantier depuis votre téléphone."
      />
      <Container className="pb-24">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TOOLS.map((t) => (
            <li key={t.id}>
              <Link to={t.path} className="group flex h-full flex-col rounded-3xl bg-white p-7 ring-1 ring-line transition hover:-translate-y-1 hover:shadow-card">
                <IconTile icon={ICONS[t.id]} />
                <h2 className="mt-5 text-xl font-bold text-ink">{t.name}</h2>
                <p className="mt-2 flex-1 text-muted">{t.short}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 font-semibold text-brand">
                  Ouvrir l’outil
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <section className="mx-auto mt-16 max-w-3xl">
          <h2 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">Quel calculateur pour quel chantier ?</h2>
          <div className="mt-4 space-y-3 text-[1.05rem] leading-[1.75] text-muted">
            <p>
              Le <strong className="text-ink">calcul de surface</strong> sert à chiffrer tout ce qui se pose au mètre carré : dallage ou platelage de terrasse, gazon en rouleau ou
              semé, toile de paillage, massifs. Il gère le rectangle, la forme en L, le triangle et le cercle, puis ajoute la marge de chutes que vous choisissez.
            </p>
            <p>
              Le <strong className="text-ink">calcul de volume</strong> répond à la question « combien en commander ? » pour la terre végétale, le gravier, le paillage ou le béton : il
              part de la surface et de l’épaisseur, et donne un poids estimé pour anticiper la livraison.
            </p>
            <p>
              Le <strong className="text-ink">calcul de clôture</strong> part du linéaire à clôturer et de l’entraxe des poteaux pour obtenir le nombre de poteaux et de panneaux.
            </p>
            <p>
              Le <strong className="text-ink">calcul de marge</strong> sert au moment de fixer le prix : à partir du coût de revient, il donne la marge, le taux de marge, le taux de
              marque et le prix de vente à pratiquer pour atteindre la marge visée.
            </p>
            <p>
              Sur le terrain, mesurez chaque côté deux fois et découpez les formes complexes en formes simples. Les articles{' '}
              <Link to="/blog/calculer-surface-terrasse" className="font-semibold text-brand hover:underline">
                calculer la surface d’une terrasse
              </Link>{' '}
              et{' '}
              <Link to="/blog/calculer-prix-cloture" className="font-semibold text-brand hover:underline">
                calculer le prix d’une clôture
              </Link>{' '}
              détaillent la méthode.
            </p>
          </div>
        </section>

        <section className="mx-auto mt-14 max-w-3xl">
          <h2 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">Questions sur les calculateurs</h2>
          <div className="mt-6">
            <FAQ items={TOOLS_FAQ} />
          </div>
        </section>

        <div className="mt-12 flex flex-col items-start gap-5 rounded-3xl bg-mint p-8 sm:flex-row sm:items-center">
          <CalcIcon className="h-10 w-10 shrink-0 text-forest" aria-hidden="true" />
          <div className="flex-1">
            <h2 className="font-display text-xl font-extrabold text-forest">Ces calculs, directement dans vos devis</h2>
            <p className="mt-1 text-forest/80">Dans Paysapro AI, les surfaces et quantités calculées sur le chantier alimentent les lignes du devis, avec vos tarifs.</p>
          </div>
          <AppCta location="tools_index" size="md">
            Essayer gratuitement
          </AppCta>
        </div>
      </Container>
    </>
  );
}

export default function ToolPage({ path }: { path: string }) {
  const tool = toolByPath(path);
  usePageMeta(path);
  if (!tool) return <NotFoundPage />;
  return (
    <>
      <PageHeader eyebrow="Outil gratuit" title={tool.h1} intro={tool.intro} />
      <Container className="max-w-5xl pb-16">
        <div className="rounded-[2rem] bg-cream p-5 ring-1 ring-line sm:p-8">
          <Calculator id={tool.id} />
        </div>
      </Container>

      <Container className="max-w-3xl space-y-10 pb-16">
        {tool.method.map((m) => (
          <section key={m.heading}>
            <h2 className="font-display text-2xl font-extrabold text-ink">{m.heading}</h2>
            <div className="mt-3 space-y-3 text-[1.05rem] leading-[1.75] text-muted">
              {m.paragraphs?.map((p) => <p key={p}>{p}</p>)}
              {m.list && (
                <ul className="list-disc space-y-1.5 pl-6 text-ink marker:text-brand">
                  {m.list.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}

        <aside className="rounded-3xl bg-forest p-8 text-center text-white">
          <p className="font-display text-2xl font-extrabold">Passez du métré au devis.</p>
          <p className="mx-auto mt-2 max-w-md text-white/75">Dans Paysapro AI, vos quantités alimentent directement le devis, avec vos prestations et vos prix. Essai gratuit de 15 jours.</p>
          <div className="mt-6 flex justify-center">
            <AppCta location={`tool_${tool.id}`} variant="light">
              Essayer Paysapro AI
            </AppCta>
          </div>
        </aside>

        <EmbedSnippet tool={tool} />

        <nav aria-label="Voir aussi">
          <h2 className="font-display text-xl font-extrabold text-ink">Voir aussi</h2>
          <ul className="mt-4 divide-y divide-line overflow-hidden rounded-3xl bg-white ring-1 ring-line">
            {[...tool.related, { label: 'Tous les outils de calcul', to: '/outils' }].map((r) => (
              <li key={r.to}>
                <Link to={r.to} className="group flex items-center justify-between gap-4 p-5 font-semibold text-ink hover:bg-cream/60">
                  {r.label}
                  <ArrowRight className="h-4 w-4 shrink-0 text-brand transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </>
  );
}
