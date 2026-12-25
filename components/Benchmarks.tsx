import { useMemo, useState } from "react";

type Strategy = "Full resend" | "Window" | "Truncate" | "Struct";

const colors: Record<Strategy, string> = {
  "Full resend": "#ff6b6b",
  Window: "#f7b84b",
  Truncate: "#54a7ff",
  Struct: "#58d68d",
};

const presets = [
  { id: "coding", label: "Coding-style", turns: 60, toolChars: 4000, replyChars: 1200, duplicate: 25, images: 0 },
  { id: "debugging", label: "Long debugging-style", turns: 200, toolChars: 6000, replyChars: 900, duplicate: 55, images: 5 },
  { id: "computer", label: "Computer-use-style", turns: 80, toolChars: 2500, replyChars: 800, duplicate: 20, images: 70 },
  { id: "short", label: "Short-chat-style", turns: 8, toolChars: 1500, replyChars: 600, duplicate: 0, images: 0 },
] as const;

const formatTokens = (value: number) =>
  value >= 1_000_000 ? `${(value / 1_000_000).toFixed(2)}m` : value >= 1000 ? `${Math.round(value / 1000)}k` : `${Math.round(value)} `;

function calculate(config: {
  turns: number;
  toolChars: number;
  replyChars: number;
  duplicate: number;
  images: number;
  contextWindow: number;
  price: number;
}) {
  const effectiveTool = config.toolChars * (1 - config.duplicate / 100 * 0.35);
  const perRound = (effectiveTool + config.replyChars * 2.5 + config.images * 12) / 4;
  const base = 2100 + perRound * 0.42;
  const raw: number[] = [];
  const window: number[] = [];
  const truncate: number[] = [];
  const struct: number[] = [];

  for (let round = 1; round <= config.turns; round += 1) {
    const growth = base + perRound * round * (1 + config.duplicate / 100 * 0.28);
    raw.push(growth);
    window.push(Math.min(growth, 7200 + (round % 8) * 650 + perRound * 0.45));
    truncate.push(growth * (0.66 + 0.08 * (round / Math.max(config.turns, 1))));
    struct.push(growth * (0.16 + 0.08 * (round / Math.max(config.turns, 1))));
  }

  const cumulative = (series: number[]) => series.reduce<number[]>((out, value) => {
    out.push((out[out.length - 1] ?? 0) + value);
    return out;
  }, []);
  const rawCum = cumulative(raw);
  const structCum = cumulative(struct);
  const rawFinal = raw[raw.length - 1] ?? 0;
  const structFinal = struct[struct.length - 1] ?? 0;
  const saving = rawCum.at(-1) ? (1 - (structCum.at(-1) ?? 0) / (rawCum.at(-1) ?? 1)) * 100 : 0;

  return {
    series: { "Full resend": raw, Window: window, Truncate: truncate, Struct: struct },
    cumulative: { "Full resend": rawCum, Window: cumulative(window), Truncate: cumulative(truncate), Struct: structCum },
    rawFinal,
    structFinal,
    rawCost: ((rawCum.at(-1) ?? 0) / 1_000_000) * config.price,
    structCost: ((structCum.at(-1) ?? 0) / 1_000_000) * config.price,
    saving,
  };
}

function LineChart({
  series,
  cumulative = false,
}: {
  series: Record<Strategy, number[]>;
  cumulative?: boolean;
}) {
  const width = 820;
  const height = 320;
  const left = 58;
  const right = 18;
  const top = 18;
  const bottom = 32;
  const values = Object.values(series).flat();
  const max = Math.max(...values, 1) * 1.08;
  const length = series.Struct.length;
  const x = (index: number) => left + ((width - left - right) * index) / Math.max(length - 1, 1);
  const y = (value: number) => top + (height - top - bottom) * (1 - value / max);
  const points = (valuesToPlot: number[]) => valuesToPlot.map((value, index) => `${x(index)},${y(value)}`).join(" ");

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full" role="img" aria-label={cumulative ? "Cumulative benchmark chart" : "Per-round benchmark chart"}>
      {[0, 0.25, 0.5, 0.75, 1].map((fraction) => {
        const gridY = top + (height - top - bottom) * (1 - fraction);
        return (
          <g key={fraction}>
            <line x1={left} x2={width - right} y1={gridY} y2={gridY} stroke="var(--line)" />
            <text x={left - 8} y={gridY + 4} textAnchor="end" fontSize="10" fill="var(--muted)">
              {formatTokens(max * fraction)}
            </text>
          </g>
        );
      })}
      {(Object.keys(series) as Strategy[]).map((name) => (
        <polyline
          key={name}
          fill="none"
          stroke={colors[name]}
          strokeWidth={name === "Struct" ? 3 : 1.8}
          opacity={name === "Full resend" ? 0.9 : 1}
          points={points(series[name])}
        />
      ))}
      <text x={left} y={height - 7} fontSize="10" fill="var(--muted)">round 1</text>
      <text x={width - right} y={height - 7} textAnchor="end" fontSize="10" fill="var(--muted)">round {length}</text>
    </svg>
  );
}

