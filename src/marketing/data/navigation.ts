import { MARKETING_CONFIG } from '../config/marketing';

export interface NavItem {
  label: string;
  to: string;
}

export const MAIN_NAV: NavItem[] = [
  { label: 'Fonctionnalités', to: '/fonctionnalites' },
  { label: 'Comment ça marche', to: '/comment-ca-marche' },
  { label: 'Pour qui ?', to: '/#pour-qui' },
  ...(MARKETING_CONFIG.showPricing ? [{ label: 'Tarifs', to: '/tarifs' }] : []),
  { label: 'FAQ', to: '/faq' },
];

// Pied de page : colonnes courtes et équilibrées (chaque page n'y figure qu'une fois).
// Les pages BTP (devis bâtiment, électricien…) sont hors cible paysage : non indexées et absentes du menu
// depuis le 29/11/2026 (accessibles par lien direct pour les clients Batipro AI).
export const FOOTER_NAV: { title: string; links: NavItem[] }[] = [
  {
    title: 'Logiciel',
    links: [
      { label: 'Fonctionnalités', to: '/fonctionnalites' },
      { label: 'Comment ça marche', to: '/comment-ca-marche' },
      { label: 'Tarifs', to: '/tarifs' },
      { label: 'Logiciel de devis', to: '/logiciel-devis-paysagiste' },
      { label: 'Logiciel de facturation', to: '/logiciel-facturation-artisan' },
      { label: 'Facture électronique', to: '/logiciel-facture-electronique' },
      { label: 'Application mobile', to: '/application-paysagiste' },
    ],
  },
  {
    title: 'Métiers',
    links: [
      { label: 'Clôturiste', to: '/logiciel-devis-cloture' },
      { label: 'Élagueur', to: '/logiciel-devis-elagueur' },
      { label: 'Débroussaillage', to: '/logiciel-devis-debroussaillage' },
      { label: 'Arrosage automatique', to: '/logiciel-devis-arrosage-automatique' },
      { label: 'Robot tondeuse', to: '/logiciel-devis-robot-tondeuse' },
    ],
  },
  {
    title: 'Outils gratuits',
    links: [
      { label: 'Calcul de surface', to: '/outils/calcul-surface' },
      { label: 'Calcul de volume', to: '/outils/calcul-volume' },
      { label: 'Calcul de clôture', to: '/outils/calcul-cloture' },
      { label: 'Calcul de marge', to: '/outils/calcul-marge' },
      { label: 'Coefficient de vente', to: '/outils/coefficient-de-vente' },
    ],
  },
  {
    title: 'Gestion',
    links: [
      { label: 'Logiciel de gestion paysagiste', to: '/logiciel-gestion-paysagiste' },
      { label: 'Suivi de chantier', to: '/logiciel-gestion-chantier-paysagiste' },
      { label: 'Clients (CRM)', to: '/crm-paysagiste' },
      { label: 'Services à la personne', to: '/logiciel-paysagiste-services-a-la-personne' },
      { label: 'Contrats d’entretien', to: '/logiciel-contrat-entretien-espaces-verts' },
      { label: 'Facture électronique paysagiste', to: '/facture-electronique-paysagiste' },
    ],
  },
  {
    title: 'Ressources',
    links: [
      { label: 'Outils de calcul', to: '/outils' },
      { label: 'Modèle de devis', to: '/modele-devis-paysagiste' },
      { label: 'Comparatif des logiciels', to: '/comparatif-logiciel-devis-paysagiste' },
      { label: 'Alternative à Extrabat', to: '/alternative-extrabat-paysage' },
      { label: 'Blog', to: '/blog' },
      { label: 'FAQ', to: '/faq' },
      { label: 'Aide', to: '/aide' },
    ],
  },
  {
    title: 'Entreprise',
    links: [
      { label: 'Qu’est-ce que Paysapro AI ?', to: '/quest-ce-que-paysapro-ai' },
      { label: 'À propos', to: '/a-propos' },
      { label: 'Contact', to: '/contact' },
    ],
  },
];

/** Liens légaux : sur une ligne, en bas du pied de page. */
export const LEGAL_NAV: NavItem[] = [
  { label: 'Mentions légales', to: '/mentions-legales' },
  { label: 'Confidentialité', to: '/confidentialite' },
  { label: 'CGU', to: '/cgu' },
  { label: 'Cookies', to: '/cookies' },
];
