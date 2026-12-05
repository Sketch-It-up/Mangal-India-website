import { Link } from 'react-router-dom'
import { cn } from '@/lib/cn'
import { site } from '@/data/site'

// Brand lock-up: the "M" logo mark (site.logoMark, from public/images/Mangal India Logo.png),
// then "Mangal India" in Fraunces Bold with a short descriptor beneath in small, widely
// tracked uppercase. Used in the header, mobile menu and footer.
export default function Logo({ tone = 'dark', size = 'md', className }) {
  const light = tone === 'light'
  const large = size === 'lg'

  return (
    <Link
      to="/"
      aria-label={`${site.name}, ${site.subtext}: home`}
      className={cn('inline-flex items-center gap-2.5 leading-none sm:gap-3', className)}
    >
      <img
        src={site.logoMark}
        alt=""
        width="144"
        height="144"
        decoding="async"
        className={cn('shrink-0', large ? 'h-12 w-12' : 'h-11 w-11 sm:h-12 sm:w-12')}
      />
      <span className="flex flex-col">
        <span
          className={cn(
            'whitespace-nowrap font-display font-bold tracking-tight',
            large ? 'text-[26px]' : 'text-[22px] sm:text-[25px]',
            light ? 'text-white' : 'text-forest',
          )}
        >
          {site.name}
          <span aria-hidden="true" className="ml-0.5 inline-block h-[0.2em] w-[0.2em] rounded-full bg-pomegranate" />
        </span>
        <span
          className={cn(
            'mt-1.5 whitespace-nowrap font-sans font-semibold uppercase',
            large ? 'text-[10px] tracking-[0.24em]' : 'text-[9px] tracking-[0.22em] sm:text-[10px] sm:tracking-[0.24em]',
            light ? 'text-white/70' : 'text-ink-muted',
          )}
        >
          {site.subtext}
        </span>
      </span>
    </Link>
  )
}
