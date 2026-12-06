import { ArrowUp } from "lucide-react";
import { nav, site } from "@/content/site";

export function Footer() {
  return (
    <footer data-theme="graphite" className="overflow-hidden bg-graphite text-bone">
      <div className="mx-auto max-w-[1440px] px-5 pt-16 md:px-10">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <p className="max-w-xs text-sm leading-relaxed text-bone/60">
            {site.role}, based in {site.location}. Making software reliable by day, building AI by night.
          </p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-bone/70">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="transition-colors hover:text-bone">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-14 flex flex-col-reverse items-start justify-between gap-4 border-t border-bone/10 pt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-bone/45 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <a href="#top" className="group inline-flex items-center gap-2 text-bone/75 hover:text-bone">
            Back to top
            <ArrowUp size={14} className="transition-transform duration-500 group-hover:-translate-y-1" />
          </a>
        </div>
      </div>
      {/* Oversized outlined wordmark sitting on the bottom edge */}
      <p aria-hidden className="outline-text pointer-events-none select-none whitespace-nowrap px-3 pt-6 text-center font-serif text-[15vw] font-[300] italic leading-[0.78] tracking-[-0.04em]">
        {site.shortName}
      </p>
    </footer>
  );
}
