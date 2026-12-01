/**
 * Pages d'atterrissage SEO : une page par intention de recherche, avec un contenu propre
 * (pas de pages « satellites » dupliquées, pas de pages par ville).
 * Règles : n'annoncer que ce que l'application fait ; aucun chiffre de gain inventé ; l'IA assiste, elle ne décide pas.
 * Title / description : src/marketing/config/pages.json.
 */
import type { BtpSampleId } from './sampleBtp';
import { DEVIS_VIDEO, type SiteVideo } from './videos';

export type LandingVisual = 'quote' | 'dashboard' | 'phone' | 'catalog' | 'sap';

export interface LandingSection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
}

export interface Landing {
  path: string;
  eyebrow: string;
  h1: string;
  intro: string;
  /** « L’essentiel » : 3 à 5 phrases qui répondent directement (repris par les moteurs et assistants IA) */
  summary: string[];
  visual: LandingVisual;
  sections: LandingSection[];
  faq: { question: string; answer: string }[];
  /** liens internes « pour aller plus loin » */
  related: { label: string; to: string }[];
  /** Métier présélectionné à l'inscription + bouton vers la démo correspondante */
  metier?: 'btp';
  /** Devis d'exemple du bâtiment affiché à la place du devis de paysagiste */
  btpSample?: BtpSampleId;
  /** Vidéo YouTube affichée sous « L’essentiel » (et décrite en VideoObject si la page est listée dans videos.ts) */
  video?: SiteVideo;
}

