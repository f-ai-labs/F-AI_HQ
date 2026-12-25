import { Link } from "react-router-dom";
import { IoArrowForward, IoLogoGithub } from "react-icons/io5";
import icon from "../src/assets/struct-mobile-icon.png";

const MOBILE_REPO = "https://github.com/f-ai-labs/StructMobile";

export default function StructMobile() {
  return (
    <main className="overflow-hidden pb-20">
      <section className="mx-auto w-full max-w-[86rem] px-5 pb-14 pt-20 sm:px-8 lg:px-12 lg:pb-20 lg:pt-28">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_0.55fr]">
          <div>
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-faint">F-AI / Struct Mobile 1.1.0</p>
            <h1 className="mt-5 text-[clamp(3.6rem,9vw,8rem)] font-semibold leading-[0.84] tracking-[-0.07em] text-ink">
              Struct,
              <br />
              on the phone.
            </h1>
          </div>
          <div className="pb-1">
            <p className="max-w-md text-[1.05rem] leading-7 text-muted">
              A phone-first Struct companion for chat, native tools, approvals, agent swarms,
              and shared account data.
            </p>
            <div className="mt-7 flex flex-wrap gap-2.5">
              <a
                href={`${import.meta.env.BASE_URL}StructMobile-release.apk`}
                download
                className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-ink px-4 text-sm font-medium text-cream transition hover:bg-[#d7d7d2] hover:text-[#09090b]"
              >
                Download Android APK <IoArrowForward aria-hidden="true" />
              </a>
              <a
                href={MOBILE_REPO}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-line-strong px-4 text-sm font-medium text-ink transition hover:border-ink"
              >
                <IoLogoGithub aria-hidden="true" /> Repository
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[96rem] px-3 sm:px-5 lg:px-8">
        <div className="grid min-h-[420px] place-items-center overflow-hidden border border-line bg-[var(--surface)] p-8 sm:min-h-[520px] lg:min-h-[620px]">
          <div className="grid aspect-square w-full max-w-[320px] place-items-center border border-line bg-[var(--bg)]">
            <img src={icon} alt="Struct Mobile" className="h-44 w-44 object-contain sm:h-56 sm:w-56" />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[86rem] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid gap-px border border-line bg-line lg:grid-cols-3">
          {[
            ["Phone tools", "Use clipboard, notifications, sharing, links, calling, SMS, location, haptics, reminders, and attachments."],
            ["Approval-aware", "Sensitive actions are presented for approval, with mobile permissions grouped by category."],
            ["Shared Struct account", "The mobile app connects to the same Supabase project for account settings, chats, and encrypted provider keys."],
          ].map(([title, body]) => (
            <article key={title} className="bg-[var(--surface)] p-6 sm:p-8">
              <h2 className="text-xl font-semibold tracking-[-0.03em] text-ink">{title}</h2>
              <p className="mt-4 leading-7 text-muted">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-line">
        <div className="mx-auto grid w-full max-w-[86rem] grid-cols-1 px-5 sm:px-8 lg:grid-cols-[0.72fr_1.28fr] lg:px-12">
          <div className="flex items-center gap-5 border-b border-line py-12 lg:border-b-0 lg:border-r lg:pr-12">
            <img src={icon} alt="Struct Mobile icon" className="h-20 w-20 object-contain" />
            <div>
              <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-faint">Companion app</p>
              <p className="mt-2 text-lg font-semibold text-ink">Struct Mobile 1.1.0</p>
            </div>
          </div>
          <div className="grid content-center gap-5 py-12 lg:pl-12">
            <p className="max-w-2xl text-[1.08rem] leading-8 text-muted">
              Struct Mobile is built with React, Vite, TypeScript, Tauri 2, and Rust.
              It supports OpenAI-compatible providers and includes named agent swarms,
              OAuth connectors, memory, and local/remotely synced state.
            </p>
            <p className="text-xs leading-5 text-faint">
              Android APK: direct download is available. iOS and Android builds may be compiled
              from source through Tauri; this page does not claim App Store or Google Play listings.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[86rem] px-5 py-16 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-line pb-12 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-faint">Desktop + mobile</p>
            <h2 className="mt-4 text-[clamp(2.6rem,6vw,5.5rem)] font-semibold leading-[0.9] tracking-[-0.06em]">
              One account.
              <br />
              Different surfaces.
            </h2>
          </div>
          <Link
            to="/products/struct"
            className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-line-strong px-4 text-sm font-medium text-ink transition hover:border-ink"
          >
            Struct desktop <IoArrowForward aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
