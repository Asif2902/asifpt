import { ProjectLinks } from "@/components/ProjectLinks";
import { otherWork, products } from "@/lib/projects";

export default function HomePage() {
  const adev = products.find((project) => project.id === "a-dev-studio");
  const agent = products.find((project) => project.id === "ach-agent");

  return (
    <>
      <section className="hero">
        <div className="hero-copy rise">
          <a className="who" href="https://x.com/0xAsif_eth">
            <img
              className="portrait"
              src="/assets/asif.jpg"
              alt=""
              width={200}
              height={200}
            />
            <span>
              <span className="eyebrow">Founder · Product architect · Principal engineer</span>
              <span className="xid">Asif Iqbal · 0xAsif</span>
            </span>
          </a>
          <h1>
            I design the system, then I <em>build</em> it.
          </h1>
          <p className="lede">
            AchSwap is the flagship: a live DEX aggregator and liquidity system on Arc Mainnet. I founded it, and I am the principal engineer.
          </p>
          <div className="cta">
            <a className="btn primary" href="/projects/achswap">
              AchSwap case study
            </a>
            <a className="btn" href="https://trade.achswap.app/">
              Open the app
            </a>
          </div>
          <dl className="hero-facts">
            <div>
              <dt>Flagship</dt>
              <dd>AchSwap on Arc</dd>
            </div>
            <div>
              <dt>Chain</dt>
              <dd>Mainnet · 5042</dd>
            </div>
            <div>
              <dt>Building since</dt>
              <dd>November 2025</dd>
            </div>
          </dl>
        </div>
        <a className="rise d2" href="/projects/achswap" aria-label="Open the AchSwap case study">
          <figure className="shot">
            <div className="shot-bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <span>trade.achswap.app</span>
            </div>
            <img
              src="/assets/achswap-swap.jpg"
              alt="AchSwap quoting 100 USDC to 91.332269 EURC on Arc, with gasless available above the stated minimums"
              width={1440}
              height={900}
            />
          </figure>
        </a>
      </section>

      <section className="wide stage" id="work">
        <div className="stage-head">
          <p className="eyebrow">01 — Flagship</p>
          <p className="meta">Circle Alliance Directory · not an endorsement</p>
        </div>
        <img className="lockup" src="/assets/achswap-lockup-white.svg" alt="AchSwap" />
        <h2>The system behind the trade.</h2>
        <p className="lede">
          AchSwap prices liquidity across Arc, compares that result with KyberSwap and LI.FI, and settles in one transaction. Users keep custody. A server never holds their keys.
        </p>
        <div className="caps">
          <article>
            <p className="where">Search</p>
            <h3>In-memory book</h3>
            <p>Pools stay indexed off chain and are priced with each pool’s own integer math.</p>
          </article>
          <article>
            <p className="where">Settle</p>
            <h3>One executor</h3>
            <p>AchRouteExecutorV2 runs the route, takes one fee, and enforces the minimum.</p>
          </article>
          <article>
            <p className="where">Integrate</p>
            <h3>API and gasless</h3>
            <p>Other apps can request a quote. A relayer can pay the USDC gas.</p>
          </article>
          <article>
            <p className="where">Agents</p>
            <h3>Remote MCP</h3>
            <p>An assistant can prepare a trade. The permission is what the wallet signed.</p>
          </article>
        </div>
        <div className="cta">
          <a className="btn primary" href="/projects/achswap">
            Read the case study
          </a>
          <a className="btn" href="https://docs.achswap.app/">
            Documentation
          </a>
          <a className="btn" href="https://github.com/achswap">
            GitHub organization
          </a>
        </div>
      </section>

      <section className="wide duo" aria-label="Other selected work">
        <a className="feature ward" href="/projects/wardgate">
          <img
            src="/assets/wardgate-lab.jpg"
            alt="WardGate Agent Lab on QDay Aevum, with vault policy and the x402 firewall testbed"
            width={1440}
            height={900}
          />
          <div>
            <p className="num">02 — Agent payments</p>
            <h2>WardGate</h2>
            <p>
              A non-custodial payment firewall for AI agents. Each user gets an isolated vault. The live system is on the QDay Aevum testnet.
            </p>
            <span className="go">Case study</span>
          </div>
        </a>
        <a className="feature fair reverse" href="/projects/fairbatch">
          <img
            src="/assets/fairbatch-pro.jpg"
            alt="FairBatch Pro terminal on Ethereum Sepolia, batch 691 ready to settle"
            width={1440}
            height={900}
          />
          <div>
            <p className="num">03 — Market mechanism</p>
            <h2>FairBatch</h2>
            <p>
              Orders in a round clear at one price. The demo is a Fe contract and a React terminal on Ethereum Sepolia.
            </p>
            <span className="go">Case study</span>
          </div>
        </a>
      </section>

      <section className="wide products" id="products" aria-label="Products">
        <div className="stage-head">
          <p className="eyebrow">Products</p>
          <p className="meta">Shipped software</p>
        </div>
        <div className="product-grid">
          <article className="product adev">
            <p className="num">{adev?.name}</p>
            <h2>A desktop IDE on Android.</h2>
            <p>
              Monaco, multi-session terminals, and the toolchain on the phone: Node, npm, Python, and Git. Kotlin runs the runtime. C++ provides the PTY.
            </p>
            <ul className="spec">
              <li>Editor and terminals in the app</li>
              <li>On-device Node, npm, Python, Git</li>
              <li>Public source is MobileIDE</li>
            </ul>
            <ProjectLinks live={adev?.live} github={adev?.github} />
          </article>
          <article className="product agent">
            <p className="num">{agent?.name}</p>
            <h2>A BNB Chain trading agent.</h2>
            <p>
              A plain-language trade is priced through Binance Agent OS, then compared across PancakeSwap, Uniswap, and LI.FI. The agent prepares the transaction. The wallet signs it.
            </p>
            <ul className="spec">
              <li>Reference market from Agent OS</li>
              <li>PancakeSwap V2 and V3, Uniswap V2 and V3, LI.FI</li>
              <li>Unsigned transaction, no key on the agent</li>
            </ul>
            <ProjectLinks github={agent?.github} />
          </article>
        </div>
      </section>

      <section className="wide lab" id="experiment">
        <div>
          <p className="eyebrow">Experimental</p>
          <h2>AchLLM</h2>
          <p className="lede">
            A phone-native language-model architecture in PyTorch. The model has not been trained. There is no checkpoint, and it is not a product.
          </p>
          <ul className="chips">
            <li>BitLinear</li>
            <li>Mamba-2</li>
            <li>Grouped-query attention</li>
            <li>Sparse MoE</li>
            <li>Untrained</li>
          </ul>
          <div className="cta">
            <a className="btn" href="/projects/achllm">
              Read the note
            </a>
            <a className="btn" href="https://github.com/Asif2902/AsifLlm">
              GitHub
            </a>
          </div>
        </div>
        <p className="stamp">Work in progress. Do not treat the README’s parameter counts as a measured model.</p>
      </section>

      <section className="wide names">
        <p className="eyebrow">Other public work</p>
        <h2>Sites and tools, with the links that still exist.</h2>
        <ul className="name-row">
          {otherWork.map((project) => (
            <li key={project.id}>
              <a href={`/work#${project.id}`}>{project.name}</a>
            </li>
          ))}
        </ul>
      </section>

      <section className="page about" id="about">
        <div className="about-id">
          <img className="portrait" src="/assets/asif.jpg" alt="Asif Iqbal" width={200} height={200} />
          <div>
            <p className="eyebrow">About</p>
            <h2>Asif Iqbal</h2>
          </div>
        </div>
        <div>
          <p>
            GitHub knows me as Asif2902. I founded AchSwap and I still ship on it: architecture, routing, contracts, APIs, agent integration, deployment, and the maintenance after mainnet. The first AchSwap repository dates from November 2025.
          </p>
          <p>
            WardGate and FairBatch sit beside it. I created both and designed them through to working products. On WardGate I led the technical direction and Jubair implemented parts of the application. On FairBatch I designed the system and developed the demo. Jubair later tested it and made a few further changes. A Dev Studio is a desktop IDE for Android, with the editor and the toolchain on the device. Ach Agent compares BNB Chain routes and prepares the transaction for the wallet to sign.
          </p>
          <ul className="rules">
            <li>The implementation is part of the job, not a handoff after the diagram.</li>
            <li>A missing audit stays labeled as missing.</li>
            <li>Other people’s work stays attached to their names.</li>
          </ul>
        </div>
      </section>

      <section className="page contact" id="contact">
        <p className="eyebrow">Contact</p>
        <h2>Write, or open the work.</h2>
        <p className="lede">The email is the address published in AchSwap’s security docs.</p>
        <div className="contact-row">
          <a className="btn primary" href="mailto:support@achswap.app">
            support@achswap.app
          </a>
          <a className="btn" href="https://github.com/Asif2902">
            GitHub
          </a>
          <a className="btn" href="https://x.com/0xAsif_eth">
            X
          </a>
          <a className="btn" href="https://t.me/Oxasif">
            Telegram
          </a>
        </div>
      </section>
    </>
  );
}
