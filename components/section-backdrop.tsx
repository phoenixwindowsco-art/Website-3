/**
 * Dark-overlaid California scenery backdrop for otherwise-empty dark sections.
 * Layers a golden-hour photo behind a 40–50% dark overlay so all text and
 * cards stay fully readable, plus a faint ember particle texture for depth.
 * The parent section must be `relative` (and usually `overflow-hidden`).
 *
 * `variant="scenery"` uses the warm Altadena dusk neighborhood photo.
 * `variant="palms"` uses the palm-lined golden-hour street photo.
 * `variant="ember"` (default) uses only the ember particle texture.
 */
const sceneryImages = {
  scenery: '/images/socal-neighborhood-dusk.png',
  palms: '/images/socal-palms-golden.png',
} as const

export function SectionBackdrop({
  variant = 'ember',
}: {
  variant?: 'ember' | 'scenery' | 'palms'
}) {
  const sceneryImage =
    variant === 'scenery' || variant === 'palms'
      ? sceneryImages[variant]
      : null

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {sceneryImage && (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${sceneryImage})` }}
          />
          {/* ~45% dark overlay so all text and cards stay fully readable */}
          <div className="absolute inset-0 bg-background/[0.55]" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background/70" />
        </>
      )}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-screen"
        style={{
          backgroundImage: 'url(/images/ember-texture.png)',
        }}
      />
    </div>
  )
}
