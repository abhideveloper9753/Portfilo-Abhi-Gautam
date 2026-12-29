import React from "react";
export default function Graph() {
  return (
    <svg className="graph" viewBox="0 0 500 420" aria-hidden="true">
      <defs>
        <pattern id="grid" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r=".95" fill="currentColor" opacity=".24" />
        </pattern>
      </defs>
      <rect width="500" height="420" fill="url(#grid)" />
      <g stroke="currentColor" fill="none" strokeWidth=".95">
        <path strokeDasharray="4 6" d="M15 210H485M250 14V397M55 350L440 65" />
        <g transform="translate(250 208) rotate(-30)">
          {Array.from({ length: 96 }, (_, i) => {
            const a = (i * Math.PI) / 48;
            const cx = Number((124 * Math.cos(a)).toFixed(4));
            const cy = Number((90 * Math.sin(a)).toFixed(4));
            return (
              <ellipse
                key={i}
                cx={cx}
                cy={cy}
                rx="88"
                ry="56"
                transform={`rotate(${i * 3.75} ${cx} ${cy})`}
              />
            );
          })}
        </g>
        <path d="M87 264L48 298V338M403 141L451 96V70M348 321L392 365H455" />
        {[
          [87, 264],
          [403, 141],
          [348, 321],
        ].map(([x, y]) => (
          <g key={x}>
            <circle cx={x} cy={y} r="9" fill="var(--paper)" />
            <circle cx={x} cy={y} r="5" fill="currentColor" />
          </g>
        ))}
      </g>
      <g fill="currentColor" fontSize="12" fontFamily="monospace">
        <text x="26" y="355">
          UI / 01
        </text>
        <text x="405" y="60">
          API / 02
        </text>
        <text x="391" y="382">
          DATA / 03
        </text>
      </g>
    </svg>
  );
}

