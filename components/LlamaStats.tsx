import { formatListed, formatUsd, getAchSwapLlama } from "@/lib/llama";

const WINDOWS = [
  ["day", "24 hours"],
  ["week", "7 days"],
  ["month", "30 days"],
  ["all", "All time"],
] as const;

export async function LlamaStats() {
  const stats = await getAchSwapLlama();
  if (!stats) return null;

  const listed = formatListed(stats.listedAt);
  const category = stats.category === "DEX Aggregator" ? "DEX aggregator" : stats.category;
  const listing =
    category && stats.chains.length > 0
      ? `Listed there as a ${category} on ${stats.chains.join(" and ")}${listed ? ` on ${listed}` : ""}.`
      : null;

  return (
    <section className="block llama" aria-labelledby="llama-heading">
      <div className="wrap">
        <p className="eyebrow">DefiLlama</p>
        <h2 id="llama-heading">Volume, fees, and revenue.</h2>
        <p className="lede">
          DefiLlama’s public figures for AchSwap. Refreshed about once an hour. These are not a TVL, a user count, or an audit.
        </p>
        <div className="llama-grid">
          {stats.series.map((item) => (
            <article key={item.label}>
              <h3>{item.label}</h3>
              <p className="llama-now">{formatUsd(item.window.day)}</p>
              <p className="llama-window">24 hours</p>
              <dl>
                {WINDOWS.filter(([key]) => key !== "day").map(([key, label]) => (
                  <div key={key}>
                    <dt>{label}</dt>
                    <dd>{formatUsd(item.window[key])}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
        <p className="fine">
          DefiLlama counts swaps settled by AchRouteExecutor v1 and AchRouteExecutorV2 on Arc, once per swap. Routes that settle on KyberSwap or LI.FI are excluded, and the underlying pools’ trading fees are excluded. Revenue is the protocol fee kept by the treasury Safe. DefiLlama does not publish a TVL for AchSwap. {listing}{" "}
          <a href="https://defillama.com/protocol/achswap">defillama.com/protocol/achswap</a>
        </p>
      </div>
    </section>
  );
}
