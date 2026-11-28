import Link from "next/link";
import { Activity, ArrowRight, BarChart3 , Fingerprint, LineChart, ShieldCheck, Sparkles, Workflow } from "lucide-react";

const features = [
  { icon: Activity, title: "Event exploration", text: "Search and inspect the actions people take, with the context behind every event." },
  { icon: Workflow, title: "Conversion funnels", text: "Follow journeys step by step and see where users drop before they reach a goal." },
  { icon: LineChart, title: "Retention trends", text: "Understand whether people return and how product engagement changes over time." },
];
const sampleBars = [24, 38, 31, 56, 44, 68, 52, 79, 62, 91, 74, 100];

function PreviewChart() {
  const points = sampleBars.map((value, index) => `${index * 28},${112 - value}`).join(" ");
  return <svg viewBox="0 0 308 124" role="img" aria-label="Illustrative sample activity chart" className="h-32 w-full overflow-visible">
    {[28, 56, 84, 112].map((y) => <line key={y} x1="0" x2="308" y1={y} y2={y} stroke="currentColor" opacity=".12" strokeDasharray="3 5" />)}
    <polyline points={points} fill="none" stroke="#2dd4bf" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    {sampleBars.map((value, index) => <circle key={index} cx={index * 28} cy={112 - value} r="3" fill="#2dd4bf" />)}
  </svg>;
}

