import type { CSSProperties } from "react";
import { Router } from "@/components/Router";
import { otherWork, products, type OtherProject } from "@/lib/projects";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

// One line per project. The long fact-checked notes stay in lib/projects.ts and on the project pages.
const taglines: Record<string, string> = {
  "a-dev-studio": "A desktop-class IDE for Android.",
  "ach-agent": "A BNB Chain trading agent. The wallet signs.",
  achllm: "A phone-sized language-model design. Untrained.",
  "mon-bridge-dex": "Swap and liquidity site for Monad.",
  "p2p-marketplace": "A wallet-connected marketplace.",
  achmarket: "A prediction market on Arc Testnet.",
  "tic-tac-toe": "A Monad tic-tac-toe dApp.",
  "achswap-mail": "The team mailbox for AchSwap.",
  buildswap: "A DEX interface for Arc Testnet.",
  "gm-launch": "A bonding-curve launchpad on Base. Not for use.",
};

const achllm: OtherProject = {
  id: "achllm",
  name: "AchLLM",
  summary: "",
  languages: "",
  github: { href: "https://github.com/Asif2902/AsifLlm", label: "GitHub" },
};

const rows: OtherProject[] = [products[0], products[1], achllm, ...otherWork];

export default function HomePage() {
  return (
    <>
      <section className="block tone-cobalt hero" id="top">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1 className="display hero-title">
              <span className="line" style={step(0)}>
                <span>I build</span>
              </span>
              <span className="line" style={step(1)}>
                <span>protocols</span>
              </span>
              <span className="line" style={step(2)}>
                <span>that move</span>
              </span>
              <span className="line" style={step(3)}>
                <span>money.</span>
              </span>
            </h1>
            <p className="lede">Founder and principal engineer of AchSwap, live on Arc Mainnet.</p>
            <div className="cta">
              <a className="btn btn-solid" href="https://trade.achswap.app/">
                Open AchSwap
              </a>
              <a className="btn" href="#achswap">
                See the work
              </a>
            </div>
          </div>
          <Router />
        </div>
      </section>

      <section className="block tone-chalk product" id="achswap">
        <div className="wrap product-grid">
          <div className="product-copy">
            <img className="lockup" src="/assets/achswap-lockup-blue.svg" alt="AchSwap" width={1537} height={301} />
            <h2 className="display">Liquidity across Arc, settled in one transaction.</h2>
            <p className="lede">
              AchSwap compares its own routes with KyberSwap and LI.FI, then hands your wallet one transaction. Users
              keep custody.
            </p>
            <ul className="pills" aria-label="What AchSwap does">
              <li>Swap</li>
              <li>Liquidity</li>
              <li>Bridge</li>
              <li>Gasless swaps</li>
              <li>Developer API</li>
              <li>Agent trading</li>
            </ul>
            <p className="fine">I founded AchSwap and write its core. Live on Arc Mainnet. No published audit.</p>
            <div className="cta">
              <a className="btn btn-solid" href="https://trade.achswap.app/">
                Open the app
              </a>
              <a className="btn" href="/projects/achswap">
                Project details
              </a>
              <a className="btn" href="https://docs.achswap.app/">
                Docs
              </a>
            </div>
          </div>
          <div className="stage">
            <img
              className="card-shot"
              src="/assets/achswap-card.jpg"
              alt="The AchSwap swap screen quoting 100 USDC to 91.332269 EURC, with a gasless option below"
              width={448}
              height={550}
            />
          </div>
        </div>
      </section>

      <section className="block tone-violet product product-flip" id="wardgate">
        <div className="wrap product-grid">
          <div className="collage">
            <img
              className="collage-desk"
              src="/assets/wardgate-lab.jpg"
              alt="WardGate Agent Lab with the isolated vault prompt and the x402 testbed"
              width={1440}
              height={900}
            />
            <img
              className="collage-phone"
              src="/assets/wardgate.jpg"
              alt="WardGate on a phone, showing vault balances and spending windows"
              width={393}
              height={826}
            />
          </div>
          <div className="product-copy">
            <p className="chip">Testnet on QDay Aevum</p>
            <h2 className="display">A firewall between an agent and the money.</h2>
            <p className="lede">
              Every user gets an isolated vault. An AI agent can pay only inside the limits the vault enforces.
            </p>
            <p className="fine">
              I created WardGate and led the technical direction. Jubair implemented parts of the app.
            </p>
            <div className="cta">
              <a className="btn btn-solid" href="https://wardgate.vercel.app/">
                Open the testnet app
              </a>
              <a className="btn" href="/projects/wardgate">
                Project details
              </a>
              <a className="btn" href="https://github.com/Asif2902/WardGate">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="block tone-vermilion product" id="fairbatch">
        <div className="wrap product-grid">
          <div className="product-copy">
            <p className="chip">Testnet on Ethereum Sepolia</p>
            <h2 className="display">One price for every order in the round.</h2>
            <p className="lede">
              Orders are collected into a round and cleared together, so nobody gets a better price for being first.
              Written in Fe.
            </p>
            <p className="fine">
              I created FairBatch and developed the demo. Jubair later tested it and made a few changes.
            </p>
            <div className="cta">
              <a className="btn btn-solid" href="https://app.fairbatch.xyz/">
                Open the Sepolia app
              </a>
              <a className="btn" href="/projects/fairbatch">
                Project details
              </a>
              <a className="btn" href="https://github.com/Asif2902/FairBatch">
                GitHub
              </a>
            </div>
          </div>
          <div className="collage collage-right">
            <img
              className="collage-desk"
              src="/assets/fairbatch-pro.jpg"
              alt="FairBatch Pro terminal on Ethereum Sepolia, batch 691 ready to settle"
              width={1440}
              height={900}
            />
            <img
              className="collage-phone"
              src="/assets/fairbatch.jpg"
              alt="FairBatch on a phone, showing the connect-wallet step and a swap quote"
              width={382}
              height={829}
            />
          </div>
        </div>
      </section>

      <section className="block tone-ink more" id="more">
        <div className="wrap">
          <h2 className="display more-title">More shipped work.</h2>
          <ul className="rows">
            {rows.map((project) => {
              const live = project.live?.[0];
              return (
                <li key={project.id} className="row">
                  <h3 className="row-name display">
                    {project.name}
                    {project.handmade ? <span className="tag">handmade</span> : null}
                  </h3>
                  <p className="row-text">{taglines[project.id]}</p>
                  <p className="row-links">
                    {live ? <a href={live.href}>Live</a> : null}
                    {project.github ? <a href={project.github.href}>GitHub</a> : null}
                    {project.id === "achllm" ? <a href="/projects/achllm">Notes</a> : null}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="block tone-cobalt about" id="contact">
        <div className="wrap about-grid">
          <div>
            <img className="portrait" src="/assets/asif.jpg" alt="Asif Iqbal" width={200} height={200} />
            <h2 className="display about-name">Asif Iqbal</h2>
            <p className="lede">
              I design the system and write the core. The first AchSwap repository dates from November 2025.
            </p>
            <p className="fine">Other people’s work stays credited to them on each project page.</p>
          </div>
          <div className="contact">
            <a className="mail display" href="mailto:support@achswap.app">
              support@achswap.app
            </a>
            <div className="cta">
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
          </div>
        </div>
      </section>
    </>
  );
}
