import Image from "next/image";
import Link from "next/link";
import { mediaUrl } from "@/lib/media";

const features = [
  {
    title: "Solar powered",
    text: "Daytime charge, automatic night operation.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
    ),
  },
  {
    title: "Outdoor ready",
    text: "Built for pathways, campuses, and open sites.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
        <path d="M12 3 4 21h16L12 3Z" strokeLinejoin="round" />
        <path d="M12 16v-5" />
      </svg>
    ),
  },
  {
    title: "Low running cost",
    text: "No wiring bills after install.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
        <path d="M13 2 3 14h8l-1 8 10-12h-8l1-8Z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Project supply",
    text: "Available for bulk and corporate orders.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
        <path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z" />
        <path d="M3 9l2.5-5h13L21 9M8 13h8" />
      </svg>
    ),
  },
];

export function SolarLights() {
  return (
    <section className="relative isolate overflow-hidden border-y border-line bg-[#f7f5f2]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_100%_50%,rgba(232,93,4,0.09),transparent_55%),radial-gradient(ellipse_50%_40%_at_0%_100%,rgba(232,93,4,0.06),transparent_50%)]"
      />
      <div className="container-page section-pad relative">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-16 xl:gap-20">
          <div className="order-2 lg:order-1">
            <p
              data-anim="fade"
              className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent"
            >
              Outdoor solar
            </p>
            <h2
              data-anim="lines"
              className="mt-3 max-w-lg text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.12] tracking-tight text-ink"
            >
              Solar street lighting for outdoor projects
            </h2>
            <p data-anim="fade" className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-soft">
              Reliable solar fixtures for pathways, compounds, and commercial outdoor areas. Practical
              to install and economical to run across Pakistan.
            </p>

            <ul data-anim="stagger" className="mt-9 grid gap-3 sm:grid-cols-2 sm:gap-4">
              {features.map((item) => (
                <li
                  key={item.title}
                  className="group border border-line/80 bg-white/80 p-4 shadow-[0_1px_0_rgba(0,0,0,0.04)] transition-[border-color,box-shadow] duration-300 hover:border-accent/50 hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)]"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                    {item.icon}
                  </span>
                  <p className="mt-3 text-sm font-semibold text-ink">{item.title}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-ink-soft">{item.text}</p>
                </li>
              ))}
            </ul>

            <div data-anim="fade" className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/categories/outdoor-light"
                className="inline-flex bg-accent px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-accent-deep"
              >
                Outdoor lights
              </Link>
              <Link
                href="/corporate"
                className="inline-flex border border-ink/15 bg-white px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[0.06em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
              >
                Bulk quote
              </Link>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div data-anim="image" className="relative mx-auto max-w-md lg:max-w-none">
              <div
                aria-hidden
                className="absolute -right-3 -top-3 hidden h-[calc(100%-12px)] w-[calc(100%-12px)] border border-accent/70 lg:block"
              />
              <div className="relative aspect-[4/5] overflow-hidden border border-accent/80 bg-bg-deep shadow-[0_24px_60px_rgba(0,0,0,0.14)] sm:aspect-[5/6] lg:aspect-[4/5]">
                <Image
                  src={mediaUrl("/solar-lights-v2.jpg")}
                  alt="Solar street lights along an outdoor walkway at dusk"
                  fill
                  unoptimized
                  quality={92}
                  className="object-cover object-[62%_center] transition-transform duration-700 ease-out hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 90vw, 42vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70">
                    Outdoor range
                  </p>
                  <p className="mt-1 text-lg font-semibold tracking-tight text-white">
                    Solar &amp; wired fixtures
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}