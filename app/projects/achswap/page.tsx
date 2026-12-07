import type { Metadata } from "next";
import { LlamaStats } from "@/components/LlamaStats";
import { ProjectLinks } from "@/components/ProjectLinks";
import { Router } from "@/components/Router";
import { Shot } from "@/components/Shot";

export const metadata: Metadata = {
  title: "AchSwap",
  description:
    "Case study of AchSwap, the DEX aggregator and liquidity system Asif Iqbal founded and builds on Arc Mainnet.",
};

export const revalidate = 3600;

export default function AchSwapPage() {
  return (
    <article>
      <header className="study-hero tone-cobalt">
        <div className="wide study-grid">
          <div>
            <a className="back" href="/#achswap">
              Back home
            </a>
            <p className="eyebrow">Flagship on Arc Mainnet, chain 5042</p>
            <img className="lockup" src="/assets/achswap-lockup-white.svg" alt="AchSwap" width={1537} height={301} />
            <h1>A trading system, built and kept running.</h1>
            <p className="role">Founder &amp; Principal Engineer</p>
            <p>
              AchSwap finds a price across the DEXs it supports on Arc, compares that quote with KyberSwap and LI.FI, and hands the wallet a transaction. Pricing happens off chain. Settlement happens on chain. No AchSwap server holds the tokens or the keys.
            </p>
            <ProjectLinks
              live={[
                { href: "https://trade.achswap.app/", label: "Open the app" },
                { href: "https://developer.achswap.app/", label: "Developer Portal" },
                { href: "https://trade.achswap.app/analytics", label: "Analytics" },
                { href: "https://docs.achswap.app/", label: "Documentation" },
                { href: "https://partners.circle.com/partner/achswap", label: "Circle Alliance" },
              ]}
              github={{ href: "https://github.com/achswap", label: "GitHub organization" }}
            />
          </div>
          <Shot
            src="/assets/achswap-swap.jpg"
            alt="Live AchSwap quote: 100 USDC in, 91.332269 EURC estimated out, with the gasless minimums shown"
            url="trade.achswap.app"
            width={1440}
            height={900}
            caption="Captured 30 November 2026. 100 USDC quoted to 91.332269 EURC. The screen offered gasless above USDC $5, EURC $5, and cirBTC $5."
          />
        </div>
      </header>

      <LlamaStats />

      <section className="block tone-ink demo" id="router">
        <div className="wrap demo-grid">
          <div>
            <h2 className="display">One trade, split across pools.</h2>
            <p className="lede">
              A large trade moves a single pool’s price. Drag the slider and watch the router spread it across pools.
            </p>
          </div>
          <Router />
        </div>
      </section>

      <div className="on-paper">
        <div className="page essay">
          <section className="section">
            <p className="eyebrow">The problem</p>
            <h2>Arc liquidity does not sit in one pool.</h2>
            <div className="prose">
              <p>
                A swap on Arc can touch AchSwap’s own V2 and V3 pools, Uniswap V2, V3, and V4, and other local DEXs. Each one prices differently. Arc uses USDC as gas, so the same balance can be both the asset being traded and the fee that pays for the transaction.
              </p>
              <p>
                A single AMM screen cannot see that book. An aggregator that only forwards to someone else’s router cannot enforce AchSwap’s own execution rules. The product had to own the search and the settlement.
              </p>
            </div>
          </section>

          <section className="section">
            <p className="eyebrow">Architecture</p>
            <h2>Price off chain. Settle on chain.</h2>
            <ol className="pipe">
              <li>
                <p className="where">Browser</p>
                <strong>AchSwap app</strong>
                <p>Collects the trade, shows the quote, and asks the wallet to sign.</p>
              </li>
              <li>
                <p className="where">Servers</p>
                <strong>API and router</strong>
                <p>The router keeps pool state in memory. The API validates requests and applies rate limits.</p>
              </li>
              <li>
                <p className="where">External</p>
                <strong>KyberSwap, LI.FI</strong>
                <p>Independent quotes. The swap page ranks them against AchSwap’s own route after gas.</p>
              </li>
              <li>
                <p className="where">Arc</p>
                <strong>Executors</strong>
                <p>AchRouteExecutorV2 settles an AchSwap route. AchSponsoredExecutorV3 settles a gasless order as signed.</p>
              </li>
            </ol>
            <div className="prose">
              <p>
                The partner Developer API (<code>/api/v1/quote</code>, <code>/api/v1/swap</code>,{" "}
                <code>/api/v1/tokens</code>, and <code>/api/v1/volume</code>) is the AchSwap path only. It returns{" "}
                <code>AchRouteExecutorV2</code> transactions with no KyberSwap or LI.FI routes, and identical quotes
                inside three seconds share one result. Integrators manage free self-service keys, live Playground calls,
                and 90-day quoted vs routed volume telemetry at{" "}
                <a href="https://developer.achswap.app/">developer.achswap.app</a> (see the{" "}
                <a href="/projects/developer-api">Developer API case study</a>).
              </p>
              <p>
                A public <a href="https://trade.achswap.app/analytics">Analytics</a> page aggregates verified on-chain
                executor events and LI.FI transfer records into daily swap and bridge volume, top pairs and tokens, and
                a separate routing-source breakdown across AchSwap, KyberSwap, and LI.FI without exposing wallet
                addresses or fee revenue.
              </p>
            </div>
          </section>

          <section className="section">
            <p className="eyebrow">Routing</p>
            <h2>An indexed book, then a simulated plan.</h2>
            <div className="prose">
              <p>
                The router discovers pools, follows factory and pool events, and prices candidates with each pool’s own integer math, including that pool’s fee. Its Pricing V2 engine searches direct routes and routes of up to four hops through liquid intermediates such as USDC, EURC, and cirBTC, solving continuous KKT split allocations with exact pairwise polish across up to eight branches when a split pays more after gas.
              </p>
              <p>
                Before an AchSwap quote is shown, the exact <code>execute()</code> call is simulated against the live contracts at the quote’s block. The number on screen is what that call paid. If the simulation pays slightly less, within 1 basis point, the lower amount is shown. If it pays less than that, the route is corrected or dropped. A quote that does not reproduce is not shown.
              </p>
              <p>
                The quote is exact for that block. It is not a promise about the next block. If pools move before mining, the transaction pays the new amount, or reverts when that amount is under the on-chain minimum. Tokens with transfer taxes, reflection, rebasing, or transfer restrictions are not routed, because the executor requires the requested amount to arrive exactly.
              </p>
              <p>
                Exact output is quoted by AchSwap’s router only. The transaction is still an exact-input swap, with the requested output as the minimum. KyberSwap and LI.FI quotes on the page are exact input.
              </p>
            </div>
          </section>

          <section className="section">
            <p className="eyebrow">Execution</p>
            <h2>One transaction, a fee, a minimum on the balance received.</h2>
            <div className="prose">
              <p>
                AchRouteExecutorV2 replaced the previous executor on 20 October 2026. It runs an exact-input plan through adapters and reads the live protocol fee from <code>feeConfig()</code> (version 3 on chain). Since 3 December 2026, regular and Developer API swaps carry a 0% AchSwap protocol fee (<code>protocolFeeBps = 0</code>), while gasless swaps collect 0.12% via the sponsored path to cover relayer gas and LI.FI bridges carry 0.25%. The contract caps the protocol fee at 1%. A fee increase waits two days, and a plan built under an old fee version does not silently pay the new one. An optional partner fee, also capped at 1%, is paid directly in the output token for the integrating application.
              </p>
              <p>
                The recipient’s balance has to rise by at least the signed minimum, measured after fees, or the call reverts. The executor holds nothing between transactions. It pulls only the caller’s input. The owner can pause, disable an adapter, and schedule a new adapter or a higher fee. The owner cannot move user funds, point an existing adapter id at different code, or renounce ownership. Ownership currently sits with the deployer address, not a multisig.
              </p>
              <p>
                A route can carry 8 branches and 32 steps, with at most 8 steps on a branch. Adapters settle V2 pairs, V3 and Slipstream pools, Uniswap V4 including hooked pools, Lunya pools, and Virtuals launch curves. Adapter 7 covers Aero CL’s newer factory, and Adapter 8 (<code>AchInfinityCLAdapterV2</code>, activated at block 30,517,688) settles hook-free PancakeSwap Infinity CL pools indexed natively by the router. The executor does not discover the route. Anyone can encode a plan.
              </p>
              <p>
                AchSwap’s own V2 and V3 liquidity is live. V3 fee tiers are 0.01%, 0.05%, 0.30%, 1%, and 10%. AchSwap’s own V4 liquidity contracts are not deployed. Uniswap V4 is routed as an external protocol. USDC needs no approval on an AchSwap route: it can be paid from the native balance. Native USDC and the <code>0x3600</code> USDC contract are one balance.
              </p>
              <p>
                AchSwap’s docs report an internal gas comparison: 77 live routes, same block, median gas from about 861,000 on the previous executor to about 646,000 on V2. That is AchSwap’s own measurement, not an independent benchmark.
              </p>
            </div>
          </section>

          <section className="section">
            <p className="eyebrow">Gasless</p>
            <h2>One Permit2 signature. The relayer pays the gas.</h2>
            <div className="prose">
              <p>
                Gasless swaps are live for exact-input trades from USDC, EURC, or cirBTC, above a minimum the app shows. On 30 November 2026 that line read USDC $5, EURC $5, and cirBTC $5. The first use of a token still needs an ordinary approval to Permit2. After that, the user signs one witness that binds the token, the amount, the target, the output, the minimum, the recipient, and a hash of the calldata.
              </p>
              <p>
                AchSponsoredExecutorV3 pulls exactly that input through Permit2 and calls an allowlisted target: KyberSwap, LI.FI, or AchRouteExecutorV2. An allowlisted relayer can submit the order unchanged, or refuse to submit it. It cannot rewrite the trade. The nonce can be used once. The relay refuses deadlines more than three hours ahead. If the call reverts, the Permit2 transfer reverts with it.
              </p>
            </div>
          </section>

          <section className="section">
            <p className="eyebrow">Agents</p>
            <h2>An assistant can prepare a trade. It cannot hold the key.</h2>
            <div className="prose">
              <p>
                AchSwap runs a remote MCP server at trade.achswap.app/mcp. Clients that speak remote MCP can read balances, tokens, prices, and pools, and can prepare swaps, bridges, and liquidity changes.
              </p>
              <p>
                Manual mode sends every transaction through the user’s own wallet. Steps are simulated first. Approvals default to the exact amount. Prepared transactions expire. At most five sit open, and one is sent per wallet at a time.
              </p>
              <p>
                Automatic mode trades from an agent wallet: a MetaMask Delegation Framework smart account that the user’s wallet owns. The chain allows calls only to AchSwap’s executor, AchSwap’s V2 router and V3 position manager, and pinned LI.FI bridge targets, and only from AchSwap’s relayers, until the permission expires or the user revokes it. Per-trade size, daily limits, slippage, and verified-token checks are AchSwap’s own checks. A compromised relayer could trade badly inside those fences, up to what was deposited. The docs tell users to deposit only what they want an assistant to trade.
              </p>
            </div>
          </section>

          <section className="section">
            <p className="eyebrow">Boundaries</p>
            <h2>What is public, and what it does not mean.</h2>
            <div className="split">
              <article>
                <h3>No published audit</h3>
                <p>
                  The team has done internal review. The docs say an internal review is not an independent audit. Live AchSwap contracts were source-verified on ArcScan, checked in the docs on 20 October 2026. Source verification shows the bytecode. It does not prove the code is safe.
                </p>
              </article>
              <article>
                <h3>Circle Alliance Directory</h3>
                <p>
                  AchSwap is listed under DeFi Apps and Bridge Apps, on Arc, last updated 22 September 2026. Circle’s disclaimer on that page says a listing is third-party content and is not an endorsement, recommendation, or validation. There is no grant, investment, or user-count claim on this page.
                </p>
              </article>
            </div>
            <div className="prose">
              <p>
                KyberSwap and LI.FI routes settle on those protocols’ contracts. Bridge timing is LI.FI’s. Explore market data comes from DEX Screener. A hook, a token tax, or a moved pool can change the result. The minimum is the protection that still applies.
              </p>
              <p className="note">
                On 9 October 2026, Manny (<a href="https://x.com/0x_manny1">@0x_manny1</a>), whose X bio reads “Architect @arc”, posted that he had added liquidity to the USDC/EURC pool on AchSwap and named V2 and V3 liquidity, routing across DEXs, and USDC gas. That is one person’s public post. It is not an official Arc award. <a href="https://x.com/0x_manny1/status/2108536071130607926">Read the post</a>.
              </p>
            </div>
          </section>

          <section className="section">
            <p className="eyebrow">A year of building</p>
            <h2>From a first repository to the system that is live.</h2>
            <ol className="timeline">
              <li>
                <time dateTime="2025-11">Nov 2025</time>
                <span>The first AchSwap repository is created. That is the earliest date in the git history I can show.</span>
              </li>
              <li>
                <time dateTime="2026-02">Feb 2026</time>
                <span>A v3 application repository and a separate MCP repository exist.</span>
              </li>
              <li>
                <time dateTime="2026-03">Mar 2026</time>
                <span>A dedicated API repository is opened.</span>
              </li>
              <li>
                <time dateTime="2026-07">Jul 2026</time>
                <span>The contracts monorepo is opened. It is private.</span>
              </li>
              <li>
                <time dateTime="2026-08">Aug 2026</time>
                <span>The current application monorepo is assembled and is still the tree I work in.</span>
              </li>
              <li>
                <time dateTime="2026-09">Sep 2026</time>
                <span>Listed in the Circle Alliance Directory.</span>
              </li>
              <li>
                <time dateTime="2026-10">Oct 2026</time>
                <span>AchRouteExecutorV2 replaces the previous executor. Gasless execution and permission-based MCP shipping are part of the live model.</span>
              </li>
              <li>
                <time dateTime="2026-11">Nov 2026</time>
                <span>The mainnet app, docs, gasless swaps, liquidity, bridge, and agent wallet are the system in production.</span>
              </li>
              <li>
                <time dateTime="2026-12">Dec 2026</time>
                <span>Protocol fee lowered to 0% on regular and API swaps (feeConfig v3), self-service Developer Portal launched at developer.achswap.app, Pricing V2 KKT optimizer and PancakeSwap Infinity CL adapter 8 shipped, and protocol Analytics upgraded with per-routing-source volume.</span>
              </li>
            </ol>
          </section>

          <section className="section">
            <p className="eyebrow">My role</p>
            <h2>I conceived it, designed it, and built the core.</h2>
            <div className="prose">
              <p>
                I am the founder and the principal engineer. The core is mine: the protocol architecture, the routing engine, the smart-contract systems, the APIs, the backend, the deployment, the security boundaries, and the agent integration. I still maintain them.
              </p>
              <p>
                Sukanto (Sukanto01899) has done real implementation work inside the product. On the current monorepo, counted 29 November 2026, his account had 61 commits: the Explore page, liquidity and quests interface work, a gasless relay verification change, Circle wallet integration, and LI.FI bridge configuration. Asif2902 had 1,238 commits on that tree the same day. On the separate Developer Portal, Sukanto built the authentication setup and origin/account snapshot wiring while I built the Developer API backend and the full portal UI, playground, and telemetry. The count is a record of the history, not the definition of the role. The architecture and the core protocol are mine.
              </p>
              <p>
                The application and Developer Portal repositories are private. This page links the public AchSwap organization. The behavior above is what the public docs describe and what the live app exposes.
              </p>
              <ProjectLinks
                live={[
                  { href: "https://trade.achswap.app/", label: "Open the app" },
                  { href: "https://developer.achswap.app/", label: "Developer Portal" },
                  { href: "/projects/developer-api", label: "Developer API details" },
                  { href: "https://docs.achswap.app/", label: "Documentation" },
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
