import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-playful">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/40 bg-white/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-500 text-xl font-bold text-white shadow-md">
              G
            </div>
            <span className="font-display text-xl font-bold tracking-tight text-violet-700 sm:text-2xl">
              GENZ CODERS
            </span>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-600 sm:flex">
            <a href="#how" className="hover:text-violet-600">
              How it works
            </a>
            <a href="#ages" className="hover:text-violet-600">
              Ages
            </a>
            <Link href="/play" className="btn-primary !px-5 !py-2 !text-base">
              Start Coding →
            </Link>
          </nav>
          <Link
            href="/play"
            className="btn-primary !px-4 !py-2 !text-sm sm:hidden"
          >
            Play
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-24">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-1.5 text-sm font-semibold text-violet-700">
              <span className="text-lg">🚀</span> Coding adventures for kids
            </div>
            <h1 className="font-display text-4xl font-bold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Learn to{" "}
              <span className="bg-gradient-to-r from-violet-600 to-amber-500 bg-clip-text text-transparent">
                Code
              </span>{" "}
              the Fun Way
            </h1>
            <p className="max-w-lg text-lg text-slate-600">
              Drag colorful blocks, solve challenges, and watch your creations
              come to life. Perfect for kids aged 6–12 — no typing required to
              start!
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/play" className="btn-primary">
                Start Your Adventure
              </Link>
              <a href="#how" className="btn-ghost">
                See how it works
              </a>
            </div>
            <div className="flex items-center gap-4 text-sm text-slate-500">
              <div className="flex -space-x-2">
                {["🦊", "🐼", "🦄", "🐉"].map((emoji, i) => (
                  <div
                    key={i}
                    className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-white text-lg shadow"
                  >
                    {emoji}
                  </div>
                ))}
              </div>
              <span>Join thousands of young coders</span>
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative">
            <div className="relative mx-auto aspect-square max-w-md rounded-[2.5rem] bg-hero p-6 shadow-2xl shadow-violet-300/40">
              <div className="absolute inset-4 rounded-[2rem] bg-white/90 backdrop-blur" />
              <div className="relative flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
                <div className="text-7xl">🦊</div>
                <div className="font-display text-2xl font-bold text-violet-700">
                  Meet your Critter!
                </div>
                <p className="text-slate-600">
                  Code to help them explore new worlds, collect stars, and grow
                  stronger.
                </p>
                <div className="mt-2 flex gap-2">
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-700">
                    ★ 12 Stars
                  </span>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">
                    Level 3
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
              How GENZ CODERS Works
            </h2>
            <p className="mt-3 text-lg text-slate-600">
              Three simple steps to start coding like a pro
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              {
                step: "1",
                emoji: "🎨",
                title: "Pick Your Critter",
                desc: "Choose a cute companion and give them a name. They will grow as you learn!",
              },
              {
                step: "2",
                emoji: "🧩",
                title: "Drag & Drop Blocks",
                desc: "Snap colorful coding blocks together. No typing needed for beginners.",
              },
              {
                step: "3",
                emoji: "🌟",
                title: "See Magic Happen",
                desc: "Watch your Critter move, collect stars, and unlock new adventures instantly.",
              },
            ].map((item) => (
              <div key={item.step} className="card text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-3xl">
                  {item.emoji}
                </div>
                <div className="mb-2 text-sm font-bold uppercase tracking-wider text-violet-500">
                  Step {item.step}
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ages */}
      <section id="ages" className="bg-playful py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
              Built for Every Young Coder
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              {
                ages: "6–8",
                title: "Little Explorers",
                points: [
                  "Picture blocks & simple sequences",
                  "Big friendly buttons",
                  "Lots of celebration & encouragement",
                ],
                color: "from-pink-400 to-rose-400",
              },
              {
                ages: "8–10",
                title: "Adventure Seekers",
                points: [
                  "Loops, conditions & events",
                  "More complex challenges",
                  "Unlock special Critter powers",
                ],
                color: "from-violet-400 to-indigo-400",
              },
              {
                ages: "10–12",
                title: "Future Builders",
                points: [
                  "Introduction to real code",
                  "Project-style missions",
                  "Create your own mini games",
                ],
                color: "from-amber-400 to-orange-400",
              },
            ].map((group) => (
              <div key={group.ages} className="card overflow-hidden p-0">
                <div
                  className={`bg-gradient-to-r ${group.color} px-6 py-4 text-white`}
                >
                  <div className="text-sm font-semibold opacity-90">Ages</div>
                  <div className="font-display text-2xl font-bold">
                    {group.ages}
                  </div>
                  <div className="mt-1 text-lg font-medium">{group.title}</div>
                </div>
                <ul className="space-y-2 p-6">
                  {group.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-slate-700">
                      <span className="mt-1 text-violet-500">✓</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-violet-600 py-16 text-center text-white">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Ready to start coding?
          </h2>
          <p className="mt-3 text-lg text-violet-100">
            Create your free account and meet your first Critter in under a
            minute.
          </p>
          <Link
            href="/play"
            className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-8 py-4 text-lg font-bold text-violet-700 shadow-xl transition hover:scale-105"
          >
            Let’s Go! →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-500 text-sm font-bold text-white">
              G
            </div>
            <span className="font-display font-bold text-violet-700">
              GENZ CODERS
            </span>
          </div>
          <p className="text-sm text-slate-500">
            Made with ❤️ for the next generation of creators
          </p>
        </div>
      </footer>
    </div>
  );
}
