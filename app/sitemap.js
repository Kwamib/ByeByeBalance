import { GUIDES } from '../lib/guides';

const PATHS = [
  ['', 1], ['/planner', 0.9], ['/budget', 0.8], ['/calculators', 0.7],
  ['/calculators/credit-card-payoff', 0.8], ['/calculators/extra-payment', 0.8],
  ['/calculators/snowball-vs-avalanche', 0.8], ['/calculators/debt-free-date', 0.8],
  ['/home-buying', 0.6], ['/mortgage', 0.7], ['/affordability', 0.7],
  ['/guides', 0.6], ...GUIDES.map(g => [`/guides/${g.slug}`, 0.6]),
  ['/about', 0.4], ['/privacy', 0.3], ['/terms', 0.2], ['/contact', 0.3],
];

export default function sitemap() {
  const base = 'https://www.byebyebalance.com';
  // No lastModified: "now" on every build would tell Google every page changed
  // each deploy, and it learns to ignore the dates. Leave it out until there
  // are real per-page dates.
  return PATHS.map(([path, priority]) => ({ url: `${base}${path}`, changeFrequency: 'monthly', priority }));
}
