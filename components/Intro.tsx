import type { CSSProperties } from "react";

// The loading animation on the home page. Pure CSS: four lanes draw themselves the way the
// AchSwap router splits a trade, then four colour curtains slide away and the headline rises.
// It is decoration only, it never blocks clicks, and it is hidden for reduced motion.

const LANES = [56, 138, 220, 302];
const IDS = ["A", "B", "C", "D"];
const SHARE = [42, 30, 19, 10];

const step = (i: number) => ({ "--i": i }) as CSSProperties;

// Skip the intro when the visitor arrives from another page of this site, such as "Back home".
const SKIP = `try{var r=document.referrer;if(r&&new URL(r).origin===location.origin)document.documentElement.setAttribute("data-intro","skip")}catch(e){}`;

export function Intro() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SKIP }} />
      <div className="intro" aria-hidden="true">
        {LANES.map((_, i) => (
          <div className="intro-lane" key={i} style={step(i)}>
            <span className="intro-under" />
            <span className="intro-over" />
          </div>
        ))}
        <div className="intro-art">
          <svg viewBox="0 0 520 358" focusable="false">
            {LANES.map((y, i) => {
              const width = 3 + (SHARE[i] / 100) * 40;
              return (
                <g key={IDS[i]} style={step(i)}>
                  <path className="in-line in-a" pathLength={1} d={`M16,179 C108,179 108,${y} 198,${y}`} style={{ strokeWidth: width }} />
                  <path className="in-line in-b" pathLength={1} d={`M322,${y} C412,${y} 412,179 504,179`} style={{ strokeWidth: width }} />
                  <g className="in-node">
                    <rect x={198} y={y - 23} width={124} height={46} rx={23} />
                    <text className="in-id" x={224} y={y + 7}>
                      {IDS[i]}
                    </text>
                    <text className="in-pct" x={298} y={y + 6} textAnchor="end">
                      {SHARE[i]}%
                    </text>
                  </g>
                </g>
              );
            })}
            <circle className="in-end in-end-a" cx={16} cy={179} r={9} />
            <circle className="in-end in-end-b" cx={504} cy={179} r={9} />
          </svg>
        </div>
      </div>
    </>
  );
}
