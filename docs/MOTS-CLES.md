# Cartographie des mots-clés — Paysapro AI

Mise à jour : 1er décembre 2026, 5 pages métiers ajoutées (positions Search Console du 24/11, 3 mois).

**Une intention = une page.** Avant de créer une page ou un article, vérifier dans ce tableau que l'intention n'a pas déjà sa page cible : sinon, enrichir la page existante.

Table prête à coller dans l'audit SEO du back-office (une ligne par page, en français naturel) : [`seo/mots-cles-audit.txt`](../seo/mots-cles-audit.txt).

## Comment lire ce tableau

- **Difficulté** et **potentiel** sont des estimations qualitatives, faites à partir de la page de résultats (qui y figure : éditeurs installés, comparateurs, banques) et non d'un outil de volumes. **Aucun volume de recherche n'est indiqué : nous n'en avons pas de fiable.** Les seuls chiffres réels sont ceux de Search Console (colonne « Constaté »), relevés le 4 novembre 2026 sur 3 mois.
- **GEO** : chance d'être cité par un assistant IA (ChatGPT, Perplexity, Gemini, Claude). Elle dépend surtout de la présence de Paysapro AI sur les pages que ces assistants lisent : comparatifs tiers, annuaires de logiciels, presse du métier.
- **Priorité** : 1 = à travailler maintenant, 2 = ensuite, 3 = entretien.

## 1. Requêtes de marque

| Mot-clé | Intention | Page cible | Constaté | Priorité |
|---|---|---|---|---|
| paysapro ai | Navigation | `/` | position 1,2 | 3 |
| paysapro, paysa pro | Navigation | `/` | position 6 | **1** : fiches de marque (voir PLAN-LIENS.md, étape 1) |
| paysapro avis, paysapro tarif | Évaluation | `/quest-ce-que-paysapro-ai`, `/tarifs` | — | 2 |

## 2. Requêtes commerciales (logiciel)

