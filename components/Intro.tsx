import type { CSSProperties } from "react";

// The loading animation on the home page. Pure CSS, built around the portrait.
//
// 1. A ring draws itself around the portrait while chalk doodles appear on the dark board: the
//    portrait is a professor at a chalkboard, and the curve is x times y equals k, the rule
//    behind the pools AchSwap routes through.
// 2. A blue circle opens from the portrait and fills the screen.
// 3. The portrait shrinks and flies into the nav, where it stays as the logo.
//
// It is decoration only, it never blocks clicks, and it is hidden for reduced motion.

const step = (i: number) => ({ "--i": i }) as CSSProperties;

// Skip the intro when the visitor arrives from another page of this site, such as "Back home".
const SKIP = `try{var r=document.referrer;if(r&&new URL(r).origin===location.origin)document.documentElement.setAttribute("data-intro","skip")}catch(e){}`;

type Doodle = { d: string; thin?: boolean };

// One drawing for landscape screens and one for portrait screens. The centre stays empty for the portrait.
const WIDE = {
  viewBox: "0 0 1000 600",
  strokes: [
    { d: "M90,510 L90,110" },
    { d: "M90,510 L390,510" },
    { d: "M118,160 C128,330 190,470 380,500" },
    { d: "M182,382 L182,510", thin: true },
    { d: "M90,382 L182,382", thin: true },
    { d: "M700,250 L890,250 L890,120 Z" },
    { d: "M870,250 L870,230 L890,230", thin: true },
    { d: "M745,250 A45,45 0 0 0 737,225", thin: true },
    { d: "M300,150 L314,172 L338,100 L420,100" },
  ] as Doodle[],
  dot: { cx: 182, cy: 382, r: 8 },
  circle: { cx: 800, cy: 450, r: 78 },
  radius: "M800,450 L856,395",
  label: { x: 232, y: 330, size: 46 },
};
const TALL = {
  viewBox: "0 0 400 800",
  strokes: [
    { d: "M40,300 L40,110" },
    { d: "M40,300 L200,300" },
    { d: "M62,150 C70,240 100,285 200,296" },
    { d: "M96,253 L96,300", thin: true },
    { d: "M40,253 L96,253", thin: true },
    { d: "M240,260 L350,260 L350,170 Z" },
    { d: "M334,260 L334,244 L350,244", thin: true },
    { d: "M270,260 A30,30 0 0 0 263,241", thin: true },
    { d: "M50,600 L62,618 L82,550 L150,550" },
  ] as Doodle[],
  dot: { cx: 96, cy: 253, r: 6 },
  circle: { cx: 290, cy: 620, r: 56 },
  radius: "M290,620 L330,580",
  label: { x: 112, y: 214, size: 32 },
};

function Chalk({ layout, name }: { layout: typeof WIDE; name: string }) {
  return (
    <svg className={`in-chalk ${name}`} viewBox={layout.viewBox} focusable="false">
      {layout.strokes.map((s, i) => (
        <path key={i} className={s.thin ? "in-d in-thin" : "in-d"} style={step(i)} pathLength={1} d={s.d} />
      ))}
      <circle className="in-d" style={step(9)} pathLength={1} {...layout.circle} />
      <path className="in-d in-thin" style={step(10)} pathLength={1} d={layout.radius} />
      <circle className="in-dot" {...layout.dot} />
      <text className="in-label" x={layout.label.x} y={layout.label.y} fontSize={layout.label.size}>
        x · y = k
      </text>
    </svg>
  );
}

export function Intro() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SKIP }} />
      <div className="intro" aria-hidden="true">
        <div className="in-ink" />
        <div className="in-board">
          <Chalk layout={WIDE} name="in-wide" />
          <Chalk layout={TALL} name="in-tall" />
        </div>
        <div className="in-iris" />
        <div className="in-avatar">
          <svg className="in-ring" viewBox="0 0 160 160" focusable="false">
            <rect pathLength={1} x={2} y={2} width={156} height={156} rx={38} />
          </svg>
          <img src="/assets/asif.jpg" alt="" width={200} height={200} />
        </div>
      </div>
    </>
  );
}
