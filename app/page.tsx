import { AchSwapSection } from "@/components/AchSwapSection";
import { FairBatchSection } from "@/components/FairBatchSection";
import { OtherWork } from "@/components/OtherWork";
import { WardGateSection } from "@/components/WardGateSection";

export default function HomePage() {
  return (
    <main id="top">
      <section className="wrap hero">
        <div>
          <p className="kicker">Founder &amp; Principal Engineer</p>
          <h1>I design and build protocols that move money.</h1>
          <p className="lede">
            I am an independent protocol engineer. I take systems from the first architecture through the smart contracts, routing code, APIs, and deployment. I write the core, and I keep it running.
          </p>
          <div className="cta">
            <a className="btn primary" href="#work">
              Explore my work
            </a>
            <a className="btn" href="https://github.com/Asif2902">
              GitHub
            </a>
          </div>
        </div>
        <aside className="index-card" aria-label="Selected work">
          <p className="label" style={{ color: "#8eb4ee" }}>
            Selected work
          </p>
          <a className="index-row flagship" href="#achswap">
            <em>01</em>
            <div>
              <strong>AchSwap</strong>
              <span>Flagship. DEX aggregator and liquidity infrastructure on Arc Mainnet.</span>
            </div>
          </a>
          <a className="index-row" href="#wardgate">
            <em>02</em>
            <div>
              <strong>WardGate</strong>
              <span>AI payment firewall. Isolated vaults and an MCP gateway on a testnet.</span>
            </div>
          </a>
          <a className="index-row" href="#fairbatch">
            <em>03</em>
            <div>
              <strong>FairBatch</strong>
              <span>Uniform-price batch exchange in Fe, live on Ethereum Sepolia.</span>
            </div>
          </a>
        </aside>
      </section>

      <AchSwapSection />
      <WardGateSection />
      <FairBatchSection />
      <OtherWork />

      <section className="band expertise" id="expertise">
        <div className="wrap">
          <p className="kicker">Technical expertise</p>
          <h2>What the repositories actually contain.</h2>
          <p>No skill bars. These are the domains I work in, named from the code and the docs, not from a template.</p>
          <div className="grid-4">
            <article>
              <h3>Protocol engineering</h3>
              <ul>
                <li>Solidity execution contracts and adapters</li>
                <li>Fe batch-clearing contracts</li>
                <li>EIP-1167 vaults and permit deposits</li>
                <li>On-chain minimums and fee delays</li>
              </ul>
            </article>
            <article>
              <h3>Trading infrastructure</h3>
              <ul>
                <li>Indexed pool state and route search</li>
                <li>Split routes and multi-hop quotes</li>
                <li>Simulation before a quote is shown</li>
                <li>Uniform-price batch clearing</li>
              </ul>
            </article>
            <article>
              <h3>Backend engineering</h3>
              <ul>
                <li>Quote and swap API</li>
                <li>Gasless relay</li>
                <li>Node services, Vite apps, Vercel and Render deploys</li>
                <li>Subgraph and pool indexing around AchSwap</li>
              </ul>
            </article>
            <article>
              <h3>AI agent engineering</h3>
              <ul>
                <li>Remote MCP for trading</li>
                <li>Manual approval versus automatic mode</li>
                <li>Delegation-framework agent wallets</li>
                <li>Payment policy, quarantine, and revocation</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="band" id="recognition">
        <div className="wrap">
          <p className="kicker">Recognition</p>
          <h2>What is public, and what it does not mean.</h2>
          <div className="recognition">
            <article>
              <p className="label">Circle Alliance Directory</p>
              <h3>AchSwap is listed. Circle does not endorse it.</h3>
              <p>
                The official listing is on Circle’s Alliance directory. It describes AchSwap as decentralized exchange and liquidity infrastructure on Arc, in the DeFi and Bridge categories, with Arc as the supported chain. The page was last updated 22 September 2026.
              </p>
              <p>
                Circle’s own disclaimer on that page says a listing is third-party content and is not an endorsement, recommendation, or validation. I am not claiming a grant, an investment, an audit, or a security guarantee.
              </p>
              <p>
                <a href="https://partners.circle.com/partner/achswap">partners.circle.com/partner/achswap</a>
              </p>
            </article>
            <article>
              <p className="label">Public note from an Arc architect</p>
              <h3>A published account of using the protocol.</h3>
              <p className="quote">
                “Just provided liquidity on AchSwap on Arc mainnet. I added liquidity to the USDC/EURC pool.”
              </p>
              <p>
                Manny (<a href="https://x.com/0x_manny1">@0x_manny1</a>), whose X bio describes him as Architect at Arc, posted that on 9 October 2026. He named V2 and V3 liquidity, routing across DEXs, and USDC gas. That is one person’s public post, not an official Arc award.
              </p>
              <p>
                <a href="https://x.com/0x_manny1/status/2108536071130607926">Read the post</a>
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="band" id="about" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="kicker">About</p>
          <h2>I build the system, and I stay in the code.</h2>
          <div className="about-grid">
            <article>
              <p>
                I am Asif Iqbal. GitHub knows me as Asif2902. I founded AchSwap and I am the principal engineer on it. The work is product conception, architecture, smart contracts, routing, APIs, agent integration, deployment, and the maintenance that comes after mainnet.
              </p>
              <p>
                The first AchSwap repository dates from November 2025. Since then the system has gone through a testnet-era codebase, a v3 rewrite, a separate contracts repository, a public developer API, gasless execution, and an MCP server that can trade only inside a permission the user signed. I still ship on that line.
              </p>
              <p>
                WardGate and FairBatch sit under AchSwap. I created both, designed them, and led them through to working products. On WardGate I was the product architect and technical lead, and Jubair implemented under that direction. On FairBatch I was the lead developer and completed the demo. Jubair later tested it and made a few further changes. The other shipped work is in the list above: the Android IDE, Monad and Arc apps, the mail tool, the agent, and the two handmade dApps.
              </p>
            </article>
            <article>
              <h3>How I work</h3>
              <ul>
                <li>Hands on the implementation, not only the diagram.</li>
                <li>Mainnet behavior has to match the docs.</li>
                <li>A missing audit stays labeled as missing.</li>
                <li>Other people’s commits stay attached to their names.</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="band" id="contact" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="kicker">Contact</p>
          <h2>Write, or read the code that is public.</h2>
          <p>The email below is the address published in AchSwap’s security docs. I have not put a personal inbox on this page.</p>
          <div className="contact-row">
            <a className="btn primary" href="mailto:0x7asif.gmail.com">
              0x7asif.gmail.com
            </a>
            <a className="btn" href="https://github.com/Asif2902">
              GitHub · Asif2902
            </a>
            <a className="btn" href="https://x.com/0xAsif_eth">
              X · 0xAsif_eth
            </a>
            <a className="btn" href="https://t.me/Oxasif">
              Telegram · Oxasif
            </a>
          </div>
          <div className="contact-row">
            <a className="btn" href="https://trade.achswap.app/">
              AchSwap
            </a>
            <a className="btn" href="https://docs.achswap.app/">
              AchSwap docs
            </a>
            <a className="btn" href="https://github.com/achswap">
              AchSwap organization
            </a>
            <a className="btn" href="https://wardgate.vercel.app/">
              WardGate
            </a>
            <a className="btn" href="https://app.fairbatch.xyz/">
              FairBatch
            </a>
          </div>
        </div>
      </section>

      <footer className="site">
        Facts checked against the repositories, the official docs, and the live apps on 29 November 2026. The AchSwap application repository is private. This page links the public organization.
      </footer>
    </main>
  );
}