| Mot-clé | Intention | Difficulté | Potentiel commercial | Page cible | GEO | Priorité |
|---|---|---|---|---|---|---|
| logiciel devis paysagiste | Achat | Élevée (Sellsy, Qonto, Abby, Obat, comparateurs) | Très fort | `/logiciel-devis-paysagiste` | Forte : question type posée aux IA | **1** |
| logiciel devis jardinier, logiciel création devis jardinage | Achat | Moyenne | Fort | `/logiciel-devis-paysagiste` (même intention : ne pas créer de page « jardinier ») | Forte | 1 |
| logiciel facturation paysagiste, logiciel devis facture paysagiste, logiciel facturation jardinier | Achat | Moyenne | Très fort | `/logiciel-facturation-artisan`, réorientée « Logiciel de facturation paysagiste » le 01/12/2026 (la page devis ne vise plus que le devis) | Forte | **1** |
| logiciel paysagiste, logiciel pour paysagiste | Comparaison | Élevée (comparateurs, Extrabat, logiciels de plans 3D mêlés) | Fort | `/logiciel-gestion-paysagiste` | Forte | 1 |
| logiciel gestion entreprise paysagiste, logiciel artisan paysagiste | Achat | Moyenne | Fort | `/logiciel-gestion-paysagiste` | Moyenne | 2 |
| logiciel gestion chantier paysagiste, logiciel suivi chantier jardinier, application suivi de chantier | Achat | Moyenne | Fort | `/logiciel-gestion-chantier-paysagiste` (créée le 10/11/2026) | Moyenne | **1** |
| CRM paysagiste, logiciel gestion clients paysagiste | Achat | Moyenne (Sellsy, Extrabat) | Moyen à fort | `/crm-paysagiste` (créée le 10/11/2026) | Moyenne | **1** |
| application paysagiste, application devis chantier | Achat | Moyenne | Fort | `/application-paysagiste` | Moyenne | 2 |
| logiciel aménagement extérieur | Mixte : souvent des logiciels de plans 3D | Élevée, intention floue | Faible à moyen | `/logiciel-gestion-paysagiste` (mention dans le texte, pas de page dédiée) | Faible | 3 |
| logiciel paysagiste services à la personne, attestation fiscale SAP, crédit d'impôt jardinage | Achat | Faible à moyenne | Fort (niche) | `/logiciel-paysagiste-services-a-la-personne` (sections crédit d'impôt et avance immédiate ajoutées le 24/11) | Forte : peu de concurrents précis | **1** |
| logiciel avance immédiate paysagiste, avance immédiate jardinage | Information puis achat | Faible | Moyen : Paysapro AI ne gère pas l'avance immédiate | `/blog/avance-immediate-credit-impot-jardinage` (brouillon, `seo/blog-back-office-2026-11-24.sql`) ; la page SAP le dit clairement | Moyenne | 2 |
| logiciel contrat entretien espaces verts, logiciel tonte taille contrat, logiciel entretien espaces verts | Achat | Moyenne | Fort | `/logiciel-contrat-entretien-espaces-verts` (créée le 24/11/2026) | Moyenne | **1** |
| extrabat paysage, alternative extrabat | Comparaison | Faible | Moyen | `/alternative-extrabat-paysage` (créée le 24/11/2026) | Moyenne | 2 |
| logiciel devis entreprise du paysage | Achat | Moyenne | Fort | `/logiciel-devis-paysagiste` (expression ajoutée le 24/11) | Moyenne | 1 |
| facture électronique paysagiste | Information puis achat | Faible | Moyen, croissant jusqu'en 2027 | `/facture-electronique-paysagiste` (créée le 24/11/2026) | Forte | 2 |
| comparatif logiciel paysagiste, meilleur logiciel paysagiste | Comparaison | Élevée (comparateurs) | Très fort | `/comparatif-logiciel-devis-paysagiste` | Forte, mais les IA citent d'abord les comparatifs tiers | **1** |
| logiciel paysagiste gratuit | Comparaison | Élevée (Obat, Henrri) | Moyen | `/comparatif-logiciel-devis-paysagiste` (question de la FAQ) | Moyenne | 3 |
| logiciel devis clôture, logiciel clôturiste, devis poseur de clôture | Achat | Faible (outils américains traduits, plateformes de devis) | Moyen | `/logiciel-devis-cloture` (créée le 01/12/2026), liée à `/outils/calcul-cloture` et `/blog/calculer-prix-cloture` | Moyenne | **1** : l'article clôture est déjà en position 25 |
| logiciel devis débroussaillage, devis obligations légales de débroussaillement (OLD) | Achat | Très faible (seulement des pages officielles) | Moyen, saisonnier (printemps) | `/logiciel-devis-debroussaillage` (créée le 01/12/2026) | Moyenne | **1** |
| logiciel devis robot tondeuse, devis installation robot tondeuse | Achat | Très faible (fabricants, enseignes, forums) | Moyen, marché en croissance | `/logiciel-devis-robot-tondeuse` (créée le 01/12/2026) | Forte : aucun concurrent précis | 2 |
| logiciel devis arrosage automatique, devis installateur arrosage | Achat | Très faible (outils de plan d'arrosage, plateformes de devis) | Moyen | `/logiciel-devis-arrosage-automatique` (créée le 01/12/2026) | Forte | 2 |
| logiciel devis élagueur, logiciel arboriste, devis élagage | Achat | Faible (fiches Capterra d'outils anglophones) | Moyen | `/logiciel-devis-elagueur` (créée le 01/12/2026) | Moyenne | 2 |
| logiciel devis bâtiment, électricien, plombier, peintre, maçon | Achat | Très élevée | Moyen (hors cœur de cible) | pages `/logiciel-devis-…` existantes | Faible | 3 |

## 3. Requêtes d'information (guides)

| Mot-clé | Page cible | État | Priorité |
|---|---|---|---|
| comment faire un devis paysagiste, faire un devis paysagiste | `/blog/comment-faire-un-devis-paysagiste` | En ligne (position 89) | 1 : liens internes et externes |
| modèle devis paysagiste, exemple devis paysagiste | `/modele-devis-paysagiste` | En ligne | 2 |
| calculer le prix d'une clôture en grillage | `/outils/calcul-cloture` + `/blog/calculer-prix-cloture` | En ligne (position 25) | **1** : la plus proche de la première page |
| calcul surface terrasse, calcul m² gazon | `/outils/calcul-surface` | En ligne | 2 |
| calcul volume terre végétale, gravier | `/outils/calcul-volume` | En ligne ; article programmé le 15/12 | 2 |
| calcul marge chantier, taux de marge, taux de marque, calcul prix de vente | `/outils/calcul-marge` (créé le 10/11/2026) | En ligne | **1** |
| comment calculer sa marge sur un chantier | article à publier (brouillon dans PLAN-EDITORIAL.md) | À valider | 1 |
| taux horaire paysagiste, prix prestation jardinage | `/blog/calculer-taux-horaire-paysagiste` | Programmé le 17/11 | 2 |
| erreurs devis paysagiste | article à publier (brouillon dans PLAN-EDITORIAL.md) | À valider | 2 |
| organiser ses chantiers, gérer plusieurs chantiers | `/blog/organiser-ses-chantiers` | En ligne | 3 |
| planning jardinier, organiser ses tournées d'entretien | article à écrire (fiche dans PLAN-EDITORIAL.md) | À écrire | 2 |
| suivre ses clients paysagiste, fichier clients | article à écrire, lié à `/crm-paysagiste` | À écrire | 2 |
| relancer un devis | `/blog/relancer-un-devis-sans-reponse` | En ligne | 3 |
| digitaliser son entreprise de paysage | article à écrire | À écrire | 3 |
| rentabilité entreprise paysagiste | article à écrire, lié à `/outils/calcul-marge` | À écrire | 2 |
| attestation fiscale SAP jardinage | `/blog/attestation-fiscale-sap-jardinage` | En ligne | 3 |
| contrat d'entretien de jardin, devis taille de haie, devis pelouse | articles programmés ou en ligne | — | 3 |

## 4. Risques de cannibalisation à surveiller

| Pages | Risque | Règle |
|---|---|---|
| Pages métiers (`/logiciel-devis-cloture`, `-debroussaillage`, `-robot-tondeuse`, `-arrosage-automatique`, `-elagueur`) et `/logiciel-devis-paysagiste` | « logiciel devis » | Chaque page métier ne vise que son métier (lignes de devis, unités, cas propres) et renvoie vers la page paysagiste ; ne pas y recopier les paragraphes génériques. Vérifier dans Search Console que « logiciel devis paysagiste » reste sur sa page. |
| `/logiciel-gestion-paysagiste`, `/logiciel-gestion-chantier-paysagiste`, `/crm-paysagiste` | Trois pages « gestion » | La première est la vue d'ensemble et renvoie vers les deux autres ; chacune a son propre H1, sa propre FAQ et son propre contenu. Ne pas répéter les mêmes paragraphes. |
| `/logiciel-devis-paysagiste` et `/logiciel-facturation-artisan` | « devis » / « facturation » | Depuis le 01/12/2026 : la première vise le devis, la seconde la facturation des paysagistes (acompte, solde, avoirs, relances, Factur-X). Ne pas créer d'autre page « facturation paysagiste ». |
| `/logiciel-facture-electronique` et `/facture-electronique-paysagiste` | « facture électronique » | La première présente le logiciel pour tous les artisans (exemple bâtiment) ; la seconde répond aux paysagistes selon leurs clients (particuliers, entreprises, mairies). Elles se renvoient l'une à l'autre. |
| `/logiciel-contrat-entretien-espaces-verts` et `/blog/contrat-entretien-jardin` | « contrat d'entretien » | La page logiciel vise l'outil ; l'article explique quoi écrire dans le contrat. |
| `/comparatif-logiciel-devis-paysagiste` et `/blog/choisir-logiciel-devis-paysagiste` | « quel logiciel » | Le comparatif compare des produits nommés ; l'article explique les critères de choix. Ils se renvoient l'un à l'autre. |
| Pages paysage et pages bâtiment | Dilution du positionnement | Depuis le 29/11/2026, les 5 pages bâtiment (devis bâtiment, électricien, plombier, peintre, maçonnerie) sont en noindex, hors sitemap et hors menu ; elles restent accessibles par lien direct pour les clients Batipro AI. Les réindexer = retirer `noindex` dans `pages.json`. |

Dans Search Console, *Performances → Requêtes*, cliquer sur une requête puis sur l'onglet *Pages* : si deux pages se partagent les impressions d'une même requête, renforcer la page cible (liens internes) et alléger l'autre.