export const LANDINGS: Landing[] = [
  {
    path: '/logiciel-facturation-artisan',
    eyebrow: 'Logiciel de facturation paysagiste',
    h1: 'Logiciel de facturation paysagiste : du devis signé à la facture payée.',
    intro: 'Avec Paysapro AI, logiciel de facturation pour paysagistes, jardiniers et artisans du paysage, le devis signé devient une facture d’acompte puis une facture de solde, en un clic et sans ressaisie. Les factures impayées se relancent depuis le téléphone, et chaque facture est déjà au format électronique Factur-X.',
    summary: [
      'Paysapro AI établit les factures d’acompte, de solde et les avoirs des paysagistes directement depuis le devis signé, sans ressaisie.',
      'Les factures sont numérotées dans une séquence continue et ne peuvent plus être modifiées une fois émises, comme l’exige la loi.',
      'Elles reprennent les mentions obligatoires : identité de l’entreprise, TVA par taux ou franchise, échéance, pénalités de retard et indemnité de 40 €.',
      'Les factures impayées sont repérées et se relancent par SMS, WhatsApp ou e-mail, avec un message de plus en plus ferme à chaque relance.',
      'Chaque facture est produite au format électronique Factur-X (profil EN 16931), prêt pour la réforme de septembre 2027 ; le raccordement à une plateforme agréée est en préparation.',
    ],
    visual: 'quote',
    sections: [
      {
        heading: 'Un logiciel de facturation pensé pour le paysage',
        paragraphs: [
          'Un logiciel de facturation généraliste vous fait tout ressaisir : les prestations, les quantités au m² ou au mètre linéaire, la TVA. Dans Paysapro AI, la facture part du devis que votre client a signé : engazonnement, plantations, clôture, taille ou évacuation des déchets verts sont repris tels quels, avec leurs unités et leurs prix.',
          'Le même outil sert du rendez-vous chez le client jusqu’à l’encaissement : devis sur le chantier, signature en ligne, factures, paiements reçus et relances.',
        ],
      },
      {
        heading: 'Facture d’acompte et facture de solde, en un clic',
        paragraphs: [
          'Dès que le client a signé, le devis propose deux boutons : « Facture d’acompte » et « Facturer tout le devis ». L’acompte reprend le pourcentage de votre choix, ventilé par taux de TVA. La facture de solde reprend toutes les prestations et déduit automatiquement les acomptes déjà facturés.',
          'Pour un contrat d’entretien sur la saison, vous facturez l’acompte à la signature puis le solde ; les règlements intermédiaires s’enregistrent sur le chantier pour suivre ce qui reste dû.',
        ],
      },
      {
        heading: 'Des factures de paysagiste conformes, sans y penser',
        list: [
          'Numérotation chronologique et continue, attribuée automatiquement (F2026-0001, F2026-0002…).',
          'Coordonnées de l’entreprise et du client figées au moment de l’émission.',
          'TVA détaillée par taux, franchise en base de TVA pour les micro-entrepreneurs, ou autoliquidation en sous-traitance.',
          'Date d’échéance, pénalités de retard et indemnité forfaitaire de 40 € pour les clients professionnels.',
          'SIREN du client professionnel et catégorie de l’opération, demandés par la réforme de la facture électronique.',
          'PDF à vos couleurs, à télécharger, partager ou envoyer par e-mail.',
        ],
      },
      {
        heading: 'Une erreur ? Un avoir',
        paragraphs: [
          'Une facture émise ne se modifie pas et ne se supprime pas : c’est la règle. Paysapro AI le garantit. Pour corriger, vous créez un avoir qui annule la facture, puis vous émettez une facture corrigée. L’historique reste complet et lisible pour votre expert-comptable.',
        ],
      },
      {
        heading: 'Suivre les paiements et relancer les factures impayées',
        paragraphs: [
          'Les acomptes et soldes reçus s’enregistrent sur le chantier. Chaque facture affiche son état : payée, partiellement payée ou à encaisser, et la liste des factures totalise ce qui reste dû.',
          'Quand une échéance est dépassée, Paysapro AI la signale et prépare le message de relance : un rappel avant l’échéance, puis une relance cordiale, une deuxième relance et une relance ferme qui rappelle les pénalités. Vous l’envoyez depuis votre téléphone, par SMS, WhatsApp ou e-mail, et chaque relance est notée dans l’historique du chantier.',
        ],
      },
      {
        heading: 'Services à la personne : l’attestation fiscale en plus',
        paragraphs: [
          'Si votre entreprise est déclarée en services à la personne, les prestations d’entretien éligibles sont repérées sur le devis. En début d’année, Paysapro AI génère l’attestation fiscale de chaque client en PDF, à partir des règlements enregistrés.',
        ],
      },
      {
        heading: 'Prêt pour la facture électronique de 2027',
        paragraphs: [
          'À partir du 1er septembre 2027, les TPE et micro-entreprises devront émettre leurs factures entre professionnels au format électronique, via une plateforme agréée. Vos factures Paysapro AI sont déjà au format Factur-X (profil EN 16931) : un PDF lisible qui contient aussi les données structurées de la facture. Le raccordement à une plateforme agréée est en préparation, pour que vous n’ayez pas à changer d’outil.',
        ],
      },
    ],
    faq: [
      { question: 'Quel logiciel de facturation pour un paysagiste ?', answer: 'Un logiciel qui part du devis signé, sans ressaisie, gère l’acompte et le solde, numérote les factures en continu, suit les paiements et produit des factures au format électronique pour la réforme de 2027. C’est ce que fait Paysapro AI, sur téléphone comme sur ordinateur, avec en plus l’attestation fiscale des services à la personne.' },
      { question: 'Puis-je faire une facture sans devis ?', answer: 'Les factures partent d’un devis accepté ou signé : c’est ce qui garantit que les montants correspondent à ce que le client a validé. Pour une petite intervention, créez un devis rapide, faites-le accepter, puis facturez-le.' },
      { question: 'Puis-je modifier une facture après l’avoir émise ?', answer: 'Non, et c’est voulu : une facture émise est un document comptable définitif. En cas d’erreur, créez un avoir depuis la facture, puis émettez une nouvelle facture corrigée.' },
      { question: 'Les relances de factures sont-elles envoyées automatiquement ?', answer: 'Non. Paysapro AI repère les factures en retard et prépare le message adapté ; c’est vous qui l’envoyez par SMS, WhatsApp ou e-mail, au moment que vous choisissez. Chaque relance envoyée est notée dans l’historique.' },
      { question: 'Paysapro AI est-il compatible avec la facture électronique 2027 ?', answer: 'Oui pour le format : chaque facture est produite en Factur-X, profil EN 16931, l’un des formats retenus par la réforme. Le raccordement à une plateforme agréée, nécessaire pour transmettre les factures et les données à l’administration, est en préparation pour l’échéance de septembre 2027 qui concerne les TPE.' },
      { question: 'Mes factures sont-elles conservées ?', answer: 'Oui : elles sont enregistrées en ligne, ne peuvent être ni modifiées ni supprimées depuis l’application, et restent consultables même sans abonnement actif.' },
    ],
    related: [
      { label: 'Le logiciel de devis paysagiste', to: '/logiciel-devis-paysagiste' },
      { label: 'Facture électronique : ce qui change pour les paysagistes', to: '/facture-electronique-paysagiste' },
      { label: 'Facture d’acompte : mode d’emploi', to: '/blog/facture-acompte-travaux' },
      { label: 'Mentions obligatoires d’une facture', to: '/blog/mentions-obligatoires-facture-artisan' },
      { label: 'Contrats d’entretien d’espaces verts', to: '/logiciel-contrat-entretien-espaces-verts' },
      { label: 'Attestation fiscale et services à la personne', to: '/logiciel-paysagiste-services-a-la-personne' },
      { label: 'Tarifs', to: '/tarifs' },
    ],
  },
  {
    path: '/logiciel-facture-electronique',
    btpSample: 'renovation',
    eyebrow: 'Facture électronique Factur-X',
    h1: 'Logiciel de facture électronique Factur-X pour artisans.',
    intro: 'La facture électronique devient obligatoire entre professionnels pour les TPE et micro-entreprises le 1er septembre 2027. Paysapro AI produit déjà chaque facture au format Factur-X : un PDF que votre client lit normalement, avec les données de la facture intégrées pour les logiciels.',
    summary: [
      'Paysapro AI produit chaque facture, facture d’acompte et avoir au format Factur-X, profil EN 16931, l’un des formats retenus par la réforme française.',
      'Une facture Factur-X est un PDF lisible (PDF/A-3) qui contient un fichier XML : les montants, la TVA, le SIREN et l’échéance y sont lisibles par les logiciels comptables et les plateformes.',
      'Les fichiers sont contrôlés avec un outil de validation de référence du format Factur-X : PDF/A-3 et règles de la norme européenne EN 16931.',
      'Pour transmettre les factures et les données à l’administration, il faudra passer par une plateforme agréée : ce raccordement est en préparation dans Paysapro AI pour septembre 2027.',
      'Vous n’avez rien à faire de plus : la facture électronique est créée depuis le devis signé, comme la facture habituelle.',
    ],
    visual: 'quote',
    sections: [
      {
        heading: 'Factur-X, c’est quoi ?',
        paragraphs: [
          'Factur-X est un format de facture électronique franco-allemand (appelé ZUGFeRD en Allemagne). C’est un fichier PDF au format d’archivage PDF/A-3, dans lequel est joint un fichier XML qui décrit la facture de façon structurée : vendeur, client, lignes, taux de TVA, totaux, date d’échéance, coordonnées bancaires.',
          'Votre client voit une facture ordinaire. Son logiciel comptable, lui, lit directement les données, sans ressaisie. C’est l’un des trois formats de base acceptés par la réforme de la facturation électronique, avec UBL et CII.',
        ],
      },
      {
        heading: 'Ce que ce logiciel de facture électronique produit déjà',
        list: [
          'Facture, facture d’acompte et avoir au format Factur-X, profil EN 16931 (le profil complet de la norme européenne).',
          'TVA ventilée par taux (20 %, 10 %, 5,5 %), franchise en base de TVA ou autoliquidation en sous-traitance, avec le motif d’exonération attendu.',
          'SIREN du vendeur et du client professionnel, numéro de TVA intracommunautaire, adresse et e-mail.',
          'Numéro du devis, date de réalisation des travaux, échéance, IBAN, acomptes déjà facturés et net à payer.',
          'Avoir relié à la facture qu’il annule.',
          'Unités du bâtiment et du paysage converties dans les codes officiels : m², ml, m³, heure, forfait.',
        ],
      },
      {
        heading: 'Contrôlé, pas seulement « compatible »',
        paragraphs: [
          'Un fichier Factur-X mal formé peut être refusé par la plateforme de votre client. Les factures de Paysapro AI sont contrôlées avec un outil de validation de référence du format, qui vérifie à la fois l’archivage PDF/A-3 et les règles métier de la norme EN 16931 : totaux cohérents, TVA, identifiants, références.',
        ],
      },
      {
        heading: 'Le calendrier de la réforme',
        list: [
          '1er septembre 2026 : toutes les entreprises doivent pouvoir recevoir des factures électroniques.',
          '1er septembre 2026 : les grandes entreprises et les ETI doivent les émettre.',
          '1er septembre 2027 : les PME, TPE et micro-entreprises doivent les émettre et transmettre leurs données à l’administration (e-reporting).',
        ],
      },
      {
        heading: 'Et la plateforme agréée ?',
        paragraphs: [
          'Entre professionnels, la facture électronique ne s’envoie plus par simple e-mail : elle transite par une plateforme agréée par l’administration, qui la transmet au client et déclare les données au fisc. Paysapro AI prépare ce raccordement pour l’échéance de septembre 2027. Les factures étant déjà au bon format, vous n’aurez pas à changer d’outil.',
          'Pour vos clients particuliers, la facture n’est pas une facture électronique au sens de la réforme : vous continuez à l’envoyer en PDF ; seules ses données font l’objet d’un e-reporting.',
        ],
      },
    ],
    faq: [
      { question: 'Une facture Factur-X, est-ce un PDF ?', answer: 'Oui : c’est un PDF lisible par tout le monde, au format d’archivage PDF/A-3, qui contient en plus un fichier XML avec les données de la facture. Votre client particulier peut l’ouvrir comme n’importe quel PDF.' },
      { question: 'Le format Factur-X est-il accepté par la réforme ?', answer: 'Oui, Factur-X fait partie des trois formats de base de la facturation électronique en France, avec UBL et CII. Paysapro AI utilise le profil EN 16931, qui couvre toutes les données de la norme européenne.' },
      { question: 'Faut-il une plateforme agréée en plus ?', answer: 'Oui, pour transmettre les factures entre professionnels et déclarer les données à l’administration à partir de septembre 2027. Le raccordement de Paysapro AI à une plateforme agréée est en préparation pour cette échéance.' },
      { question: 'Les micro-entrepreneurs sont-ils concernés ?', answer: 'Oui. Ils doivent pouvoir recevoir des factures électroniques depuis septembre 2026 et les émettre à partir de septembre 2027. Paysapro AI gère la franchise en base de TVA dans le format Factur-X.' },
      { question: 'Dois-je faire quelque chose de spécial pour obtenir une facture Factur-X ?', answer: 'Non : le bouton PDF de chaque facture produit directement le fichier Factur-X. Pensez seulement à renseigner votre SIRET et, pour vos clients professionnels, leur SIREN.' },
    ],
    related: [
      { label: 'Factur-X expliqué aux artisans', to: '/blog/factur-x-artisan' },
      { label: 'Facture électronique : ce qui change pour les paysagistes', to: '/facture-electronique-paysagiste' },
      { label: 'Facture électronique : ce qui change en 2026-2027', to: '/blog/facturation-electronique-artisans' },
      { label: 'Logiciel de facturation paysagiste', to: '/logiciel-facturation-artisan' },
      { label: 'Tarifs', to: '/tarifs' },
    ],
  },
  {
    path: '/logiciel-devis-batiment',
    metier: 'btp',
    btpSample: 'renovation',
    eyebrow: 'Artisans du BTP · tous corps de métier',
    h1: 'Le logiciel de devis pour les artisans du bâtiment.',
    intro:
      'Rénovation ou neuf, maçonnerie, plâtrerie, électricité, plomberie, peinture, carrelage, couverture : Batipro AI transforme votre visite technique en devis conforme, chiffré par lot, puis le fait signer par votre client. Depuis votre téléphone.',
    summary: [
      'Batipro AI, la version BTP de Paysapro AI, est un logiciel de devis pour tous les corps de métier du bâtiment, en rénovation comme en neuf.',
      'Le devis est organisé par lots (corps d’état) avec sous-totaux, et chaque ligne peut avoir son taux de TVA : 20 %, 10 % ou 5,5 %.',
      'Les mentions du bâtiment sont reprises sur chaque devis : assurance décennale, immatriculation, qualifications (RGE…), début et durée des travaux, retenue de garantie, autoliquidation.',
      'Métrés de murs avec ouvertures déduites, calculateurs (peinture, carrelage, béton, plaques de plâtre) et catalogue d’environ 50 prestations types sont inclus.',
      'L’essai est gratuit pendant 15 jours, sans carte bancaire.',
    ],
    visual: 'quote',
    sections: [
      {
        heading: 'Un logiciel de devis bâtiment organisé par lots',
        paragraphs: [
          'Un chantier de rénovation mélange souvent plusieurs corps d’état : démolition, plomberie, électricité, carrelage, peinture. Batipro AI range chaque prestation dans son lot et affiche un sous-total par lot : votre client comprend ce qu’il paie, et vous retrouvez votre chiffrage d’un coup d’œil.',
          'Le catalogue de départ contient des prestations types pour chaque lot — installation de chantier, maçonnerie, plâtrerie et isolation, électricité, plomberie et chauffage, menuiserie, peinture, carrelage, couverture, façade — avec unité, prix de vente et coût. Vous les adaptez à vos tarifs.',
        ],
      },
      {
        heading: 'TVA 20 %, 10 % ou 5,5 % : sans erreur de calcul',
        paragraphs: [
          'Sur chaque devis, vous indiquez le type de chantier : neuf ou local professionnel (20 %), rénovation d’un logement de plus de deux ans (10 %), rénovation énergétique (5,5 %). Chaque ligne peut garder son propre taux, par exemple une isolation à 5,5 % dans une rénovation à 10 %.',
          'Le devis présente un récapitulatif de TVA par taux et porte la mention par laquelle le client certifie, en signant, que son logement remplit les conditions du taux réduit (elle remplace depuis février 2025 les anciennes attestations 1300-SD et 1301-SD). L’autoliquidation en sous-traitance et la franchise de TVA des micro-entreprises sont prises en charge.',
        ],
      },
      {
        heading: 'Les mentions du bâtiment, une fois pour toutes',
        list: [
          'Assurance décennale : assureur, coordonnées, numéro de contrat et couverture géographique.',
          'Immatriculation au répertoire des métiers ou au RCS, SIRET, numéro de TVA.',
          'Qualifications (RGE, Qualibat…) affichées sous vos coordonnées.',
          'Date de début et durée estimée des travaux.',
          'Retenue de garantie de 5 % si vous l’utilisez.',
          'Vos conditions : acompte, avenants, pénalités de retard, droit de rétractation.',
        ],
      },
      {
        heading: 'Des métrés justes, directement sur place',
        paragraphs: [
          'Relevez les pièces, les murs (périmètre × hauteur) et les ouvertures à déduire. Chaque ligne du devis choisit sa mesure : la faïence sur les murs, le carrelage sur le sol, la peinture sur les plafonds. Les chutes sont ajoutées automatiquement.',
          'Les calculateurs intégrés donnent en un instant la surface nette d’un mur, les litres de peinture, le nombre de cartons de carrelage, le volume de béton et les sacs de ciment, ou le nombre de plaques de plâtre.',
        ],
      },
      {
        heading: 'Du devis signé au chantier suivi',
        paragraphs: [
          'Le client consulte le devis en ligne et le signe sur son téléphone. Vous suivez ensuite le chantier : planning, checklist (métré confirmé, matériaux commandés, réception), photos avant et après, acompte et solde reçus. Votre marge reste visible par vous seul, ligne par ligne.',
        ],
      },
    ],
    faq: [
      {
        question: 'Quels corps de métier du bâtiment sont concernés ?',
        answer:
          'Tous : rénovation tous corps d’état, maçonnerie et gros œuvre, plâtrerie, isolation, électricité, plomberie, chauffage, menuiserie, peinture, carrelage et sols, couverture, charpente, façade, serrurerie, démolition. Le catalogue de départ couvre les principaux lots et se complète avec vos propres prestations.',
      },
      {
        question: 'Comment Batipro AI gère-t-il les taux de TVA réduits ?',
        answer:
          'Vous choisissez le type de chantier sur le devis (20 %, 10 % ou 5,5 %) et chaque ligne peut avoir son propre taux. Le devis affiche le détail de la TVA par taux et porte la certification du client exigée pour le taux réduit. Vérifiez les cas particuliers avec votre comptable.',
      },
      {
        question: 'Puis-je utiliser Batipro AI si je suis aussi paysagiste ?',
        answer: 'Oui : Batipro AI et Paysapro sont le même logiciel, avec un compte et un abonnement. Le métier se choisit à l’inscription et se change à tout moment dans « Mon entreprise » : catalogue, modèles de devis, calculateurs, assistant et habillage s’adaptent.',
      },
      {
        question: 'Les mentions de mes devis sont-elles garanties conformes ?',
        answer:
          'Batipro AI reprend les mentions que vous renseignez (assurance décennale, immatriculation, conditions…). Il ne remplace pas un conseil juridique : faites valider vos mentions et vos conditions par votre conseiller.',
      },
    ],
    related: [
      { label: 'Logiciel de devis électricien', to: '/logiciel-devis-electricien' },
      { label: 'Logiciel de devis plombier', to: '/logiciel-devis-plombier' },
      { label: 'Logiciel de devis peintre', to: '/logiciel-devis-peintre' },
      { label: 'Logiciel de devis maçonnerie', to: '/logiciel-devis-maconnerie' },
      { label: 'Tarifs', to: '/tarifs' },
    ],
  },
  {
    path: '/logiciel-devis-electricien',
    metier: 'btp',
    btpSample: 'electricien',
    eyebrow: 'Logiciel de devis électricien',
    h1: 'Le logiciel de devis pensé pour les électriciens.',
    intro: 'Comptez les points lumineux et les prises pièce par pièce, ajoutez le tableau et les circuits, et envoyez un devis clair, signé en ligne par votre client. Directement depuis le chantier.',
    summary: [
      'Batipro AI est un logiciel de devis utilisable sur smartphone, conçu pour les artisans du BTP et adapté aux électriciens.',
      'Le catalogue de départ contient les prestations courantes : point lumineux, prise 16 A, tableau équipé, mise en conformité NF C 15-100, câbles et gaines au mètre.',
      'Un modèle « Rénovation électrique » prérempli se charge en un geste, puis s’ajuste au chantier.',
      'La TVA (20 %, 10 % ou 5,5 %), l’assurance décennale et vos qualifications apparaissent sur chaque devis.',
      'L’essai est gratuit pendant 15 jours, sans carte bancaire.',
    ],
    visual: 'quote',
    sections: [
      {
        heading: 'Un logiciel de devis électricien structuré, sans recopier vos prix',
        paragraphs: [
          'Un devis d’électricité se construit à l’unité et au mètre : des points lumineux, des prises, un tableau, des longueurs de câble. Vous enregistrez une fois vos prestations avec leur prix de vente et leur coût, puis vous les ajoutez au devis en quelques touches.',
          'Le modèle « Rénovation électrique » regroupe tableau, prises, points lumineux, câblage et mise en conformité : vous ajustez les quantités et le devis est prêt.',
        ],
      },
      {
        heading: 'Rénovation ou neuf : la bonne TVA, ligne par ligne',
        paragraphs: [
          'En rénovation d’un logement de plus de deux ans, vos travaux passent à 10 % ; en neuf ou en local professionnel, à 20 %. Batipro AI applique le taux du type de chantier choisi, affiche le récapitulatif de TVA et ajoute la certification du client exigée en cas de taux réduit.',
        ],
      },
      {
        heading: 'Ce que votre client reçoit',
        list: [
          'Un devis à vos couleurs, organisé par lots (électricité, installation de chantier…).',
          'Vos mentions : assurance décennale, immatriculation, qualifications (Qualifelec, RGE…).',
          'La date de début et la durée estimée des travaux.',
          'Un lien pour consulter et signer le devis sur son téléphone.',
        ],
      },
      {
        heading: 'Votre marge, visible par vous seul',
        paragraphs: [
          'Chaque ligne porte un prix de vente et un coût interne : vous voyez la marge du devis avant de l’envoyer, sans qu’elle n’apparaisse jamais sur le document du client.',
        ],
      },
    ],
    faq: [
      { question: 'Batipro AI gère-t-il l’attestation Consuel ?', answer: 'Non. Batipro AI prépare et fait signer vos devis ; la mise en conformité et l’attestation Consuel restent à mentionner dans la description des travaux si elles sont prévues.' },
      { question: 'Puis-je créer mes propres prestations ?', answer: 'Oui. Le catalogue de départ est un exemple à tarifs indicatifs : vous modifiez les prix, ajoutez vos prestations (domotique, borne de recharge, VMC…) et créez vos propres modèles de devis.' },
    ],
    related: [
      { label: 'Batipro AI, pour les artisans du BTP', to: '/logiciel-devis-batiment' },
      { label: 'Tarifs', to: '/tarifs' },
      { label: 'Logiciel de devis plombier', to: '/logiciel-devis-plombier' },
      { label: 'Logiciel de devis peintre', to: '/logiciel-devis-peintre' },
      { label: 'Logiciel de devis maçonnerie', to: '/logiciel-devis-maconnerie' },
    ],
  },
  {
    path: '/logiciel-devis-plombier',
    metier: 'btp',
    btpSample: 'plombier',
    eyebrow: 'Logiciel de devis plombier',
    h1: 'Le logiciel de devis des plombiers et chauffagistes.',
    intro: 'De la rénovation de salle de bains au remplacement d’un chauffe-eau, chiffrez sur place, appliquez la bonne TVA et faites signer votre client depuis votre téléphone.',
    summary: [
      'Batipro AI, la version BTP de Paysapro AI, est un logiciel de devis adapté aux plombiers et chauffagistes, utilisable sur smartphone.',
      'Le catalogue de départ comprend la création de points d’eau, le WC suspendu, la douche extra-plate, le meuble vasque, les radiateurs et le chauffe-eau thermodynamique.',
      'Le modèle « Rénovation de salle de bains » assemble dépose, plomberie, carrelage et évacuation des gravats en un geste.',
      'Chaque ligne peut avoir son taux de TVA, par exemple 5,5 % pour un chauffe-eau thermodynamique dans une rénovation à 10 %.',
      'L’essai est gratuit pendant 15 jours, sans carte bancaire.',
    ],
    visual: 'quote',
    sections: [
      {
        heading: 'Une salle de bains chiffrée sur place',
        paragraphs: [
          'Relevez le sol et les murs à faïencer (périmètre × hauteur, porte déduite) : chaque ligne du devis choisit sa surface, et les chutes sont ajoutées automatiquement. Les équipements se comptent à l’unité.',
          'Le devis présente les lots (démolition, plomberie, carrelage) avec leurs sous-totaux : votre client comprend ce qu’il paie.',
        ],
      },
      {
        heading: 'TVA réduite : 10 % et 5,5 % dans le même devis',
        paragraphs: [
          'Pour un logement de plus de deux ans, les travaux de plomberie passent à 10 %, et certains équipements performants peuvent relever du taux de 5,5 %. Batipro AI calcule la TVA ligne par ligne et affiche un récapitulatif par taux. Vérifiez les conditions d’éligibilité avec votre comptable.',
        ],
      },
      {
        heading: 'Un logiciel de devis plombier avec vos prix et vos marges',
        paragraphs: [
          'Chaque prestation porte un prix de vente et un coût d’achat. Ajustez le catalogue de départ à vos tarifs et à vos fournisseurs : la marge de chaque devis s’affiche pour vous seul, jamais sur le document du client.',
        ],
      },
      {
        heading: 'Du devis signé au chantier',
        list: [
          'Le client signe le devis en ligne, vous êtes prévenu.',
          'Vous planifiez l’intervention et suivez la checklist du chantier.',
          'Vous enregistrez l’acompte et le solde reçus.',
          'Les photos avant et après restent rangées avec le chantier.',
        ],
      },
    ],
    faq: [
      { question: 'Puis-je faire un devis de dépannage rapide ?', answer: 'Oui : déplacement, main-d’œuvre à l’heure et petites fournitures sont dans le catalogue. Le devis se crée en quelques minutes et se signe sur place.' },
      { question: 'Les tarifs du catalogue sont-ils ceux du marché ?', answer: 'Ce sont des tarifs indicatifs pour démarrer. Remplacez-les par vos prix d’achat et de vente : ils seront repris sur tous vos devis.' },
    ],
    related: [
      { label: 'Batipro AI, pour les artisans du BTP', to: '/logiciel-devis-batiment' },
      { label: 'Tarifs', to: '/tarifs' },
      { label: 'Logiciel de devis électricien', to: '/logiciel-devis-electricien' },
      { label: 'Logiciel de devis peintre', to: '/logiciel-devis-peintre' },
      { label: 'Logiciel de devis maçonnerie', to: '/logiciel-devis-maconnerie' },
    ],
  },
  {
    path: '/logiciel-devis-peintre',
    metier: 'btp',
    btpSample: 'peintre',
    eyebrow: 'Logiciel de devis peintre',
    h1: 'Le logiciel de devis pour les peintres en bâtiment.',
    intro: 'Mesurez les murs et les plafonds, déduisez les ouvertures, et obtenez un devis précis au mètre carré, prêt à être signé par votre client.',
    summary: [
      'Batipro AI, la version BTP de Paysapro AI, est un logiciel de devis utilisable sur smartphone pour les peintres en bâtiment.',
      'Les métrés se saisissent sur place : murs en périmètre × hauteur, plafonds, ouvertures à déduire.',
      'Un calculateur donne les litres de peinture selon la surface, le nombre de couches et le rendement du produit.',
      'Le catalogue de départ comprend protection, préparation des supports, peinture des murs et plafonds en deux couches, toile de verre.',
      'L’essai est gratuit pendant 15 jours, sans carte bancaire.',
    ],
    visual: 'quote',
    sections: [
      {
        heading: 'Logiciel de devis peintre : des surfaces justes, ouvertures déduites',
        paragraphs: [
          'Le devis d’un peintre se joue sur les mètres carrés. Saisissez le périmètre et la hauteur sous plafond de chaque pièce, déduisez portes et fenêtres : la surface nette alimente directement les lignes du devis, préparation comprise.',
          'Plafonds et murs gardent chacun leur surface : la peinture des plafonds ne se calcule pas sur les murs, et inversement.',
        ],
      },
      {
        heading: 'Les quantités de produit en un instant',
        paragraphs: [
          'Le calculateur de peinture convertit une surface en litres selon le nombre de couches et le rendement indiqué sur le pot. Pratique pour commander juste et vérifier votre coût de fournitures.',
        ],
      },
      {
        heading: 'Signé sur place, suivi jusqu’à la réception',
        paragraphs: [
          'Présentez le devis sur votre téléphone ou envoyez le lien : le client le signe en ligne. Vous planifiez ensuite le chantier, cochez la checklist (protection, préparation, finitions, nettoyage) et gardez les photos avant et après pour vos prochains clients.',
        ],
      },
      {
        heading: 'Pour les particuliers comme pour les professionnels',
        list: [
          'TVA 10 % pour la rénovation d’un logement de plus de deux ans, 20 % pour les locaux professionnels.',
          'Retenue de garantie de 5 % proposée pour les marchés avec des professionnels.',
          'Autoliquidation de la TVA en sous-traitance.',
          'Devis par lots avec sous-totaux.',
        ],
      },
    ],
    faq: [
      { question: 'Puis-je chiffrer une pièce entière avec un modèle ?', answer: 'Oui : le modèle « Peinture d’une pièce » ajoute protection, préparation, murs et plafond. Il ne reste qu’à saisir les mesures.' },
      { question: 'Le calcul des litres tient-il compte des chutes ?', answer: 'Le calcul se base sur la surface, les couches et le rendement. Ajoutez une marge si le support est très absorbant, selon votre expérience.' },
    ],
    related: [
      { label: 'Batipro AI, pour les artisans du BTP', to: '/logiciel-devis-batiment' },
      { label: 'Tarifs', to: '/tarifs' },
      { label: 'Logiciel de devis électricien', to: '/logiciel-devis-electricien' },
      { label: 'Logiciel de devis plombier', to: '/logiciel-devis-plombier' },
      { label: 'Logiciel de devis maçonnerie', to: '/logiciel-devis-maconnerie' },
    ],
  },
  {
    path: '/logiciel-devis-maconnerie',
    metier: 'btp',
    btpSample: 'macon',
    eyebrow: 'Logiciel de devis maçonnerie',
    h1: 'Le logiciel de devis maçonnerie et gros œuvre.',
    intro: 'Dalles, murs, chapes, ouvertures : chiffrez vos travaux de maçonnerie au m², au m³ et au forfait, avec vos prix, et faites signer le devis depuis le chantier.',
    summary: [
      'Batipro AI, la version BTP de Paysapro AI, est un logiciel de devis utilisable sur smartphone, adapté à la maçonnerie et au gros œuvre.',
      'Le catalogue de départ comprend dalle béton armé, mur en parpaings, chape ciment, béton prêt à l’emploi au m³, ouverture dans un mur porteur et évacuation des gravats.',
      'Un calculateur donne le volume de béton et le nombre de sacs de ciment selon la surface, l’épaisseur et le dosage.',
      'Votre assurance décennale (assureur, contrat, couverture géographique) figure sur chaque devis.',
      'L’essai est gratuit pendant 15 jours, sans carte bancaire.',
    ],
    visual: 'quote',
    sections: [
      {
        heading: 'Logiciel de devis maçonnerie : surfaces, volumes et forfaits',
        paragraphs: [
          'Une dalle se chiffre au m², le béton fourni au m³ selon l’épaisseur, une ouverture de mur porteur au forfait. Batipro AI calcule les quantités à partir de vos mesures et applique les pertes prévues.',
          'L’installation de chantier, la location d’échafaudage et l’évacuation des gravats s’ajoutent en un geste depuis le catalogue.',
        ],
      },
      {
        heading: 'Un devis qui rassure votre client',
        list: [
          'Lots et sous-totaux : installation, démolition, maçonnerie.',
          'Assurance décennale, immatriculation et qualifications.',
          'Date de début, durée estimée, acompte et solde.',
          'Signature en ligne et suivi du chantier jusqu’à la réception.',
        ],
      },
      {
        heading: 'Des coûts maîtrisés',
        paragraphs: [
          'Ciment, granulats, location de matériel : chaque ligne garde son coût d’achat à côté de son prix de vente. Vous voyez la marge du devis avant de l’envoyer, et vous l’ajustez d’un geste si les prix des matériaux ont bougé.',
        ],
      },
      {
        heading: 'Neuf ou rénovation',
        paragraphs: [
          'Construction neuve et agrandissements importants restent à 20 % ; la rénovation d’un logement de plus de deux ans peut relever du taux de 10 %. Le type de chantier choisi fixe le taux, que vous pouvez ajuster ligne par ligne.',
        ],
      },
    ],
    faq: [
      { question: 'Puis-je suivre plusieurs chantiers en même temps ?', answer: 'Oui. Chaque chantier a son devis, ses photos, son planning, sa checklist et ses paiements reçus. Le tableau de bord montre ce qui est en cours.' },
      { question: 'Le logiciel fait-il les situations de travaux ?', answer: 'Pas encore : Batipro AI couvre le devis, la signature, le suivi du chantier et la facturation (facture d’acompte, facture de solde, avoirs). Les acomptes et le solde reçus s’enregistrent dans le chantier.' },
    ],
    related: [
      { label: 'Batipro AI, pour les artisans du BTP', to: '/logiciel-devis-batiment' },
      { label: 'Tarifs', to: '/tarifs' },
      { label: 'Logiciel de devis électricien', to: '/logiciel-devis-electricien' },
      { label: 'Logiciel de devis plombier', to: '/logiciel-devis-plombier' },
      { label: 'Logiciel de devis peintre', to: '/logiciel-devis-peintre' },
    ],
  },
  {
    path: '/logiciel-devis-paysagiste',
    video: DEVIS_VIDEO,
    eyebrow: 'Logiciel de devis paysagiste',
    h1: 'Le logiciel de devis pensé pour les paysagistes.',
    intro:
      'Paysapro AI, logiciel de devis pour paysagistes et entreprises du paysage, transforme votre visite de chantier en devis professionnel : photos, métrés, prestations issues de votre catalogue, total TTC et signature du client, puis facture en un clic. Le tout depuis votre téléphone.',
    summary: [
      "Paysapro AI est un logiciel de devis conçu pour les paysagistes, jardiniers et entreprises du paysage, utilisable depuis un smartphone ; le devis signé se facture ensuite en un clic.",
      "Il calcule les surfaces, linéaires et volumes à partir de vos mesures, et applique les prix de votre propre catalogue.",
      "Le devis reprend vos informations d’entreprise, la TVA, l’acompte et vos conditions ; le client peut le signer en ligne.",
      "L’essai est gratuit pendant 15 jours, sans carte bancaire."
    ],
    visual: 'quote',
    sections: [
      {
        heading: 'Un logiciel de devis paysagiste qui parle le langage du paysage',
        paragraphs: [
          'Un logiciel de devis généraliste vous laisse devant une page blanche. Un devis de paysagiste, lui, se construit à partir du terrain : des surfaces de gazon, des mètres linéaires de clôture, des volumes de terre végétale, des végétaux à l’unité et des heures de main-d’œuvre.',
          'Paysapro AI est construit autour de ces unités. Vous saisissez vos dimensions sur place, les quantités sont calculées, et chaque ligne du devis reprend la bonne unité : m², ml, m³, unité ou heure.',
        ],
      },
      {
        heading: 'Du rendez-vous client au devis envoyé',
        list: [
          'Créez le chantier et la fiche client en quelques champs.',
          'Photographiez le jardin et les zones à aménager : les photos restent rangées avec le chantier.',
          'Renseignez longueurs et largeurs : surfaces et linéaires sont calculés.',
          'Ajoutez vos prestations depuis votre catalogue de prix.',
          'Vérifiez l’aperçu, puis envoyez le devis à votre client.',
          'Le client consulte le devis en ligne et le signe.',
        ],
      },
      {
        heading: 'Vos prix, votre catalogue',
        paragraphs: [
          'Chaque entreprise a ses tarifs. Vous enregistrez une fois vos prestations — engazonnement, terrasse, clôture, plantation, taille, évacuation — avec leur unité, leur prix de vente et leur coût. Elles sont ensuite réutilisées sur chaque devis, ce qui garantit des prix cohérents d’un chantier à l’autre.',
        ],
      },
      {
        heading: 'Un devis complet et présentable',
        paragraphs: [
          'Le devis reprend automatiquement les informations de votre entreprise, celles du client et du chantier, le détail des prestations, les totaux HT, la TVA, le total TTC, l’acompte et vos conditions. Vous pouvez y joindre les photos du chantier.',
          'Les quantités qui restent à confirmer par un métré sont signalées comme estimées : votre client sait à quoi s’en tenir, et vous aussi.',
        ],
      },
      {
        heading: 'Pour les entreprises du paysage, de l’indépendant à la petite équipe',
        paragraphs: [
          'Paysapro AI s’adresse aux entreprises du paysage d’une à vingt personnes : création de jardins, entretien d’espaces verts, élagage, maçonnerie paysagère. Le même logiciel sert au devis de création, chiffré au m² et au mètre linéaire, et au devis d’entretien, chiffré au passage sur une saison.',
          'Vos factures sont produites au format électronique Factur-X, prêt pour la réforme de septembre 2027, et le mode services à la personne génère l’attestation fiscale de vos clients particuliers.',
        ],
      },
      {
        heading: 'Une IA qui assiste, sans décider à votre place',
        paragraphs: [
          'L’assistant vous aide à structurer le chiffrage et à ne pas oublier de prestations, comme la préparation du terrain ou l’évacuation des déchets verts. Une photo ne suffit pas à chiffrer un chantier avec certitude : chaque suggestion est à valider, et vous restez maître des quantités, des prix et du devis final.',
        ],
      },
    ],
    faq: [
      {
        question: 'Paysapro AI remplace-t-il mon logiciel de facturation ?',
        answer:
          'Pour vos devis et vos factures, oui : facture d’acompte et de solde en un clic depuis le devis signé, avoirs, numérotation continue et mentions obligatoires. Paysapro AI ne tient pas votre comptabilité : vos factures se transmettent à votre expert-comptable.',
      },
      {
        question: 'Puis-je faire un devis directement chez le client ?',
        answer: 'Oui. L’application est conçue pour le téléphone : vous pouvez saisir les dimensions, choisir vos prestations et préparer le devis sur place.',
      },
      {
        question: 'Combien coûte le logiciel ?',
        answer: 'L’essai est gratuit pendant 15 jours, sans carte bancaire. Ensuite, les offres commencent à 19 € HT par mois, sans engagement.',
      },
      {
        question: 'Mes tarifs sont-ils imposés par le logiciel ?',
        answer: 'Non. Vous créez votre propre catalogue de prestations, avec vos unités, vos prix et vos coûts.',
      },
    ],
    related: [
      { label: 'Logiciel de facturation paysagiste : acompte, solde, relances', to: '/logiciel-facturation-artisan' },
      { label: 'Comparatif 2026 des logiciels de devis pour paysagistes', to: '/comparatif-logiciel-devis-paysagiste' },
      { label: 'Voir un exemple de devis paysagiste commenté', to: '/modele-devis-paysagiste' },
      { label: 'Comment faire un devis paysagiste ?', to: '/blog/comment-faire-un-devis-paysagiste' },
      { label: 'Calculer la marge d’un chantier (outil gratuit)', to: '/outils/calcul-marge' },
      { label: 'Coefficient de vente des végétaux et matériaux (outil gratuit)', to: '/outils/coefficient-de-vente' },
      { label: 'Gestion des clients (CRM paysagiste)', to: '/crm-paysagiste' },
      { label: 'Contrats d’entretien d’espaces verts', to: '/logiciel-contrat-entretien-espaces-verts' },
      { label: 'Facture électronique pour paysagistes', to: '/facture-electronique-paysagiste' },
      { label: 'Toutes les fonctionnalités', to: '/fonctionnalites' },
    ],
  },
  {
    path: '/logiciel-gestion-paysagiste',
    eyebrow: 'Logiciel de gestion pour paysagiste',
    h1: 'Logiciel de gestion paysagiste : clients, chantiers, devis.',
    intro:
      'Paysapro AI est un logiciel de gestion simple pour les entreprises du paysage : chaque chantier regroupe son client, ses photos, ses métrés, son devis et son suivi, accessibles depuis le téléphone comme depuis le bureau.',
    summary: [
      "Paysapro AI réunit clients, chantiers, photos, catalogue de prix et devis dans un seul outil.",
      "Un tableau de bord montre les devis en attente et les devis signés.",
      "Planning des chantiers, statistiques et travail en équipe avec des rôles sont disponibles.",
      "Il fonctionne sur smartphone, tablette et ordinateur, avec les mêmes données."
    ],
    visual: 'dashboard',
    sections: [
      {
        heading: 'Fini les informations dispersées',
        paragraphs: [
          'Les photos dans la galerie du téléphone, les mesures dans un carnet, les prix dans un tableur, le devis dans un traitement de texte : c’est ainsi que naissent les oublis et les ressaisies.',
          'Dans Paysapro AI, un chantier est un dossier complet. Tout ce qui le concerne se retrouve au même endroit, que vous soyez seul ou que vous travailliez à plusieurs.',
        ],
      },
      {
        heading: 'Ce que vous gérez avec ce logiciel de gestion paysagiste',
        list: [
          'Les clients : coordonnées, adresse du chantier, historique des devis.',
          'Les chantiers : photos, dimensions, notes, prestations et avancement.',
          'Le catalogue : vos prestations, unités, prix de vente et coûts.',
          'Les devis : brouillon, envoyé, consulté, signé.',
          'Le tableau de bord : devis en attente, devis signés, chantiers actifs.',
        ],
      },
      {
        heading: 'Savoir où vous en êtes',
        paragraphs: [
          'Le tableau de bord montre en un coup d’œil les devis qui attendent une réponse et ceux qui viennent d’être signés. Vous savez qui relancer et quels chantiers planifier, sans fouiller dans vos e-mails.',
        ],
      },
      {
        heading: 'Pour les indépendants comme pour les équipes',
        paragraphs: [
          'Paysapro AI s’adresse d’abord aux paysagistes indépendants et aux petites entreprises : création de jardins, aménagement extérieur, entretien d’espaces verts, terrasses, clôtures, plantations. Les données sont enregistrées dans votre compte et accessibles depuis votre téléphone, votre tablette ou votre ordinateur.',
        ],
      },
    ],
    faq: [
      {
        question: 'Faut-il une formation pour utiliser le logiciel ?',
        answer: 'Non. Le parcours suit l’ordre d’un vrai chantier : client, photos, dimensions, prestations, devis, signature.',
      },
      {
        question: 'Puis-je retrouver tous les devis d’un client ?',
        answer: 'Oui. Chaque client a sa fiche, avec ses chantiers et les devis associés.',
      },
      {
        question: 'Le logiciel fonctionne-t-il sur ordinateur ?',
        answer: 'Oui. Il fonctionne sur smartphone, tablette et ordinateur, avec les mêmes données.',
      },
    ],
    related: [
      { label: 'Le suivi de chantier du paysagiste', to: '/logiciel-gestion-chantier-paysagiste' },
      { label: 'Le fichier clients (CRM) du paysagiste', to: '/crm-paysagiste' },
      { label: 'Le logiciel de devis paysagiste', to: '/logiciel-devis-paysagiste' },
      { label: 'Comparatif 2026 des logiciels pour paysagistes', to: '/comparatif-logiciel-devis-paysagiste' },
      { label: 'L’application sur le terrain', to: '/application-paysagiste' },
    ],
  },
  {
    path: '/logiciel-gestion-chantier-paysagiste',
    eyebrow: 'Suivi de chantier pour paysagiste',
    h1: 'Logiciel de gestion de chantier paysagiste',
    intro:
      'Une fois le devis signé, le chantier reste à planifier, à réaliser et à encaisser. Dans Paysapro AI, logiciel de gestion de chantier paysagiste, chaque chantier garde son devis, ses photos, ses notes, sa liste de tâches et ses paiements au même endroit, sur le téléphone comme au bureau.',
    summary: [
      'Paysapro AI suit chaque chantier de paysage par étapes : devis signé, planifié, en cours, terminé.',
      'La fiche du chantier réunit le devis, les photos avant et après, les notes internes, une liste de tâches à cocher et les paiements reçus.',
      'Le planning classe les chantiers en cours, à venir, à planifier et terminés ; il est inclus à partir de l’offre Pro.',
      'Paysapro AI ne fait ni le pointage des heures ni la géolocalisation des équipes : c’est un suivi de chantier simple, pensé pour les petites entreprises.',
    ],
    visual: 'dashboard',
    sections: [
      {
        heading: 'Après la signature, où en est chaque chantier ?',
        paragraphs: [
          'Tant qu’il y a deux ou trois chantiers, tout tient dans la tête. Au-delà, les questions s’accumulent : quel chantier démarre la semaine prochaine, lequel attend encore une date, quel client n’a pas réglé son acompte, où sont les photos prises avant les travaux ?',
          'Dans Paysapro AI, le chantier change d’étape à mesure qu’il avance : le devis passe de brouillon à envoyé, consulté puis signé ; le chantier devient ensuite planifié, en cours, puis terminé. Vous voyez d’un coup d’œil ce qui est à faire.',
        ],
      },
      {
        heading: 'La fiche chantier du logiciel de gestion paysagiste',
        list: [
          'Le client, l’adresse et le devis signé, avec ses prestations et ses quantités.',
          'Les photos du chantier, étiquetées avant et après, avec un curseur de comparaison.',
          'Des notes internes, visibles uniquement par votre entreprise.',
          'Une liste de tâches à cocher pour suivre l’avancement des travaux.',
          'Les paiements reçus : acompte, règlements intermédiaires, solde.',
          'L’historique du chantier, étape par étape.',
        ],
      },
      {
        heading: 'Un planning simple à lire',
        paragraphs: [
          'Le planning range vos chantiers en quatre groupes : en cours, à venir, à planifier et terminés. Un devis signé sans date apparaît dans « à planifier » : aucun chantier vendu ne reste oublié.',
          'Des alertes vous préviennent quand un devis est signé, quand un chantier commence et quand un devis arrive à expiration. Chaque type d’alerte se règle dans les préférences.',
        ],
      },
      {
        heading: 'Du chantier terminé à la facture',
        paragraphs: [
          'Le chantier et la facturation partagent les mêmes données. Depuis le devis signé, vous émettez la facture d’acompte, puis la facture de solde, acomptes déduits. Vous voyez ce qui a été facturé et ce qui reste à encaisser, chantier par chantier.',
          'Les photos après travaux restent dans le dossier : elles servent de preuve en cas de question du client, et d’exemples pour vos prochains devis.',
        ],
      },
      {
        heading: 'À plusieurs sur les mêmes chantiers',
        paragraphs: [
          'L’offre Pro permet de travailler à trois utilisateurs, l’offre Business à dix, avec un rôle pour chacun. Tout le monde consulte les mêmes chantiers depuis son téléphone.',
          'Paysapro AI reste volontairement simple : il ne remplace pas un outil de pointage des heures, de géolocalisation ou d’optimisation de tournées d’entretien. Si c’est votre besoin principal, une suite de gestion plus large sera mieux adaptée ; notre comparatif en présente plusieurs.',
        ],
      },
    ],
    faq: [
      {
        question: 'Comment suivre plusieurs chantiers de paysage en même temps ?',
        answer:
          'Donnez à chaque chantier un état clair (à planifier, planifié, en cours, terminé) et regroupez au même endroit son devis, ses photos, ses notes et ses paiements. Dans Paysapro AI, le planning classe les chantiers par état et le tableau de bord montre les chantiers actifs et les devis en attente.',
      },
      {
        question: 'Le suivi de chantier est-il inclus dans toutes les offres ?',
        answer:
          'Les clients, les chantiers et les photos sont inclus dès l’offre Starter (19 € HT par mois). Le planning des chantiers, les statistiques et le travail à plusieurs sont inclus à partir de l’offre Pro (39 € HT par mois). L’essai gratuit de 15 jours donne accès à toutes les fonctionnalités.',
      },
      {
        question: 'Puis-je consulter mes chantiers depuis mon téléphone ?',
        answer: 'Oui. Paysapro AI s’utilise dans le navigateur du téléphone, sur iPhone comme sur Android, et sur ordinateur avec les mêmes données.',
      },
      {
        question: 'Paysapro AI gère-t-il le pointage des heures des équipes ?',
        answer: 'Non. Paysapro AI suit l’avancement, les photos, les tâches et les paiements d’un chantier, mais ne fait pas le pointage des heures ni la géolocalisation des équipes.',
      },
    ],
    related: [
      { label: 'Comment organiser ses chantiers ?', to: '/blog/organiser-ses-chantiers' },
      { label: 'Le fichier clients du paysagiste', to: '/crm-paysagiste' },
      { label: 'Le logiciel de gestion pour paysagiste', to: '/logiciel-gestion-paysagiste' },
      { label: 'Comparatif des logiciels pour paysagistes', to: '/comparatif-logiciel-devis-paysagiste' },
    ],
  },
  {
    path: '/crm-paysagiste',
    eyebrow: 'CRM et gestion des clients pour paysagiste',
    h1: 'CRM pour paysagiste : vos clients reliés à leurs devis et chantiers',
    intro:
      'Un CRM de paysagiste n’a pas besoin d’être compliqué : il doit dire qui est le client, ce qui lui a été proposé, ce qu’il a signé et quand le rappeler. Dans Paysapro AI, chaque fiche client rassemble ses chantiers, ses devis, ses montants et son historique.',
    summary: [
      'Paysapro AI tient lieu de CRM simple pour les paysagistes : une fiche par client, reliée à ses chantiers et à ses devis.',
      'Chaque fiche montre les coordonnées, les chantiers, les devis et leurs montants, l’historique et la dernière activité.',
      'Vous savez quand un client a consulté son devis et vous le relancez avec un message prêt à envoyer par SMS, WhatsApp ou e-mail, depuis votre téléphone.',
      'Ce n’est pas un outil de prospection ni d’e-mailing : aucune campagne n’est envoyée automatiquement.',
    ],
    visual: 'dashboard',
    sections: [
      {
        heading: 'Un CRM, pour un paysagiste, c’est quoi ?',
        paragraphs: [
          'CRM signifie « gestion de la relation client ». Pour une entreprise du paysage, cela recouvre des besoins très concrets : retrouver un numéro de téléphone, savoir quel devis a été envoyé à qui, se souvenir de ce qui a été fait dans un jardin il y a deux ans, et ne pas oublier de rappeler un client qui hésite.',
          'Les CRM généralistes sont conçus pour des équipes commerciales : tunnels de vente, campagnes, prévisions. Paysapro AI part de votre quotidien : un client, des chantiers, des devis.',
        ],
      },
      {
        heading: 'Ce que contient la fiche d’un client',
        list: [
          'Ses coordonnées et l’adresse de ses chantiers.',
          'Tous ses chantiers, avec leurs photos et leur état d’avancement.',
          'Tous ses devis, avec leur statut : brouillon, envoyé, consulté, signé.',
          'Le montant de ses devis.',
          'L’historique de ses chantiers et la date de la dernière activité.',
          'Pour les entreprises en services à la personne : son attestation fiscale annuelle en PDF.',
        ],
      },
      {
        heading: 'Relancer au bon moment',
        paragraphs: [
          'Quand vous envoyez un devis par lien, vous voyez s’il a été consulté. Une alerte vous prévient lorsqu’un devis approche de sa date d’expiration.',
          'Pour relancer, Paysapro AI prépare un message que vous pouvez modifier, puis l’ouvre dans votre application de SMS, WhatsApp ou e-mail, ou lance l’appel. Le message part de votre téléphone, à votre nom : rien n’est envoyé automatiquement à vos clients.',
        ],
      },
      {
        heading: 'Savoir ce que chaque client représente',
        paragraphs: [
          'La fiche additionne les devis d’un client : vous distinguez le client d’entretien régulier du chantier unique. Les statistiques donnent le nombre de devis émis et signés, le taux de transformation et le montant du devis moyen.',
        ],
      },
      {
        heading: 'Ce que Paysapro AI n’est pas',
        paragraphs: [
          'Paysapro AI n’est pas un outil de prospection : il n’envoie pas de campagnes d’e-mails, ne gère pas de tunnel de vente à étapes personnalisées et ne se connecte pas à une régie publicitaire. Il gère les clients que vous avez déjà, et ceux à qui vous faites un devis.',
          'Vos données restent les vôtres : sans abonnement, elles demeurent consultables et exportables.',
        ],
      },
    ],
    faq: [
      {
        question: 'Quel CRM choisir pour une entreprise de paysage ?',
        answer:
          'Pour un paysagiste indépendant ou une petite équipe, un fichier clients relié aux devis et aux chantiers suffit le plus souvent : c’est ce que propose Paysapro AI. Une entreprise avec des commerciaux, de nombreux contrats d’entretien et des campagnes de prospection aura intérêt à regarder une suite de gestion plus complète.',
      },
      {
        question: 'Puis-je retrouver tous les devis et chantiers d’un client ?',
        answer: 'Oui. La fiche de chaque client liste ses chantiers, ses devis avec leur statut et leurs montants, ainsi que l’historique.',
      },
      {
        question: 'Paysapro AI envoie-t-il des relances automatiques à mes clients ?',
        answer: 'Non. Paysapro AI vous signale les devis à relancer et prépare le message, mais c’est vous qui l’envoyez, depuis votre téléphone, par SMS, WhatsApp ou e-mail.',
      },
      {
        question: 'La gestion des clients est-elle incluse dans l’offre Starter ?',
        answer: 'Oui. Les clients et les chantiers sont inclus dans toutes les offres, dès Starter à 19 € HT par mois. Le lien client avec signature en ligne est inclus aussi dès Starter ; les statistiques le sont à partir de l’offre Pro.',
      },
    ],
    related: [
      { label: 'Comment relancer un devis sans réponse ?', to: '/blog/relancer-un-devis-sans-reponse' },
      { label: 'Le suivi de chantier du paysagiste', to: '/logiciel-gestion-chantier-paysagiste' },
      { label: 'Le logiciel de gestion pour paysagiste', to: '/logiciel-gestion-paysagiste' },
      { label: 'Tarifs et essai gratuit', to: '/tarifs' },
    ],
  },
  {
    path: '/application-paysagiste',
    eyebrow: 'Application pour paysagiste',
    h1: 'L’application de chantier du paysagiste.',
    intro:
      'Paysapro AI s’utilise là où vous travaillez : dans le jardin du client. Photos, mesures, prestations et devis se préparent depuis votre smartphone, sans attendre le soir pour tout ressaisir.',
    summary: [
      "Paysapro AI s’utilise dans le navigateur du téléphone, sur iPhone comme sur Android, sans installation.",
      "Sur le chantier : photos, mesures, surfaces calculées et prestations issues de votre catalogue.",
      "Le devis se prépare sur place et se retrouve ensuite sur ordinateur."
    ],
    visual: 'phone',
    sections: [
      {
        heading: 'Une application pour paysagiste conçue d’abord pour le téléphone',
        paragraphs: [
          'Un paysagiste travaille rarement derrière un bureau. L’interface a donc été pensée pour l’écran d’un téléphone : de gros boutons, peu de saisie, une lecture possible en extérieur.',
          'Il n’y a rien à installer depuis un magasin d’applications : Paysapro AI s’ouvre dans le navigateur de votre téléphone et peut être ajouté à l’écran d’accueil.',
        ],
      },
      {
        heading: 'Ce que vous faites sur place',
        list: [
          'Photographier le jardin, les accès et les zones à aménager.',
          'Noter les dimensions : longueur, largeur, linéaires.',
          'Obtenir les surfaces et les quantités calculées.',
          'Choisir les prestations dans votre catalogue.',
          'Montrer le devis au client et le lui faire signer.',
        ],
      },
      {
        heading: 'Le soir, il ne reste rien à recopier',
        paragraphs: [
          'Ce que vous avez saisi sur le chantier est déjà dans le devis. De retour au bureau, vous retrouvez les mêmes informations sur votre ordinateur pour relire, ajuster et envoyer.',
        ],
      },
      {
        heading: 'Vous gardez la main',
        paragraphs: [
          'L’assistant peut suggérer des prestations à partir des informations du chantier. Ces suggestions sont toujours à vérifier : les dimensions, les quantités, les prix et le devis final restent sous votre contrôle.',
        ],
      },
    ],
    faq: [
      {
        question: 'L’application fonctionne-t-elle sur iPhone et Android ?',
        answer: 'Oui. Elle s’utilise dans le navigateur du téléphone, sur iPhone comme sur Android, et peut être ajoutée à l’écran d’accueil.',
      },
      {
        question: 'Dois-je télécharger une application ?',
        answer: 'Non. Il suffit d’ouvrir l’adresse de l’application et de créer votre compte.',
      },
      {
        question: 'Puis-je importer des photos déjà prises ?',
        answer: 'Oui. Vous pouvez prendre une photo depuis l’application ou en importer depuis la galerie de votre téléphone.',
      },
    ],
    related: [
      { label: 'Les outils de calcul gratuits', to: '/outils' },
      { label: 'Le logiciel de gestion pour paysagiste', to: '/logiciel-gestion-paysagiste' },
      { label: 'Comment ça marche', to: '/comment-ca-marche' },
    ],
  },
  {
    path: '/modele-devis-paysagiste',
    eyebrow: 'Modèle de devis paysagiste',
    h1: 'Modèle de devis paysagiste : exemple commenté ligne par ligne',
    intro:
      'Voici à quoi ressemble un devis de paysagiste complet, et pourquoi chaque rubrique s’y trouve. Vous pouvez vous en inspirer pour votre propre modèle, ou le générer directement dans Paysapro AI avec vos prestations et vos prix.',
    summary: [
      "Un devis paysagiste comprend l’en-tête de l’entreprise, le client et le chantier, le détail des prestations, les totaux HT, TVA et TTC, l’acompte, les conditions et la signature.",
      "Chaque prestation indique une quantité, une unité (m², ml, m³, unité, heure) et un prix.",
      "Les travaux de jardinage et de maçonnerie paysagère doivent aussi préciser la gestion des déchets du chantier.",
      "Les quantités incertaines sont signalées comme estimées, à confirmer par un métré."
    ],
    visual: 'quote',
    sections: [
      {
        heading: '1. L’en-tête : qui s’engage, envers qui',
        paragraphs: [
          'En haut du devis figurent votre entreprise (nom, adresse, SIRET, coordonnées, logo), le numéro du devis et sa date. Juste en dessous : le client et l’adresse du chantier, qui peut être différente de son adresse de facturation.',
        ],
      },
      {
        heading: '2. Le détail des prestations du modèle de devis paysagiste',
        paragraphs: [
          'C’est le cœur du devis. Chaque ligne indique une désignation claire, une quantité, une unité et un montant. Dans l’exemple : préparation du terrain et gazon au m², terrasse au m², clôture au mètre linéaire, plantations à l’unité.',
          'Un devis détaillé rassure le client et vous protège : ce qui est écrit est ce qui sera réalisé.',
        ],
      },
      {
        heading: '3. Les quantités estimées',
        paragraphs: [
          'Quand une quantité ne peut pas être connue avec certitude avant de commencer — la longueur exacte d’une clôture en limite de propriété, par exemple — elle est signalée comme estimée, à confirmer par un métré avant travaux.',
        ],
      },
      {
        heading: '4. Les totaux, la TVA et l’acompte',
        paragraphs: [
          'Le devis présente le total HT, le taux et le montant de la TVA, puis le total TTC. L’acompte demandé à la signature et le solde à la fin du chantier sont indiqués clairement.',
          'Le taux de TVA applicable dépend de la nature des travaux et de votre régime : en cas de doute, vérifiez-le avec votre expert-comptable.',
        ],
      },
      {
        heading: '5. La gestion des déchets du chantier',
        paragraphs: ['Pour les travaux de jardinage et de maçonnerie paysagère, la réglementation issue de la loi AGEC demande que le devis précise :'],
        list: [
          'une estimation de la quantité de déchets générés par le chantier ;',
          'la manière dont ils seront gérés et enlevés (tri, broyage sur place, évacuation) ;',
          'le ou les points de collecte prévus : nom, adresse et type d’installation ;',
          'une estimation du coût de cette gestion.',
        ],
      },
      {
        heading: '6. Les conditions et la signature',
        paragraphs: [
          'Durée de validité du devis, période prévue pour les travaux, conditions de paiement : ces éléments évitent les malentendus. Le devis se termine par l’emplacement de signature du client, avec la mention « bon pour accord ».',
          'Selon votre statut et vos activités, d’autres mentions peuvent être exigées (assurance professionnelle, franchise de TVA…). Faites valider votre modèle par votre expert-comptable ou votre chambre de métiers.',
        ],
      },
      {
        heading: '7. Exemples de devis selon le chantier : création, jardinier, espaces verts',
        list: [
          'Exemple de devis de création de jardin : préparation du sol et engazonnement au m², bordures et clôture au mètre linéaire, terre végétale au m³, végétaux à l’unité, évacuation des déchets.',
          'Exemple de devis de jardinier : tonte, taille de haies et désherbage à l’heure ou au passage ; en services à la personne, les prestations éligibles sont distinguées et le numéro SAP figure sur le devis.',
          'Exemple de devis d’entretien d’espaces verts : chaque prestation multipliée par le nombre de passages de la saison, la période couverte et ce qui sera facturé en plus.',
          'Exemple de devis d’élagage ou d’abattage : nombre d’arbres et hauteur, évacuation ou broyage des branches, accès et sécurisation du chantier.',
        ],
      },
    ],
    faq: [
      {
        question: 'Puis-je utiliser cet exemple comme modèle ?',
        answer:
          'Vous pouvez vous en inspirer librement. Les montants affichés sont fictifs. Dans Paysapro AI, le même devis se génère automatiquement avec vos informations d’entreprise, vos prestations et vos prix.',
      },
      {
        question: 'Un devis paysagiste doit-il être signé ?',
        answer: 'La signature du client, précédée de la mention « bon pour accord », matérialise son acceptation. Paysapro AI permet au client de consulter le devis et de le signer en ligne.',
      },
      {
        question: 'Faut-il détailler la main-d’œuvre ?',
        answer: 'C’est recommandé : un devis qui distingue fournitures, main-d’œuvre et déplacements est plus clair pour le client et plus facile à défendre.',
      },
    ],
    related: [
      { label: 'Comment faire un devis paysagiste ?', to: '/blog/comment-faire-un-devis-paysagiste' },
      { label: 'Calculer une surface de terrasse', to: '/outils/calcul-surface' },
      { label: 'Comment présenter un devis professionnel ?', to: '/blog/presenter-un-devis-professionnel' },
      { label: 'Devis de contrat d’entretien d’espaces verts', to: '/logiciel-contrat-entretien-espaces-verts' },
      { label: 'Le logiciel de devis paysagiste', to: '/logiciel-devis-paysagiste' },
    ],
  },
  {
    path: '/logiciel-paysagiste-services-a-la-personne',
    eyebrow: 'Services à la personne (SAP)',
    h1: 'Logiciel pour paysagiste en services à la personne (SAP)',
    intro:
      'Vous êtes déclaré en SAP pour l’entretien de jardins ? Paysapro AI, logiciel pour paysagiste en services à la personne, ajoute les informations SAP sur vos devis et génère lui-même, en PDF, l’attestation fiscale annuelle de chaque client.',
    summary: [
      "Paysapro AI propose un mode SAP pour les entreprises déclarées en services à la personne.",
      "Vous marquez vos prestations éligibles ; le devis reprend votre numéro SAP et distingue les montants concernés.",
      "L’application génère elle-même le PDF de l’attestation fiscale annuelle de chaque client, à partir des règlements enregistrés.",
      "Elle signale les informations manquantes au lieu de les inventer."
    ],
    visual: 'sap',
    sections: [
      {
        heading: 'Un mode services à la personne dans votre logiciel de paysagiste',
        paragraphs: [
          'Le mode SAP est une option. Vous l’activez dans les réglages de votre entreprise, puis vous renseignez votre numéro de déclaration SAP, sa date d’enregistrement et l’activité déclarée.',
          'Il est sans effet sur vos devis habituels : si vous ne l’activez pas, ou si un devis ne contient aucune prestation SAP, aucune mention n’apparaît.',
        ],
      },
      {
        heading: 'Vos prestations éligibles, marquées par vous',
        paragraphs: [
          'Dans votre catalogue, vous cochez les prestations qui relèvent de votre déclaration : tonte, taille de haies, désherbage, entretien des massifs… Paysapro AI ne déduit rien à votre place : une prestation est traitée comme SAP uniquement si vous l’avez indiquée.',
        ],
      },
      {
        heading: 'Des devis qui distinguent le SAP du reste',
        list: [
          'Les lignes SAP sont repérées sur le devis.',
          'Votre numéro de déclaration et sa date d’enregistrement sont repris.',
          'Le total des prestations SAP est indiqué à part, en HT et en TTC.',
          'Un même devis peut mêler prestations SAP et travaux hors SAP.',
        ],
      },
      {
        heading: 'L’attestation fiscale annuelle, en PDF',
        paragraphs: [
          'En début d’année, vos clients attendent leur attestation pour déclarer leurs dépenses. Depuis la fiche du client, vous choisissez l’année et Paysapro AI génère le PDF : prestations SAP réalisées, dates d’intervention et montants réellement réglés.',
          'Avant de générer, l’application vérifie que tout est là : client, entreprise, numéro SAP, prestations, interventions, règlements. S’il manque une information, elle vous la signale au lieu de l’inventer.',
        ],
      },
      {
        heading: 'Des montants que vous pouvez justifier',
        paragraphs: [
          'L’attestation ne reprend que les règlements enregistrés dans l’année, avec leur mode de paiement. Quand un devis mêle SAP et hors SAP, les règlements sont répartis au prorata des prestations SAP, et l’application vous invite à vérifier ce montant.',
          'Paysapro AI ne remplace ni votre déclaration SAP, ni votre expert-comptable : vous restez responsable des informations portées sur vos documents. L’application ne gère pas l’avance immédiate de crédit d’impôt.',
        ],
      },
      {
        heading: 'Crédit d’impôt jardinage : ce que votre client récupère',
        paragraphs: [
          'C’est l’argument commercial du SAP : votre client particulier bénéficie d’un crédit d’impôt égal à 50 % des sommes versées pour les petits travaux de jardinage, dans la limite de 5 000 € de dépenses par an et par foyer, soit 2 500 € de crédit d’impôt au maximum.',
          'Sur le devis, le total des prestations SAP indiqué à part permet à votre client de voir ce qui ouvre droit au crédit d’impôt. Les travaux de création (plantation d’un nouveau jardin, terrasse, clôture) n’y ouvrent pas droit : ils restent hors SAP, sur le même devis si besoin. Les plafonds peuvent évoluer : vérifiez-les chaque année sur impots.gouv.fr.',
        ],
      },
      {
        heading: 'Et l’avance immédiate du crédit d’impôt ?',
        paragraphs: [
          'Avec l’avance immédiate, service proposé par l’Urssaf, votre client ne paie que sa part, après déduction du crédit d’impôt, au lieu d’avancer la totalité et d’attendre le remboursement l’année suivante. Pour la proposer, l’entreprise s’inscrit auprès de l’Urssaf et déclare chaque prestation, que le client valide en ligne.',
          'Paysapro AI ne gère pas l’avance immédiate : si vos clients l’utilisent, vous la déclarez sur l’espace Urssaf ou par l’outil d’un intermédiaire habilité, et vous continuez à faire vos devis et vos attestations dans Paysapro AI. Si l’avance immédiate est au cœur de votre activité, vérifiez ce point dans votre choix de logiciel : notre comparatif indique quels logiciels l’annoncent.',
        ],
      },
    ],
    faq: [
      {
        question: 'Faut-il être déclaré en services à la personne pour utiliser ce mode ?',
        answer: 'Oui. Le mode SAP s’adresse aux entreprises qui disposent d’une déclaration SAP. Paysapro AI n’effectue pas cette déclaration : il reprend votre numéro sur vos documents.',
      },
      {
        question: 'Paysapro AI génère-t-il lui-même le PDF de l’attestation fiscale ?',
        answer: 'Oui. Depuis la fiche du client, vous choisissez l’année : l’application contrôle les informations puis génère le PDF de l’attestation à partir des prestations SAP et des règlements enregistrés.',
      },
      {
        question: 'Que se passe-t-il s’il manque une information ?',
        answer: 'L’attestation n’est pas générée tant que les points signalés ne sont pas complétés. Aucune donnée n’est inventée.',
      },
      {
        question: 'Un devis peut-il contenir des prestations SAP et non SAP ?',
        answer: 'Oui. Les prestations SAP sont distinguées sur le devis, et les règlements sont répartis au prorata pour l’attestation.',
      },
      {
        question: 'Le mode SAP est-il payant ?',
        answer: 'Il est inclus dans les offres Pro et Business, et pendant les 15 jours d’essai gratuit.',
      },
      {
        question: 'Paysapro AI gère-t-il l’avance immédiate de crédit d’impôt ?',
        answer:
          'Non. Paysapro AI prépare les devis SAP et génère l’attestation fiscale annuelle, mais ne déclare pas les prestations à l’Urssaf pour l’avance immédiate. Si vos clients l’utilisent, la déclaration se fait sur l’espace Urssaf ou par un intermédiaire habilité.',
      },
      {
        question: 'Quel crédit d’impôt pour l’entretien du jardin ?',
        answer:
          'Le crédit d’impôt est de 50 % des sommes versées pour les petits travaux de jardinage, dans la limite de 5 000 € de dépenses par an et par foyer, soit 2 500 € au maximum. Les plafonds peuvent évoluer : vérifiez-les chaque année sur impots.gouv.fr.',
      },
    ],
    related: [
      { label: 'Attestation fiscale SAP jardinage : le guide du paysagiste', to: '/blog/attestation-fiscale-sap-jardinage' },
      { label: 'Logiciel pour les contrats d’entretien d’espaces verts', to: '/logiciel-contrat-entretien-espaces-verts' },
      { label: 'Contrat d’entretien de jardin : que prévoir ?', to: '/blog/contrat-entretien-jardin' },
      { label: 'Gestion des clients (CRM paysagiste)', to: '/crm-paysagiste' },
      { label: 'Le logiciel de devis paysagiste', to: '/logiciel-devis-paysagiste' },
    ],
  },
  {
    path: '/quest-ce-que-paysapro-ai',
    eyebrow: 'Présentation',
    h1: 'Qu’est-ce que Paysapro AI ?',
    intro:
      'Paysapro AI est un logiciel de devis et de gestion de chantiers pour les paysagistes. Il permet de passer de la visite du chantier à un devis professionnel signé par le client, depuis un smartphone.',
    summary: [
      'Paysapro AI est un logiciel de devis en ligne pour les paysagistes et les entreprises d’aménagement extérieur.',
      'Il sert à photographier le chantier, mesurer, chiffrer avec ses propres prix, générer le devis et le faire signer en ligne.',
      'Il propose aussi un mode services à la personne qui génère l’attestation fiscale annuelle en PDF.',
      'Il fonctionne sur smartphone, tablette et ordinateur, sans installation.',
      'L’essai est gratuit pendant 15 jours ; les offres commencent ensuite à 19 € HT par mois, sans engagement.',
    ],
    visual: 'phone',
    sections: [
      {
        heading: 'Ce que fait Paysapro AI',
        list: [
          'Fiches clients et dossiers de chantier.',
          'Photos du chantier, rangées avec le bon client.',
          'Mesures et calcul des surfaces, linéaires et volumes.',
          'Catalogue de prestations avec vos unités, prix de vente et coûts.',
          'Devis professionnels en PDF, à vos couleurs, et modèles de devis.',
          'Lien client : consultation et signature du devis en ligne.',
          'Planning des chantiers, statistiques, suivi de la marge.',
          'Mode services à la personne avec attestation fiscale annuelle.',
          'Travail en équipe, avec plusieurs utilisateurs et des rôles.',
          'Un assistant qui suggère des prestations, toujours à valider.',
        ],
      },
      {
        heading: 'À qui s’adresse Paysapro AI ?',
        paragraphs: [
          'Aux paysagistes indépendants et aux entreprises du paysage de 1 à 20 personnes : création de jardins, aménagement extérieur, entretien d’espaces verts, terrasses, clôtures, plantations, engazonnement et aménagements minéraux.',
        ],
      },
      {
        heading: 'Comment fonctionne Paysapro AI ?',
        list: [
          'Créez le client et le chantier.',
          'Prenez les photos et saisissez les dimensions.',
          'Ajoutez les prestations depuis votre catalogue : les quantités sont reprises des mesures.',
          'Vérifiez l’aperçu du devis puis envoyez-le.',
          'Le client consulte le devis et le signe en ligne ; vous suivez son statut.',
        ],
      },
      {
        heading: 'Ce que Paysapro AI ne fait pas',
        paragraphs: [
          'Paysapro AI est centré sur le chantier, le devis et la facture : il ne tient pas votre comptabilité. Il ne gère pas l’avance immédiate de crédit d’impôt des services à la personne. Et son assistant ne fixe pas les prix à votre place : les quantités, les prix et le devis final restent sous votre contrôle.',
        ],
      },
      {
        heading: 'Combien coûte Paysapro AI ?',
        paragraphs: [
          'L’essai est gratuit pendant 15 jours, avec toutes les fonctionnalités et sans carte bancaire. Ensuite, trois offres sans engagement (Starter, Pro et Business, au mois ou à l’année) ; les utilisateurs seront informés avant toute évolution payante. Le détail est sur la page Tarifs.',
        ],
      },
    ],
    faq: [
      {
        question: 'Paysapro AI est-il un logiciel ou une application ?',
        answer: 'Les deux : c’est un logiciel en ligne qui s’utilise dans le navigateur, sur ordinateur comme sur téléphone, et qui peut être ajouté à l’écran d’accueil du téléphone comme une application.',
      },
      {
        question: 'Qui édite Paysapro AI ?',
        answer: 'Paysapro AI est développé avec les retours de professionnels du paysage et du bâtiment qui l’utilisent. Les informations sur l’éditeur figurent dans les mentions légales.',
      },
      {
        question: 'Où sont stockées les données ?',
        answer: 'Les données de votre compte sont enregistrées dans une base de données en ligne, accessible uniquement aux membres de votre entreprise.',
      },
    ],
    related: [
      { label: 'Toutes les fonctionnalités', to: '/fonctionnalites' },
      { label: 'Tarifs', to: '/tarifs' },
      { label: 'Comment choisir un logiciel de devis paysagiste ?', to: '/blog/choisir-logiciel-devis-paysagiste' },
      { label: 'Alternative à Extrabat Paysage', to: '/alternative-extrabat-paysage' },
    ],
  },
  {
    // Comparatif : uniquement des informations publiées par les éditeurs, datées et sourcées ; aucun avis
    // client repris, aucun dénigrement (publicité comparative, art. L122-1 du Code de la consommation).
    path: '/comparatif-logiciel-devis-paysagiste',
    eyebrow: 'Comparatif 2026',
    h1: 'Logiciel de devis pour paysagiste : le comparatif 2026',
    intro: 'Six logiciels de devis et de facturation utilisés par les paysagistes, comparés sur ce qui compte au quotidien : spécialisation paysage, usage sur le chantier, signature en ligne, services à la personne et prix publics. Comparatif rédigé par l’éditeur de Paysapro AI, à partir des informations publiées par chaque éditeur et vérifiées le 30 octobre 2026.',
    summary: [
      'Trois logiciels sont pensés pour le paysage : Paysapro AI, Robbin et Extrabat Paysage. Obat et Tolteck visent les artisans du bâtiment, Henrri la facturation de toutes les petites entreprises.',
      'Paysapro AI se distingue par le devis fait sur le chantier : photos, mesures au m² et au mètre linéaire qui calculent les quantités, puis signature du client en ligne.',
      'Robbin est un logiciel de devis et facturation en ligne pour jardiniers paysagistes, avec attestation SAP et avance immédiate ; Extrabat Paysage est une suite de gestion plus large (CRM, interventions, contrats d’entretien).',
      'Prix publics d’entrée : de la version gratuite d’Henrri à 49 € HT par mois pour Extrabat Paysage ; Paysapro AI commence à 19 € HT par mois, avec 15 jours d’essai gratuit.',
      'Le meilleur choix dépend de votre activité : taille de l’équipe, part d’entretien et de services à la personne, besoin d’une gestion complète ou d’un outil de devis rapide.',
    ],
    visual: 'quote',
    sections: [
      {
        heading: 'Comment nous avons fait ce comparatif des logiciels de devis paysagiste',
        paragraphs: [
          'Nous sommes l’éditeur de Paysapro AI : ce comparatif n’est donc pas neutre, et nous le disons. Pour qu’il reste utile, il ne s’appuie que sur des éléments vérifiables publiés par chaque éditeur sur son site (fonctionnalités annoncées, prix publics, durée d’essai), relevés le 30 octobre 2026. Les prix sont hors taxes ; ils peuvent évoluer et des promotions ponctuelles peuvent s’appliquer : vérifiez-les sur le site de chaque éditeur avant de choisir.',
          'Une information est inexacte ou a changé ? Écrivez-nous depuis la page Contact : nous la corrigeons rapidement.',
        ],
      },
      {
        heading: 'Paysapro AI',
        paragraphs: ['Logiciel de devis en ligne pour paysagistes et artisans du bâtiment, conçu pour être utilisé sur le chantier depuis un téléphone.'],
        list: [
          'Points forts : photos et mesures du chantier (surfaces, longueurs, volumes) qui calculent les quantités du devis ; catalogue de prix avec coût et marge ; devis en ligne que le client signe sur son téléphone ; factures d’acompte et de solde au format Factur-X ; mode services à la personne avec attestation fiscale annuelle.',
          'Pour qui : paysagistes seuls ou petites équipes qui veulent faire leurs devis plus vite, sur place.',
          'Prix publics : Starter 19 €, Pro 39 €, Business 69 € HT par mois, 25 % de moins à l’année ; essai gratuit de 15 jours sans carte bancaire. Le mode SAP est inclus dans toutes les offres, dès Starter.',
        ],
      },
      {
        heading: 'Robbin',
        paragraphs: ['Logiciel de devis et facturation 100 % en ligne pour jardiniers paysagistes, édité par ISAGRI.'],
        list: [
          'Points forts annoncés : bibliothèque d’ouvrages, devis avec signature électronique, factures, dossiers clients, planning de l’équipe, marges et temps de chantier, attestation de services à la personne et avance immédiate, attestation de TVA, contrats d’entretien.',
          'Pour qui : jardiniers paysagistes, notamment ceux qui ont une activité importante en services à la personne.',
          'Prix publics : Essentiel 19 € HT par mois (15 € à l’année), Pro 49 € HT par mois (39 € à l’année) ; essai gratuit de 14 jours sans carte bancaire.',
        ],
      },
      {
        heading: 'Extrabat Paysage',
        paragraphs: ['Suite de gestion en ligne d’Extrabat déclinée pour les paysagistes, avec des applications pour les équipes de terrain.'],
        list: [
          'Points forts annoncés : CRM, devis et factures, signature électronique, planning et charge de travail, rapports d’intervention avec photos sur mobile, y compris hors connexion, suivi des contrats d’entretien, commandes fournisseurs, compatibilité avec les services à la personne.',
          'Pour qui : entreprises du paysage structurées, avec plusieurs équipes et une part importante d’entretien.',
          'Prix publics : à partir de 49 € HT par mois, sans engagement de durée ; démonstration sur demande.',
        ],
      },
      {
        heading: 'Obat',
        paragraphs: ['Logiciel de devis et facturation pour les artisans et entreprises du bâtiment.'],
        list: [
          'Points forts annoncés : devis et factures illimités, modèles de devis et bibliothèque d’ouvrages chiffrés, signature électronique, facture électronique, applications iOS et Android, agenda et planning dans les offres supérieures.',
          'Pour qui : artisans du bâtiment ; le paysage n’est pas présenté comme un métier ciblé.',
          'Prix publics : de 32 € HT par mois pour une micro-entreprise non assujettie à la TVA, et 49 € HT par mois pour un artisan assujetti (moins cher à l’année) ; essai gratuit de 14 jours.',
        ],
      },
      {
        heading: 'Tolteck',
        paragraphs: ['Logiciel de devis et factures pour le bâtiment, utilisable sur ordinateur, tablette et téléphone.'],
        list: [
          'Points forts annoncés : devis et factures personnalisés, bibliothèque d’ouvrages, suivi des documents, fonctionnement même sans connexion internet, accompagnement à la prise en main.',
          'Pour qui : artisans du bâtiment qui veulent un outil de devis simple ; le paysage n’est pas présenté comme un métier ciblé.',
          'Prix publics : 25 € HT par mois, ou 19 € HT par mois à l’année ; un mois d’essai gratuit.',
        ],
      },
      {
        heading: 'Henrri',
        paragraphs: ['Logiciel de facturation en ligne généraliste, pour les petites entreprises de tous secteurs.'],
        list: [
          'Points forts annoncés : devis et factures illimités dans la version gratuite, facture électronique, validation des devis en ligne ; options payantes pour la signature, le multi-utilisateur et les relances automatiques.',
          'Pour qui : entreprises qui cherchent avant tout une facturation simple et peu coûteuse, sans fonctions propres au paysage.',
          'Prix publics : version gratuite, puis offres payantes Expert, Smart et VIP.',
        ],
      },
      {
        heading: 'Quel logiciel choisir ?',
        list: [
          'Vous faites vos devis sur le chantier et voulez les envoyer le jour même : un outil pensé pour le téléphone, avec photos, mesures et signature en ligne, comme Paysapro AI.',
          'Votre activité repose surtout sur les services à la personne : vérifiez l’attestation fiscale et l’avance immédiate, proposées par Robbin et Extrabat Paysage, l’attestation par Paysapro AI.',
          'Vous dirigez plusieurs équipes et beaucoup de contrats d’entretien : une suite de gestion complète comme Extrabat Paysage.',
          'Vous faites aussi beaucoup de maçonnerie ou de rénovation : Obat ou Tolteck couvrent le bâtiment, Paysapro AI propose aussi un mode bâtiment.',
          'Vous voulez seulement facturer au moindre coût : Henrri et sa version gratuite.',
        ],
        paragraphs: [
          'Dans tous les cas, profitez des essais gratuits : refaites un vrai devis récent avec chaque logiciel et comparez le temps passé et le résultat envoyé au client.',
        ],
      },
    ],
    faq: [
      {
        question: 'Quel est le meilleur logiciel de devis pour paysagiste ?',
        answer: 'Il n’existe pas de meilleur logiciel pour tous : un paysagiste seul qui chiffre sur le chantier, une entreprise centrée sur les services à la personne et une entreprise avec plusieurs équipes d’entretien n’ont pas les mêmes besoins. Comparez la spécialisation paysage, l’usage sur téléphone, la signature en ligne, la gestion des services à la personne et le prix, puis testez sur un vrai devis pendant l’essai gratuit.',
      },
      {
        question: 'Existe-t-il un logiciel de devis paysagiste gratuit ?',
        answer: 'Henrri propose une version gratuite de facturation, sans fonctions propres au paysage. Les logiciels spécialisés comme Paysapro AI ou Robbin sont payants mais proposent un essai gratuit, de 15 jours pour Paysapro AI et de 14 jours pour Robbin, sans carte bancaire.',
      },
      {
        question: 'Ce comparatif est-il indépendant ?',
        answer: 'Non : il est rédigé par l’éditeur de Paysapro AI. Il se limite aux informations publiées par chaque éditeur, vérifiées le 30 octobre 2026, et toute erreur signalée est corrigée.',
      },
      {
        question: 'Quel logiciel gère l’attestation fiscale des services à la personne ?',
        answer: 'Parmi les logiciels comparés, Paysapro AI, Robbin et Extrabat Paysage annoncent la gestion des services à la personne. Paysapro AI génère l’attestation fiscale annuelle de chaque client à partir des paiements enregistrés ; Robbin et Extrabat Paysage annoncent aussi l’avance immédiate.',
      },
    ],
    related: [
      { label: 'Comment choisir un logiciel de devis paysagiste ?', to: '/blog/choisir-logiciel-devis-paysagiste' },
      { label: 'Alternative à Extrabat Paysage', to: '/alternative-extrabat-paysage' },
      { label: 'Le logiciel de devis paysagiste Paysapro AI', to: '/logiciel-devis-paysagiste' },
      { label: 'Tarifs et essai gratuit', to: '/tarifs' },
    ],
  },
  {
    path: '/logiciel-contrat-entretien-espaces-verts',
    eyebrow: 'Contrats d’entretien de jardins et d’espaces verts',
    h1: 'Logiciel pour vos contrats d’entretien d’espaces verts',
    intro:
      'Tonte, taille de haies, désherbage, ramassage des feuilles : un contrat d’entretien se chiffre au passage et sur une saison. Paysapro AI vous aide à en faire un devis clair, à le faire signer en ligne, à suivre les règlements et, si vous êtes déclaré en services à la personne, à remettre l’attestation fiscale de vos clients.',
    summary: [
      'Paysapro AI sert à chiffrer un contrat d’entretien de jardin ou d’espaces verts : chaque prestation avec son unité, sa quantité et son nombre de passages sur la période.',
      'Le client consulte le devis du contrat en ligne et le signe ; il devient un chantier suivi dans l’application, avec ses notes, ses photos et ses règlements.',
      'En services à la personne, les prestations éligibles sont repérées sur le devis et l’attestation fiscale annuelle est générée en PDF à partir des règlements enregistrés.',
      'Paysapro AI ne crée pas de factures périodiques automatiques et ne planifie pas les passages à votre place : c’est un outil de devis et de suivi simple, pour les petites entreprises du paysage.',
    ],
    visual: 'catalog',
    sections: [
      {
        heading: 'Chiffrer un contrat d’entretien de jardin sans rien oublier',
        paragraphs: [
          'Un contrat d’entretien se perd rarement sur le prix d’une tonte, mais souvent sur ce qui n’a pas été écrit : la fréquence, la période, l’évacuation des déchets verts, les passages supplémentaires après un orage. Le devis est l’endroit où tout cela se fixe.',
          'Dans Paysapro AI, vous enregistrez une fois vos prestations d’entretien dans votre catalogue, avec leur unité (m², ml, heure, unité ou forfait) et votre prix. Pour un contrat, il suffit ensuite d’indiquer la quantité et le nombre de passages prévus sur la saison.',
        ],
      },
      {
        heading: 'Les prestations d’un contrat d’entretien d’espaces verts',
        list: [
          'Tonte de la pelouse, au m² ou au forfait par passage, avec le nombre de passages de la saison.',
          'Taille des haies au mètre linéaire, une à deux fois par an selon les essences.',
          'Désherbage des massifs et des allées, entretien des plantations.',
          'Ramassage des feuilles et évacuation des déchets verts, à chiffrer à part.',
          'Interventions ponctuelles hors contrat, facturées en plus : à prévoir dans les conditions du devis.',
        ],
      },
      {
        heading: 'Un contrat signé, puis suivi sur toute la saison',
        paragraphs: [
          'Le devis du contrat s’envoie par lien : votre client le lit sur son téléphone et le signe en ligne. Il devient alors un chantier, que vous retrouvez dans le planning et qui garde ses notes internes, ses photos et l’historique des échanges.',
          'Les règlements reçus s’enregistrent au fil de la saison : vous voyez ce qui a été payé et ce qui reste dû. Les factures partent du devis signé : une facture d’acompte au pourcentage de votre choix, puis la facture de solde, qui déduit les acomptes.',
        ],
      },
      {
        heading: 'Contrat d’entretien et services à la personne',
        paragraphs: [
          'Pour un particulier, l’entretien courant du jardin peut relever des services à la personne si votre entreprise est déclarée : votre client bénéficie alors d’un crédit d’impôt sur les sommes versées. Dans Paysapro AI, vous cochez les prestations éligibles ; le devis reprend votre numéro SAP et distingue les montants concernés.',
          'En début d’année, l’attestation fiscale de chaque client est générée en PDF, à partir des règlements réellement enregistrés. Les travaux de création, eux, ne sont pas des services à la personne : ils restent hors SAP sur le même devis.',
        ],
      },
      {
        heading: 'Ce que Paysapro AI ne fait pas (encore)',
        list: [
          'Il ne génère pas de facture automatiquement à chaque mois ou à chaque passage.',
          'Il ne planifie pas les tournées et ne répartit pas les passages entre vos équipes.',
          'Il ne gère pas la reconduction tacite du contrat : vous refaites un devis pour la saison suivante, en dupliquant celui de l’année.',
          'Il ne gère pas l’avance immédiate du crédit d’impôt.',
        ],
        paragraphs: [
          'Si votre activité repose sur des dizaines de contrats et plusieurs équipes, une suite de gestion plus complète peut mieux vous convenir : notre comparatif des logiciels pour paysagistes vous aide à choisir.',
        ],
      },
    ],
    faq: [
      {
        question: 'Comment chiffrer un contrat d’entretien de jardin ?',
        answer:
          'Listez chaque prestation avec son unité et sa quantité (surface de pelouse, longueur de haie, temps de désherbage), multipliez par le nombre de passages prévus sur la période, puis ajoutez l’évacuation des déchets verts et les déplacements. Notre calculateur de marge vous aide à vérifier que le prix couvre vos coûts.',
      },
      {
        question: 'Paysapro AI facture-t-il automatiquement chaque mois ?',
        answer:
          'Non. Les factures partent du devis signé : une facture d’acompte au pourcentage de votre choix, puis la facture de solde. Les règlements intermédiaires s’enregistrent sur le chantier pour suivre ce qui reste dû.',
      },
      {
        question: 'Un contrat d’entretien peut-il mêler SAP et travaux hors SAP ?',
        answer:
          'Oui. Les prestations éligibles sont repérées sur le devis et leur total est indiqué à part ; les règlements sont répartis au prorata pour l’attestation fiscale.',
      },
      {
        question: 'Le mode services à la personne est-il inclus ?',
        answer: 'Il est inclus dans les offres Pro et Business, comme le planning des chantiers, et pendant les 15 jours d’essai gratuit.',
      },
    ],
    related: [
      { label: 'Contrat d’entretien de jardin : que prévoir ?', to: '/blog/contrat-entretien-jardin' },
      { label: 'Logiciel paysagiste et services à la personne', to: '/logiciel-paysagiste-services-a-la-personne' },
      { label: 'Gestion des clients (CRM paysagiste)', to: '/crm-paysagiste' },
      { label: 'Calculer la marge d’un chantier (outil gratuit)', to: '/outils/calcul-marge' },
      { label: 'Comparatif des logiciels pour paysagistes', to: '/comparatif-logiciel-devis-paysagiste' },
    ],
  },
  {
    path: '/alternative-extrabat-paysage',
    eyebrow: 'Alternative à Extrabat Paysage',
    h1: 'Une alternative à Extrabat Paysage pour les petites entreprises du paysage',
    intro:
      'Extrabat Paysage est une suite de gestion complète, pensée pour les entreprises du paysage structurées. Si vous cherchez surtout à faire vos devis sur le chantier et à les faire signer vite, Paysapro AI est une alternative plus simple. Voici les différences, y compris là où Extrabat va plus loin. Comparaison rédigée par l’éditeur de Paysapro AI, à partir des informations publiques relevées le 30 octobre 2026.',
    summary: [
      'Extrabat Paysage est une suite de gestion : CRM, devis et factures, planning, rapports d’intervention hors connexion, contrats d’entretien, commandes fournisseurs et services à la personne.',
      'Paysapro AI est centré sur le devis fait sur le chantier : photos, mesures qui calculent les surfaces et les linéaires, catalogue de prix, signature en ligne, puis factures au format Factur-X.',
      'Prix publics d’entrée : à partir de 49 € HT par mois pour Extrabat Paysage, 19 € HT par mois pour Paysapro AI, avec 15 jours d’essai gratuit sans carte bancaire.',
      'Extrabat convient mieux aux entreprises de plusieurs équipes avec beaucoup de contrats d’entretien ; Paysapro AI aux indépendants et petites équipes qui veulent un outil rapide à prendre en main.',
    ],
    visual: 'phone',
    sections: [
      {
        heading: 'Pourquoi chercher une alternative à Extrabat ?',
        paragraphs: [
          'Une suite de gestion complète a un prix et demande du temps de mise en place : paramétrage, formation, habitudes à changer. Pour une entreprise de paysage d’une à cinq personnes, l’essentiel se joue souvent ailleurs : envoyer le devis le jour de la visite, avant le concurrent, et le faire signer sans relances interminables.',
          'C’est la question à vous poser avant de comparer les fonctions : avez-vous besoin de tout gérer dans un seul logiciel, ou d’abord de gagner du temps sur vos devis ?',
        ],
      },
      {
        heading: 'Extrabat Paysage et Paysapro AI : les différences',
        list: [
          'Devis sur le chantier : dans Paysapro AI, vous photographiez le jardin et saisissez vos dimensions sur le téléphone ; surfaces, linéaires et volumes sont calculés et repris dans le devis.',
          'Signature : les deux logiciels annoncent la signature électronique du devis.',
          'Planning et équipes : Extrabat Paysage annonce un planning avec la charge de travail des équipes et des rapports d’intervention, y compris hors connexion ; Paysapro AI propose un planning simple des chantiers, à partir de l’offre Pro.',
          'Contrats d’entretien : Extrabat Paysage annonce le suivi des contrats d’entretien ; Paysapro AI permet de chiffrer et de suivre un contrat, sans facturation périodique automatique.',
          'Services à la personne : les deux gèrent le SAP ; Paysapro AI génère l’attestation fiscale annuelle en PDF, mais ne gère pas l’avance immédiate.',
          'Facture électronique : Paysapro AI produit déjà chaque facture au format Factur-X (profil EN 16931).',
          'Commandes fournisseurs : annoncées par Extrabat Paysage ; absentes de Paysapro AI.',
        ],
      },
      {
        heading: 'Les prix publics',
        paragraphs: [
          'Extrabat Paysage annonce un abonnement à partir de 49 € HT par mois, sans engagement de durée, avec une démonstration sur demande. Paysapro AI commence à 19 € HT par mois (Starter), puis 39 € (Pro) et 69 € (Business), sans engagement, après 15 jours d’essai gratuit sans carte bancaire.',
          'Les prix peuvent évoluer : vérifiez-les sur le site de chaque éditeur avant de choisir.',
        ],
      },
      {
        heading: 'Quand Extrabat Paysage reste le meilleur choix',
        list: [
          'Vous dirigez plusieurs équipes et devez répartir leur charge de travail chaque semaine.',
          'Une grande partie de votre chiffre d’affaires vient de contrats d’entretien récurrents.',
          'Vos clients en services à la personne utilisent l’avance immédiate du crédit d’impôt.',
          'Vous voulez gérer vos commandes fournisseurs dans le même outil.',
        ],
      },
      {
        heading: 'Quand Paysapro AI est une meilleure alternative',
        list: [
          'Vous êtes indépendant ou travaillez en petite équipe, et c’est vous qui faites les devis.',
          'Vous voulez chiffrer sur place, à partir des photos et des mesures, et envoyer le devis le jour même.',
          'Vous cherchez un outil prêt en une soirée, sans formation.',
          'Vous voulez des factures déjà au format électronique Factur-X pour la réforme de 2027.',
        ],
        paragraphs: [
          'Le plus simple reste d’essayer : refaites un de vos derniers devis avec Paysapro AI pendant l’essai gratuit, et comparez le temps passé et le résultat envoyé au client.',
        ],
      },
    ],
    faq: [
      {
        question: 'Paysapro AI est-il moins cher qu’Extrabat Paysage ?',
        answer:
          'Sur les prix publics d’entrée relevés le 30 octobre 2026 : Paysapro AI commence à 19 € HT par mois, Extrabat Paysage à 49 € HT par mois. Les deux logiciels n’ont pas le même périmètre : comparez à fonctions égales.',
      },
      {
        question: 'Puis-je importer mes clients depuis un autre logiciel ?',
        answer:
          'Vous pouvez créer vos fiches clients au fil des nouveaux devis. Pour une reprise de nombreuses fiches, contactez-nous : nous vous dirons ce qui est possible selon le format de votre export.',
      },
      {
        question: 'Paysapro AI gère-t-il l’avance immédiate du crédit d’impôt ?',
        answer:
          'Non. Paysapro AI gère le mode services à la personne sur les devis et génère l’attestation fiscale annuelle, mais pas l’avance immédiate. Si vos clients l’utilisent, c’est un critère important dans votre choix.',
      },
      {
        question: 'Ce comparatif est-il neutre ?',
        answer:
          'Non : il est rédigé par l’éditeur de Paysapro AI, et nous le disons. Il ne repose que sur les informations publiées par Extrabat sur son site, relevées le 30 octobre 2026, et indique les cas où Extrabat Paysage est le meilleur choix.',
      },
    ],
    related: [
      { label: 'Comparatif 2026 des logiciels de devis pour paysagistes', to: '/comparatif-logiciel-devis-paysagiste' },
      { label: 'Comment choisir un logiciel de devis paysagiste ?', to: '/blog/choisir-logiciel-devis-paysagiste' },
      { label: 'Logiciel pour les contrats d’entretien', to: '/logiciel-contrat-entretien-espaces-verts' },
      { label: 'Tarifs et essai gratuit', to: '/tarifs' },
    ],
  },
  {
    path: '/facture-electronique-paysagiste',
    eyebrow: 'Facture électronique pour paysagistes',
    h1: 'Facture électronique : ce qui change pour les paysagistes en 2027',
    intro:
      'Particuliers, entreprises, syndics, mairies : un paysagiste facture des clients très différents, et la réforme de la facture électronique ne les traite pas de la même façon. Voici ce qui change pour chacun au 1er septembre 2027, et comment Paysapro AI vous y prépare : vos factures sont déjà au format Factur-X.',
    summary: [
      'À partir du 1er septembre 2027, les paysagistes en TPE ou micro-entreprise devront émettre leurs factures à leurs clients professionnels au format électronique, via une plateforme agréée.',
      'Pour les clients particuliers, la facture reste un PDF classique ; ce sont ses données, et celles des paiements reçus pour les prestations de services, qui doivent être transmises à l’administration (e-reporting).',
      'Pour les mairies et les collectivités, la facture électronique est déjà obligatoire depuis 2020, sur le portail Chorus Pro.',
      'Paysapro AI produit déjà chaque facture, facture d’acompte et avoir au format Factur-X (profil EN 16931) ; le raccordement à une plateforme agréée est en préparation pour septembre 2027.',
    ],
    visual: 'quote',
    sections: [
      {
        heading: 'Paysagiste : quels clients sont concernés par la facture électronique ?',
        list: [
          'Clients professionnels (entreprises, commerces, gestionnaires d’immeubles assujettis à la TVA) : facture électronique obligatoire, transmise par une plateforme agréée.',
          'Clients particuliers : facture PDF ou papier comme aujourd’hui ; les données de l’opération sont transmises à l’administration par e-reporting.',
          'Mairies, collectivités et établissements publics : facture électronique déjà obligatoire, déposée sur Chorus Pro.',
          'Clients étrangers : e-reporting des données de l’opération.',
        ],
        paragraphs: [
          'Un doute sur la situation d’un client, par exemple une copropriété ou une association ? Vérifiez avec votre expert-comptable : c’est sa qualité d’assujetti à la TVA qui compte, pas la nature des travaux.',
        ],
      },
      {
        heading: 'Le calendrier pour une entreprise du paysage',
        list: [
          'Depuis le 1er septembre 2026 : toutes les entreprises, y compris les micro-entreprises, doivent pouvoir recevoir des factures électroniques, par exemple celles de leurs fournisseurs de végétaux ou de matériaux.',
          '1er septembre 2027 : les PME, TPE et micro-entreprises doivent émettre leurs factures électroniques et transmettre leurs données (e-reporting).',
          'D’ici là : choisir sa plateforme agréée et vérifier que son logiciel de facturation produit un format accepté.',
        ],
      },
      {
        heading: 'Vos factures de paysagiste déjà au format Factur-X',
        paragraphs: [
          'Dans Paysapro AI, chaque facture part du devis signé : facture d’acompte, facture de solde ou avoir. Le bouton PDF produit directement un fichier Factur-X : un PDF lisible par votre client, qui contient aussi les données structurées de la facture (vendeur, client, lignes, TVA, échéance).',
          'Les unités du paysage sont converties dans les codes officiels du format : m² de gazon, mètres linéaires de haie ou de clôture, m³ de terre végétale, heures de main-d’œuvre, forfaits. Chaque fichier est contrôlé avec un outil de validation de référence, qui vérifie l’archivage PDF/A-3 et les règles de la norme EN 16931.',
        ],
      },
      {
        heading: 'TVA, SAP, franchise : les cas fréquents chez les paysagistes',
        list: [
          'TVA à 20 % dans la plupart des cas pour la création et l’entretien de jardins, ventilée par taux si un même chantier en mêle plusieurs.',
          'Franchise en base de TVA pour les micro-entrepreneurs : la mention et le motif d’exonération sont repris dans le fichier Factur-X.',
          'Services à la personne : les factures restent au même format ; l’attestation fiscale annuelle de vos clients est générée à part, en PDF.',
          'Sous-traitance pour une autre entreprise du paysage ou du bâtiment : autoliquidation de la TVA lorsque les conditions sont réunies.',
        ],
      },
      {
        heading: 'Et la plateforme agréée ?',
        paragraphs: [
          'Le format ne suffit pas : à partir de septembre 2027, une facture entre professionnels ne pourra plus partir par simple e-mail. Elle passera par une plateforme agréée par l’administration, qui la transmet à votre client et déclare les données au fisc. Le portail public ne propose pas d’émission de factures : chaque entreprise devra choisir une plateforme agréée.',
          'Paysapro AI prépare ce raccordement pour l’échéance de septembre 2027. Vos factures étant déjà au bon format, vous n’aurez pas à changer d’outil.',
        ],
      },
    ],
    faq: [
      {
        question: 'Je ne travaille que pour des particuliers : suis-je concerné ?',
        answer:
          'Oui, mais différemment. Vos factures aux particuliers restent des PDF classiques ; à partir de septembre 2027, les données de vos opérations et des paiements reçus devront être transmises à l’administration par e-reporting. Vous devez aussi pouvoir recevoir les factures électroniques de vos fournisseurs depuis septembre 2026.',
      },
      {
        question: 'Les micro-entrepreneurs paysagistes sont-ils concernés ?',
        answer:
          'Oui, au même calendrier que les TPE : réception depuis septembre 2026, émission et e-reporting à partir de septembre 2027. Paysapro AI gère la franchise en base de TVA dans le format Factur-X.',
      },
      {
        question: 'Puis-je déposer mes factures Paysapro AI sur Chorus Pro ?',
        answer:
          'Le portail Chorus Pro, utilisé pour facturer les collectivités, accepte notamment le dépôt de factures au format Factur-X. Téléchargez le PDF de la facture depuis Paysapro AI et déposez-le sur votre compte Chorus Pro.',
      },
      {
        question: 'Mes devis doivent-ils aussi être électroniques ?',
        answer:
          'Non. La réforme concerne les factures, pas les devis : vous continuez à établir vos devis et à les faire signer comme aujourd’hui, en ligne ou sur papier.',
      },
    ],
    related: [
      { label: 'Logiciel de facture électronique Factur-X', to: '/logiciel-facture-electronique' },
      { label: 'Factur-X expliqué aux artisans', to: '/blog/factur-x-artisan' },
      { label: 'Facture électronique : ce qui change en 2026-2027', to: '/blog/facturation-electronique-artisans' },
      { label: 'Le logiciel de devis et facture paysagiste', to: '/logiciel-devis-paysagiste' },
      { label: 'Tarifs', to: '/tarifs' },
    ],
  },
  {
    path: '/logiciel-devis-cloture',
    eyebrow: 'Logiciel de devis pour clôturistes',
    h1: 'Logiciel de devis clôture : chiffrez au mètre linéaire, depuis le terrain',
    intro:
      'Grillage rigide, panneaux occultants, clôture bois, portail et portillon : un devis de clôture se joue sur le métré et sur ce qu’on oublie (poteaux d’angle, scellements, évacuation de l’ancienne clôture). Paysapro AI vous aide à mesurer sur place, à chiffrer au mètre linéaire et à faire signer le devis en ligne avant de quitter le client.',
    summary: [
      'Paysapro AI chiffre une clôture au mètre linéaire : vous saisissez les longueurs relevées sur le terrain, le logiciel les additionne et les reporte dans le devis.',
      'La fourniture et la pose sont deux lignes distinctes, avec un pourcentage de chute sur la fourniture ; portail, portillon, poteaux d’angle et scellements s’ajoutent à l’unité ou au forfait.',
      'Le calculateur gratuit de clôture donne le nombre de panneaux et de poteaux à partir de la longueur et de la largeur d’un panneau.',
      'Le client reçoit le devis par lien, le lit sur son téléphone et le signe en ligne ; il devient un chantier suivi, puis une facture d’acompte et de solde au format Factur-X.',
      'Paysapro AI ne dessine pas la clôture en 3D et ne configure pas les portails sur mesure : c’est un outil de devis et de suivi pour les petites entreprises.',
    ],
    visual: 'quote',
    sections: [
      {
        heading: 'Pourquoi un devis de clôture se perd souvent sur le métré',
        paragraphs: [
          'Sur un devis de clôture, l’écart ne vient presque jamais du prix au mètre : il vient d’une longueur arrondie trop vite, d’un angle oublié, d’un terrain en pente ou d’un portillon ajouté au dernier moment. Chaque poteau manquant se paie sur le chantier, pas sur le devis.',
          'Dans Paysapro AI, vous relevez chaque côté du terrain sur votre téléphone. Les longueurs sont additionnées, la chute est ajoutée sur la fourniture, et la quantité arrive directement dans les lignes du devis.',
        ],
      },
      {
        heading: 'Les lignes d’un devis de clôture',
        list: [
          'Fourniture de la clôture au mètre linéaire (grillage rigide, panneaux bois ou composite, occultation), avec un pourcentage de chute.',
          'Pose au mètre linéaire, séparée de la fourniture pour que le client voie ce qu’il paie.',
          'Poteaux d’angle, poteaux de départ et scellements béton, à l’unité.',
          'Portail et portillon, à l’unité ou au forfait, avec leur motorisation si besoin.',
          'Dépose et évacuation de l’ancienne clôture, débroussaillage de la limite de propriété, au forfait ou au mètre linéaire.',
          'Location d’une tarière ou d’une mini-pelle, à la journée.',
        ],
      },
      {
        heading: 'Du calculateur gratuit au devis signé',
        paragraphs: [
          'Notre calculateur de clôture, gratuit et sans inscription, donne le nombre de panneaux et de poteaux à partir de la longueur à clôturer, de la largeur d’un panneau et du nombre d’angles. C’est la vérification rapide avant de commander chez le fournisseur.',
          'Dans l’application, vos prix de fourniture et de pose sont enregistrés une fois dans le catalogue. Pour le chantier suivant, il ne reste qu’à saisir les longueurs : le devis se monte en quelques minutes, avec vos photos du terrain jointes.',
        ],
      },
      {
        heading: 'Signature sur place et suivi du chantier',
        paragraphs: [
          'Le devis part par SMS, WhatsApp ou e-mail. Votre client le consulte sur son téléphone et le signe en ligne, souvent pendant que vous êtes encore chez lui. Le devis signé devient un chantier, avec ses notes, ses photos avant et après, et ses règlements.',
          'La facture d’acompte se crée en un clic, au pourcentage de votre choix, pour commander le matériel. La facture de solde déduit automatiquement l’acompte.',
        ],
      },
      {
        heading: 'Ce que Paysapro AI ne fait pas',
        list: [
          'Il ne dessine pas la clôture en plan ou en 3D.',
          'Il ne configure pas les portails sur mesure et ne passe pas les commandes chez vos fournisseurs.',
          'Il ne calcule pas automatiquement l’effet d’une pente : relevez la longueur réelle sur le terrain.',
        ],
      },
    ],
    faq: [
      {
        question: 'Comment chiffrer une clôture au mètre linéaire ?',
        answer:
          'Mesurez chaque côté à clôturer, additionnez les longueurs, ajoutez une marge de chute sur la fourniture (souvent 5 %), puis multipliez par vos prix de fourniture et de pose. Ajoutez à l’unité les poteaux d’angle, le portail et le portillon, et au forfait la dépose de l’ancienne clôture.',
      },
      {
        question: 'Combien de poteaux faut-il pour une clôture ?',
        answer:
          'Pour une clôture en panneaux, comptez un poteau de plus que le nombre de panneaux, plus un par angle. Notre calculateur de clôture gratuit fait le calcul à partir de la longueur et de la largeur d’un panneau.',
      },
      {
        question: 'Paysapro AI convient-il à un clôturiste qui ne fait pas d’espaces verts ?',
        answer:
          'Oui. Le catalogue est entièrement modifiable : vous gardez vos prestations de clôture et de portail, et vous supprimez les autres. Le métier « Clôture » se choisit à l’inscription.',
      },
      {
        question: 'Combien coûte Paysapro AI ?',
        answer: 'L’abonnement commence à 19 € HT par mois, sans engagement, après 15 jours d’essai gratuit sans carte bancaire.',
      },
    ],
    related: [
      { label: 'Calcul de clôture (outil gratuit)', to: '/outils/calcul-cloture' },
      { label: 'Calculer le prix d’une clôture', to: '/blog/calculer-prix-cloture' },
      { label: 'Le logiciel de devis paysagiste', to: '/logiciel-devis-paysagiste' },
      { label: 'Calculer la marge d’un chantier', to: '/outils/calcul-marge' },
      { label: 'Tarifs et essai gratuit', to: '/tarifs' },
    ],
  },
  {
    path: '/logiciel-devis-debroussaillage',
    eyebrow: 'Devis de débroussaillage',
    h1: 'Logiciel de devis débroussaillage, pour les obligations légales et l’entretien',
    intro:
      'Dans les communes exposées aux feux de forêt, les propriétaires doivent débroussailler autour de leur maison, et beaucoup confient ces travaux à une entreprise. Paysapro AI vous aide à chiffrer un débroussaillage au m², à le faire signer en ligne et à proposer le passage de l’année suivante.',
    summary: [
      'Paysapro AI chiffre un débroussaillage au m² : vous saisissez les dimensions des zones à traiter, la surface est calculée et reportée dans le devis.',
      'Le devis distingue le débroussaillage, l’élagage des arbres proches de la maison, le broyage ou l’évacuation des déchets verts et le déplacement.',
      'Le client signe le devis en ligne ; le chantier garde les photos avant et après, utiles si la mairie contrôle les travaux.',
      'Pour un entretien chaque année, vous dupliquez le devis de l’année précédente ; si votre entreprise est déclarée en services à la personne, l’attestation fiscale est générée en PDF.',
      'Paysapro AI ne vérifie pas si une parcelle est soumise aux obligations légales de débroussaillement : le zonage se consulte en mairie ou sur les cartes officielles.',
    ],
    visual: 'catalog',
    sections: [
      {
        heading: 'Les obligations légales de débroussaillement, une demande qui revient chaque année',
        paragraphs: [
          'Les obligations légales de débroussaillement (OLD) s’appliquent dans les territoires classés à risque d’incendie. Autour d’une construction, le propriétaire doit débroussailler sur 50 mètres, distance que le maire peut porter à 100 mètres. Le maire contrôle, et peut faire exécuter les travaux d’office aux frais du propriétaire.',
          'Les sanctions sont dissuasives : contravention, et jusqu’à 50 € par m² non débroussaillé selon la réglementation. Beaucoup de propriétaires, âgés ou absents, cherchent donc une entreprise avant l’été. Un devis clair, envoyé vite, fait la différence.',
        ],
      },
      {
        heading: 'Les lignes d’un devis de débroussaillage',
        list: [
          'Débroussaillage au m², avec une ligne par zone si la végétation n’est pas la même partout.',
          'Élagage des branches à moins de quelques mètres de la maison et mise à distance des houppiers, à l’unité.',
          'Abattage d’arbres morts ou dangereux, à l’unité.',
          'Broyage sur place ou évacuation des déchets verts, au forfait ou au m³.',
          'Déplacement et location de matériel (broyeur, débroussailleuse à chenilles), à la journée ou au forfait.',
        ],
        paragraphs: [
          'Le contenu exact des travaux dépend de l’arrêté préfectoral de votre département : reprenez-le dans les conditions du devis.',
        ],
      },
      {
        heading: 'Chiffrer au m² sans repasser par le bureau',
        paragraphs: [
          'Sur place, vous saisissez les longueurs et largeurs de chaque zone ; Paysapro AI calcule les surfaces et les reprend dans le devis avec votre prix au m². Vos photos du terrain sont jointes au chantier.',
          'Le devis part le jour de la visite. Votre client le signe en ligne, et vous gardez une trace datée de son accord.',
        ],
      },
      {
        heading: 'Photos avant et après : la preuve du travail fait',
        paragraphs: [
          'En cas de contrôle, votre client doit pouvoir montrer que le débroussaillage a été fait. Les photos avant et après prises dans Paysapro AI restent rattachées au chantier, avec la facture. Vous pouvez les lui transmettre en même temps que la facture de solde.',
        ],
      },
      {
        heading: 'Un entretien chaque année',
        paragraphs: [
          'Le débroussaillage est à refaire régulièrement. Pour la saison suivante, dupliquez le devis de l’année et envoyez-le à votre client avant le printemps. Paysapro AI ne relance pas automatiquement chaque année : notez la date dans le planning du chantier.',
          'Pour un particulier, le débroussaillage peut relever des petits travaux de jardinage en services à la personne si votre entreprise est déclarée. Vérifiez l’éligibilité de chaque prestation ; dans Paysapro AI, vous cochez celles qui sont concernées et l’attestation fiscale annuelle est générée en PDF.',
        ],
      },
    ],
    faq: [
      {
        question: 'Comment chiffrer un débroussaillage ?',
        answer:
          'Mesurez la surface à traiter, appliquez un prix au m² selon la densité de la végétation, puis ajoutez l’élagage ou l’abattage des arbres à l’unité, le broyage ou l’évacuation des déchets et le déplacement. Notre calculateur de surface et notre calculateur de marge vous aident à vérifier le prix.',
      },
      {
        question: 'Paysapro AI sait-il si un terrain est soumis aux OLD ?',
        answer:
          'Non. Le zonage des obligations légales de débroussaillement se vérifie en mairie, dans l’arrêté préfectoral ou sur les cartes officielles. Paysapro AI sert à chiffrer, faire signer et suivre les travaux.',
      },
      {
        question: 'Le débroussaillage ouvre-t-il droit au crédit d’impôt ?',
        answer:
          'Il peut relever des petits travaux de jardinage en services à la personne, chez un particulier et si votre entreprise est déclarée. Vérifiez l’éligibilité de chaque prestation : l’abattage, par exemple, n’en fait pas partie.',
      },
      {
        question: 'Puis-je faire un devis pour une commune ou un syndic ?',
        answer:
          'Oui. Le devis se fait de la même façon ; pour une collectivité, la facture électronique se dépose sur Chorus Pro, et Paysapro AI produit déjà chaque facture au format Factur-X.',
      },
    ],
    related: [
      { label: 'Calcul de surface (outil gratuit)', to: '/outils/calcul-surface' },
      { label: 'Logiciel pour les contrats d’entretien', to: '/logiciel-contrat-entretien-espaces-verts' },
      { label: 'Logiciel de devis élagueur', to: '/logiciel-devis-elagueur' },
      { label: 'Logiciel paysagiste et services à la personne', to: '/logiciel-paysagiste-services-a-la-personne' },
      { label: 'Tarifs et essai gratuit', to: '/tarifs' },
    ],
  },
  {
    path: '/logiciel-devis-robot-tondeuse',
    eyebrow: 'Devis pour installateurs de robots tondeuses',
    h1: 'Logiciel de devis pour installateur de robot tondeuse',
    intro:
      'Un devis d’installation de robot tondeuse mélange du matériel cher, du câble au mètre, de la main-d’œuvre et souvent un entretien chaque hiver. Paysapro AI vous aide à le présenter clairement, à le faire signer en ligne et à suivre l’installation jusqu’à la facture.',
    summary: [
      'Paysapro AI met sur un même devis le robot à l’unité, le câble périphérique au mètre linéaire, la station de charge, la pose et la préparation du terrain.',
      'Les longueurs de câble relevées sur place sont additionnées et reprises dans le devis ; la surface de pelouse se calcule à partir de vos mesures.',
      'Vous enregistrez vos modèles de robots et vos accessoires dans le catalogue, avec votre prix d’achat et votre prix de vente : la marge de chaque devis est visible.',
      'Le client signe en ligne ; la facture d’acompte couvre la commande du robot, la facture de solde suit la mise en service.',
      'Paysapro AI ne se connecte pas aux applications des fabricants et ne trace pas le plan du câble : c’est un outil de devis et de suivi.',
    ],
    visual: 'phone',
    sections: [
      {
        heading: 'Un devis qui mélange matériel, câble et main-d’œuvre',
        paragraphs: [
          'Sur un devis d’installation, le robot représente souvent la plus grosse ligne, mais c’est le reste qui fait la marge : le câble périphérique, les cavaliers, l’enfouissement, l’abri, la préparation de la pelouse. Un client qui ne voit qu’un total compare avec le prix du robot en magasin.',
          'En séparant chaque ligne, votre devis montre ce que vous apportez : un terrain préparé, un câble enterré à l’abri des scarificateurs et des rongeurs, un réglage fait par un professionnel.',
        ],
      },
      {
        heading: 'Les lignes d’un devis d’installation',
        list: [
          'Robot tondeuse à l’unité, avec la référence du modèle adapté à la surface et à la pente.',
          'Câble périphérique et câble guide au mètre linéaire, avec un pourcentage de chute.',
          'Pose et enfouissement du câble au mètre linéaire, ou au forfait selon la surface.',
          'Station de charge, abri, alimentation électrique, à l’unité.',
          'Préparation du terrain : nivellement, reprise de la pelouse, au m².',
          'Mise en service, réglages et prise en main avec le client, au forfait.',
          'Entretien d’hiver (nettoyage, lames, contrôle, stockage), au forfait par an.',
        ],
      },
      {
        heading: 'Vos robots et vos prix dans le catalogue',
        paragraphs: [
          'Vous créez une fois vos modèles de robots, vos câbles et vos prestations dans le catalogue de Paysapro AI, avec leur unité, votre prix d’achat et votre prix de vente. À chaque devis, vous choisissez le modèle, saisissez les longueurs et la surface, et le total se calcule.',
          'La marge s’affiche sur le devis, dans l’application seulement : vous voyez tout de suite si une remise est encore possible.',
        ],
      },
      {
        heading: 'Signature, acompte et mise en service',
        paragraphs: [
          'Le devis part par lien ; le client le lit sur son téléphone et le signe en ligne. Une facture d’acompte permet de commander le robot. Le chantier garde les photos du terrain et de la pose, utiles si vous devez revenir chercher une coupure de câble.',
          'Après la mise en service, la facture de solde déduit l’acompte. Chaque facture est produite au format électronique Factur-X.',
        ],
      },
      {
        heading: 'Proposer l’entretien chaque hiver',
        paragraphs: [
          'L’entretien d’hiver fidélise vos clients et remplit vos mois creux. Dans Paysapro AI, vous dupliquez le devis d’entretien de l’année précédente et vous l’envoyez à l’automne. Le logiciel ne crée pas de facture périodique automatique : chaque saison fait l’objet d’un devis.',
        ],
      },
    ],
    faq: [
      {
        question: 'Comment présenter un devis d’installation de robot tondeuse ?',
        answer:
          'Séparez le robot, le câble au mètre linéaire, la pose, la préparation du terrain et la mise en service. Le client comprend ce qu’il paie au-delà du prix du robot, et vous pouvez ajuster une ligne sans tout refaire.',
      },
      {
        question: 'Paysapro AI fonctionne-t-il avec les robots sans câble ?',
        answer:
          'Oui : le devis ne dépend pas de la technologie du robot. Pour un modèle à antenne, remplacez les lignes de câble par la station de référence et le paramétrage des zones.',
      },
      {
        question: 'Puis-je voir ma marge sur le robot ?',
        answer:
          'Oui. Chaque article du catalogue a un prix d’achat et un prix de vente ; la marge du devis s’affiche dans l’application, jamais sur le document envoyé au client.',
      },
      {
        question: 'Combien coûte Paysapro AI ?',
        answer: 'L’abonnement commence à 19 € HT par mois, sans engagement, après 15 jours d’essai gratuit sans carte bancaire.',
      },
    ],
    related: [
      { label: 'Coefficient de vente : prix du matériel revendu', to: '/outils/coefficient-de-vente' },
      { label: 'Calcul de surface (outil gratuit)', to: '/outils/calcul-surface' },
      { label: 'Logiciel pour les contrats d’entretien', to: '/logiciel-contrat-entretien-espaces-verts' },
      { label: 'Le logiciel de devis paysagiste', to: '/logiciel-devis-paysagiste' },
      { label: 'Tarifs et essai gratuit', to: '/tarifs' },
    ],
  },
  {
    path: '/logiciel-devis-arrosage-automatique',
    eyebrow: 'Devis d’arrosage automatique',
    h1: 'Logiciel de devis pour installateur d’arrosage automatique',
    intro:
      'Tuyaux, arroseurs, goutte-à-goutte, électrovannes, programmateur, tranchées : un devis d’arrosage automatique compte beaucoup de lignes, et le client veut comprendre ce qu’il paie. Paysapro AI vous aide à chiffrer au mètre et au m² depuis le jardin, puis à faire signer le devis en ligne.',
    summary: [
      'Paysapro AI chiffre un arrosage automatique ligne par ligne : tuyaux et tranchées au mètre linéaire, zones arrosées au m², arroseurs, électrovannes et programmateur à l’unité.',
      'Les longueurs et les surfaces relevées sur place sont calculées et reportées dans le devis, avec vos photos du jardin.',
      'Le catalogue garde vos prix d’achat et de vente : la marge du devis est visible dans l’application.',
      'Le client signe en ligne ; la remise en route de printemps et l’hivernage se proposent chaque année en dupliquant le devis.',
      'Paysapro AI ne dessine pas le réseau et ne calcule pas les débits ni les pertes de charge : faites l’étude hydraulique avec l’outil de votre fournisseur.',
    ],
    visual: 'dashboard',
    sections: [
      {
        heading: 'Un devis d’arrosage compte beaucoup de lignes',
        paragraphs: [
          'Un système enterré, c’est une étude, des tranchées, plusieurs dizaines de mètres de tuyaux, des arroseurs par zone, des électrovannes, un regard, un programmateur, parfois une pompe ou une cuve. Un devis au forfait global rassure peu le client et vous laisse sans marge de manœuvre quand il veut enlever une zone.',
          'Avec un devis détaillé, le client voit chaque zone et peut arbitrer : garder le goutte-à-goutte des massifs, repousser l’arrosage du potager. Vous ajustez une ligne, pas tout le devis.',
        ],
      },
      {
        heading: 'Les lignes d’un devis d’arrosage automatique',
        list: [
          'Étude et plan d’arrosage, au forfait.',
          'Tranchées et remise en état de la pelouse, au mètre linéaire.',
          'Tuyau polyéthylène et goutte-à-goutte, au mètre linéaire, avec un pourcentage de chute.',
          'Arroseurs, tuyères et turbines, à l’unité ; zones arrosées au m².',
          'Électrovannes, regard, programmateur, sonde de pluie, à l’unité.',
          'Pompe, cuve ou raccordement au réseau, à l’unité ou au forfait.',
          'Mise en service, réglage et explication au client, au forfait.',
        ],
      },
      {
        heading: 'Mesurer sur place, chiffrer tout de suite',
        paragraphs: [
          'Vous saisissez dans Paysapro AI les dimensions des pelouses et des massifs et les longueurs de tranchées. Surfaces et linéaires sont calculés et repris dans le devis, avec vos prix enregistrés dans le catalogue.',
          'Le devis part le jour de la visite par SMS, WhatsApp ou e-mail, et le client le signe en ligne. La facture d’acompte couvre le matériel ; la facture de solde suit la mise en service.',
        ],
      },
      {
        heading: 'Hivernage et remise en route : un revenu chaque année',
        paragraphs: [
          'Un arrosage enterré se purge à l’automne et se remet en route au printemps. Ce sont deux interventions faciles à vendre à vos clients équipés. Dans Paysapro AI, vous dupliquez le devis de l’année précédente et vous l’envoyez avant la saison. Le logiciel ne crée pas de facture périodique automatique.',
        ],
      },
      {
        heading: 'Ce que Paysapro AI ne fait pas',
        list: [
          'Il ne dessine pas le plan du réseau d’arrosage.',
          'Il ne calcule pas les débits, la pression ni les pertes de charge.',
          'Il ne pilote pas les programmateurs connectés des fabricants.',
        ],
        paragraphs: [
          'Faites l’étude hydraulique avec l’outil de votre fournisseur, puis reportez les quantités dans le devis.',
        ],
      },
    ],
    faq: [
      {
        question: 'Comment chiffrer un arrosage automatique ?',
        answer:
          'Mesurez les surfaces à arroser et les longueurs de tranchées, comptez les arroseurs et les électrovannes par zone, puis ajoutez le programmateur, la source d’eau et la mise en service. Séparez la fourniture et la pose pour que le client voie ce qu’il paie.',
      },
      {
        question: 'Paysapro AI calcule-t-il les débits ?',
        answer:
          'Non. Il calcule les surfaces et les longueurs et les reporte dans le devis. L’étude des débits et de la pression se fait avec l’outil de votre fournisseur de matériel d’arrosage.',
      },
      {
        question: 'Puis-je mettre l’arrosage dans un devis de création de jardin ?',
        answer:
          'Oui. Un même devis peut regrouper la pelouse, les plantations, la clôture et l’arrosage, chacun dans sa section, avec ses unités et ses prix.',
      },
      {
        question: 'Combien coûte Paysapro AI ?',
        answer: 'L’abonnement commence à 19 € HT par mois, sans engagement, après 15 jours d’essai gratuit sans carte bancaire.',
      },
    ],
    related: [
      { label: 'Calcul de surface (outil gratuit)', to: '/outils/calcul-surface' },
      { label: 'Le logiciel de devis paysagiste', to: '/logiciel-devis-paysagiste' },
      { label: 'Coefficient de vente : prix du matériel revendu', to: '/outils/coefficient-de-vente' },
      { label: 'Logiciel de gestion de chantier paysagiste', to: '/logiciel-gestion-chantier-paysagiste' },
      { label: 'Tarifs et essai gratuit', to: '/tarifs' },
    ],
  },
  {
    path: '/logiciel-devis-elagueur',
    eyebrow: 'Logiciel de devis pour élagueurs',
    h1: 'Logiciel de devis élagueur : chiffrez arbre par arbre, depuis le jardin',
    intro:
      'Élagage, taille de réduction, abattage, démontage par rétention, dessouchage, broyage : un devis d’élagueur se chiffre arbre par arbre, et la photo vaut souvent mieux qu’une longue description. Paysapro AI vous aide à monter ce devis sur place, photos à l’appui, et à le faire signer en ligne.',
    summary: [
      'Paysapro AI chiffre un devis d’élagage arbre par arbre : une ligne par intervention, à l’unité, avec la description de l’arbre (essence, hauteur, accès).',
      'Les photos prises sur place sont rattachées au chantier : vous et votre client savez exactement de quel arbre on parle.',
      'Le broyage, l’évacuation du bois, le dessouchage, la nacelle ou la location de matériel s’ajoutent au forfait, à la journée ou au m³.',
      'Le client signe le devis en ligne ; le chantier garde les photos avant et après, puis la facture au format Factur-X.',
      'Paysapro AI ne réalise pas de diagnostic sanitaire des arbres et ne gère pas les déclarations de travaux : c’est un outil de devis et de suivi.',
    ],
    visual: 'phone',
    sections: [
      {
        heading: 'Un devis d’élagage se chiffre arbre par arbre',
        paragraphs: [
          'Deux chênes de même hauteur ne se chiffrent pas pareil : l’un surplombe la toiture, l’autre est en fond de jardin. L’accès, la rétention, la présence de lignes électriques et l’évacuation du bois font le prix. Un devis global « élagage de 3 arbres » laisse la porte ouverte aux malentendus.',
          'Dans Paysapro AI, chaque arbre devient une ligne : l’intervention, l’essence, la hauteur approximative, les contraintes d’accès. Le client relit, reconnaît ses arbres, et signe.',
        ],
      },
      {
        heading: 'Les lignes d’un devis d’élagueur',
        list: [
          'Élagage ou taille de réduction, à l’unité par arbre.',
          'Abattage direct ou démontage par rétention, à l’unité.',
          'Dessouchage, à l’unité selon le diamètre de la souche.',
          'Broyage des branches sur place ou évacuation, au forfait ou au m³.',
          'Débitage du bois en bûches laissé au client, au forfait.',
          'Location de nacelle, de broyeur ou de rogneuse, à la journée.',
          'Taille de haies au mètre linéaire, si vous la proposez aussi.',
        ],
      },
      {
        heading: 'Les photos, au cœur du devis',
        paragraphs: [
          'Sur place, vous photographiez chaque arbre depuis l’application. Les photos restent rattachées au chantier : de retour au dépôt, l’équipe sait quel arbre traiter et comment y accéder. Après l’intervention, les photos après complètent le dossier.',
          'Vous pouvez aussi dicter le devis : dites par exemple « élagage d’un chêne de 15 mètres et broyage sur place », les lignes sont proposées et vous vérifiez les montants avant de les ajouter.',
        ],
      },
      {
        heading: 'Signature, acompte et facture',
        paragraphs: [
          'Le devis part par lien le jour de la visite ; le client le lit sur son téléphone et le signe en ligne. Une facture d’acompte peut être émise à la signature, la facture de solde après le chantier. Chaque facture est produite au format électronique Factur-X.',
        ],
      },
      {
        heading: 'Élagage et services à la personne',
        paragraphs: [
          'Chez un particulier, certains travaux d’entretien des arbres et des haies peuvent relever des petits travaux de jardinage en services à la personne, si votre entreprise est déclarée. Vérifiez l’éligibilité de chaque prestation : l’abattage et le dessouchage, par exemple, n’en font pas partie. Dans Paysapro AI, vous cochez les lignes concernées et l’attestation fiscale annuelle est générée en PDF.',
        ],
      },
    ],
    faq: [
      {
        question: 'Comment faire un devis d’élagage ?',
        answer:
          'Décrivez chaque arbre (essence, hauteur, accès) et l’intervention prévue, chiffrez-la à l’unité, puis ajoutez le broyage ou l’évacuation du bois, le dessouchage et la location de matériel. Joignez des photos pour éviter toute confusion sur les arbres concernés.',
      },
      {
        question: 'Paysapro AI est-il adapté aux arboristes grimpeurs ?',
        answer:
          'Oui. Le métier « Élagage » se choisit à l’inscription, et le catalogue est entièrement modifiable : vous gardez vos prestations d’élagage, d’abattage et de dessouchage avec vos propres prix.',
      },
      {
        question: 'L’élagage ouvre-t-il droit au crédit d’impôt ?',
        answer:
          'Certains travaux d’entretien des arbres chez un particulier peuvent relever des services à la personne, si votre entreprise est déclarée. L’abattage et le dessouchage n’en font pas partie : vérifiez chaque prestation.',
      },
      {
        question: 'Combien coûte Paysapro AI ?',
        answer: 'L’abonnement commence à 19 € HT par mois, sans engagement, après 15 jours d’essai gratuit sans carte bancaire.',
      },
    ],
    related: [
      { label: 'Logiciel de devis débroussaillage', to: '/logiciel-devis-debroussaillage' },
      { label: 'L’application de chantier du paysagiste', to: '/application-paysagiste' },
      { label: 'Logiciel paysagiste et services à la personne', to: '/logiciel-paysagiste-services-a-la-personne' },
      { label: 'Le logiciel de devis paysagiste', to: '/logiciel-devis-paysagiste' },
      { label: 'Tarifs et essai gratuit', to: '/tarifs' },
    ],
  },
];

export function landingByPath(path: string) {
  return LANDINGS.find((l) => l.path === path);
}
