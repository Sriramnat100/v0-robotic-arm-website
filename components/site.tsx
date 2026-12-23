import Link from 'next/link'
import { ThemeToggle } from '@/components/theme-toggle'
import { linkedin, phase, updated, type Status } from '@/app/content'

export const eyebrow = 'font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground'

export function LiveDot() {
  return (
    <span className="relative inline-flex h-2 w-2 shrink-0" aria-hidden>
      <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-70 motion-safe:animate-ping" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
    </span>
  )
}

export function Stamp({ status }: { status: Status }) {
  if (status === 'in-progress') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-sm border border-accent bg-accent px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.14em] whitespace-nowrap text-accent-foreground uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-accent-foreground motion-safe:animate-pulse" aria-hidden />
        In progress
      </span>
    )
  }
  if (status === 'next') {
    return (
      <span className="inline-flex rounded-sm border border-dashed border-muted-foreground/70 px-2 py-0.5 font-mono text-[10px] tracking-[0.14em] whitespace-nowrap text-muted-foreground uppercase">
        Up next
      </span>
    )
  }
  return (
    <span className="inline-flex rounded-sm border border-muted-foreground/50 px-2 py-0.5 font-mono text-[10px] tracking-[0.14em] whitespace-nowrap text-muted-foreground uppercase">
      Done ✓
    </span>
  )
}

export function VanSlots({ n }: { n: number }) {
  return (
    <span className="inline-flex items-center gap-2" aria-label={`${n} of 5 vans in the box`}>
      <span className="inline-flex gap-1" aria-hidden>
        {Array.from({ length: 5 }, (_, i) => (
          <span
            key={i}
            className={`h-3 w-3 rounded-[3px] ${i < n ? 'bg-accent' : 'border border-muted-foreground/45 bg-transparent'}`}
          />
        ))}
      </span>
      <span className="font-mono text-sm tabular-nums">{n}/5</span>
    </span>
  )
}

export function PhaseBanner() {
  return (
    <div className="bg-foreground text-background">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2 font-mono text-[11px] tracking-[0.14em] uppercase sm:px-6 lg:px-8">
        <LiveDot />
        <span className="font-medium whitespace-nowrap">{phase.name} · In progress</span>
        <span className="hidden truncate opacity-70 md:inline">Latest: {phase.latest}</span>
        <Link
          href={phase.latestHref}
          className="ml-auto whitespace-nowrap underline decoration-accent underline-offset-4 hover:opacity-80"
        >
          {phase.latestLabel} →
        </Link>
      </div>
    </div>
  )
}

export function SiteHeader({ links }: { links: { href: string; label: string }[] }) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-mono text-sm font-medium whitespace-nowrap">
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
          SO-101 <span className="text-muted-foreground">build log</span>
        </Link>
        <div className="flex items-center gap-4 sm:gap-6">
          <nav aria-label="Site">
            <ul className="flex gap-4 sm:gap-6">
              {links.map((item, i) => (
                <li key={item.href} className={i > 0 ? 'hidden md:block' : ''}>
                  <Link
                    href={item.href}
                    className="font-mono text-[11px] tracking-[0.16em] whitespace-nowrap text-muted-foreground uppercase transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
          <LiveDot /> SO-101 build log · {phase.name} in progress · updated {updated}
        </p>
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs text-foreground underline decoration-accent underline-offset-4 hover:text-accent-ink"
        >
          Connect on LinkedIn ↗
        </a>
      </div>
    </footer>
  )
}
