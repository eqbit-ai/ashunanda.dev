import { nav, profile } from '../content'
import { scrollToId } from '../lib/useLenis'

/* Skip "Home" — the wordmark on the left already goes there. */
const LINKS = nav.filter((n) => n.id !== 'home')

function Item({ item }) {
  return (
    <button
      type="button"
      onClick={() => scrollToId(item.id)}
      className="hero-nav-item group relative text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-ink/80 transition-colors hover:text-ink"
    >
      {item.label}
      <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-accent transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full" />
    </button>
  )
}

export default function TopNav() {
  return (
    <nav
      aria-label="Primary"
      className="absolute inset-x-0 top-0 z-40 hidden py-6 shell lg:block"
    >
      <div className="flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => scrollToId('home')}
          className="hero-nav-item display-tight text-[1.15rem] tracking-tight"
        >
          {profile.name}
        </button>

        <div className="flex items-center gap-7">
          {LINKS.map((i) => (
            <Item key={i.id} item={i} />
          ))}
          <a
            href={profile.callHref}
            className="hero-nav-item rounded-full bg-ink px-4 py-2 text-[0.75rem] font-semibold text-bone transition-colors hover:bg-accent hover:text-on-accent"
          >
            Book a Call
          </a>
        </div>
      </div>
    </nav>
  )
}
