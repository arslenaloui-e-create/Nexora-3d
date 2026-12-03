import { db } from './db';
import { PORTFOLIO_SEED, parseImages } from './portfolio-data';

export type PortfolioEntry = {
  id: string | null;
  title: string;
  description: string;
  category: string;
  technologies: string;
  tags: string;
  images: string[];
};

// Réalisations visibles, dans l'ordre choisi dans l'admin. Si la table est encore
// vide (seed pas lancé), on affiche les 11 vraies réalisations d'origine plutôt
// qu'une page vide ; elles n'ont pas de page détail tant qu'elles ne sont pas en base.
export async function getPortfolio(): Promise<PortfolioEntry[]> {
  try {
    const rows = await db.portfolioItem.findMany({ where: { visible: true }, orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }] });
    if (rows.length) return rows.map(r => ({ ...r, images: parseImages(r.images) }));
    if (await db.portfolioItem.count()) return [];
  } catch {
    // Fallback gracefully to the built-in studio seed portfolio if DB is unreachable
  }
  return PORTFOLIO_SEED.map(p => ({ ...p, id: null }));
}

export function getLabEntries(items: PortfolioEntry[]) {
  const explicitLab = items.filter(
    (item) =>
      /lab/i.test(item.category) ||
      item.tags
        .split(',')
        .some((t) => t.trim().toLowerCase() === 'lab'),
  );

  const source =
    explicitLab.length > 0
      ? explicitLab
      : items.filter((item) =>
          /robotique|drone|cinématique|mécanique/i.test(`${item.category} ${item.tags}`),
        );

  return source.slice(0, 3).map((item, idx) => ({
    id: item.id || `lab-${idx + 1}`,
    href: item.id ? `/portfolio/${item.id}` : '/portfolio',
    title: item.title,
    description: item.description,
    category: item.category,
    images: item.images,
  }));
}
