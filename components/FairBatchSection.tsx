import { ProjectLinks } from "@/components/ProjectLinks";

export function FairBatchSection() {
  return (
    <section className="band" id="fairbatch" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <article className="project">
          <p className="kicker">03 · Market mechanism</p>
          <div className="pair">
            <div>
              <h2>FairBatch</h2>
              <p>
                FairBatch collects orders into a round and clears the filled orders at one price. Sequential AMM execution pays the first transaction a different price from the last, which is how a sandwich extracts value. A uniform clearing price is meant to make that intra-round difference zero. The pricing kernel is written so the Fe compiler treats it as effect-free.
              </p>
              <p>
                The contracts are Fe 26.5.0. Orders can be direct, sealed commit-reveal, or EIP-712 and ERC-1271 signed intents. The repository includes the clearing, intent, and math modules, a Rust reference tool, a permissionless keeper, and a React terminal with Simple and Pro modes plus an MEV simulator. It is deployed on Ethereum Sepolia. The web app reads that chain from the browser. The keeper is optional. Without it, a user can start the next round.
              </p>
              <p>
                <strong>Project creator, product architect, and lead developer.</strong> I originated FairBatch and designed the application: the architecture, the smart-contract design, the execution model, and the user flow. I implemented it and completed the demo, including the clearing contracts, the Sepolia deployment, the keeper, and the terminal. I tested and validated the features.
              </p>
              <p>
                The repository began as the Fe Builders Challenge starter. Jubair later tested the demo and contributed a few additional changes.
              </p>
              <ProjectLinks
                live={[{ href: "https://app.fairbatch.xyz/", label: "Open the Sepolia app" }]}
                github={{ href: "https://github.com/Asif2902/FairBatch", label: "GitHub" }}
              />
            </div>
            <div>
              <figure className="paper-frame">
                <img
                  src="/assets/fairbatch.jpg"
                  alt="FairBatch web app syncing Ethereum Sepolia state"
                  width={1440}
                  height={900}
                />
              </figure>
              <p className="caption">
                app.fairbatch.xyz, 29 November 2026, while the app was reading the current Sepolia round. The footer identifies the Fe 26.5.0 clearing function.
              </p>
              <dl className="facts">
                <div>
                  <dt>Network</dt>
                  <dd>Ethereum Sepolia. This is a live testnet deployment, not mainnet.</dd>
                </div>
                <div>
                  <dt>Stack</dt>
                  <dd>Fe 26.5.0, TypeScript, React, viem, a Rust reference solver, Node keeper.</dd>
                </div>
                <div>
                  <dt>Price</dt>
                  <dd>One clearing price per round. I am not claiming a formal MEV proof beyond the tests named in the repository.</dd>
                </div>
              </dl>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
