import Image from 'next/image'
import { cn } from '@/lib/utils'

/**
 * The Phoenix Windows Co. phoenix icon, rendered from the brand mark asset.
 * Used as a hero emblem, a faded founder-note watermark, and in the footer.
 */
export function PhoenixMark({
  className,
  priority = false,
  alt = '',
}: {
  className?: string
  priority?: boolean
  alt?: string
}) {
  return (
    <Image
      src="/phoenix-mark.png"
      alt={alt}
      width={160}
      height={160}
      priority={priority}
      className={cn('object-contain', className)}
    />
  )
}
