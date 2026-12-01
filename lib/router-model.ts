// A toy model of split routing. Four invented constant-product pools and a 0.3% fee.
// It is not live data and not AchSwap's router. It shows why one trade can need several pools.

export type Pool = { id: string; name: string; x: number; y: number };

export const FEE = 0.003;

// x is the USDC side, y is the EURC side. The shallow pools quote a slightly better price,
// the deep pools hold more liquidity. That tension is the whole point of the demo.
export const POOLS: Pool[] = [
  { id: "A", name: "Pool A", x: 16_000_000, y: 14_800_000 },
  { id: "B", name: "Pool B", x: 8_000_000, y: 7_440_000 },
  { id: "C", name: "Pool C", x: 4_000_000, y: 3_740_000 },
  { id: "D", name: "Pool D", x: 1_600_000, y: 1_504_000 },
];

export const MIN_SIZE = 1_000;
export const MAX_SIZE = 2_000_000;
export const SLIDER_STEPS = 1000;

function outFor(pool: Pool, input: number): number {
  const a = input * (1 - FEE);
  return (pool.y * a) / (pool.x + a);
}

// Marginal output per unit of input once `input` has already been sent to the pool.
function marginal(pool: Pool, input: number): number {
  const a = input * (1 - FEE);
  const den = pool.x + a;
  return (pool.y * pool.x * (1 - FEE)) / (den * den);
}

export type Split = {
  input: number[];
  output: number[];
  share: number[];
  splitOut: number;
  singleOut: number;
  singleIndex: number;
  gain: number;
  gainPct: number;
};

export function sizeFromSlider(position: number): number {
  const t = Math.min(Math.max(position / SLIDER_STEPS, 0), 1);
  const raw = MIN_SIZE * Math.pow(MAX_SIZE / MIN_SIZE, t);
  const digits = Math.floor(Math.log10(raw));
  const unit = Math.pow(10, Math.max(digits - 2, 0)); // three significant figures
  return Math.round(raw / unit) * unit;
}

export function splitTrade(total: number): Split {
  const steps = 400;
  const chunk = total / steps;
  const input = POOLS.map(() => 0);

  for (let s = 0; s < steps; s++) {
    let best = 0;
    let bestMarginal = -1;
    for (let i = 0; i < POOLS.length; i++) {
      const m = marginal(POOLS[i], input[i]);
      if (m > bestMarginal) {
        bestMarginal = m;
        best = i;
      }
    }
    input[best] += chunk;
  }

  const output = input.map((amount, i) => (amount > 0 ? outFor(POOLS[i], amount) : 0));
  const splitOut = output.reduce((sum, v) => sum + v, 0);

  const singles = POOLS.map((pool) => outFor(pool, total));
  let singleIndex = 0;
  for (let i = 1; i < singles.length; i++) {
    if (singles[i] > singles[singleIndex]) singleIndex = i;
  }
  const singleOut = singles[singleIndex];

  return {
    input,
    output,
    share: input.map((amount) => amount / total),
    splitOut,
    singleOut,
    singleIndex,
    gain: splitOut - singleOut,
    gainPct: (splitOut / singleOut - 1) * 100,
  };
}
