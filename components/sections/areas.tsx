import { MapPin } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionBackdrop } from '@/components/section-backdrop'

const areas = [
  'Pasadena',
  'Altadena',
  'Arcadia',
  'Monrovia',
  'La Canada Flintridge',
  'Sierra Madre',
  'San Marino',
  'Temple City',
]

export function Areas() {
  return (
    <section
      id="areas"
      className="relative scroll-mt-28 overflow-hidden bg-background"
    >
      <SectionBackdrop variant="scenery" />
      <div className="relative mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-24 lg:px-8">
        <Reveal>
          <p className="flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-widest text-accent">
            <MapPin className="size-4" aria-hidden="true" />
            Areas We Serve
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Proudly Serving the San Gabriel Valley
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <ul className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {areas.map((area) => (
              <li
                key={area}
                className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent/60"
              >
                <MapPin className="size-3.5 text-accent" aria-hidden="true" />
                {area}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={200}>
          <p className="mx-auto mt-8 max-w-xl text-pretty leading-relaxed text-muted-foreground">
            Not sure if we cover your area? Give us a call — we&apos;re expanding
            our service area regularly.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
