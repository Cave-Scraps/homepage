import { useMemo, type CSSProperties, type PointerEvent } from "react";

// Replace these placeholders with your product names' domains and your email.
const PRODUCTS = [
  { name: "PayGo", domain: "paygo.example.com", line: "A Cave Scraps solution" },
  { name: "Free Step", domain: "freestep.example.com", line: "A Cave Scraps solution" },
];
const EMAIL = "hello@cavescraps.in";

const NAV = ["About", "Builds", "Process", "Founder", "FAQ", "Contact"];
const PILLARS = [
  ["Mission", "Build practical software that removes everyday friction."],
  ["Vision", "Show that a small workshop can make tools people rely on."],
  ["Promise", "Honest answers, simple products and direct support."],
];
const WORK = [
  ["Software products", "Our own solutions, designed, built and looked after in house."],
  ["Web applications", "Fast, clear software that runs in the browser."],
  ["Mobile applications", "Products designed for the screens people already carry."],
];
const STEPS = [
  ["Find the friction", "Watch how people work, and note what slows them down."],
  ["Forge a prototype", "Build the smallest version that can be tried for real."],
  ["Test in the field", "Put it in real hands and listen closely."],
  ["Temper and ship", "Fix what breaks, release, and keep improving."],
];
const VALUES = [
  ["Resourceful", "Start with what we have."],
  ["Simple", "If it needs a manual, rework it."],
  ["Direct", "Clear answers, without the runaround."],
  ["Persistent", "First versions are rough. We keep hammering."],
];
const FAQS = [
  ["What is Cave Scraps?", "An independent software company."],
  ["What do you make?", "Software solutions, including PayGo and Free Step."],
  ["Why the name?", "It stands for building real things with limited resources."],
  ["How do I reach you?", "Send an email. We will get back to you."],
];

function Grid({ items, cols }: { items: string[][]; cols: string }) {
  return (
    <div className={`mt-12 grid gap-5 ${cols}`}>
      {items.map(([title, text]) => (
        <div key={title} className="cs-tile rounded-xl border border-stone-700 bg-stone-800 p-6">
          <h3 className="text-xl font-bold text-amber-300">{title}</h3>
          <p className="mt-3 text-stone-300">{text}</p>
        </div>
      ))}
    </div>
  );
}

const title = "text-center text-3xl font-bold sm:text-4xl";

const css = `
html{scroll-behavior:smooth}
.cs section{scroll-margin-top:5rem}
.cs-tile{transition:transform .3s,border-color .3s}
.cs-tile:hover{transform:translateY(-6px);border-color:#f59e0b}
@supports (animation-timeline:view()){.cs main section{animation:fade linear both;animation-timeline:view();animation-range:entry 0% entry 25%}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
@import url('https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;700&display=swap');
.cs{font-family:'Chakra Petch',system-ui,sans-serif;--x:50%;--y:40%}
.cs-torch{background:radial-gradient(420px circle at var(--x) var(--y),rgba(255,150,40,.22),transparent 70%)}
.cs-letter{display:inline-block;animation:assemble 1.4s cubic-bezier(.2,.9,.2,1.15) both}
@keyframes assemble{
  0%{opacity:0;transform:translate(var(--dx),var(--dy)) rotate(var(--r)) scale(2)}
  70%{opacity:1;color:#fff;text-shadow:0 0 30px #ffb347}
  100%{transform:none}
}
.cs-ember{position:absolute;bottom:-10px;border-radius:9999px;background:#ffb347;box-shadow:0 0 10px 2px #ff6a00;animation:rise linear infinite}
@keyframes rise{0%{transform:translate(0,0);opacity:0}10%{opacity:1}100%{transform:translate(var(--drift),-105vh);opacity:0}}
.cs-scrap{position:absolute;border:1px solid rgba(255,255,255,.18);background:linear-gradient(135deg,#4a4440,#1c1917);animation:float 9s ease-in-out infinite alternate}
@keyframes float{to{transform:translateY(-35px) rotate(40deg)}}
.cs-weld{height:2px;background:linear-gradient(90deg,transparent,#ff7a18,#fff3c4,transparent);animation:weld 2.8s ease-in-out infinite}
@keyframes weld{0%{transform:scaleX(0);transform-origin:left}55%{transform:scaleX(1);transform-origin:left}100%{transform:scaleX(0);transform-origin:right}}
.cs-fade{animation:fade 1s ease 1.6s both}
@keyframes fade{from{opacity:0;transform:translateY(20px)}}
.cs-card{position:relative;overflow:hidden;padding:2px;border-radius:18px;transition:transform .3s}
.cs-card::before{content:"";position:absolute;inset:-100%;background:conic-gradient(transparent 0 75%,#ff7a18,#ffe0a3,transparent);animation:spin 4s linear infinite}
.cs-card:hover{transform:translateY(-8px)}
@keyframes spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.cs *,.cs *::before{animation:none!important;transition:none!important}.cs-ember{display:none}}
`;

