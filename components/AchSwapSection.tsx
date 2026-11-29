import { ProjectLinks } from "@/components/ProjectLinks";

export function AchSwapSection() {
  return (
    <section className="ach" id="work">
      <div className="wrap-wide" id="achswap">
        <div className="ach-head">
          <div>
            <p className="flag">Flagship · Arc Mainnet · chain 5042</p>
            <img className="lockup" src="/assets/achswap-lockup-white.svg" alt="AchSwap" />
            <h2>The trading system I have been building since November 2025.</h2>
            <p>
              AchSwap is a decentralized exchange aggregator and liquidity venue on Arc. Its own router reads pools from the DEXs it supports, compares that result with KyberSwap and LI.FI, and prepares the route expected to leave the most after fees and gas. Users keep custody. A server never holds their keys.
            </p>
            <ProjectLinks
              light
              live={[
                { href: "https://trade.achswap.app/", label: "Open the app" },
                { href: "https://docs.achswap.app/", label: "Documentation" },
              ]}
              github={{ href: "https://github.com/achswap", label: "GitHub" }}
            />
          </div>
          <div>
            <p className="meta">Founder &amp; Principal Engineer</p>
            <p>
              I conceived AchSwap, designed the architecture, and built the routing engine, the execution path, the API, the gasless relay, and the MCP server. I deploy and maintain them. The commit history is one record of that implementation, not the definition of the role. On the current monorepo, GitHub account Asif2902 has 1,238 commits.
            </p>
            <p>
              Sukanto (Sukanto01899) has 61 commits on that repository: the Explore page, liquidity and quests interface work, a gasless relay verification change, Circle wallet integration, and LI.FI bridge configuration. That is real implementation work inside the product. The architecture and the core protocol are mine.
            </p>
          </div>
        </div>

        <figure className="frame">
          <div className="frame-bar" aria-hidden="true">
            <span className="dot" />
            <span className="dot" />
            <span className="dot" />
            trade.achswap.app
          </div>
          <img
            src="/assets/achswap-trade.jpg"
            alt="AchSwap swap screen on Arc, with USDC to EURC and a gasless option"
            width={1440}
            height={900}
          />
        </figure>
        <p className="caption">
          The live swap screen, captured 29 November 2026. USDC to EURC. Gasless was offered above the minimums shown in the app.
        </p>

        <div className="stats">
          <div>
            <strong>Arc Mainnet</strong>
            <span>Chain ID 5042. Gas is USDC.</span>
          </div>
          <div>
            <strong>Live</strong>
            <span>Swap, liquidity, bridge, API, MCP.</span>
          </div>
          <div>
            <strong>0.12%</strong>
            <span>Protocol fee on an AchSwap route, taken once on the output.</span>
          </div>
          <div>
            <strong>No public audit</strong>
            <span>Live contracts are source-verified on ArcScan. Verification is not an audit.</span>
          </div>
        </div>

        <div className="chapters">
          <article className="chapter">
            <p className="num">01 — Problem</p>
            <div>
              <h3>Arc liquidity does not sit in one pool.</h3>
              <p>
                A swap on Arc can touch AchSwap’s own V2 and V3 pools, Uniswap V2, V3, and V4, and other local DEXs. Each one prices differently. Arc also uses USDC as gas, so the same balance is both the asset being traded and the fee that pays for the transaction.
              </p>
              <p>
                A single AMM interface cannot see that whole book. An aggregator that only forwards to someone else’s router cannot enforce AchSwap’s own execution rules. The product had to own both the search and the settlement.
              </p>
            </div>
          </article>

          <article className="chapter">
            <p className="num">02 — Architecture</p>
            <div>
              <h3>Price off chain. Settle on chain. Keys stay in the wallet.</h3>
              <div className="flow">
                <article>
                  <p className="where">Browser</p>
                  <h4>AchSwap app</h4>
                  <p>Collects the trade, shows the quote, and asks the wallet to sign.</p>
                </article>
                <article>
                  <p className="where">Servers</p>
                  <h4>API and router</h4>
                  <p>The router keeps pool state in memory, updated from Arc. The API validates requests and applies rate limits.</p>
                </article>
                <article>
                  <p className="where">External</p>
                  <h4>KyberSwap, LI.FI</h4>
                  <p>Independent quotes. The swap page ranks them against AchSwap’s own route after gas.</p>
                </article>
                <article>
                  <p className="where">Arc</p>
                  <h4>Executors</h4>
                  <p>AchRouteExecutorV2 settles an AchSwap route. AchSponsoredExecutorV3 settles a gasless order exactly as signed.</p>
                </article>
              </div>
              <p>
                The partner Developer API is the left-hand path only. It returns AchRouteExecutorV2 transactions. It does not return KyberSwap or LI.FI routes.
              </p>
            </div>
          </article>

          <article className="chapter">
            <p className="num">03 — Routing</p>
            <div>
              <h3>An in-memory book, then a simulated plan.</h3>
              <p>
                The indexed router discovers pools, follows factory and pool events, and prices candidates with each pool’s own integer math. It searches direct routes and routes through one or two hubs, and it can split a trade across pools. The public docs describe this as up to three hops.
              </p>
              <p>
                Before an AchSwap quote is shown, the plan is executed as an <code>eth_call</code> against the live contracts. The number on screen is what that call paid at that block. It is exact for that state, and it is not a promise about the next block. If the pools move before mining, the on-chain minimum either holds or the transaction reverts.
              </p>
            </div>
          </article>

          <article className="chapter">
            <p className="num">04 — Execution</p>
            <div>
              <h3>One transaction, adapters, a fee, a minimum on the balance you actually receive.</h3>
              <p>
                AchRouteExecutorV2, deployed 20 October 2026, executes the route in one transaction. A plan can carry up to 8 branches and 32 steps. Adapters settle V2 pairs, V3 and Slipstream pools, Uniswap V4 including hooked pools, Lunya pools, and Virtuals launch curves. The executor does not discover the route. The router does. Anyone can encode a plan.
              </p>
              <p>
                The contract pulls only the caller’s input, charges 0.12% once on the final output, and pays that fee to the treasury Safe in the same transaction. The fee cap in the contract is 1%. A fee increase waits two days, and a plan built under the old fee does not silently pay the new one. The recipient’s balance has to rise by at least the minimum, or the whole call reverts. The executor holds nothing between transactions.
              </p>
              <p>
                AchSwap’s own V4 liquidity contracts are not deployed. Uniswap V4 is routed as an external protocol. V2 and V3 liquidity on AchSwap’s own factories is live, including concentrated ranges at 0.01%, 0.05%, 0.3%, 1%, and 10%.
              </p>
            </div>
          </article>

          <article className="chapter">
            <p className="num">05 — API</p>
            <div>
              <h3>Quotes and ready-to-sign transactions for other applications.</h3>
              <p>
                The Developer API is live by API key. An integrator can request a quote and a swap transaction for AchSwap’s router, with an optional fee for their own app. Identical quotes inside a few seconds share one result. The API simulates swap transactions from the sender when it can, and it says so when a simulation did not run.
              </p>
              <p>Announced publicly on 9 October 2026. The reference is in the docs, not a private spec.</p>
            </div>
          </article>

          <article className="chapter">
            <p className="num">06 — Gasless</p>
            <div>
              <h3>One Permit2 signature. A relayer pays the gas. The contract checks the signature.</h3>
              <p>
                Gasless swaps are live for exact-input trades from USDC, EURC, or cirBTC, above a minimum the app shows. On 29 November 2026 the swap screen displayed USDC $5, EURC $5, and cirBTC $5. The first use of a token still needs an ordinary approval to Permit2. After that, the user signs one witness that binds the token, the amount, the target, the output, the minimum, the recipient, and a hash of the calldata.
              </p>
              <p>
                AchSponsoredExecutorV3 pulls exactly that input through Permit2 and calls an allowlisted target: KyberSwap, LI.FI, or AchRouteExecutorV2. An allowlisted relayer can submit the order unchanged, or not submit it. It cannot rewrite the trade. The nonce can be used once. The relay refuses deadlines more than three hours ahead. If the call reverts, the Permit2 transfer reverts with it and the relayer has paid the gas.
              </p>
            </div>
          </article>

          <article className="chapter">
            <p className="num">07 — Security boundaries</p>
            <div>
              <h3>What the chain enforces, and what it does not.</h3>
              <p>
                There is no published independent audit. The team has done internal review. The docs say that plainly, and they say an internal review is not an audit. Live AchSwap contracts were source-verified on ArcScan, last checked in the docs on 20 October 2026. Source verification shows the bytecode. It does not prove the code is safe.
              </p>
              <p>
                The owner of AchRouteExecutorV2 can pause, disable an adapter, and schedule a new adapter or a higher fee behind a two-day delay. The owner cannot move user funds, retarget an existing adapter id, or apply a new fee to a plan built under the old one. Contract ownership currently sits with the deployer address, not a multisig. The fee recipient is the treasury Safe.
              </p>
              <p>
                KyberSwap and LI.FI routes settle on those protocols’ contracts. Bridge timing is LI.FI’s. Explore market data comes from DEX Screener. A hook, a token tax, or a moved pool can change the result. The minimum is the protection that still applies.
              </p>
            </div>
          </article>

          <article className="chapter">
            <p className="num">08 — Agents and MCP</p>
            <div>
              <h3>An assistant can prepare a trade. It cannot hold the key.</h3>
              <p>
                AchSwap runs a remote MCP server at <a href="https://trade.achswap.app/mcp">trade.achswap.app/mcp</a>. Claude, ChatGPT, Cursor, and other clients that speak remote MCP can read balances, tokens, prices, and pools, and can prepare swaps, bridges, and liquidity changes. This is live.
              </p>
              <p>
                Manual mode sends every transaction through the user’s own wallet. Steps are simulated first. Approvals are for the exact amount unless the user turns on unlimited approval. Prepared transactions expire. At most five sit open, and one is sent per wallet at a time.
              </p>
              <p>
                Automatic mode trades from an agent wallet: a MetaMask Delegation Framework smart account that the user’s wallet owns. The chain allows calls only to AchSwap’s executor, AchSwap’s V2 router and V3 position manager, and pinned LI.FI bridge targets, and only from AchSwap’s relayers, until the permission expires or the user revokes it. Per-trade size, daily limits, slippage, and verified-token checks are AchSwap’s own checks, not the chain’s. A compromised relayer could trade badly inside those fences, up to what was deposited. The docs tell users to deposit only what they want an assistant to trade.
              </p>
            </div>
          </article>

          <article className="chapter">
            <p className="num">09 — A year of building</p>
            <div>
              <h3>Not a weekend project. A protocol that moved from a first repository to mainnet.</h3>
              <ol className="timeline">
                <li>
                  <time dateTime="2025-11">Nov 2025</time>
                  <span>The first AchSwap repository is created. That is the earliest date I can show in Git history.</span>
                </li>
                <li>
                  <time dateTime="2026-02">Feb 2026</time>
                  <span>The v3 application repository and a separate MCP repository exist.</span>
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
                  <span>Listed in the Circle Alliance Directory. Routing work includes V3 adapters and an exact-output quoter.</span>
                </li>
                <li>
                  <time dateTime="2026-10">Oct 2026</time>
                  <span>Developer API is announced. AchRouteExecutorV2 replaces the previous executor. Older gasless executors are paused. MCP permission-based execution is the model that shipped.</span>
                </li>
                <li>
                  <time dateTime="2026-11">Nov 2026</time>
                  <span>Mainnet app, docs, gasless swaps, liquidity, bridge, and the agent wallet are the live system.</span>
                </li>
              </ol>
              <p className="note">
                <strong>What I am not claiming.</strong> No audit, no grant, no Circle investment, and no volume or user counts. The application repository is private, so this page links the public AchSwap organization instead. The behavior above is what that repository and the public docs both describe, and what the live app exposes.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
