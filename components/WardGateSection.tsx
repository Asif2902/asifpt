import { ProjectLinks } from "@/components/ProjectLinks";

export function WardGateSection() {
  return (
    <section className="band" id="wardgate">
      <div className="wrap">
        <article className="project">
          <p className="kicker">02 · AI agent security</p>
          <div className="pair">
            <div>
              <h2>WardGate</h2>
              <p>
                WardGate is a non-custodial payment firewall for AI agents. Each user deploys an isolated EIP-1167 vault, funds it with tUSD8, and lets an MCP client pay only inside limits the vault enforces. It is live as a testnet system on QDay Aevum, chain 44005, not on a mainnet.
              </p>
              <p>
                The vault factory clones a personal vault the user’s wallet owns. Deposits can use EIP-2612 permit. A session carries a per-payment cap, an auto-approve ceiling, rolling 24-hour, 7-day, and 30-day budgets, a cooldown, and an allowlist or denylist. A pending payment reserves budget immediately so a queue cannot lock the rest of the vault. Rejecting it refunds that reservation. Automatic mode can pay a merchant when the rules pass. Manual mode, or a trust score under the floor, leaves the payment in an on-chain queue.
              </p>
              <p>
                The MCP gateway is an HTTP server. Agents authenticate with a bearer token. Off-chain session metadata sits in Turso and is gated by Sign-In with Ethereum plus a live check that the caller owns the vault. An ERC-8004 registry in the repo is the trust record the firewall consults. The live console also runs x402 payment checks against the vault.
              </p>
              <p className="role">
                <strong>Project creator, product architect, and technical lead.</strong> I originated WardGate and designed the application: the architecture, the smart-contract design, the payment execution model, and the user flow. I planned the technical work, defined the implementation, directed it, designed the UI, and tested and validated the features. I led that development and supervised the implementation. I did not write every line of the code.
              </p>
              <p>
                Jubair (jubayir-hub-69) contributed coding and implementation under that technical direction. His repository commits include the initial release and the v2 work on multi-user vaults, the ERC-8004 registry, and the streamable HTTP MCP.
              </p>
              <ProjectLinks
                live={[{ href: "https://wardgate.vercel.app/", label: "Open the testnet app" }]}
                github={{ href: "https://github.com/Asif2902/WardGate", label: "GitHub" }}
              />
            </div>
            <div>
              <figure className="paper-frame">
                <img
                  src="/assets/wardgate.jpg"
                  alt="WardGate Agent Lab on QDay Aevum, showing an isolated vault and x402 checks"
                  width={1440}
                  height={900}
                />
              </figure>
              <p className="caption">
                wardgate.vercel.app, 29 November 2026. Agent Lab, vault policy, quarantine, and audit log are in the product.
              </p>
              <dl className="facts">
                <div>
                  <dt>Network</dt>
                  <dd>QDay Aevum testnet, chain 44005. Token tUSD8, 6 decimals.</dd>
                </div>
                <div>
                  <dt>Stack</dt>
                  <dd>Solidity, Hardhat, ethers, OpenZeppelin, JavaScript, Turso, Vercel.</dd>
                </div>
                <div>
                  <dt>Repository</dt>
                  <dd>Public fork. Same commit history as jubayir-hub-69/WardGate.</dd>
                </div>
              </dl>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
