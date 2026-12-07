const links = [
  ["/#achswap", "AchSwap"],
  ["/#api", "Developer API"],
  ["/#mcp", "Achswap MCP"],
  ["/#adev", "ADEV Studio"],
  ["/#wardgate", "WardGate"],
  ["/#fairbatch", "FairBatch"],
  ["/#more", "More work"],
];

export function Nav() {
  return (
    <header className="nav">
      <a className="brand" href="/">
        <img className="brand-avatar" src="/assets/asif.jpg" alt="" width={38} height={38} />
        Asif Iqbal
      </a>
      <label className="nav-toggle">
        Menu
        <input id="nav-check" className="nav-check" type="checkbox" aria-controls="nav-links" />
      </label>
      <nav className="nav-links" id="nav-links" aria-label="Primary">
        {links.map(([href, label]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
        <a className="solid" href="/#contact">
          Contact
        </a>
      </nav>
      <script
        dangerouslySetInnerHTML={{
          __html:
            "document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('#nav-links a');if(!a)return;var box=document.getElementById('nav-check');if(box)box.checked=false;});",
        }}
      />
    </header>
  );
}
