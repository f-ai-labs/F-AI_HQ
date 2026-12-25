import { Link } from "react-router-dom";
import { IoArrowForward, IoMailOutline } from "react-icons/io5";
import { FaGithub } from "react-icons/fa6";

const EMAIL = "madhusudhant207@gmail.com";
const STRUCT_REPO = "https://github.com/f-ai-labs/Struct";

export default function Contact() {
  return (
    <main className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[86rem] px-5 sm:px-8 lg:px-12">
        <header className="grid gap-8 border-b border-line pb-12 lg:grid-cols-[1fr_0.55fr] lg:items-end">
          <div>
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-faint">F-AI / Contact</p>
            <h1 className="mt-5 text-[clamp(3.2rem,6vw,5.5rem)] font-semibold leading-[0.92] tracking-[-0.055em] text-ink">
              Talk to us
            </h1>
          </div>
          <p className="max-w-md text-[1rem] leading-7 text-muted lg:justify-self-end">
            Project questions and bug reports belong in the repository. For everything else,
            email us.
          </p>
        </header>

        <div className="grid gap-px border-b border-line bg-line lg:grid-cols-2">
          <a
            className="group grid min-h-64 grid-cols-[auto_1fr_auto] items-start gap-5 bg-[var(--surface)] p-6 transition-colors hover:bg-[var(--surface-2)] sm:p-8"
            href={`${STRUCT_REPO}/issues`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub className="mt-1 text-xl text-ink" aria-hidden="true" />
            <div>
              <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-faint">Project support</p>
              <h2 className="mt-8 text-2xl font-semibold tracking-[-0.03em] text-ink">Struct on GitHub</h2>
              <p className="mt-3 max-w-sm leading-7 text-muted">Open an issue or join a project discussion.</p>
            </div>
            <IoArrowForward className="mt-1 text-faint transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>

          <a
            className="group grid min-h-64 grid-cols-[auto_1fr_auto] items-start gap-5 border-t border-line bg-[var(--surface)] p-6 transition-colors hover:bg-[var(--surface-2)] sm:p-8 lg:border-l lg:border-t-0"
            href={`mailto:${EMAIL}`}
          >
            <IoMailOutline className="mt-1 text-xl text-ink" aria-hidden="true" />
            <div>
              <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-faint">Email</p>
              <h2 className="mt-8 text-2xl font-semibold tracking-[-0.03em] text-ink">Send a message</h2>
              <p className="mt-3 break-all leading-7 text-muted">{EMAIL}</p>
            </div>
            <IoArrowForward className="mt-1 text-faint transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-8 py-12 lg:grid-cols-[0.55fr_1fr]">
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-faint">Before you write</p>
          <div className="grid gap-8 sm:grid-cols-2">
            <p className="leading-7 text-muted">
              F-AI was previously known as Forge. References to Forge in earlier materials
              refer to F-AI.
            </p>
            <p className="leading-7 text-muted">
              You can also browse the{" "}
              <Link className="text-ink underline underline-offset-4" to="/documentation">documentation</Link>{" "}
              or <Link className="text-ink underline underline-offset-4" to="/downloads">get the latest build</Link>.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
