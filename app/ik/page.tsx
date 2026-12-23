import type { Metadata } from 'next'
import Link from 'next/link'
import { PhaseBanner, SiteFooter, SiteHeader, Stamp } from '@/components/site'
import { IkDemo } from '@/components/ik-demos'
import { ikSections, ikSummary, updated } from '../content'

export const metadata: Metadata = {
  title: 'Inverse kinematics · SO-101',
  description: 'How I turn a spot on the desk into an angle for every joint of the SO-101 arm, in pictures.',
}

export default function InverseKinematicsPage() {
  return (
    <div className="min-h-screen">
      <PhaseBanner />
      <SiteHeader
        links={[
          { href: '/log#update-4', label: '← Update 4' },
          { href: '/', label: 'Front page' },
        ]}
      />

      <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="pt-10 pb-8 sm:pt-14">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs tracking-[0.16em] uppercase">
            <span className="text-accent-ink">Update 4</span>
            <span className="whitespace-nowrap text-muted-foreground">updated {updated}</span>
            <Stamp status="in-progress" />
          </p>
          <h1 className="mt-2 font-serif text-5xl leading-none font-semibold tracking-tight sm:text-6xl">
            Inverse kinematics
          </h1>
          <p className="mt-5 max-w-2xl font-serif text-xl leading-snug text-pretty text-muted-foreground italic sm:text-2xl">
            {ikSummary.lede}
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-pretty text-muted-foreground">
            {ikSummary.status}
          </p>

          <nav aria-label="Joints on this page" className="mt-8">
            <ol className="flex flex-wrap gap-2">
              {ikSections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="inline-flex items-baseline gap-1.5 rounded-md border border-border px-2.5 py-1 text-sm hover:border-accent hover:bg-card"
                  >
                    <span className="font-mono text-[11px] text-accent-ink">{s.label}</span>
                    <span>{s.short}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        {ikSections.map((s) => (
          <section
            key={s.id}
            id={s.id}
            aria-labelledby={`${s.id}-title`}
            className="scroll-mt-20 space-y-5 border-t border-border py-10"
          >
            <header>
              <p className="font-mono text-xs font-medium tracking-[0.16em] text-accent-ink uppercase">{s.label}</p>
              <h2
                id={`${s.id}-title`}
                className="mt-2 font-serif text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl"
              >
                {s.title}
              </h2>
            </header>

            {s.body.map((p) => (
              <p key={p} className="max-w-3xl text-lg leading-relaxed text-pretty">
                {p}
              </p>
            ))}

            {s.formula && (
              <p className="rounded-lg border border-border bg-card px-4 py-3 font-mono text-sm leading-relaxed whitespace-pre-wrap">
                {s.formula}
              </p>
            )}

            {s.demo && <IkDemo {...s.demo} />}

            {s.images.map((img) => (
              <figure key={img.src}>
                {/* The pictures have white backgrounds. On phones they scroll sideways so the labels stay readable. */}
                <div className="overflow-x-auto rounded-xl border border-border bg-white p-3 sm:p-5">
                  <img
                    src={img.src}
                    alt={img.alt}
                    width={img.w}
                    height={img.h}
                    loading="lazy"
                    className={`mx-auto h-auto w-full ${img.h > img.w ? 'max-w-lg' : 'max-w-3xl min-w-[34rem]'}`}
                  />
                </div>
                <figcaption className="mt-2 font-mono text-xs leading-relaxed text-muted-foreground">
                  {img.caption}
                </figcaption>
              </figure>
            ))}
          </section>
        ))}

        <div className="border-t border-border py-8">
          <Link
            href="/log#update-4"
            className="font-serif text-lg font-semibold underline decoration-accent underline-offset-4 hover:text-accent-ink"
          >
            ← Back to Update 4
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