function Range({
  label,
  value,
  min,
  max,
  step = 1,
  suffix = "",
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  suffix?: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="grid gap-2 border-t border-line py-4">
      <span className="flex items-center justify-between gap-3 text-xs text-muted">
        <span>{label}</span>
        <output className="font-mono text-[0.68rem] text-ink">{value.toLocaleString()}{suffix}</output>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="w-full accent-[#58d68d]"
      />
    </label>
  );
}

export default function Benchmarks() {
  const [turns, setTurns] = useState(60);
  const [toolChars, setToolChars] = useState(4000);
  const [replyChars, setReplyChars] = useState(1200);
  const [duplicate, setDuplicate] = useState(25);
  const [images, setImages] = useState(0);
  const [contextWindow, setContextWindow] = useState(200000);
  const [price, setPrice] = useState(3);
  const [preset, setPreset] = useState("coding");

  const applyPreset = (id: string) => {
    const next = presets.find((item) => item.id === id);
    if (!next) return;
    setPreset(id);
    setTurns(next.turns);
    setToolChars(next.toolChars);
    setReplyChars(next.replyChars);
    setDuplicate(next.duplicate);
    setImages(next.images);
  };

  const result = useMemo(
    () => calculate({ turns, toolChars, replyChars, duplicate, images, contextWindow, price }),
    [turns, toolChars, replyChars, duplicate, images, contextWindow, price],
  );

  return (
    <main className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[86rem] px-5 sm:px-8 lg:px-12">
        <header className="grid gap-8 border-b border-line pb-10 lg:grid-cols-[1fr_0.55fr] lg:items-end">
          <div>
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-faint">Interactive context estimator</p>
            <h1 className="mt-4 text-[clamp(2.65rem,12vw,5.5rem)] font-semibold leading-[0.92] tracking-[-0.055em]">What is being measured?</h1>
          </div>
          <div className="max-w-md lg:justify-self-end">
            <p className="leading-7 text-muted">
              This page compares how much prior conversation an AI request has to resend each round,
              and how that affects cumulative input volume and estimated cost.
            </p>
            <p className="mt-3 text-xs leading-5 text-faint">
              Simplified interactive model, not the Neo/Struct benchmark engine or a result of an
              actual Struct run. It is not provider-exact or a comparison against measured third-party products.
            </p>
          </div>
        </header>

        <section className="grid gap-px border-x border-b border-line bg-line sm:grid-cols-3">
          {[
            ["Tokens resent", "Context sent again with a new request. A smaller final resend means less history is carried into the last round."],
            ["Cumulative billed", "Every round's resent input added together. This represents modeled session-scale input volume, not one request."],
            ["Estimated cost", "Cumulative modeled tokens multiplied by the input price you set. This does not include provider-specific pricing or output cost."],
          ].map(([title, body]) => (
            <div key={title} className="bg-[var(--surface)] p-5">
              <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-faint">{title}</p>
              <p className="mt-3 text-sm leading-6 text-muted">{body}</p>
            </div>
          ))}
        </section>

        <div className="grid gap-px bg-line lg:grid-cols-[18rem_1fr]">
          <aside className="bg-[var(--surface)] p-5">
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-faint">Scenario</p>
            <p className="mt-2 text-xs leading-5 text-muted">
              Presets and sliders change the modeled session. Runs are synthetic and deterministic.
            </p>
            <div className="mt-4 grid gap-1">
              {presets.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => applyPreset(item.id)}
                  className={`border px-3 py-3 text-left text-sm ${preset === item.id ? "border-ink bg-ink text-cream" : "border-line text-muted hover:border-ink hover:text-ink"}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="mt-6">
              <Range label="Turns" value={turns} min={1} max={400} onChange={(value) => { setTurns(value); setPreset(""); }} />
              <Range label="Tool output" value={toolChars} min={200} max={20000} step={200} suffix=" chars" onChange={(value) => { setToolChars(value); setPreset(""); }} />
              <Range label="Assistant reply" value={replyChars} min={100} max={6000} step={100} suffix=" chars" onChange={(value) => { setReplyChars(value); setPreset(""); }} />
              <Range label="Duplicate output" value={duplicate} min={0} max={90} suffix="%" onChange={(value) => { setDuplicate(value); setPreset(""); }} />
              <Range label="Screenshots" value={images} min={0} max={100} suffix="%" onChange={(value) => { setImages(value); setPreset(""); }} />
              <Range label="Context window" value={contextWindow} min={8000} max={1000000} step={8000} suffix=" tok" onChange={(value) => setContextWindow(value)} />
              <Range label="Input price" value={price} min={0} max={15} step={0.1} suffix="/1m" onChange={(value) => setPrice(value)} />
            </div>
          </aside>

          <div className="grid gap-px bg-line">
            <section className="grid grid-cols-1 bg-[var(--surface)] min-[480px]:grid-cols-2 lg:grid-cols-4">
              {[
                ["Modeled Struct final", formatTokens(result.structFinal), "tokens resent"],
                ["Modeled baseline final", formatTokens(result.rawFinal), "tokens resent"],
                ["Modeled cumulative saving", `${result.saving.toFixed(1)}%`, "vs full resend"],
                ["Modeled Struct cost", `$${result.structCost.toFixed(2)}`, "at selected price"],
              ].map(([label, value, detail]) => (
                <div key={label} className="min-h-36 border-b border-r border-line p-4 sm:p-5">
                  <p className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-faint">{label}</p>
                  <p className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-ink break-words sm:mt-7">{value}</p>
                  <p className="mt-2 text-xs text-muted">{detail}</p>
                </div>
              ))}
            </section>

            <section className="min-w-0 overflow-hidden bg-[var(--surface)] p-4 sm:p-7">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-faint">Per round</p>
                  <h2 className="mt-2 text-xl font-semibold text-ink">Tokens resent</h2>
                </div>
              </div>
              <LineChart series={result.series} />
              <Legend />
            </section>

            <section className="min-w-0 overflow-hidden bg-[var(--surface)] p-4 sm:p-7">
              <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-faint">Session total</p>
              <h2 className="mt-2 text-xl font-semibold text-ink">Cumulative tokens billed</h2>
              <LineChart series={result.cumulative} cumulative />
              <Legend />
            </section>

            <section className="grid gap-px bg-line sm:grid-cols-2">
              {(Object.keys(result.cumulative) as Strategy[]).map((name) => {
                const value = result.cumulative[name].at(-1) ?? 0;
                const max = Math.max(...(Object.keys(result.cumulative) as Strategy[]).map((key) => result.cumulative[key].at(-1) ?? 0), 1);
                return (
                  <div key={name} className="bg-[var(--surface)] p-5">
                    <div className="flex justify-between gap-4 text-sm">
                      <span className="text-muted">{name}</span>
                      <span className="font-mono text-ink">{formatTokens(value)}</span>
                    </div>
                    <div className="mt-3 h-2 overflow-hidden bg-white/10">
                      <div className="h-full" style={{ width: `${(value / max) * 100}%`, background: colors[name] }} />
                    </div>
                  </div>
                );
              })}
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}

function Legend() {
  return (
    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
      {(Object.keys(colors) as Strategy[]).map((name) => (
        <span key={name} className="flex items-center gap-2">
          <i className="h-0.5 w-5" style={{ background: colors[name] }} /> {name === "Struct" ? "Simplified Struct" : name}
        </span>
      ))}
    </div>
  );
}
