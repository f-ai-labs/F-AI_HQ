import { Link } from "react-router-dom";
import { IoArrowForward, IoLogoGithub } from "react-icons/io5";
import { MaintenanceBanner } from "./alert";
import { Terminal } from "./ui/terminal";

const outerProviders = [
  { name: "OpenAI", icon: "https://www.google.com/s2/favicons?domain=openai.com&sz=128" },
  { name: "Anthropic", icon: "https://cdn.simpleicons.org/anthropic" },
  { name: "Google Gemini", icon: "https://cdn.simpleicons.org/googlegemini" },
  { name: "Groq", icon: "https://www.google.com/s2/favicons?domain=groq.com&sz=128" },
  { name: "Mistral AI", icon: "https://cdn.simpleicons.org/mistralai" },
];

const innerProviders = [
  { name: "xAI", icon: "https://www.google.com/s2/favicons?domain=x.ai&sz=128" },
  { name: "DeepSeek", icon: "https://cdn.simpleicons.org/deepseek" },
  { name: "OpenRouter", icon: "https://cdn.simpleicons.org/openrouter" },
  { name: "Ollama", icon: "https://cdn.simpleicons.org/ollama" },
];

const primaryButton =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-ink px-4 text-sm font-medium text-cream transition hover:bg-accent";
const quietButton =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-line-strong px-4 text-sm font-medium text-ink transition hover:border-ink hover:bg-ink hover:text-cream";

