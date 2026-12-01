import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { vi } from 'vitest';
import { AnalyticsProvider } from '../src/marketing/analytics/AnalyticsProvider';
import type { AnalyticsAdapter } from '../src/marketing/analytics/events';
import { MarketingRoutes } from '../src/marketing/routes';

export function renderAt(path: string) {
  const track = vi.fn();
  const adapter: AnalyticsAdapter = { name: 'test', requiresConsent: false, track };
  const utils = render(
    <MemoryRouter initialEntries={[path]}>
      <AnalyticsProvider adapter={adapter}>
        <MarketingRoutes />
      </AnalyticsProvider>
    </MemoryRouter>,
  );
  return { ...utils, track };
}

/** Attend le h1 de la page (les pages hors accueil sont chargées à la demande). */
export async function renderPage(path: string) {
  const r = renderAt(path);
  const h1 = await screen.findByRole('heading', { level: 1 }, { timeout: 4000 });
  return { ...r, h1 };
}

export const APP = 'https://app.example.test';
export const SIGNUP = `${APP}/inscription`;
export const LOGIN = `${APP}/connexion`;

export const PAGES: [path: string, h1: RegExp][] = [
  ['/', /Logiciel de devis pour paysagistes/],
  ['/fonctionnalites', /Tout ce qu’il faut, du chantier au devis signé/],
  ['/comment-ca-marche', /Six étapes/],
  ['/tarifs', /Des prix simples, sans engagement/],
  ['/faq', /Questions fréquentes/],
  ['/contact', /Une question \? Parlons-en/],
  ['/a-propos', /Un outil moderne/],
  ['/aide', /Comment pouvons-nous vous aider/],
  ['/quest-ce-que-paysapro-ai', /Qu’est-ce que Paysapro AI/],
  ['/blog/choisir-logiciel-devis-paysagiste', /choisir un logiciel de devis paysagiste/],
  ['/logiciel-devis-paysagiste', /logiciel de devis pensé pour les paysagistes/],
  ['/logiciel-gestion-paysagiste', /Logiciel de gestion paysagiste/],
  ['/logiciel-gestion-chantier-paysagiste', /Logiciel de gestion de chantier paysagiste/],
  ['/crm-paysagiste', /CRM pour paysagiste/],
  ['/application-paysagiste', /application de chantier du paysagiste/],
  ['/modele-devis-paysagiste', /Modèle de devis paysagiste/],
  ['/comparatif-logiciel-devis-paysagiste', /le comparatif 2026/],
  ['/logiciel-paysagiste-services-a-la-personne', /services à la personne/],
  ['/logiciel-contrat-entretien-espaces-verts', /contrats d’entretien d’espaces verts/],
  ['/alternative-extrabat-paysage', /alternative à Extrabat Paysage/],
  ['/facture-electronique-paysagiste', /Facture électronique : ce qui change pour les paysagistes/],
  ['/logiciel-devis-cloture', /Logiciel de devis clôture/],
  ['/logiciel-devis-debroussaillage', /Logiciel de devis débroussaillage/],
  ['/logiciel-devis-robot-tondeuse', /installateur de robot tondeuse/],
  ['/logiciel-devis-arrosage-automatique', /installateur d’arrosage automatique/],
  ['/logiciel-devis-elagueur', /Logiciel de devis élagueur/],
  ['/blog/attestation-fiscale-sap-jardinage', /Attestation fiscale SAP/],
  ['/outils', /Calculateurs pour paysagistes/],
  ['/outils/calcul-surface', /Calcul de surface/],
  ['/outils/calcul-volume', /Calcul de volume/],
  ['/outils/calcul-cloture', /Calcul de clôture/],
  ['/outils/calcul-marge', /Calcul de marge/],
  ['/outils/coefficient-de-vente', /Coefficient de vente du paysagiste/],
  ['/blog', /Conseils pour les paysagistes/],
  ['/blog/comment-faire-un-devis-paysagiste', /Comment faire un devis paysagiste/],
  ['/blog/calculer-surface-terrasse', /surface d’une terrasse/],
  ['/blog/calculer-prix-cloture', /prix d’une clôture/],
  ['/mentions-legales', /Mentions légales/],
  ['/confidentialite', /Politique de confidentialité/],
  ['/cgu', /Conditions générales d’utilisation/],
  ['/cookies', /Politique cookies/],
];
