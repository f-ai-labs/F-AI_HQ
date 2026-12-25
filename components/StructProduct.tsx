import { Link } from "react-router-dom";
import { IoArrowForward, IoLogoGithub } from "react-icons/io5";
import structVideo from "../src/assets/v1.19.0.mp4";
import { MaintenanceBanner } from "./alert";

const STRUCT_URL = "https://github.com/f-ai-labs/Struct";

export default function StructProduct() {
  return (
    <div className="relative overflow-clip">
      <MaintenanceBanner message="GitHub and Google login methods are currently down. Stay updated!" variant="info" />

      <section className="mx-auto w-full max-w-[86rem] px-5 pb-14 pt-20 sm:px-8 lg:px-12 lg:pb-20 lg:pt-28">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-faint">F-AI / Struct 1.19</p>
            <h1 className="mt-5 text-[clamp(4rem,10vw,8.5rem)] font-semibold leading-[0.82] tracking-[-0.07em] text-ink">
              Struct
            </h1>
          </div>
          <p className="max-w-sm pb-1 text-[1.05rem] leading-7 text-muted lg:text-right">
            A desktop workspace for staying close to AI-assisted code.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-2.5">
          <Link
            to="/downloads"
            className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-ink px-4 text-sm font-medium text-cream transition hover:bg-[#d7d7d2] hover:text-[#09090b]"
          >
            Get Struct <IoArrowForward aria-hidden="true" />
          </Link>
          <Link
            to="/documentation"
            className="inline-flex min-h-11 items-center rounded-sm border border-line-strong px-4 text-sm font-medium text-ink transition hover:border-ink"
          >
            Documentation
          </Link>
          <a
            href={STRUCT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-line-strong px-4 text-sm font-medium text-ink transition hover:border-ink"
          >
            <IoLogoGithub aria-hidden="true" /> Repository
          </a>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[96rem] px-3 sm:px-5 lg:px-8">
        <div className="overflow-hidden border border-line bg-black">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="block aspect-video w-full object-contain"
          >
            <source src={structVideo} type="video/mp4" />
          </video>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[86rem] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-px border border-line bg-line lg:grid-cols-[1.35fr_0.65fr]">
          <div className="bg-[var(--surface)] p-5 sm:p-7">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-faint">Cumulative tokens</p>
                <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-ink">Long-session resend volume</h2>
              </div>
              <p className="hidden font-mono text-xs text-faint sm:block">60 rounds</p>
            </div>
            <BenchmarkChart />
            <p className="mt-3 text-xs leading-5 text-faint">
              Reference run from the Neo benchmark: 60-turn synthetic coding session,
              200k-token context, $3/1M input tokens. Token estimates are provider-independent.
            </p>
          </div>
          <div className="grid bg-[var(--surface)]">
            {[
              ["Final resend", "95k", "15.6k", "83.5% less"],
              ["Cumulative tokens", "2.80m", "590k", "78.9% less"],
              ["Session cost", "$8.41", "$1.77", "78.9% less"],
            ].map(([label, baseline, struct, saving]) => (
              <div key={label} className="grid grid-cols-[1fr_auto] items-end gap-4 border-b border-line p-5 last:border-b-0 sm:p-7">
                <div>
                  <p className="text-sm text-muted">{label}</p>
                  <p className="mt-2 font-mono text-[0.68rem] text-faint">
                    {baseline} baseline
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-semibold tracking-[-0.04em] text-ink">{struct}</p>
                  <p className="mt-1 font-mono text-[0.68rem] text-faint">{saving}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[86rem] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr]">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-faint">01 / The workspace</p>
          <div>
            <h2 className="max-w-4xl text-[clamp(3.2rem,7vw,7rem)] font-semibold leading-[0.88] tracking-[-0.07em] text-ink">
              The project stays in view.
            </h2>
            <p className="mt-8 max-w-2xl text-[1.08rem] leading-8 text-muted">
              Open a real folder, choose a model, and follow the agent&apos;s work. Struct
              keeps files, tools, messages, and approval states in one native workspace.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-line">
        <div className="mx-auto grid w-full max-w-[86rem] grid-cols-1 px-5 sm:px-8 lg:grid-cols-3 lg:px-12">
          {[
            ["01", "Choose the model", "Use a hosted provider or connect a compatible local runtime."],
            ["02", "Follow the tools", "Read tool calls, results, and agent activity as the task unfolds."],
            ["03", "Approve the change", "Review proposed edits and consequential actions before they run."],
          ].map(([number, title, body], index) => (
            <article
              key={number}
              className={`py-12 lg:min-h-72 lg:px-8 ${index > 0 ? "border-t border-line lg:border-l lg:border-t-0" : ""}`}
            >
              <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-faint">{number}</p>
              <h3 className="mt-16 text-2xl font-medium tracking-[-0.03em] text-ink">{title}</h3>
              <p className="mt-4 max-w-sm leading-7 text-muted">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-[86rem] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.72fr] lg:items-end">
          <h2 className="text-[clamp(3.2rem,8vw,8rem)] font-semibold leading-[0.84] tracking-[-0.075em] text-ink">
            Provider independent.
          </h2>
          <div>
            <p className="max-w-xl text-[1.08rem] leading-8 text-muted">
              Cloud or local, one workspace. Configure API keys, compatible endpoints,
              model names, and runtimes without changing the way you work.
            </p>
            <Link
              to="/documentation"
              className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-accent"
            >
              Provider guide <IoArrowForward aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto flex w-full max-w-[86rem] flex-col items-start justify-between gap-8 px-5 py-16 sm:px-8 lg:flex-row lg:items-end lg:px-12">
          <div>
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-faint">No subscription</p>
            <h2 className="mt-5 text-[clamp(3rem,7vw,6rem)] font-semibold leading-[0.88] tracking-[-0.065em]">
              Struct is free to use
            </h2>
          </div>
          <Link
            to="/downloads"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-sm bg-ink px-4 text-sm font-medium text-cream transition hover:bg-[#d7d7d2] hover:text-[#09090b]"
          >
            View downloads <IoArrowForward aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function BenchmarkChart() {
  const width = 760;
  const height = 250;
  const left = 52;
  const right = 12;
  const top = 12;
  const bottom = 28;
  const max = 2_800_000;
  const rounds = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60];
  const baseline = [24117, 83217, 180909, 312386, 477651, 725369, 982965, 1286352, 1553385, 2002884, 2340779, 2802555];
  const struct = [17144, 44529, 79743, 118339, 161696, 217207, 269337, 314831, 390302, 443571, 528925, 589903];
  const x = (round: number) => left + ((width - left - right) * (round - 5)) / 55;
  const y = (tokens: number) => top + (height - top - bottom) * (1 - tokens / max);
  const points = (series: number[]) => series.map((tokens, index) => `${x(rounds[index])},${y(tokens)}`).join(" ");

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="mt-6 w-full" role="img" aria-label="Cumulative benchmark comparing full resend and Struct">
      {[0, 0.25, 0.5, 0.75, 1].map((fraction) => {
        const gridY = top + (height - top - bottom) * (1 - fraction);
        return (
          <g key={fraction}>
            <line x1={left} x2={width - right} y1={gridY} y2={gridY} stroke="var(--line)" />
            <text x={left - 8} y={gridY + 4} textAnchor="end" fontSize="10" fill="var(--muted)">
              {fraction === 0 ? "0" : `${Math.round((max * fraction) / 1000)}k`}
            </text>
          </g>
        );
      })}
      <polyline fill="none" stroke="#777777" strokeWidth="2" points={points(baseline)} />
      <polyline fill="none" stroke="#d7d7d2" strokeWidth="3" points={points(struct)} />
      <text x={left} y={height - 5} fontSize="10" fill="var(--muted)">round 5</text>
      <text x={width - right} y={height - 5} textAnchor="end" fontSize="10" fill="var(--muted)">round 60</text>
    </svg>
  );
}
