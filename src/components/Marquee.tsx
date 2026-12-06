import { marquee } from "@/content/site";

/** Slow capability band between the hero and About. Pauses on hover. */
export function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div data-theme="graphite" className="marquee-wrap relative overflow-hidden border-y border-bone/10 bg-graphite py-6 text-bone md:py-8" aria-label="Focus areas">
      <ul className="marquee flex w-max items-center">
        {items.map((m, i) => (
          <li key={i} className="flex items-center" aria-hidden={i >= marquee.length}>
            <span className="px-8 font-serif text-3xl italic md:text-5xl">{m}</span>
            <svg width="14" height="14" viewBox="0 0 14 14" className="text-signal" aria-hidden>
              <path d="M7 0 8.6 5.4 14 7 8.6 8.6 7 14 5.4 8.6 0 7 5.4 5.4Z" fill="currentColor" />
            </svg>
          </li>
        ))}
      </ul>
    </div>
  );
}