const scraps = [
  { left: "8%", top: "20%", size: 56, clip: "polygon(0 20%,80% 0,100% 70%,30% 100%)" },
  { left: "84%", top: "16%", size: 80, clip: "polygon(20% 0,100% 30%,70% 100%,0 75%)" },
  { left: "14%", top: "74%", size: 44, clip: "polygon(50% 0,100% 100%,0 80%)" },
  { left: "78%", top: "70%", size: 62, clip: "polygon(0 0,100% 15%,85% 100%,15% 85%)" },
];

function Assemble({ text, start }: { text: string; start: number }) {
  return (
    <span className="block whitespace-nowrap" aria-hidden="true">
      {text.split("").map((ch, i) => {
        const n = start + i;
        const style = {
          "--dx": `${((n * 137) % 600) - 300}px`,
          "--dy": `${((n * 211) % 500) - 250}px`,
          "--r": `${((n * 97) % 360) - 180}deg`,
          animationDelay: `${n * 0.07}s`,
        } as CSSProperties;
        return <span key={n} className="cs-letter" style={style}>{ch}</span>;
      })}
    </span>
  );
}

export default function CaveScrapsLanding() {
  const embers = useMemo(
    () =>
      Array.from({ length: 36 }, (_, i) => ({
        left: `${(i * 61) % 100}%`,
        width: 2 + (i % 3),
        height: 2 + (i % 3),
        animationDuration: `${6 + (i % 7)}s`,
        animationDelay: `-${(i * 1.7) % 12}s`,
        "--drift": `${((i * 43) % 160) - 80}px`,
      }) as CSSProperties),
    []
  );

  const moveTorch = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--x", `${e.clientX}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY}px`);
  };

  return (
    <div onPointerMove={moveTorch} className="cs min-h-screen overflow-x-hidden bg-stone-900 text-stone-100">
      <style>{css}</style>
      <div className="cs-torch pointer-events-none fixed inset-0" />
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        {embers.map((s, i) => <span key={i} className="cs-ember" style={s} />)}
      </div>

      <nav className="fixed inset-x-0 top-0 z-20 border-b border-stone-800 bg-stone-900/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-6 py-4">
          <a href="#" className="text-lg font-bold">Cave Scraps</a>
          <div className="flex flex-wrap gap-4 text-sm text-stone-300">
            {NAV.map((n) => <a key={n} href={`#${n.toLowerCase()}`} className="hover:text-amber-300">{n}</a>)}
          </div>
        </div>
      </nav>

      <header className="relative flex min-h-screen flex-col items-center justify-center px-4 text-center">
        {scraps.map((s, i) => (
          <span key={i} className="cs-scrap" style={{ left: s.left, top: s.top, width: s.size, height: s.size, clipPath: s.clip, animationDelay: `-${i * 2}s` }} />
        ))}
        <h1 aria-label="Cave Scraps" className="text-6xl font-bold uppercase leading-none sm:text-8xl lg:text-9xl">
          <Assemble text="Cave" start={0} />
          <Assemble text="Scraps" start={4} />
        </h1>
        <div className="cs-weld mt-6 w-72 max-w-full" />
        <p className="cs-fade mt-6 text-xl text-amber-200 sm:text-2xl">Build in a cave, with a box of scraps.</p>
        <a href="#builds" className="cs-fade mt-10 rounded-md bg-amber-500 px-7 py-3 font-bold text-stone-900 hover:bg-amber-300">
          Enter the workshop
        </a>
      </header>

      <main className="relative mx-auto max-w-4xl px-6">
        <section id="about" className="py-24 text-center">
          <h2 className="text-3xl font-bold sm:text-5xl">Limits are our raw material.</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-stone-300">
            Cave Scraps is a software company driven to build things that work.
          </p>
          <Grid items={PILLARS} cols="md:grid-cols-3" />
        </section>

        <section className="py-16">
          <h2 className={title}>What we do</h2>
          <Grid items={WORK} cols="md:grid-cols-3" />
        </section>

        <section id="builds" className="py-16">
          <h2 className="text-center text-3xl font-bold sm:text-4xl">Out of the workshop</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {PRODUCTS.map((p) => (
              <a key={p.name} href={`https://${p.domain}`} target="_blank" rel="noreferrer" className="cs-card block">
                <div className="relative rounded-2xl bg-stone-900 p-10">
                  <h3 className="text-4xl font-bold">{p.name}</h3>
                  <p className="mt-2 text-stone-400">{p.line}</p>
                  <p className="mt-10 text-amber-400 underline underline-offset-4">{p.domain}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section id="process" className="py-16">
          <h2 className={title}>How we forge it</h2>
          <ol className="mx-auto mt-12 max-w-xl border-l-2 border-amber-600">
            {STEPS.map(([t, d], i) => (
              <li key={t} className="mb-8 pl-6">
                <h3 className="text-xl font-bold">{i + 1}. {t}</h3>
                <p className="mt-1 text-stone-300">{d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="py-16">
          <h2 className={title}>What we stand for</h2>
          <Grid items={VALUES} cols="sm:grid-cols-2 lg:grid-cols-4" />
        </section>

        <section id="founder" className="py-16 text-center">
          <h2 className={title}>Meet the builder</h2>
          <div className="mx-auto mt-10 flex h-32 w-32 items-center justify-center rounded-full border-2 border-amber-500 text-4xl font-bold text-amber-300">P</div>
          <p className="mt-4 text-xl font-bold">Prakash</p>
          <p className="mx-auto mt-3 max-w-xl text-stone-300">Software Engineer</p>
        </section>

        <section id="faq" className="mx-auto max-w-2xl py-16">
          <h2 className={title}>Questions</h2>
          <div className="mt-10 space-y-3">
            {FAQS.map(([q, a]) => (
              <details key={q} className="rounded-lg border border-stone-700 bg-stone-800 p-5">
                <summary className="cursor-pointer font-bold">{q}</summary>
                <p className="mt-3 text-stone-300">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="contact" className="py-24 text-center">
          <h2 className={title}>Have a problem worth hammering on?</h2>
          <p className="mt-4 text-stone-300">Partnerships, product questions or plain hello.</p>
          <a href={`mailto:${EMAIL}`} className="mt-8 inline-block rounded-md bg-amber-500 px-7 py-3 font-bold text-stone-900 hover:bg-amber-300">Write to us</a>
        </section>
      </main>

      <footer className="relative py-20 text-center">
        <div className="cs-weld mx-auto mb-10 max-w-md" />
        <a href={`mailto:${EMAIL}`} className="text-2xl font-bold hover:text-amber-300">{EMAIL}</a>
        <p className="mt-4 text-sm text-stone-400">© {new Date().getFullYear()} Cave Scraps</p>
      </footer>
    </div>
  );
}
