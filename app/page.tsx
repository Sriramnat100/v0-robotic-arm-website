import Link from 'next/link'
import { PhaseBanner, SiteFooter, SiteHeader, Stamp, eyebrow } from '@/components/site'
import { phase, updated, updates } from './content'

// Front page: short and minimal. Newest update first; each row opens the log at that update.
export default function Home() {
  const upNext = updates.filter((u) => u.status === 'next')
  const posted = updates.filter((u) => u.status !== 'next').sort((a, b) => b.n - a.n)

  return (
    <div className="flex min-h-screen flex-col">
      <PhaseBanner />
      <SiteHeader links={[{ href: '/log', label: 'Read the log →' }]} />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pt-12 pb-16 sm:px-6 sm:pt-16">
        <div className="flex flex-wrap items-center gap-3">
          <Stamp status="in-progress" />
          <p className={eyebrow}>
            {phase.name} · updated {updated}
          </p>
        </div>
        <h1 className="mt-5 text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl">
          I built a robot arm. Now I’m training it.
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">
          Phase 1 of my robotics project, still in progress. Every update so far, newest first.
        </p>

        <section aria-labelledby="recent" className="mt-12">
          <h2 id="recent" className="border-b-4 border-double border-foreground pb-2 font-serif text-2xl font-semibold">
            Most recent updates
          </h2>

          <ol>
            {upNext.map((u) => (
              <li key={u.id} className="border-b border-border">
                <Link href={`/log#${u.id}`} className="group flex items-center gap-4 py-4">
                  <span className="hidden h-12 w-16 shrink-0 rounded-md border border-dashed border-muted-foreground/50 sm:block" />
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
                        Update {u.n}
                      </span>
                      <Stamp status={u.status} />
                    </span>
                    <span className="mt-1 block font-serif text-lg leading-snug text-muted-foreground">
                      {u.headline}
                    </span>
                  </span>
                </Link>
              </li>
            ))}

            {posted.map((u) => (
              <li key={u.id} className="border-b border-border">
                <Link href={`/log#${u.id}`} className="group flex items-start gap-4 py-5">
                  {u.thumb && (
                    <img
                      src={u.thumb}
                      alt=""
                      className="mt-1 h-16 w-20 shrink-0 rounded-md border border-border object-cover sm:h-20 sm:w-28"
                    />
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-mono text-xs tracking-[0.14em] text-accent-ink uppercase">
                        Update {u.n}
                      </span>
                      <Stamp status={u.status} />
                      <span className="font-mono text-[11px] text-muted-foreground">{u.dates}</span>
                    </span>
                    <span className="mt-1.5 block font-serif text-xl leading-snug font-semibold text-balance group-hover:underline group-hover:decoration-accent group-hover:underline-offset-4 sm:text-2xl">
                      {u.headline}
                    </span>
                    <span className="mt-1 hidden text-sm leading-relaxed text-pretty text-muted-foreground sm:block">
                      {u.dek}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className="mt-1 font-mono text-accent-ink transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ol>

          <Link
            href="/log"
            className="mt-6 inline-block font-mono text-xs tracking-[0.14em] uppercase underline decoration-accent underline-offset-4 hover:text-accent-ink"
          >
            Read the whole log, newest first →
          </Link>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
