export type LiveLink = { href: string; label: string };
export type GithubLink = { href: string; label: string };

export type OtherProject = {
  id: string;
  name: string;
  handmade?: boolean;
  summary: string;
  languages: string;
  live?: LiveLink[];
  github?: GithubLink;
  note?: string;
};

export const products: OtherProject[] = [
  {
    id: "a-dev-studio",
    name: "A Dev Studio",
    summary:
      "Desktop-class IDE for Android. The public repository is MobileIDE: a React Native app with a Monaco editor, multi-session terminals, and a bundled on-device runtime for Node, npm, Python, and Git. Kotlin manages that runtime. C++ provides the PTY. version.json in the repository is 1.3.36. www.getadev.tech and adev-studio.vercel.app are the product site. The page title checked on 29 November 2026 included v1.3.35.",
    languages:
      "Application code is React Native, TypeScript, Kotlin, and C++. The repository also vendors the on-device runtime, so GitHub’s raw byte count is mostly that runtime’s C, C++, and Python.",
    live: [
      { href: "https://www.getadev.tech", label: "Product site" },
      { href: "https://adev-studio.vercel.app", label: "adev-studio.vercel.app" },
    ],
    github: { href: "https://github.com/Asif2902/MobileIDE", label: "GitHub" },
  },
  {
    id: "ach-agent",
    name: "Ach Agent",
    summary:
      "A BNB Chain execution agent. A plain-language instruction is priced against the reference market through Binance Agent OS, then compared across PancakeSwap V2, PancakeSwap V3, Uniswap V2, Uniswap V3, and LI.FI. The agent prepares an unsigned transaction and stops. The wallet signs. It does not hold a key. A Next.js screen ships in the repository and is not hosted. License AGPL-3.0-only.",
    languages: "TypeScript 99.6% · CSS 0.2% · JavaScript 0.2%",
    github: { href: "https://github.com/Asif2902/ach-agent", label: "GitHub" },
  },
];

export const otherWork: OtherProject[] = [
  {
    id: "mon-bridge-dex",
    name: "Mon Bridge Dex",
    summary:
      "Static site for a Monad DEX: swap, add liquidity, and remove liquidity. The live page title is “Mon Bridge Dex - Advanced DEX Aggregation for Monad Ecosystem”. The repository vendors ethers.js, which GitHub linguist did not count as JavaScript.",
    languages: "HTML 82.3% · CSS 17.7%",
    live: [{ href: "https://mon-bridge-dex.vercel.app", label: "Open site" }],
  },
  {
    id: "p2p-marketplace",
    name: "P2P Marketplace",
    handmade: true,
    summary:
      "Wallet-connected marketplace. The page title is “Decentralized Marketplace”. Buy and sell call a contract that stores orders.",
    languages: "JavaScript 53.9% · HTML 27.3% · CSS 18.9%",
    live: [{ href: "https://p2-p-marketplace.vercel.app", label: "Open site" }],
  },
  {
    id: "achmarket",
    name: "AchMarket",
    summary:
      "Decentralized prediction market on ARC Testnet. Markets trade outcome tokens with LMSR. Solidity contracts, plus a React, Vite, and TypeScript frontend.",
    languages: "TypeScript 90.3% · Solidity 6.2% · CSS 1.8% · JavaScript 1.2% · HTML 0.6%",
    github: { href: "https://github.com/Asif2902/AchMarket", label: "GitHub" },
    note: "No live site. The Vercel address was not serving the app on 29 November 2026.",
  },
  {
    id: "tic-tac-toe",
    name: "Tic Tac Toe",
    handmade: true,
    summary:
      "Monad tic-tac-toe dApp. The page title is “Tic Tac Toe DApp” and the heading is “Monad Tic Tac Toe”. It connects a wallet and shows a token balance.",
    languages: "HTML 48.6% · JavaScript 40.3% · CSS 11.2%",
    live: [{ href: "https://tictoctie.vercel.app", label: "Open site" }],
    github: { href: "https://github.com/Asif2902/Tictoctie", label: "GitHub" },
  },
  {
    id: "achswap-mail",
    name: "AchSwap Mail",
    summary:
      "Team mailbox for AchSwap. Personal, support, and admin mail, with threads, search, compose, and reply. Outgoing mail goes through Resend. Incoming mail arrives through Cloudflare Email Routing and is stored in Turso. No Gmail sync.",
    languages: "JavaScript 82.6% · CSS 12.8% · HTML 4.6%",
    live: [
      { href: "https://resend.0xasif.me", label: "resend.0xasif.me" },
      { href: "https://achswap-resend.vercel.app", label: "achswap-resend.vercel.app" },
    ],
    github: { href: "https://github.com/Asif2902/achswap-resend", label: "GitHub" },
  },
  {
    id: "buildswap",
    name: "Buildswap",
    summary:
      "DEX UI for Arc Testnet, built with Vite, React, and TypeScript. The same public repository contains the Solidity contracts and a subgraph. Pools come from a subgraph when one is configured, otherwise from RPC. That repository is not connected to the Vercel project, so the live site is not auto-deployed from GitHub.",
    languages: "TypeScript 49.6% · Solidity 39.0% · CSS 5.6% · JavaScript 5.6% · HTML 0.3%",
    live: [{ href: "https://buildswap.vercel.app", label: "Open site" }],
    github: { href: "https://github.com/Asif2902/buildswap", label: "GitHub" },
  },
  {
    id: "gm-launch",
    name: "gm Launch",
    summary:
      "Bonding-curve token launchpad on Base. A token is created with a name and a ticker, traded on a constant-product curve, and can graduate to Uniswap V2 at 5 ETH with the LP burned. Packages default to Base mainnet, chain id 8453.",
    languages: "TypeScript 87.6% · Solidity 9.4% · JavaScript 2.0% · CSS 0.9% · HTML 0.1%",
    github: { href: "https://github.com/Asif2902/gm-launch", label: "GitHub" },
    note: "No live demo. It is not for use, so a visitor does not send a Base mainnet transaction by accident.",
  },
];
