import type { Metadata } from "next";
import { Cli } from "@/components/Cli";
import { ProjectLinks } from "@/components/ProjectLinks";

export const metadata: Metadata = {
  title: "Achswap MCP",
  description:
    "Achswap MCP is Asif Iqbal’s local signer for AI agents. The key stays on the machine, and a write waits until the owner approves it in the terminal.",
};

export default function AchswapMcpPage() {
  return (
    <article>
      <header className="study-hero tone-ink has-term">
        <div className="wide study-grid">
          <div className="study-copy">
            <a className="back" href="/#mcp">
              Back home
            </a>
            <p className="eyebrow">npm package · Arc Testnet</p>
            <h1>The agent can ask. It cannot sign.</h1>
            <p>
              Achswap MCP is the package an AI client uses to reach AchSwap. It can quote, swap, and move liquidity.
              The private key is created on the owner’s machine. A write is queued, and nothing is broadcast until that
              person approves it in the terminal.
            </p>
            <ProjectLinks
              live={[
                { href: "https://www.npmjs.com/package/@achswap/mcp-sdk", label: "npm" },
                { href: "https://www.npmjs.com/org/achswap", label: "npm org" },
              ]}
              github={{ href: "https://github.com/Asif2902/Achswap-mcp", label: "GitHub" }}
            />
          </div>
          <Cli />
        </div>
      </header>

      <div className="on-paper">
        <div className="page essay">
          <section className="section">
            <p className="eyebrow">The shape of it</p>
            <h2>One core. A signer beside the agent. A backend with no keys.</h2>
            <div className="split split-3">
              <article>
                <h3>@achswap/mcp-core</h3>
                <p>
                  The chain logic lives here, and nowhere else. It builds unsigned transactions and answers reads. It
                  does not touch the filesystem, and it has no way to hold a key. The SDK, the Node server, and the
                  Cloudflare Worker all call this package.
                </p>
              </article>
              <article>
                <h3>@achswap/mcp-sdk</h3>
                <p>
                  The <code>achswap</code> command. It creates the wallet, speaks MCP to Claude, Cursor, OpenCode, or
                  Codex, and signs on the machine. <code>achswap install</code> writes the client config. It does not
                  write the passphrase into that file.
                </p>
              </article>
              <article>
                <h3>A keyless backend</h3>
                <p>
                  Local mode is the default, so the SDK builds the transaction itself and needs no server. A Node
                  server and a Cloudflare Worker are in the repository for someone who wants a remote builder. Neither
                  accepts a private key. The CLI still says to stay on local mode until that Worker is deployed.
                </p>
              </article>
            </div>
          </section>

          <section className="section">
            <p className="eyebrow">A write, from ask to broadcast</p>
            <h2>The unsigned transaction is checked before the key is touched.</h2>
            <ol className="pipe">
              <li>
                <p className="where">1 · Ask</p>
                <strong>A tool call</strong>
                <p>The agent asks for a swap, a transfer, or a liquidity change. It never receives a key.</p>
              </li>
              <li>
                <p className="where">2 · Build</p>
                <strong>Unsigned</strong>
                <p>Core returns a transaction and the effects it expects. The remote builder, if one is used, does the same and still has no key.</p>
              </li>
              <li>
                <p className="where">3 · Check</p>
                <strong>Before signing</strong>
                <p>The SDK checks the chain, that the destination matches the tool, and that a native amount is the amount that was asked for.</p>
              </li>
              <li>
                <p className="where">4 · Approve</p>
                <strong>Then sign once</strong>
                <p>You see the destination, the value, the chain, and the arguments. Yes broadcasts it. The key is unlocked for that call and then wiped.</p>
              </li>
            </ol>
          </section>

          <section className="section">
            <p className="eyebrow">Where the secret lives</p>
            <h2>Copying the data directory does not yield the wallet.</h2>
            <div className="prose">
              <p>
                <code>achswap init</code> generates the key on the machine and encrypts it as a Web3 Secret Storage V3
                keystore: scrypt with N=2^18, AES-128-CTR, and a keccak256 MAC. The password on that keystore is 256
                random bits. It is not a password the owner chooses, and it is not written into <code>~/.achswap</code>.
              </p>
              <p>
                That password sits inside <code>vault.json</code>, sealed with AES-256-GCM. The key for the vault is
                derived with HKDF-SHA512 from a device secret and, when the owner sets one, a passphrase. The device
                secret is 32 random bytes in the OS credential store: Windows Credential Manager, macOS Keychain, or
                libsecret. On Windows the vault ciphertext is also wrapped with DPAPI for the current user. The
                passphrase is never written to disk.
              </p>
              <p>
                If the machine has no credential store and the owner has not set a passphrase, <code>init</code>{" "}
                refuses to create a wallet rather than hide a generated password in a file.
              </p>
            </div>
            <table className="compare">
              <thead>
                <tr>
                  <th>Piece</th>
                  <th>Where it is</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Private key</td>
                  <td>V3 keystore at ~/.achswap/keystore.json. Decrypted only for one signing call.</td>
                </tr>
                <tr>
                  <td>Keystore password</td>
                  <td>256 random bits, sealed in vault.json. Not stored beside the keystore.</td>
                </tr>
                <tr>
                  <td>Device secret</td>
                  <td>OS credential store. Not a file in ~/.achswap.</td>
                </tr>
                <tr>
                  <td>Passphrase</td>
                  <td>Optional second factor. The owner’s, or the process environment. Never written by the SDK into a client config.</td>
                </tr>
                <tr>
                  <td>Pending queue</td>
                  <td>pending.json carries an HMAC from the device secret, so an edited queue is refused.</td>
                </tr>
              </tbody>
            </table>
            <p className="note">
              Device-only mode still trusts the logged-in OS user, because that user can read the credential store.
              The CLI warns about it and points to <code>achswap passphrase set</code>. A device-only vault will not
              unlock from a non-interactive process unless the owner has opted into that.
            </p>
          </section>

          <section className="section">
            <p className="eyebrow">What the agent is allowed to do</p>
            <h2>Manual is the default. The environment cannot raise it.</h2>
            <div className="prose">
              <p>
                <code>automation</code> is one setting: <code>manual</code>, <code>trade</code>, or <code>full</code>.
                Manual queues every write for <code>achswap approve</code>. Trade can sign swaps on its own, and still
                asks for transfers. Full can broadcast transfers and approvals without asking, and{" "}
                <code>achswap security</code> warns when that is on. An environment variable can lower the level. It
                cannot raise it, so an agent that can edit its own config cannot grant itself authority.
              </p>
              <p>
                Reading the key is a separate door. <code>achswap show-phrase</code> only runs in an interactive
                terminal, and it asks you to type SHOW. <code>achswap export-recovery</code> writes a file sealed with
                a passphrase instead of printing the phrase. Errors sent back over MCP are scrubbed of long hex
                strings, of values labelled password, passphrase, secret, mnemonic, or privateKey, and of runs of words
                that look like a recovery phrase.
              </p>
              <p>
                The old <code>generate_wallet</code> tool is still listed, and it refuses. It tells the caller to run{" "}
                <code>achswap init</code>. A missing wallet is not created on the first tool call, so the recovery
                phrase is shown when the owner is there to write it down.
              </p>
            </div>
            <table className="compare">
              <thead>
                <tr>
                  <th>Recovery</th>
                  <th>What it is for</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>achswap export-recovery</td>
                  <td>A portable bundle sealed with a passphrase. It restores on another machine. It is not bound to the original device, so it belongs offline.</td>
                </tr>
                <tr>
                  <td>12-word phrase</td>
                  <td>Shown once at init. achswap recover restores from it.</td>
                </tr>
                <tr>
                  <td>The vault</td>
                  <td>Opens on the original machine while the OS credential store, and the passphrase if one was set, are still there.</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section className="section">
            <p className="eyebrow">The tools</p>
            <h2>Thirty-seven tools, one catalog.</h2>
            <div className="prose">
              <p>
                <code>core/src/mcp.ts</code> registers 37 tools. Amounts are base units. <code>to_wei</code> and{" "}
                <code>from_wei</code> read the token’s decimals on chain, because native USDC on this network has 18
                decimals and an agent that assumes 6 will be off by twelve orders of magnitude.
              </p>
            </div>
            <table className="compare">
              <thead>
                <tr>
                  <th>Group</th>
                  <th>Count</th>
                  <th>What it covers</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Wallet</td>
                  <td>15</td>
                  <td>Address, balances, allowance, decimals, wei conversion, and builders for transfer, wrap, and unwrap.</td>
                </tr>
                <tr>
                  <td>Pool</td>
                  <td>5</td>
                  <td>Reserves, whether a pair exists, and quotes in both directions.</td>
                </tr>
                <tr>
                  <td>Swap</td>
                  <td>5</td>
                  <td>An adapter quote, an approval, and three swap builders, including native USDC in and out.</td>
                </tr>
                <tr>
                  <td>Liquidity</td>
                  <td>7</td>
                  <td>Add and remove, the LP position, and approval for the router.</td>
                </tr>
                <tr>
                  <td>Token</td>
                  <td>2</td>
                  <td>Deploy and burn.</td>
                </tr>
                <tr>
                  <td>Analytics</td>
                  <td>2</td>
                  <td>Transaction history and token holders, from the Blockscout explorer API.</td>
                </tr>
                <tr>
                  <td>Auth</td>
                  <td>1</td>
                  <td>generate_wallet, which now returns an error and the local init steps.</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section className="section">
            <p className="eyebrow">Limits</p>
            <h2>Testnet by default. No hosted URL on this page.</h2>
            <div className="prose">
              <p>
                The default chain is Arc Testnet, chain id 5042002, at <code>https://rpc.testnet.arc.network</code>.
                That is not Arc Mainnet, where the AchSwap app runs. Chain and RPC can be overridden. This page does
                not claim the package settles mainnet trades out of the box.
              </p>
              <p>
                Versions before 1.1.3 are deprecated on npm. Through 1.0.x the keystore password sat in a file next to
                the keystore. 1.1.0 and 1.1.1 could also drop a queued write when the vault was locked. 1.2.0 is the
                current release: one automation setting, and the password sealed in the vault. There is no published
                audit of this package.
              </p>
            </div>
          </section>

          <section className="section">
            <p className="eyebrow">Checked</p>
            <h2>master at 452b922, published as 1.2.0.</h2>
            <div className="prose">
              <p>
                Checked on 6 December 2026. GitHub’s default branch is <code>master</code>, at commit 452b922 (21
                August 2026). That commit is the <code>gitHead</code> npm recorded for <code>@achswap/mcp-sdk</code>{" "}
                1.2.0, published 20 August 2026. <code>@achswap/mcp-core</code> 1.2.0 is the other public package. Both
                are GPL-3.0. The illustration above is drawn from the CLI’s status panel and approval prompt. It is not
                a screenshot of a live wallet.
              </p>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
