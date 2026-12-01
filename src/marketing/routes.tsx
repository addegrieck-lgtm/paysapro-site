import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { LANDINGS } from './data/landings';
import { TOOLS } from './data/tools';

// Page d'accueil chargée immédiatement ; les autres pages sont découpées (chargement à la demande).
const FeaturesPage = lazy(() => import('./pages/FeaturesPage'));
const HowItWorksPage = lazy(() => import('./pages/HowItWorksPage'));
const PricingPage = lazy(() => import('./pages/PricingPage'));
const FaqPage = lazy(() => import('./pages/FaqPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const HelpPage = lazy(() => import('./pages/HelpPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const BlogArticlePage = lazy(() => import('./pages/BlogArticlePage'));
const LegalPage = lazy(() => import('./pages/LegalPage'));
const LandingPage = lazy(() => import('./pages/LandingPage'));
const ToolPage = lazy(() => import('./pages/ToolPage'));
const ToolsIndexPage = lazy(() => import('./pages/ToolPage').then((m) => ({ default: m.ToolsIndexPage })));
const EmbedPage = lazy(() => import('./pages/EmbedPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

/** Liste des routes publiques (utilisée aussi par les tests de liens). */
export const ROUTE_PATHS = [
  '/',
  '/fonctionnalites',
  '/comment-ca-marche',
  '/tarifs',
  '/faq',
  '/contact',
  '/a-propos',
  '/aide',
  '/quest-ce-que-paysapro-ai',
  '/logiciel-devis-paysagiste',
  '/logiciel-facturation-artisan',
  '/logiciel-facture-electronique',
  '/logiciel-devis-batiment',
  '/logiciel-devis-electricien',
  '/logiciel-devis-plombier',
  '/logiciel-devis-peintre',
  '/logiciel-devis-maconnerie',
  '/logiciel-gestion-paysagiste',
  '/logiciel-gestion-chantier-paysagiste',
  '/crm-paysagiste',
  '/application-paysagiste',
  '/modele-devis-paysagiste',
  '/comparatif-logiciel-devis-paysagiste',
  '/logiciel-paysagiste-services-a-la-personne',
  '/logiciel-contrat-entretien-espaces-verts',
  '/alternative-extrabat-paysage',
  '/facture-electronique-paysagiste',
  '/logiciel-devis-cloture',
  '/logiciel-devis-debroussaillage',
  '/logiciel-devis-robot-tondeuse',
  '/logiciel-devis-arrosage-automatique',
  '/logiciel-devis-elagueur',
  '/outils',
  '/outils/calcul-surface',
  '/outils/calcul-volume',
  '/outils/calcul-cloture',
  '/outils/calcul-marge',
  '/outils/coefficient-de-vente',
  '/integrer/:tool',
  '/blog',
  '/blog/:slug',
  '/mentions-legales',
  '/confidentialite',
  '/cgu',
  '/cookies',
] as const;

function PageFallback() {
  return <div className="min-h-[60vh]" aria-busy="true" />;
}

export function MarketingRoutes() {
  return (
    <Routes>
      <Route
        path="integrer/:tool"
        element={
          <Suspense fallback={<PageFallback />}>
            <EmbedPage />
          </Suspense>
        }
      />
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="*" element={<Lazy />} />
      </Route>
    </Routes>
  );
}

function Lazy() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route path="fonctionnalites" element={<FeaturesPage />} />
        <Route path="comment-ca-marche" element={<HowItWorksPage />} />
        <Route path="tarifs" element={<PricingPage />} />
        <Route path="faq" element={<FaqPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="a-propos" element={<AboutPage />} />
        <Route path="aide" element={<HelpPage />} />
        {LANDINGS.map((l) => (
          <Route key={l.path} path={l.path.slice(1)} element={<LandingPage key={l.path} path={l.path} />} />
        ))}
        <Route path="outils" element={<ToolsIndexPage />} />
        {TOOLS.map((t) => (
          <Route key={t.path} path={t.path.slice(1)} element={<ToolPage key={t.path} path={t.path} />} />
        ))}
        <Route path="blog" element={<BlogPage />} />
        <Route path="blog/:slug" element={<BlogArticlePage />} />
        <Route path="mentions-legales" element={<LegalPage doc="mentions" />} />
        <Route path="confidentialite" element={<LegalPage doc="confidentialite" />} />
        <Route path="cgu" element={<LegalPage doc="cgu" />} />
        <Route path="cookies" element={<LegalPage doc="cookies" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
