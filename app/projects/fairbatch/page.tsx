import type { Metadata } from "next";
import { ProjectLinks } from "@/components/ProjectLinks";
import { Shot } from "@/components/Shot";

export const metadata: Metadata = {
  title: "FairBatch",
  description:
    "Case study of FairBatch, the uniform-price batch exchange Asif Iqbal designed and demoed on Ethereum Sepolia.",
};

export default function FairBatchPage() {
  return (
    <article>
      <header className="study-hero tone-vermilion">
        <div className="wide study-grid">
          <div>
            <a className="back" href="/#fairbatch">
              Back home
            </a>
            <p className="eyebrow">Uniform-price batch exchange, on Sepolia</p>
            <h1>One price for every order in the round.</h1>
            <p className="role">Project creator, lead developer, product architect</p>
            <p>
              FairBatch collects orders into a round and clears the filled orders at one price. On a sequential AMM, the first trade in a block and the last trade in that block pay different prices. That gap is what a sandwich uses. A uniform clearing price is meant to remove it inside the round.
            </p>
            <ProjectLinks
              live={[{ href: "https://app.fairbatch.xyz/", label: "Open the Sepolia app" }]}
              github={{ href: "https://github.com/Asif2902/FairBatch", label: "GitHub" }}
            />
          </div>
          <Shot
            src="/assets/fairbatch-pro.jpg"
            alt="FairBatch Pro terminal for batch 691, ready to settle, with pool reserves and three order modes"
            url="app.fairbatch.xyz"
            width={1440}
            height={900}
            caption="Captured 30 November 2026. Pro mode, batch 691, ready to settle, read from Sepolia. The browser had no injected wallet, so the terminal is in read-only preview. Reserves on screen were 104.87 fWETH and 290,405 fUSDC."
          />
        </div>
      </header>

      <div className="on-paper">
        <div className="page essay">
          <section className="section">
            <p className="eyebrow">Mechanism</p>
            <h2>A batch auction with a pool behind the imbalance.</h2>
            <div className="prose">
              <p>
                The contracts are Fe 26.5.0, deployed on Ethereum Sepolia. This is a live testnet demo, not mainnet. The trading pair in the app is fWETH and fUSDC, test tokens with a faucet.
              </p>
              <p>
                A round moves through Open, Reveal, Ready to Settle, and Settled. Overlapping buy and sell flow matches peer to peer. Only the net imbalance trades against the passive reserves of an embedded function-maximizing AMM. The repository’s clearing function solves one uniform price:
              </p>
              <p className="formula">
                p* = (R<sub>y</sub> + 2D<sub>y</sub>) / (R<sub>x</sub> + 2S<sub>x</sub>)
              </p>
              <p>
                When the reserves are zero, that price collapses to the peer-to-peer ratio of buy flow over sell flow. The pricing kernel is written so the Fe compiler treats it as effect-free: <code>uses ()</code> on <code>solve_batch</code> forbids storage access, external calls, and logs inside the solver. The repository includes a test named <code>proof_mev_sandwich_zero_profit</code>. That is a test in this codebase. It is not an independent audit, and I am not claiming a formal proof beyond the tests the repository names.
              </p>
            </div>
          </section>

          <section className="section">
            <p className="eyebrow">Orders</p>
            <h2>Three ways into the same clearing.</h2>
            <div className="split fair">
              <article>
                <h3>Direct</h3>
                <p>A limit order submitted in one step during the open window.</p>
              </article>
              <article>
                <h3>Commit-reveal</h3>
                <p>
                  The side, amount, limit, and salt stay behind a hash until reveal. A bond backs the commitment. An unrevealed commitment can be slashed by anyone after the deadline.
                </p>
              </article>
              <article>
                <h3>Signed intent</h3>
                <p>
                  An EIP-712 intent, checked on chain for an EOA or an ERC-1271 contract wallet, with a nonce, a batch id, and a deadline.
                </p>
              </article>
              <article>
                <h3>Claims</h3>
                <p>
                  Settlement writes entitlements into storage and does not push tokens during the batch. Traders pull with <code>claim</code>, so a blacklisted receiver cannot revert the round.
                </p>
              </article>
            </div>
            <div className="prose">
              <p>
                Liquidity can be added and removed against the passive pool, with caller-supplied slippage bounds. The first deposit burns a minimum of shares. A keeper at fairbatch.onrender.com can advance rounds. It is optional and non-custodial. Without it, any user can start the next round from the app. The web app itself talks to Sepolia from the browser.
              </p>
            </div>
          </section>

          <section className="section">
            <p className="eyebrow">The product</p>
            <h2>A simple swap, and a clearing terminal.</h2>
            <div className="prose">
              <p>
                Simple mode walks through connect, test tokens, swap, and collect. Pro mode is the terminal in the screenshot: balances and approvals, the three order types, the auction clock, claims and slashing, and the live reserves. An in-app MEV simulator compares a sequential sandwich with the batch. The repository also includes a Rust reference tool and a Node keeper.
              </p>
              <p>
                The README documents 69 Fe tests, 54 frontend Vitest tests, 10 keeper tests, and 30 Cargo tests. I have not re-run that suite for this page. The repository began from the Fe Builders Challenge starter.
              </p>
            </div>
          </section>

          <section className="section">
            <p className="eyebrow">My role</p>
            <h2>I originated it, and I developed the demo.</h2>
            <div className="prose">
              <p>
                I created FairBatch and designed the application architecture, the product model, the execution flow, the interface, and the smart-contract system. I personally developed the demo: the clearing contracts, the Sepolia deployment, the keeper, and the terminal. I tested and validated the features.
              </p>
              <p>
                Jubair (jubayir-hub-69) later tested that demo and made further changes. His commits include the connect-wallet modal, round-countdown sync, a keeper pending-transaction fix, and documentation additions. The demo implementation is mine. His later work is his.
              </p>
              <ProjectLinks
                live={[{ href: "https://app.fairbatch.xyz/", label: "Open the Sepolia app" }]}
                github={{ href: "https://github.com/Asif2902/FairBatch", label: "GitHub" }}
              />
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
