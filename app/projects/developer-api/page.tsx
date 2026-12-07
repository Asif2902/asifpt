import type { Metadata } from "next";
import { ProjectLinks } from "@/components/ProjectLinks";
import { Shot } from "@/components/Shot";

export const metadata: Metadata = {
  title: "AchSwap Developer API",
  description:
    "Case study of the AchSwap Developer API and self-service Developer Portal on Arc Mainnet (chain 5042): simulated exact-input quotes, swap builders, partner fees, and 90-day telemetry.",
};

export default function DeveloperApiPage() {
  return (
    <article>
      <header className="study-hero tone-cobalt">
        <div className="wide study-grid">
          <div>
            <a className="back" href="/#api">
              Back home
            </a>
            <p className="eyebrow">REST API &amp; Portal · Arc Mainnet, chain 5042</p>
            <h1>One REST API for Arc liquidity.</h1>
            <p className="role">Principal Engineer — API, portal, playground &amp; telemetry (auth by Sukanto)</p>
            <p>
              The AchSwap Developer API gives apps, wallets, and trading bots direct programmatic access to AchSwap’s
              indexed router and AchRouteExecutorV2 over four REST endpoints. The self-service Developer Portal at{" "}
              <code>developer.achswap.app</code> issues keys instantly, tracks rolling 90-day telemetry, and lets
              integrators test live Arc Mainnet requests in a browser playground.
            </p>
            <ProjectLinks
              live={[
                { href: "https://developer.achswap.app/", label: "Open Developer Portal" },
                { href: "https://docs.achswap.app/developers/developer-api", label: "API documentation" },
                { href: "https://docs.achswap.app/developers/developer-dashboard", label: "Dashboard guide" },
              ]}
              github={{ href: "https://github.com/achswap", label: "GitHub organization" }}
            />
          </div>
          <Shot
            src="/assets/devportal-landing.jpg"
            alt="AchSwap Developer Portal landing screen with an example USDC to EURC quote and Google and GitHub sign-in"
            url="developer.achswap.app"
            width={1024}
            height={538}
            caption="Captured 7 December 2026. The Developer Portal landing screen on Arc Mainnet (chain 5042), with instant Google or GitHub sign-in."
          />
        </div>
      </header>

      <div className="on-paper">
        <div className="page essay">
          <section className="section">
            <p className="eyebrow">The surface</p>
            <h2>Four endpoints. AchSwap routes only. Zero protocol fee.</h2>
            <div className="prose">
              <p>
                Partner requests run exclusively on AchSwap’s own indexed router and settle through{" "}
                <code>AchRouteExecutorV2</code>. KyberSwap and LI.FI are not mixed into partner responses, and no
                upstream aggregator credentials or internal router diagnostics leave the server. Regular and Developer
                API swaps carry a 0% AchSwap protocol fee (<code>fees.protocolBps: 0</code>, read live from{" "}
                <code>feeConfig()</code> version 3 on chain).
              </p>
              <p>
                Integrators can attach an optional partner fee from 0 to 100 bps (<code>feeBps</code> +{" "}
                <code>feeRecipient</code>). <code>AchRouteExecutorV2</code> pays that fee directly in the output token
                inside the same swap transaction, and both <code>amountOut</code> and <code>minAmountOut</code> are
                returned net of fees.
              </p>
            </div>
            <table className="compare">
              <thead>
                <tr>
                  <th>Endpoint</th>
                  <th>What it returns</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <code>POST /api/v1/quote</code>
                  </td>
                  <td>
                    Verified exact-input quote across every indexed Arc liquidity source, net output, price impact, gas
                    estimate, and fee breakdown. Identical quotes share a 3-second cache.
                  </td>
                </tr>
                <tr>
                  <td>
                    <code>POST /api/v1/swap</code>
                  </td>
                  <td>
                    Ready-to-sign <code>AchRouteExecutorV2.execute()</code> calldata and approval target, simulated
                    from the caller’s sender address before return (returns <code>409</code> with the executor revert
                    reason if simulation fails).
                  </td>
                </tr>
                <tr>
                  <td>
                    <code>GET /api/v1/tokens</code>
                  </td>
                  <td>
                    Listed Arc Mainnet tokens with decimals, symbols, and addresses, distinguishing 18-decimal native
                    USDC (<code>0x0000…</code>, sent as <code>msg.value</code> with no approval) from 6-decimal ERC-20
                    USDC (<code>0x3600…</code>).
                  </td>
                </tr>
                <tr>
                  <td>
                    <code>GET /api/v1/volume</code>
                  </td>
                  <td>
                    Key-scoped quoted and on-chain settled volume over <code>1d</code>, <code>3d</code>,{" "}
                    <code>7d</code>, <code>30d</code>, or <code>90d</code> windows.
                  </td>
                </tr>
              </tbody>
            </table>
          </section>

          <section className="section">
            <p className="eyebrow">Request lifecycle</p>
            <h2>Validated at the edge, simulated before a wallet ever sees it.</h2>
            <ol className="pipe">
              <li>
                <p className="where">1 · Auth &amp; limits</p>
                <strong>Bearer or API key</strong>
                <p>
                  Keys authenticate via <code>Authorization: Bearer</code> (or <code>X-API-Key</code>). Only SHA-256
                  key hashes are stored in SQLite.
                </p>
              </li>
              <li>
                <p className="where">2 · Route</p>
                <strong>Pricing V2</strong>
                <p>
                  The indexed router computes multi-hop and split routes across Arc V2, V3, Slipstream, Uniswap V4,
                  Lunya, Virtuals, and PancakeSwap Infinity CL pools.
                </p>
              </li>
              <li>
                <p className="where">3 · Simulate</p>
                <strong>Live eth_call</strong>
                <p>
                  Quotes verify against <code>AchRouteExecutorV2</code> at the quote block. <code>/swap</code> simulates
                  from the sender’s address before returning calldata.
                </p>
              </li>
              <li>
                <p className="where">4 · Settle &amp; track</p>
                <strong>On-chain attribution</strong>
                <p>
                  Quoted volume and confirmed on-chain routed volume are recorded separately and roll into the portal’s
                  90-day analytics dashboard.
                </p>
              </li>
            </ol>
          </section>

          <section className="section">
            <p className="eyebrow">Self-service portal</p>
            <h2>Instant free keys, live playground, 90-day telemetry.</h2>
            <div className="prose">
              <p>
                Developers sign in at <a href="https://developer.achswap.app/">developer.achswap.app</a> with Google or
                GitHub (accounts sharing the same verified email link automatically) and issue a free key immediately:
                60 calls per minute, up to 10 requests in flight, and one active key slot with instant revocation and
                rotation. Keys are shown once at creation, revoked rather than deleted for auditability, and can be
                raised to custom rate limits through AchSwap’s admin panel.
              </p>
              <p>
                The dashboard separates <strong>Quoted volume (USD)</strong> from <strong>Routed volume (USD)</strong>{" "}
                across selectable <code>1D</code>, <code>3D</code>, <code>7D</code>, <code>30D</code>, and{" "}
                <code>90D</code> windows, alongside p50/p95 latency, failure breakdowns, protocol and token mix, and
                confirmed on-chain partner-fee swaps. An interactive two-step Playground sends live requests through a
                server-side proxy (so keys stay session-only and never require browser CORS headers) and generates
                copyable cURL, JavaScript, and Python snippets.
              </p>
            </div>
          </section>

          <section className="section">
            <p className="eyebrow">Isolation &amp; boundaries</p>
            <h2>Partner traffic cannot take down the swap page.</h2>
            <div className="split">
              <article>
                <h3>Strict traffic isolation</h3>
                <p>
                  Partner API keys are completely separate from internal <code>/api/quote</code> keys. Traffic sits
                  behind a dedicated nginx rate-limit zone (16 KB body cap), per-key token buckets, per-key concurrency
                  caps (10–20 in flight), global caps (128 in flight, 60,000 requests/min, 12,000 swaps/min), timeouts
                  on every router call, and an instant <code>429</code>/<code>503</code> fast-fail when any ceiling is
                  hit.
                </p>
              </article>
              <article>
                <h3>Server-side credentials</h3>
                <p>
                  API responses carry no CORS headers, keeping partner keys out of client-side browser bundles. Key
                  records live in <code>data/developer-api.sqlite</code> and portal account links snapshot separately to
                  off-box Cloudflare R2 backups on a rolling schedule.
                </p>
              </article>
            </div>
          </section>

          <section className="section">
            <p className="eyebrow">My role</p>
            <h2>Full API and portal implementation; auth built by Sukanto.</h2>
            <div className="prose">
              <p>
                I designed and implemented the Developer API backend (<code>/api/v1</code> endpoints, key hashing and
                rate-limiting store, sender simulation, partner-fee execution, 90-day telemetry separating quoted vs
                routed volume, and admin controls) as well as the Developer Portal application — the split-screen
                landing page, dashboard analytics charts, API key management, interactive Playground, Docs Drawer,
                responsive mobile layout, SEO/metadata, and deployment pipeline.
              </p>
              <p>
                Authentication (NextAuth OAuth provider setup, origin validation, and account snapshot wiring) was built
                by Sukanto (<code>Sukanto01899</code>). Both the AchSwap application and Developer Portal repositories
                are private, so this page links the live portal, the public documentation, and the AchSwap GitHub
                organization.
              </p>
              <ProjectLinks
                live={[
                  { href: "https://developer.achswap.app/", label: "Open Developer Portal" },
                  { href: "https://docs.achswap.app/developers/developer-api", label: "API documentation" },
                  { href: "/projects/achswap", label: "AchSwap case study" },
                ]}
                github={{ href: "https://github.com/achswap", label: "GitHub organization" }}
              />
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