export default function HomePage() {
  return <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
    <div className="pointer-events-none absolute inset-0 grid-glow" />
    <nav className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
      <Link href="/" className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-white"><Sparkles size={18} /></span><span className="font-bold tracking-tight">INSIGHT</span></Link>
      <div className="flex items-center gap-3"><Link href="/sign-in" className="px-3 py-2 text-sm text-muted hover:text-foreground">Sign in</Link><Link href="/sign-up" className="inline-flex h-10 items-center gap-2 rounded-xl bg-accent px-4 text-sm font-semibold text-white shadow-lg shadow-teal-500/20 transition hover:brightness-110">Create workspace <ArrowRight size={15} /></Link></div>
    </nav>

    <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-8 lg:grid-cols-[1fr_.95fr] lg:gap-16 lg:pt-12">
      <div>
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-subtle bg-panel px-3 py-1.5 text-[11px] font-semibold text-muted"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />Product analytics, made clear</div>
        <h1 className="max-w-2xl text-5xl font-semibold leading-[1.08] tracking-[-.045em] sm:text-6xl">Turn product activity into <span className="bg-gradient-to-r from-teal-300 to-cyan-300 bg-clip-text text-transparent">clear direction.</span></h1>
        <p className="mt-6 max-w-xl text-base leading-8 text-muted">Understand events, conversion funnels, and retention in one focused workspace—without losing sight of the product decisions behind the numbers.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link href="/sign-up" className="inline-flex h-12 items-center gap-2 rounded-xl bg-accent px-5 text-sm font-semibold text-white shadow-lg shadow-teal-500/20 hover:brightness-110">Create workspace <ArrowRight size={16} /></Link><a href="#features" className="inline-flex h-12 items-center rounded-xl border border-subtle px-5 text-sm font-semibold text-foreground transition hover:bg-panel">Explore features</a></div>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[11px] text-muted"><span className="flex items-center gap-2"><Fingerprint size={14} />Workspace-scoped data</span><span className="flex items-center gap-2"><BarChart3 size={14} />Event-driven metrics</span><span className="flex items-center gap-2"><ShieldCheck size={14} />Built for privacy</span></div>
        <p className="mt-5 text-[11px] text-muted">Open-source project · Self-hostable analytics workspace</p>
      </div>

      <div className="relative">
        <div className="absolute -inset-8 rounded-[3rem] bg-teal-500/10 blur-3xl" />
        <div className="surface relative overflow-hidden rounded-3xl p-5 shadow-2xl shadow-black/30 sm:p-6">
          <div className="flex items-center justify-between border-b border-subtle pb-4"><div><p className="text-xs font-semibold">Product overview</p><p className="mt-1 text-[10px] text-muted">Sample workspace · illustrative data</p></div><span className="rounded-full border border-teal-400/20 bg-teal-400/10 px-2.5 py-1 text-[10px] font-semibold text-teal-300">PREVIEW</span></div>
          <div className="mt-5 grid grid-cols-2 gap-3">{[{label:"Events",value:"24.8K",delta:"+12.4%"},{label:"Active users",value:"3,420",delta:"+8.2%"},{label:"Sessions",value:"5,106",delta:"+6.7%"},{label:"Conversions",value:"684",delta:"+3.1%"}].map((metric) => <div key={metric.label} className="surface-raised rounded-2xl p-4"><p className="text-[10px] text-muted">{metric.label}</p><p className="mt-2 text-2xl font-semibold tabular-nums">{metric.value}</p><p className="mt-1 text-[10px] font-semibold text-teal-400">{metric.delta} <span className="font-normal text-muted">vs. last period</span></p></div>)}</div>
          <div className="mt-3 rounded-2xl bg-panel-raised p-4"><div className="mb-2 flex items-center justify-between"><div><p className="text-xs font-semibold">Activity trend</p><p className="mt-1 text-[10px] text-muted">Events over the last 12 intervals</p></div><span className="text-[10px] text-teal-300">Sample data</span></div><PreviewChart /></div>
          <p className="mt-3 text-center text-[10px] text-muted">Illustrative preview only — not live customer data</p>
        </div>
      </div>
    </section>

    <section id="features" className="relative border-t border-subtle bg-panel/40"><div className="mx-auto max-w-7xl px-6 py-20"><p className="text-xs font-bold uppercase tracking-[.18em] text-accent">A sharper view of your product</p><h2 className="mt-3 text-3xl font-semibold tracking-tight">From raw events to useful answers.</h2><div className="mt-10 grid gap-4 md:grid-cols-3">{features.map((feature) => { const Icon = feature.icon; return <article key={feature.title} className="surface rounded-2xl p-6"><span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent"><Icon size={18} /></span><h3 className="mt-5 text-sm font-semibold">{feature.title}</h3><p className="mt-2 text-sm leading-6 text-muted">{feature.text}</p></article>; })}</div></div></section>

    <section className="border-t border-subtle"><div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-accent">Get started</p><h2 className="mt-3 text-3xl font-semibold tracking-tight">From first event to first insight.</h2><p className="mt-4 max-w-lg text-sm leading-7 text-muted">Create a workspace, connect your project with the browser SDK, and start exploring real product activity.</p></div><ol className="space-y-4">{[{n:"01",t:"Create a workspace",d:"Set up your private analytics workspace in a few moments."},{n:"02",t:"Connect your project",d:"Create a project key and initialize the lightweight SDK."},{n:"03",t:"Track and explore",d:"Send events, then explore funnels, retention, and trends."}].map((step)=><li key={step.n} className="flex gap-4 rounded-2xl border border-subtle bg-panel/50 p-4"><span className="text-xs font-bold text-accent">{step.n}</span><div><h3 className="text-sm font-semibold">{step.t}</h3><p className="mt-1 text-xs leading-5 text-muted">{step.d}</p></div></li>)}</ol></div></section>

    <section className="border-t border-subtle bg-panel/40"><div className="mx-auto max-w-7xl px-6 py-20"><div className="flex flex-wrap items-end justify-between gap-6"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-accent">Developer friendly</p><h2 className="mt-3 text-3xl font-semibold tracking-tight">Instrument your product in minutes.</h2><p className="mt-3 max-w-xl text-sm leading-6 text-muted">Install the SDK, initialize it with your publishable project key, and track meaningful events.</p></div><a href="https://github.com/ADAMDEV01/insight-analytics/tree/main/packages/sdk#readme" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">SDK documentation <ArrowRight size={15}/></a></div><pre className="mt-8 overflow-x-auto rounded-2xl border border-subtle bg-[#0b1519] p-5 text-xs leading-6 text-teal-100"><code>{`import { createInsight } from "@insight/analytics";

const insight = createInsight({
  apiKey: "ia_pub_...",
  endpoint: "https://your-insight-domain.example",
});

insight.track("signup_completed", {
  plan: "starter",
});`}</code></pre><p className="mt-3 text-[10px] text-muted">Example only — use your own publishable project key.</p></div></section>

    <section className="border-t border-subtle"><div className="mx-auto max-w-7xl px-6 py-20"><div className="mx-auto max-w-2xl text-center"><p className="text-xs font-bold uppercase tracking-[.18em] text-accent">Simple access</p><h2 className="mt-3 text-3xl font-semibold tracking-tight">Open source. No pricing tiers to decode.</h2><p className="mt-4 text-sm leading-7 text-muted">INSIGHT is an open-source analytics project you can run and evaluate yourself. Hosting and infrastructure costs depend on your deployment.</p><Link href="/sign-up" className="mt-7 inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-sm font-semibold text-white hover:brightness-110">Create your workspace <ArrowRight size={15}/></Link></div></div></section>

    <footer className="border-t border-subtle"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-xs text-muted"><span>INSIGHT · Product Analytics</span><div className="flex items-center gap-5"><a href="https://github.com/ADAMDEV01/insight-analytics" target="_blank" rel="noreferrer" className="hover:text-foreground">GitHub</a><Link href="/sign-in" className="hover:text-foreground">Log in</Link></div><span>Built for clarity.</span></div></footer>
  </main>;
}