export default function Home() {
  return (
    <div className="relative">
      <MaintenanceBanner message="GitHub and Google login methods are currently down. Stay updated!" variant="info" />

      <section className="mx-auto w-full max-w-[86rem] px-5 pt-10 sm:px-8 lg:px-12 lg:pt-14">
        <div className="grid gap-8 border-b border-line pb-12 lg:grid-cols-[0.42fr_0.58fr] lg:items-end">
          <div>
            <p className="font-calibri text-[0.68rem] uppercase tracking-[0.18em] text-faint">Struct context benchmark</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.035em] text-ink">
              How much conversation context is resent?
            </h2>
            <p className="mt-4 max-w-md text-[0.95rem] leading-7 text-muted">
              Reference run: a 60-turn synthetic coding session from the Neo benchmark tool.
              This chart compares cumulative input tokens billed; lower is better. The baseline
              resends conversation history, while Struct applies its context-conservation pipeline.
            </p>
            <p className="mt-3 max-w-md text-xs leading-5 text-faint">
              Provider-independent token estimates, not a provider bill or a measured
              third-party-product comparison. Timing and provider counts can vary.
            </p>
            <Link to="/benchmarks" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-[#58d68d]">
              Change the session and explore the benchmarks <IoArrowForward aria-hidden="true" />
            </Link>
          </div>
          <div className="border border-line bg-[#0d0b12]/70 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-medium text-ink">Cumulative tokens billed</p>
              <p className="font-mono text-xs text-faint">60 rounds</p>
            </div>
            <BenchmarkChart />
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
              <span className="flex items-center gap-2"><i className="h-0.5 w-5 bg-[#ff6b6b]" /> Full resend baseline</span>
              <span className="flex items-center gap-2"><i className="h-0.5 w-5 bg-[#58d68d]" /> Struct conserve + compact</span>
            </div>
          </div>
        </div>
        <div className="grid gap-px border-x border-b border-line bg-line sm:grid-cols-3">
          {[
            ["83.5%", "Less context at the final round"],
            ["78.9%", "Less cumulative input in this model"],
            ["2.80m → 590k", "Cumulative tokens: baseline → Struct"],
          ].map(([value, label]) => (
            <div key={label} className="bg-[#0d0b12] p-5">
              <p className="text-2xl font-semibold tracking-[-0.04em] text-ink">{value}</p>
              <p className="mt-2 text-xs leading-5 text-muted">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-[86rem] px-5 pb-20 pt-20 sm:px-8 lg:px-12 lg:pb-28 lg:pt-28">
        <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(18rem,.75fr)]">
          <div className="rise">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-accent" />
            {/* <h1 className="mt-6 max-w-5xl text-balance text-[clamp(4rem,9vw,8.8rem)] font-semibold leading-[0.82] tracking-[-0.07em] text-ink">


            </h1> */}
          </div>

          <div className="rise rise-delay-1 pb-1">
            <p className="max-w-lg text-[1.05rem] leading-7 text-muted">
              F-AI builds focused tools for working with machines. Our current project,
              Struct, brings an AI coding agent into the project folder—desktop and mobile.
            </p>
            <div className="mt-7 flex flex-wrap gap-2.5">
              <Link to="/products/struct" className={primaryButton}>
                Explore Struct <IoArrowForward aria-hidden="true" />
              </Link>
              <a
                href="https://github.com/f-ai-labs"
                target="_blank"
                rel="noopener noreferrer"
                className={quietButton}
              >
                <IoLogoGithub aria-hidden="true" /> GitHub
              </a>
            </div>
          </div>
        </div>

      </section>

      <section className="border-y border-line">
        <div className="mx-auto grid w-full max-w-[86rem] grid-cols-1 px-5 sm:px-8 lg:grid-cols-[0.36fr_0.64fr] lg:px-12">
          <div className="border-line py-14 lg:border-r lg:pr-12">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-faint">01 / Struct</p>
            <h2 className="mt-5 max-w-sm text-[clamp(2.5rem,5vw,5rem)] font-semibold leading-[0.92] tracking-[-0.055em]">
              One workspace.
              <br />
              <span className="text-muted">Every change visible</span>
            </h2>
          </div>
          <div className="grid content-center gap-8 py-14 lg:pl-12">
            <p className="max-w-2xl text-[1.08rem] leading-8 text-muted">
              Open a project, choose a model, and work with proposed edits without losing
              sight of the code around them.
            </p>
            <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-3">
              {[
                ["Local by default", "Files stay under your control."],
                ["Provider flexible", "Cloud or local, your call."],
                ["Review first", "Inspect before accepting."],
              ].map(([title, body]) => (
                <article key={title} className="bg-[#0d0b12]/95 p-5">
                  <h3 className="text-sm font-medium text-ink">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[86rem] grid-cols-1 gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:px-12 lg:py-28">
        <div>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-faint">02 / Run locally</p>
          <h2 className="mt-5 text-[clamp(2.4rem,4.5vw,4.5rem)] font-semibold leading-[0.94] tracking-[-0.05em]">
            A few commands.
            <br />
            <span className="text-muted">That&apos;s it</span>
          </h2>
          <p className="mt-5 max-w-md leading-7 text-muted">
            Clone the desktop repository, install dependencies, and start the development shell.
          </p>
        </div>
        <Terminal
          className="w-full self-end"
          username="developer"
          enableSound={false}
          commands={[
            "git clone https://github.com/f-ai-labs/Struct.git",
            "cd Struct",
            "npm install",
            "npm run dev:electron",
          ]}
          outputs={{
            0: ["Cloning into 'Struct'..."],
            1: [],
            2: ["added 612 packages in 18s"],
            3: ["VITE ready", "Electron shell started"],
          }}
        />
      </section>

      <section className="border-y border-line bg-[#09090b]/70">
        <div className="mx-auto flex max-w-[86rem] items-center gap-6 px-5 py-5 sm:px-8 lg:px-12">
          <p className="shrink-0 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-faint">
            Works with
          </p>
          <div className="provider-marquee overflow-hidden" aria-label="Supported providers">
            <div className="provider-marquee__track">
              {[...outerProviders, ...innerProviders, ...outerProviders, ...innerProviders].map((provider, index) => (
                <div className="flex shrink-0 items-center gap-2 pr-10" key={`${provider.name}-${index}`}>
                  <img src={provider.icon} alt="" className="h-4 w-4 object-contain" loading="lazy" />
                  <span className="text-sm text-ink-2">{provider.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

function BenchmarkChart() {
  const width = 760;
  const height = 280;
  const left = 58;
  const right = 16;
  const top = 16;
  const bottom = 30;
  const max = 2_800_000;
  const rounds = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60];
  const baseline = [24117, 83217, 180909, 312386, 477651, 725369, 982965, 1286352, 1553385, 2002884, 2340779, 2802555];
  const struct = [17144, 44529, 79743, 118339, 161696, 217207, 269337, 314831, 390302, 443571, 528925, 589903];
  const x = (round: number) => left + ((width - left - right) * (round - 5)) / 55;
  const y = (tokens: number) => top + (height - top - bottom) * (1 - tokens / max);
  const points = (series: number[]) => series.map((tokens, index) => `${x(rounds[index])},${y(tokens)}`).join(" ");

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="mt-5 w-full" role="img" aria-label="Cumulative tokens billed benchmark comparing full resend with Struct">
      {[0, 0.25, 0.5, 0.75, 1].map((fraction) => {
        const gridY = top + (height - top - bottom) * (1 - fraction);
        return (
          <g key={fraction}>
            <line x1={left} x2={width - right} y1={gridY} y2={gridY} stroke="rgba(247,243,234,.12)" />
            <text x={left - 8} y={gridY + 4} textAnchor="end" fontSize="10" fill="#9a9a94">
              {fraction === 0 ? "0" : `${Math.round((max * fraction) / 1000)}k`}
            </text>
          </g>
        );
      })}
      <polyline fill="none" stroke="#ff6b6b" strokeWidth="2" points={points(baseline)} />
      <polyline fill="none" stroke="#58d68d" strokeWidth="3" points={points(struct)} />
      <text x={left} y={height - 6} fontSize="10" fill="#9a9a94">round 5</text>
      <text x={width - right} y={height - 6} textAnchor="end" fontSize="10" fill="#9a9a94">round 60</text>
    </svg>
  );
}
