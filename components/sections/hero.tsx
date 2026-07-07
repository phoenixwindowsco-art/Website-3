import Link from 'next/link'
import { BadgeCheck, Heart } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { PhoenixMark } from '@/components/phoenix-mark'

const badges = [
  {
    icon: BadgeCheck,
    title: 'Streak Free Guarantee',
    color: 'text-primary',
  },
  {
    icon: Heart,
    title: 'Community First',
    subtitle: '20% of every job donated',
    color: 'text-accent',
  },
]

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* California dusk backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/images/altadena-dusk.png)',
        }}
        aria-hidden="true"
      />
      {/* 35% dark overlay so the California scenery is clearly visible while text stays readable */}
      <div className="pointer-events-none absolute inset-0 bg-background/[0.35]" />
      {/* Soft gradient anchoring the copy for extra contrast at top/bottom */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/60 via-background/25 to-background" />
      {/* Faint ember accent on top */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-30 mix-blend-screen"
        style={{
          backgroundImage: 'url(/images/ember-texture.png)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 sm:py-32 lg:px-8">
        <Reveal>
          <PhoenixMark
            priority
            alt="Phoenix Windows Co. rising phoenix emblem"
            className="mx-auto size-24 drop-shadow-[0_0_25px_rgba(232,134,10,0.45)] sm:size-28"
          />
        </Reveal>
        <Reveal delay={100}>
          <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            Phoenix Windows Co.
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-4 text-balance text-xl font-semibold text-primary sm:text-2xl">
            Cleaning windows. Rebuilding communities.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <p className="mx-auto mt-6 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
            Streak-free, professional window cleaning for homes and businesses
            across Southern California — proudly offering exterior window
            cleaning in Pasadena, Altadena, and the greater LA area, giving back
            to our community with every job.
          </p>
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/#quote"
              className="inline-flex w-full items-center justify-center rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90 sm:w-auto"
            >
              Get a Free Quote
            </Link>
            <Link
              href="/#services"
              className="inline-flex w-full items-center justify-center rounded-xl border border-primary px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/10 sm:w-auto"
            >
              Our Services
            </Link>
          </div>
        </Reveal>

        <Reveal delay={400}>
          <div className="mx-auto mt-12 grid max-w-xl gap-4 sm:grid-cols-2">
            {badges.map((badge) => {
              const Icon = badge.icon
              return (
                <div
                  key={badge.title}
                  className="flex flex-col items-center gap-2 rounded-xl border border-border bg-card p-5 text-center"
                >
                  <Icon className={`size-6 ${badge.color}`} aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {badge.title}
                    </p>
                    {badge.subtitle && (
                      <p className="text-xs text-muted-foreground">
                        {badge.subtitle}
                      </p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
