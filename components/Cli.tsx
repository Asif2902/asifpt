// Illustration of the achswap CLI. The boxes follow the real layout in
// sdk/src/cli.ts (status panel and the review printed by achswap approve).
// The wallet and the swap amounts are examples, not a captured transaction.
export function Cli() {
  return (
    <figure className="term">
      <div className="term-bar">
        <i />
        <i />
        <i />
        <span>achswap</span>
      </div>
      <div className="term-body">
        <p className="term-cmd">achswap status</p>
        <div className="term-box">
          <p className="term-title">ACHSWAP · control panel</p>
          <dl>
            <div>
              <dt>Wallet</dt>
              <dd>0xe7a1…a11c</dd>
            </div>
            <div>
              <dt>Unlock</dt>
              <dd className="ok">device + passphrase + DPAPI</dd>
            </div>
            <div>
              <dt>Mode</dt>
              <dd>local</dd>
            </div>
            <div>
              <dt>Automation</dt>
              <dd>
                <span className="ok">manual</span>
                <span className="dim"> (you approve everything)</span>
              </dd>
            </div>
            <div>
              <dt>Pending</dt>
              <dd>0</dd>
            </div>
            <div>
              <dt>Chain</dt>
              <dd>5042002</dd>
            </div>
            <div>
              <dt>RPC</dt>
              <dd>rpc.testnet.arc.network</dd>
            </div>
          </dl>
        </div>

        <p className="term-cmd">achswap approve</p>
        <div className="term-box">
          <p className="term-title warn">Review before signing</p>
          <dl>
            <div>
              <dt>Action</dt>
              <dd>Swap 10.0 USDC for at least …</dd>
            </div>
            <div>
              <dt>Tool</dt>
              <dd>build_swap_native_via_adapter</dd>
            </div>
            <div>
              <dt>To</dt>
              <dd>0xF82c88FbF46E109a3865647E5c4d4834b31f8AFB</dd>
            </div>
            <div>
              <dt>Value</dt>
              <dd>10.0 (10000000000000000000 base units)</dd>
            </div>
            <div>
              <dt>Chain</dt>
              <dd>5042002</dd>
            </div>
          </dl>
          <p className="term-sub">Requested with:</p>
          <dl>
            <div>
              <dt>amount_in</dt>
              <dd>10000000000000000000</dd>
            </div>
            <div>
              <dt>token_out</dt>
              <dd>ACHS</dd>
            </div>
          </dl>
        </div>
        <p className="term-prompt">
          Sign and broadcast this transaction? (yes/no) <span className="caret" aria-hidden="true" />
        </p>
      </div>
      <figcaption>
        Illustration of the CLI, not a captured session. The panels are the layout of{" "}
        <code>achswap status</code> and <code>achswap approve</code>. The wallet and the 10 USDC swap are examples. The
        destination is the AchSwap adapter the signer requires for that tool, on Arc Testnet.
      </figcaption>
    </figure>
  );
}
