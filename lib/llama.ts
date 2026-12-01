// DefiLlama's public API for AchSwap. Volume is the aggregators adapter.
// Fees and revenue are the fees adapter with an explicit data type.
// There is no TVL series for this protocol. Do not invent one.

const PROTOCOL = "achswap";
const REVALIDATE_SECONDS = 3600;

export type LlamaWindow = {
  day: number | null;
  week: number | null;
  month: number | null;
  all: number | null;
};

export type LlamaSeries = {
  label: string;
  window: LlamaWindow;
};

export type AchSwapLlama = {
  category: string | null;
  chains: string[];
  listedAt: number | null;
  series: LlamaSeries[];
};

type Summary = {
  category?: unknown;
  chains?: unknown;
  listedAt?: unknown;
  total24h?: unknown;
  total7d?: unknown;
  total30d?: unknown;
  totalAllTime?: unknown;
};

function pickNumber(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function pickWindow(body: Summary): LlamaWindow {
  return {
    day: pickNumber(body.total24h),
    week: pickNumber(body.total7d),
    month: pickNumber(body.total30d),
    all: pickNumber(body.totalAllTime),
  };
}

function hasNumber(window: LlamaWindow): boolean {
  return Object.values(window).some((value) => value != null);
}

async function readSummary(url: string): Promise<Summary | null> {
  try {
    const response = await fetch(url, {
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return null;
    const body: unknown = await response.json();
    if (!body || typeof body !== "object") return null;
    return body as Summary;
  } catch {
    return null;
  }
}

export async function getAchSwapLlama(): Promise<AchSwapLlama | null> {
  const [volumeBody, feesBody, revenueBody] = await Promise.all([
    readSummary(`https://api.llama.fi/summary/aggregators/${PROTOCOL}`),
    readSummary(`https://api.llama.fi/summary/fees/${PROTOCOL}?dataType=dailyFees`),
    readSummary(`https://api.llama.fi/summary/fees/${PROTOCOL}?dataType=dailyRevenue`),
  ]);

  const source = volumeBody ?? feesBody ?? revenueBody;
  if (!source) return null;

  const series: LlamaSeries[] = [];
  const volume = volumeBody ? pickWindow(volumeBody) : null;
  const fees = feesBody ? pickWindow(feesBody) : null;
  const revenue = revenueBody ? pickWindow(revenueBody) : null;
  if (volume && hasNumber(volume)) series.push({ label: "Volume", window: volume });
  if (fees && hasNumber(fees)) series.push({ label: "Fees", window: fees });
  if (revenue && hasNumber(revenue)) series.push({ label: "Revenue", window: revenue });
  if (series.length === 0) return null;

  const chains = Array.isArray(source.chains)
    ? source.chains.filter((chain): chain is string => typeof chain === "string" && chain.length > 0)
    : [];

  return {
    category: typeof source.category === "string" ? source.category : null,
    chains,
    listedAt: pickNumber(source.listedAt),
    series,
  };
}

export function formatUsd(value: number | null): string {
  if (value == null) return "—";
  const digits = Math.abs(value) < 1000 ? 2 : 0;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

export function formatListed(unixSeconds: number | null): string | null {
  if (unixSeconds == null) return null;
  const date = new Date(unixSeconds * 1000);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
