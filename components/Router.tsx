"use client";

import { useMemo, useState } from "react";
import { POOLS, SLIDER_STEPS, sizeFromSlider, splitTrade } from "@/lib/router-model";

const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

// Drawing geometry. One lane per pool, USDC on the left, EURC on the right.
const LANES = [56, 138, 220, 302];
const SRC = { x: 16, y: 179 };
const DST = { x: 504, y: 179 };
const NODE = { x: 198, w: 124, h: 46 };

export function Router() {
  const [position, setPosition] = useState(726);
  const size = useMemo(() => sizeFromSlider(position), [position]);
  const split = useMemo(() => splitTrade(size), [size]);

  const used = split.share.filter((s) => s > 0.004).length;
  const oneIsEnough = split.gainPct < 0.005;

  return (
    <div className="router">
      <div className="router-top">
        <label htmlFor="trade-size" className="router-label">
          Trade size
        </label>
        <output htmlFor="trade-size" className="router-size display">
          {fmt(size)} USDC
        </output>
      </div>
      <input
        id="trade-size"
        className="router-range"
        type="range"
        min={0}
        max={SLIDER_STEPS}
        step={1}
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-valuetext={`${fmt(size)} USDC`}
      />

      <svg className="router-svg" viewBox="0 0 520 358" role="img" aria-label={`The trade is split across ${used} of 4 pools`}>
        {POOLS.map((pool, i) => {
          const y = LANES[i];
          const share = split.share[i];
          const on = share > 0.004;
          const inbound = `M${SRC.x},${SRC.y} C108,${SRC.y} 108,${y} ${NODE.x},${y}`;
          const outbound = `M${NODE.x + NODE.w},${y} C412,${y} 412,${DST.y} ${DST.x},${DST.y}`;
          const width = on ? 3 + share * 40 : 0;
          return (
            <g key={pool.id} className={on ? "rt-pool is-on" : "rt-pool"}>
              <path className="rt-base" d={inbound} />
              <path className="rt-base" d={outbound} />
              <path className="rt-flow" d={inbound} style={{ strokeWidth: width }} />
              <path className="rt-flow" d={outbound} style={{ strokeWidth: width }} />
              <rect className="rt-node" x={NODE.x} y={y - NODE.h / 2} width={NODE.w} height={NODE.h} rx={NODE.h / 2} />
              <text className="rt-id" x={NODE.x + 26} y={y + 7}>
                {pool.id}
              </text>
              <text className="rt-share" x={NODE.x + NODE.w - 24} y={y + 6} textAnchor="end">
                {Math.round(share * 100)}%
              </text>
            </g>
          );
        })}
        <circle className="rt-end" cx={SRC.x} cy={SRC.y} r="9" />
        <circle className="rt-end" cx={DST.x} cy={DST.y} r="9" />
      </svg>

      <div className="router-ends" aria-hidden="true">
        <span>USDC in</span>
        <span>EURC out</span>
      </div>

      <p className="router-result" aria-live="polite">
        {oneIsEnough
          ? "At this size one pool is enough."
          : `Split across ${used} pools, it pays ${split.gainPct.toFixed(2)}% more than the best single pool.`}
      </p>
      <p className="fine">An illustration with four invented pools. Gas is ignored. Not live data.</p>
    </div>
  );
}
