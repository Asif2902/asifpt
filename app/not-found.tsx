export default function NotFound() {
  return (
    <main className="page miss tone-chalk">
      <p className="eyebrow">404</p>
      <h1>That page is not on this site.</h1>
      <div className="cta">
        <a className="btn primary" href="/">
          Back home
        </a>
        <a className="btn" href="/projects/achswap">
          AchSwap
        </a>
      </div>
    </main>
  );
}
