import type { Metadata } from "next";
import { ProjectLinks } from "@/components/ProjectLinks";
import { Shot } from "@/components/Shot";

export const metadata: Metadata = {
  title: "WardGate",
  description:
    "Case study of WardGate, the AI payment firewall Asif Iqbal created and led on the QDay Aevum testnet.",
};

export default function WardGatePage() {
  return (
    <article>
      <header className="study-hero tone-violet">
        <div className="wide study-grid">
          <div>
            <a className="back" href="/#wardgate">
              Back home
            </a>
            <p className="eyebrow">AI agent payments, on testnet</p>
            <h1>A firewall between an agent and the money.</h1>
            <p className="role">Project creator, technical lead, product architect</p>
            <p>
              WardGate is a non-custodial payment firewall for AI agents. A user deploys an isolated vault, funds it with tUSD8, and lets an MCP client pay only inside limits the vault enforces. It is live on QDay Aevum, chain 44005. It is not on a mainnet.
            </p>
            <ProjectLinks
              live={[{ href: "https://wardgate.vercel.app/", label: "Open the testnet app" }]}
              github={{ href: "https://github.com/Asif2902/WardGate", label: "GitHub" }}
            />
          </div>
          <Shot
            src="/assets/wardgate-lab.jpg"
            alt="WardGate Agent Lab showing the isolated-vault prompt, spending windows, and the x402 testbed"
            url="wardgate.vercel.app"
            width={1440}
            height={900}
            caption="Captured 30 November 2026. Agent Lab on QDay Aevum, block shown in the header. No wallet was connected, so the balances are empty. That is the logged-out console, not a loading state."
          />
        </div>
      </header>

      <div className="on-paper">
        <div className="page essay">
          <section className="section">
            <p className="eyebrow">Product</p>
            <h2>The agent never sees the owner’s key.</h2>
            <div className="prose">
              <p>
                The console is a browser app. A desktop wallet connects through EIP-6963. The user creates a personal vault, deposits tUSD8, sets the payment mode and the spending windows, and pairs an MCP client. Claude Desktop, Cursor, Windsurf, VS Code, or another client that speaks streamable HTTP MCP can then request payments against that vault.
              </p>
              <p>
                tUSD8 is a 6-decimal testnet token with EIP-2612 permit, so a deposit can be one signed step. Withdrawals leave funds that are reserved for pending approvals untouched.
              </p>
            </div>
          </section>

          <section className="section">
            <p className="eyebrow">Vaults</p>
            <h2>One clone per user. The rules are on the clone.</h2>
            <div className="prose">
              <p>
                WardGateVaultFactory deploys a deterministic EIP-1167 clone of WardGateVaultV2. The user’s wallet owns that clone. Funds, session keys, allowlists, denylists, and events live in that contract. Off-chain session metadata sits in Turso and is gated by Sign-In with Ethereum plus a live check that the caller owns the vault.
              </p>
              <p>
                A session carries a per-payment cap, an auto-approve ceiling, rolling 24-hour, 7-day, and 30-day budgets, a cooldown, and an allowlist or denylist. A pending payment reserves budget immediately, so a queue cannot lock the rest of the vault. Rejecting it refunds that reservation.
              </p>
              <p>
                Automatic mode can pay a merchant when the rules pass and the counterparty clears the trust floor. Manual mode leaves every payment in an on-chain queue, including payments to an allowlisted or high-trust address. The user approves or rejects it in the console.
              </p>
              <p>
                ERC8004RegistryV2 is the trust record the firewall consults. The repository describes settlement-verified feedback, a cap on unattested scores, and a reset when an identity NFT is transferred. The README’s pre-mainnet checklist still calls for an external audit and multisig governance on that registry. There is no published third-party audit.
              </p>
            </div>
          </section>

          <section className="section">
            <p className="eyebrow">MCP</p>
            <h2>Six tools, a bearer token, and a split secret.</h2>
            <div className="prose">
              <p>
                The gateway is a Vercel server at <code>/api/mcp</code>. Agents authenticate with a bearer token. The remote session key holds no tUSD8. It signs an EIP-712 payment request that a relayer submits. The token wraps that key with HKDF and AES-256-GCM. Turso stores a hash of the token and the ciphertext. The user can revoke a token from the console, or revoke session keys on chain.
              </p>
              <p>
                The tools are vault status, counterparty trust, an x402 fetch, a payment request, payment status, and payment history. Verified x402 receipts are consumed once, so the same proof cannot be redeemed twice.
              </p>
            </div>
            <div className="split ward">
              <article>
                <h3>Live on the testnet</h3>
                <p>
                  The factory, the vault implementation, and the registry are deployed on QDay Aevum. Addresses are in the repository README. SIWE, the MCP gateway, and the Turso index are the production backend of this testnet app.
                </p>
              </article>
              <article>
                <h3>Sandbox, labeled as sandbox</h3>
                <p>
                  The trusted and unattested x402 endpoints verify real receipts and return synthetic oracle payloads. The Agent Lab prompt-injection probes stop at a zero-gas <code>eth_call</code>. The README classifies both as a sandbox testbed.
                </p>
              </article>
            </div>
          </section>

          <section className="section">
            <p className="eyebrow">My role</p>
            <h2>I created it, designed it, and directed the build.</h2>
            <div className="prose">
              <p>
                I originated WardGate and set the product and technical direction: the application architecture, the smart-contract architecture, the payment and execution model, the user flows, and the shape of the console. I planned the work, assigned it, tested it, and directed corrections.
              </p>
              <p>
                I also built parts of the product myself. My commits on the public repository include the console redesign, the EIP-6963 wallet connection, the component library, and the audit-log copy.
              </p>
              <p>
                Jubair (jubayir-hub-69) implemented substantial parts under that direction. His commits include the initial release and the v2 work on multi-user vaults, the ERC-8004 registry, and the streamable HTTP MCP, plus later wallet and pairing fixes. The architecture, the console, the testing, and the direction are mine.
              </p>
              <ProjectLinks
                live={[{ href: "https://wardgate.vercel.app/", label: "Open the testnet app" }]}
                github={{ href: "https://github.com/Asif2902/WardGate", label: "GitHub" }}
              />
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
