
const BAD = [/hydrogenated/i, /(red|yellow|blue) ?(\d+)/i, /aspartame|acesulfame|sucralose/i, /high fructose corn syrup/i, /(canola|soy|corn) oil/i];
const WARN = [/natural flavors/i, /maltodextrin/i, /gum \w+/i];

export type Score = {score: number; issues: string[]};

export function cleanScore(ingredients: string): Score {
  let score = 100; const issues: string[] = [];
  for (const r of BAD) if (r.test(ingredients)) { score -= 30; issues.push(`Avoid: ${r.source}`); }
  for (const r of WARN) if (r.test(ingredients)) { score -= 10; issues.push(`Caution: ${r.source}`); }
  if (score < 0) score = 0; return { score, issues };
}
