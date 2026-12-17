import {
  ArrowDownToLine,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  CircleHelp,
  ClipboardCheck,
  FileCheck2,
  ShieldCheck,
} from "lucide-react";

const workspaces = [
  {
    title: "Customs back office",
    description:
      "Review client registrations, manage the officer queue, and handle supervisory and manager decisions.",
    href: `${import.meta.env.BASE_URL}prototypes/back-office.html`,
    label: "Officer · Supervisor · Manager · Admin",
    icon: ClipboardCheck,
    tone: "blue",
  },
  {
    title: "Customer portal",
    description:
      "Explore the client registration journey, company workspace, renewals, amendments, and representative cards.",
    href: `${import.meta.env.BASE_URL}prototypes/customer-portal.html`,
    label: "Registration · Company services",
    icon: Building2,
    tone: "teal",
  },
] as const;

function App() {
  return (
    <main className="min-h-screen px-5 py-8 text-slate-900 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <header className="flex items-center justify-between">
          <a aria-label="Bayan ACI home" className="flex items-center gap-3" href="/">
            <span className="brand-mark" aria-hidden="true">
              <ShieldCheck size={23} strokeWidth={2.2} />
            </span>
            <span>
              <span className="block text-base font-bold tracking-tight">Bayan ACI</span>
              <span className="block text-xs text-slate-500">Customs workspace</span>
            </span>
          </a>
          <a className="help-link" href="mailto:support@example.com">
            <CircleHelp size={16} />
            <span>Help</span>
          </a>
        </header>

        <section className="hero-panel mt-10 overflow-hidden rounded-3xl sm:mt-14">
          <div className="hero-grid">
            <div className="relative z-10 max-w-2xl">
              <div className="eyebrow">
                <BadgeCheck size={15} />
                Customs digital services
              </div>
              <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                One workspace.
                <br />
                <span className="text-sky-200">Every trade journey.</span>
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-blue-100 sm:text-base">
                Choose a prototype workspace to explore the customs registration
                experience for officers and business customers.
              </p>
            </div>
            <div className="hero-seal" aria-hidden="true">
              <FileCheck2 size={100} strokeWidth={1.15} />
            </div>
          </div>
          <div className="hero-footer">
            <span><span className="live-dot" />Prototype environment</span>
            <span>Sample data · No live customs connection</span>
          </div>
        </section>

        <section className="mt-10 sm:mt-12" aria-labelledby="workspace-title">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="section-kicker">Select a workspace</p>
              <h2 id="workspace-title" className="mt-1 text-xl font-semibold tracking-tight">
                Customs services
              </h2>
            </div>
            <span className="text-xs text-slate-500">2 interactive prototypes</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {workspaces.map(({ title, description, href, label, icon: Icon, tone }) => (
              <article className="workspace-card group" key={title}>
                <div className="flex items-start justify-between gap-4">
                  <span className={`workspace-icon ${tone}`}>
                    <Icon size={22} strokeWidth={1.8} />
                  </span>
                  <span className="workspace-open">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 min-h-[3.5rem] text-sm leading-6 text-slate-600">
                  {description}
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <span className="text-xs text-slate-500">{label}</span>
                  <a className="launch-link" href={href}>
                    Open workspace <ArrowUpRight size={15} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="bottom-note mt-7 flex flex-col gap-3 rounded-xl px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="flex items-start gap-3">
            <span className="note-icon"><ArrowDownToLine size={17} /></span>
            <p className="text-xs leading-5 text-slate-600">
              These demos use illustrative data. Changes are kept in the browser and are not submitted to a customs system.
            </p>
          </div>
          <span className="whitespace-nowrap text-[11px] font-medium text-slate-500">
            Bayan ACI · Prototype
          </span>
        </section>

        <footer className="mt-10 flex flex-col gap-2 border-t border-slate-200 pt-5 text-[11px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Bayan ACI Customs Services</span>
          <span>Secure digital services for trade and registration</span>
        </footer>
      </div>
    </main>
  );
}

export default App;
