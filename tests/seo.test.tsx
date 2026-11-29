import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import pages from '../src/marketing/config/pages.json';
import { LANDINGS } from '../src/marketing/data/landings';
import { TOOLS } from '../src/marketing/data/tools';
import { articleSeoTitle, publishedArticles } from '../src/marketing/data/blog';
import { coefficientForMarkRate, computeCoefficients, computeFence, computeMargin, computeSurface, computeVolume, parseNumber, priceForMarkRate } from '../src/marketing/components/tools/Calculators';
import { renderPage } from './utils';

const entries = Object.entries(pages as Record<string, { title: string; description: string; noindex?: boolean }>);

describe('balises SEO', () => {
  it('titres uniques, 30 à 60 caractères (au-delà, Google tronque), avec la marque', () => {
    const titles = entries.map(([, p]) => p.title);
    expect(new Set(titles).size).toBe(titles.length);
    for (const [path, p] of entries.filter(([, p]) => !p.noindex)) {
      expect(p.title.length, `${path} : ${p.title}`).toBeGreaterThanOrEqual(30);
      expect(p.title.length, `${path} : ${p.title}`).toBeLessThanOrEqual(60);
      expect(p.title, path).toContain('Paysapro AI');
    }
  });

  it('descriptions uniques, entre 110 et 160 caractères pour les pages indexées', () => {
    const descs = entries.map(([, p]) => p.description);
    expect(new Set(descs).size).toBe(descs.length);
    for (const [path, p] of entries.filter(([, p]) => !p.noindex)) {
      expect(p.description.length, `${path} (${p.description.length})`).toBeGreaterThanOrEqual(110);
      expect(p.description.length, `${path} (${p.description.length})`).toBeLessThanOrEqual(160);
    }
  });

  it('articles publiés : title de 60 caractères au plus, extrait de 110 à 160 caractères', () => {
    for (const a of publishedArticles()) {
      expect(articleSeoTitle(a).length, a.slug).toBeLessThanOrEqual(60);
      expect(a.excerpt.length, `${a.slug} (${a.excerpt.length})`).toBeGreaterThanOrEqual(110);
      expect(a.excerpt.length, `${a.slug} (${a.excerpt.length})`).toBeLessThanOrEqual(160);
    }
  });

  it('chaque page d’atterrissage et chaque outil a ses balises', () => {
    for (const l of LANDINGS) expect(pages, l.path).toHaveProperty([l.path]);
    for (const t of TOOLS) expect(pages, t.path).toHaveProperty([t.path]);
  });

  it('le h1 de l’accueil contient l’expression principale', async () => {
    const { h1 } = await renderPage('/');
    expect(h1).toHaveTextContent(/Logiciel de devis pour paysagistes/);
  });

  it('les pages d’atterrissage ont des contenus distincts', () => {
    const intros = LANDINGS.map((l) => l.intro);
    const h1s = LANDINGS.map((l) => l.h1);
    expect(new Set(intros).size).toBe(LANDINGS.length);
    expect(new Set(h1s).size).toBe(LANDINGS.length);
    for (const l of LANDINGS) expect(l.sections.length, l.path).toBeGreaterThanOrEqual(4);
  });
});

