import { Star } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionBackdrop } from '@/components/section-backdrop'

const GOOGLE_REVIEW_URL = 'https://g.page/r/your-google-review-link/review'

export function Reviews() {
  return (
    <section
      id="reviews"
      className="relative scroll-mt-28 overflow-hidden bg-surface-2"
    >
      <SectionBackdrop variant="scenery" />
      <div className="relative mx-auto max-w-3xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Testimonials
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            What Our Clients Say
          </h2>
        </Reveal>

        <Reveal
          delay={120}
          className="mt-10 rounded-2xl border border-border bg-card p-8 text-center sm:p-12"
        >
          <h3 className="text-xl font-semibold text-accent">
            Reviews Coming Soon
          </h3>
          <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
            We&apos;re just getting started — but we&apos;re committed to earning
            5 stars on every single job. Check back soon for reviews from our
            growing list of happy clients across Pasadena and the San Gabriel
            Valley.
          </p>

          <div
            className="mt-6 flex items-center justify-center gap-2"
            aria-label="Five star rating"
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="size-8 text-accent"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            ))}
          </div>

          <a
            href={GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
          >
            Leave Us a Google Review
          </a>
        </Reveal>
      </div>
    </section>
  )
}
