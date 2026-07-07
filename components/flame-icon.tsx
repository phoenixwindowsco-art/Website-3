import type { SVGProps } from 'react'

/**
 * Clean amber flame icon (#E8860A) used as a small accent mark
 * throughout the site in place of a fire emoji.
 */
export function FlameIcon({
  title,
  ...props
}: SVGProps<SVGSVGElement> & { title?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="#E8860A"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <path d="M13.5 1.5c.4 2.7-.7 4.6-2.2 6.2-1.6 1.7-3.6 3.2-4.6 5.7a7 7 0 0 0 3.1 8.7 5 5 0 0 1-1-4.6c.5-1.8 2-3 2.8-4.6.6 1 .9 2 .8 3.1 1.6-1.3 2.4-3.3 2.4-5.2 1.4 1.4 2.3 3.3 2.4 5.3a7 7 0 0 1-3.9 6.4 7 7 0 0 0 5.2-6.9c0-4.8-3.4-7.5-4.9-10.1-.5-.9-.9-2-1.1-3.4Z" />
    </svg>
  )
}
