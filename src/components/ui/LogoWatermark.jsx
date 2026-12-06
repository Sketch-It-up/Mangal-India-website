import { cn } from '@/lib/cn'

// Faint "M" logo mark used as a background watermark on light sections (founder's request).
// The parent needs `relative` (and usually `overflow-hidden`); position and size come from
// `className`, and the default opacity can be overridden there too.
export default function LogoWatermark({ className }) {
  return (
    <img
      src="/images/brand/logo-mark-silhouette.png"
      alt=""
      aria-hidden="true"
      width="278"
      height="231"
      loading="lazy"
      decoding="async"
      draggable="false"
      className={cn('pointer-events-none absolute select-none opacity-[0.05]', className)}
    />
  )
}
