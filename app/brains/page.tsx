import type { Metadata } from 'next'
import Link from 'next/link'
import { PhaseBanner, SiteFooter, SiteHeader, VanSlots, eyebrow } from '@/components/site'
import { brainCode } from '../brain-code'
import { brainNotes, brainNotesIntro, brains, updated } from '../content'

export const metadata: Metadata = {
  title: 'Robot brain notes · SO-101',
  description: 'My notes on every robot brain I wrote for the SO-101 arm, level by level, with the code.',
}

/* Split a Python line into code and comment, so comments can be dimmed. */
function splitComment(line: string): [string, string] {
  let quote: string | null = null
  for (let i = 0; i < line.length; i++) {
    const c = line[i]
    if (quote) {
      if (c === quote) quote = null
    } else if (c === '"' || c === "'") {
      quote = c
    } else if (c === '#') {
      return [line.slice(0, i), line.slice(i)]
    }
  }
  return [line, '']
}

function Code({ code }: { code: string }) {
  const lines = code.split('\n')
  return (
    <details className="group">
      <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded-md border border-border px-3 py-1.5 font-mono text-xs text-accent-ink hover:bg-card [&::-webkit-details-marker]:hidden">
        <span aria-hidden className="inline-block transition-transform group-open:rotate-90">
          ▸
        </span>
        <span className="group-open:hidden">Show the code</span>
        <span className="hidden group-open:inline">Hide the code</span>
        <span className="text-muted-foreground">· {lines.length} lines</span>
      </summary>
      <pre className="mt-3 overflow-x-auto rounded-lg border border-border bg-card p-4 font-mono text-[12.5px] leading-relaxed">
        <code>
          {lines.map((line, i) => {
            const [codePart, comment] = splitComment(line)
            return (
              <span key={i} className="block min-h-[1lh]">
                {codePart}
                {comment && <span className="text-muted-foreground italic">{comment}</span>}
              </span>
            )
          })}
        </code>
      </pre>
    </details>
  )
}

function Score({ level }: { level: string }) {
  const b = brains.find((x) => x.level === level)
  if (!b) return null
  return (
    <dl className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
      <div className="flex items-center gap-2">
        <dt className={eyebrow}>Vans in box</dt>
        <dd>
          <VanSlots n={b.vans} />
        </dd>
      </div>
      <div className="flex items-center gap-2">
        <dt className={eyebrow}>Quiz miss</dt>
        <dd className="font-mono tabular-nums">{b.quiz.toFixed(1)}°</dd>
      </div>
      <div className="flex items-center gap-2">
        <dt className={eyebrow}>Solo miss</dt>
        <dd className="font-mono tabular-nums">{b.solo.toFixed(1)}°</dd>
      </div>
    </dl>
  )
}

export default function BrainsPage() {
  return (
    <div className="min-h-screen">
      <PhaseBanner />
      <SiteHeader
        links={[
          { href: '/log#update-3', label: '← Update 3' },
          { href: '/', label: 'Front page' },
        ]}
      />

      <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="pt-10 pb-8 sm:pt-14">
          <p className="font-mono text-xs tracking-[0.16em] uppercase">
            <span className="text-accent-ink">Update 3 · Robot brains</span>
            <span className="text-muted-foreground whitespace-nowrap"> · updated {updated}</span>
          </p>
          <h1 className="mt-2 font-serif text-5xl leading-none font-semibold tracking-tight sm:text-6xl">
            Robot brain notes
          </h1>
          <p className="mt-5 max-w-2xl font-serif text-xl leading-snug text-pretty text-muted-foreground italic sm:text-2xl">
            {brainNotesIntro}
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-pretty text-muted-foreground">
            Each brain is a Python class: it gets the arm’s joint angles and returns where to move next. Scores come
            from the grader in MuJoCo, on 5 demos the brain never saw. Quiz miss: how far off its next-step guesses
            are. Solo miss: how far it drifts driving the sim arm alone. Lower is better for both.
          </p>

          <nav aria-label="Brains on this page" className="mt-8">
            <ol className="flex flex-wrap gap-2">
              {brainNotes.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    className="inline-flex items-baseline gap-1.5 rounded-md border border-border px-2.5 py-1 text-sm hover:border-accent hover:bg-card"
                  >
                    <span className="font-mono text-[11px] text-accent-ink">{n.label}</span>
                    <span>{n.short}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        {brainNotes.map((n) => (
          <article
            key={n.id}
            id={n.id}
            aria-labelledby={`${n.id}-title`}
            className="scroll-mt-20 space-y-5 border-t border-border py-10"
          >
            <header>
              <p className="flex flex-wrap items-center gap-x-3 font-mono text-xs tracking-[0.16em] uppercase">
                <span className="font-medium text-accent-ink">{n.label}</span>
                <span className="text-muted-foreground" aria-hidden>
                  ·
                </span>
                <span className="text-muted-foreground">Graded {n.date}</span>
              </p>
              <h2
                id={`${n.id}-title`}
                className="mt-2 font-serif text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl"
              >
                {n.title}
              </h2>
            </header>

            {n.body.map((p) => (
              <p key={p} className="max-w-3xl text-lg leading-relaxed text-pretty">
                {p}
              </p>
            ))}

            {n.formula && (
              <p className="rounded-lg border border-border bg-card px-4 py-3 font-mono text-sm leading-relaxed text-pretty">
                {n.formula}
              </p>
            )}

            {n.question && (
              <div className="max-w-3xl border-l-2 border-accent pl-4">
                <p className="font-serif text-lg font-semibold text-pretty">{n.question.q}</p>
                <p className="mt-2 leading-relaxed text-pretty text-muted-foreground">{n.question.a}</p>
              </div>
            )}

            <Score level={n.level} />

            <Code code={brainCode[n.code]} />
          </article>
        ))}

        <div className="border-t border-border py-8">
          <Link
            href="/log#update-3"
            className="font-serif text-lg font-semibold underline decoration-accent underline-offset-4 hover:text-accent-ink"
          >
            ← Back to Update 3
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
