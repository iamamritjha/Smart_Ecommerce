const CROSS_SELL_MAP = {
  shirts: ["jeans", "pants", "shoes"],
  jeans: ["shirts", "tshirts", "belts"],
  shoes: ["socks", "jeans"],
  phones: ["cases", "chargers", "earphones"],
  laptops: ["mice", "keyboards", "bags"],
};

export function normalizeCategory(cat) {
  return String(cat || "").trim().toLowerCase();
}

export function deriveInterestCategories({ preferencesCategories, browsingCategories }) {
  const pref = (preferencesCategories || []).map(normalizeCategory).filter(Boolean);
  const browse = (browsingCategories || []).map(normalizeCategory).filter(Boolean);

  const score = new Map();
  for (const c of pref) score.set(c, (score.get(c) || 0) + 2);
  for (const c of browse.slice(-30)) score.set(c, (score.get(c) || 0) + 1);

  return [...score.entries()].sort((a, b) => b[1] - a[1]).map(([c]) => c);
}

export function expandCrossSell(categories) {
  const out = new Set(categories);
  for (const c of categories) {
    const mapped = CROSS_SELL_MAP[c];
    if (mapped) mapped.map(normalizeCategory).forEach((x) => out.add(x));
  }
  return [...out];
}