describe('calculateurs', () => {
  it('accepte la virgule et ignore les valeurs invalides', () => {
    expect(parseNumber('2,5')).toBe(2.5);
    expect(parseNumber(' 1 200 ')).toBe(1200);
    expect(parseNumber('abc')).toBe(0);
    expect(parseNumber('-3')).toBe(0);
  });

  it('surface', () => {
    expect(computeSurface('rectangle', 4, 3)).toBe(12);
    expect(computeSurface('l', 5, 3, 2, 2)).toBe(19);
    expect(computeSurface('triangle', 6, 4)).toBe(12);
    expect(computeSurface('cercle', 2, 0)).toBeCloseTo(12.566, 3);
  });

  it('volume et poids', () => {
    const r = computeVolume(48, 10, 1.5);
    expect(r.volume).toBeCloseTo(4.8, 6);
    expect(r.tonnes).toBeCloseTo(7.2, 6);
  });

  it('clôture : poteaux = intervalles + 1, sans erreur d’arrondi', () => {
    expect(computeFence(22, 2.5)).toEqual({ net: 22, panels: 9, posts: 10 });
    expect(computeFence(20, 2.5)).toEqual({ net: 20, panels: 8, posts: 9 });
    expect(computeFence(22, 2.5, 4)).toEqual({ net: 18, panels: 8, posts: 9 });
    expect(computeFence(0, 2.5)).toEqual({ net: 0, panels: 0, posts: 0 });
  });

  it('marge : taux de marge sur le coût, taux de marque sur le prix de vente', () => {
    const r = computeMargin(1400, 2000);
    expect(r.margin).toBe(600);
    expect(r.marginRate).toBeCloseTo(42.857, 3);
    expect(r.markRate).toBeCloseTo(30, 6);
    expect(r.coefficient).toBeCloseTo(1.4286, 4);
    expect(priceForMarkRate(1400, 30)).toBeCloseTo(2000, 6);
    expect(priceForMarkRate(1400, 100)).toBeNaN();
    expect(computeMargin(0, 100).marginRate).toBeNaN();
  });

  it('le calculateur de marge donne la marge, puis le prix de vente pour un taux visé', async () => {
    const user = userEvent.setup();
    await renderPage('/outils/calcul-marge');
    expect(screen.getByRole('status')).toHaveTextContent('600 €');
    expect(screen.getByRole('status')).toHaveTextContent('30 %');
    expect(screen.getByRole('status')).toHaveTextContent('42,9 %');
    await user.click(screen.getByLabelText('Trouver mon prix'));
    const taux = screen.getByLabelText(/Taux de marque visé/);
    await user.clear(taux);
    await user.type(taux, '20');
    expect(screen.getByRole('status')).toHaveTextContent('1 750 €');
    await user.clear(taux);
    await user.type(taux, '100');
    expect(screen.getByRole('status')).toHaveTextContent('—');
  });

  it('coefficient de vente : total vendu, coefficient moyen pondéré, coefficient pour un taux de marque', () => {
    const r = computeCoefficients([
      { cost: 600, coefficient: 1.8 },
      { cost: 900, coefficient: 1.3 },
      { cost: 150, coefficient: 1.15 },
    ]);
    expect(r.cost).toBe(1650);
    expect(r.price).toBeCloseTo(2422.5, 6);
    expect(r.margin).toBeCloseTo(772.5, 6);
    expect(r.coefficient).toBeCloseTo(1.4682, 4);
    expect(r.markRate).toBeCloseTo(31.889, 3);
    expect(coefficientForMarkRate(35)).toBeCloseTo(1.5385, 4);
    expect(coefficientForMarkRate(100)).toBeNaN();
    expect(computeCoefficients([]).coefficient).toBeNaN();
  });

  it('le calculateur de coefficient se met à jour à la saisie', async () => {
    const user = userEvent.setup();
    await renderPage('/outils/coefficient-de-vente');
    expect(screen.getByRole('status')).toHaveTextContent('2 422,5 €');
    const [vegetaux] = screen.getAllByLabelText(/Coefficient/);
    await user.clear(vegetaux!);
    await user.type(vegetaux!, '2');
    expect(screen.getByRole('status')).toHaveTextContent('2 542,5 €');
  });

  it('le calculateur de surface se met à jour à la saisie', async () => {
    const user = userEvent.setup();
    await renderPage('/outils/calcul-surface');
    expect(screen.getByRole('status')).toHaveTextContent('12 m²');
    const longueur = screen.getByLabelText(/Longueur/);
    await user.clear(longueur);
    await user.type(longueur, '5,5');
    expect(screen.getByRole('status')).toHaveTextContent('16,5 m²');
    expect(screen.getByRole('status')).toHaveTextContent('18,15 m²');
  });
});

describe('calculateur intégrable', () => {
  it('la page outil propose un code d’intégration avec un lien vers le site', async () => {
    await renderPage('/outils/calcul-cloture');
    const code = (screen.getByLabelText('Code d’intégration') as HTMLTextAreaElement).value;
    expect(code).toContain('<iframe src="https://www.example.test/integrer/calcul-cloture"');
    expect(code).toContain('<a href="https://www.example.test/outils/calcul-cloture">Calcul de clôture</a>');
    expect(code).toContain('<a href="https://www.example.test/">Paysapro AI</a>');
  });

  it('la version intégrable affiche le calculateur sans menu, avec le crédit', async () => {
    await renderPage('/integrer/calcul-cloture');
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('10');
    expect(screen.getByRole('link', { name: 'Paysapro AI' })).toHaveAttribute('href', 'https://www.example.test/outils/calcul-cloture');
  });
});
