type ProductPlateProps = {
  label: string;
  code: string;
  tone?: "blue" | "orange" | "ink";
  variant?: 1 | 2 | 3 | 4 | 5 | 6;
  className?: string;
};

const toneMap = {
  blue: {
    bg: "#0f2e82",
    fg: "#f7f8fa",
    accent: "#ea681b",
    line: "rgba(247,248,250,0.14)",
  },
  orange: {
    bg: "#ea681b",
    fg: "#f7f8fa",
    accent: "#0f2e82",
    line: "rgba(247,248,250,0.22)",
  },
  ink: {
    bg: "#1a1d22",
    fg: "#f7f8fa",
    accent: "#ea681b",
    line: "rgba(247,248,250,0.1)",
  },
} as const;

/**
 * Composição geométrica de espera (placeholder editorial) até a entrada das
 * fotografias reais de produto. Substituir por <img> quando os assets
 * (hero-products.webp, cleaning-products.webp, etc.) estiverem disponíveis.
 */
export function ProductPlate({
  label,
  code,
  tone = "blue",
  variant = 1,
  className = "",
}: ProductPlateProps) {
  const t = toneMap[tone];
  const crates = [
    { x: 14, y: 58, w: 34, h: 30, o: 0.9 },
    { x: 50, y: 42, w: 26, h: 46, o: 0.6 },
    { x: 4, y: 22, w: 22, h: 30, o: 0.75 },
    { x: 68, y: 20, w: 20, h: 24, o: 0.45 },
  ];
  const rotated = variant % 2 === 0;

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ backgroundColor: t.bg }}
      role="img"
      aria-label={`Composição visual representando ${label} — fotografia a ser substituída`}
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <line
            key={`h${i}`}
            x1="0"
            y1={i * 20}
            x2="100"
            y2={i * 20}
            stroke={t.line}
            strokeWidth="0.3"
          />
        ))}
        {Array.from({ length: 6 }).map((_, i) => (
          <line
            key={`v${i}`}
            x1={i * 20}
            y1="0"
            x2={i * 20}
            y2="100"
            stroke={t.line}
            strokeWidth="0.3"
          />
        ))}
        <g transform={rotated ? "translate(100,0) scale(-1,1)" : undefined}>
          {crates.map((c, i) => (
            <rect
              key={i}
              x={c.x}
              y={c.y}
              width={c.w}
              height={c.h}
              fill={t.fg}
              opacity={c.o * 0.16}
              stroke={t.fg}
              strokeOpacity={0.28}
              strokeWidth="0.4"
            />
          ))}
        </g>
        <circle cx="86" cy="82" r="10" fill={t.accent} opacity="0.85" />
        <text
          x="50"
          y="60"
          textAnchor="middle"
          fontFamily="Archivo, sans-serif"
          fontWeight="900"
          fontSize="34"
          fill={t.fg}
          opacity="0.08"
        >
          {code}
        </text>
      </svg>

      <div className="absolute left-3 top-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em]" style={{ color: t.fg, opacity: 0.75 }}>
        <span className="inline-block h-1.5 w-1.5" style={{ backgroundColor: t.accent }} />
        {code}
      </div>
      <div
        className="absolute bottom-3 left-3 right-3 font-mono text-[10px] uppercase tracking-[0.14em]"
        style={{ color: t.fg, opacity: 0.6 }}
      >
        Foto: {label}
      </div>
    </div>
  );
}
