import Image from "next/image";
import Link from "next/link";
import { mediaUrl } from "@/lib/media";

const features = [
  {
    title: "Solar powered",
    text: "Daytime charge, automatic night operation.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden>
        <circle cx="12" cy="12" r="4.25" fill="currentColor" opacity="0.95" />
        <path
          d="M12 2.5v2.2M12 19.3v2.2M4.5 4.5l1.55 1.55M18 18l1.55 1.55M2.5 12h2.2M19.3 12h2.2M4.5 19.5l1.55-1.55M18 6l1.55-1.55"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Outdoor ready",
    text: "Built for pathways, campuses, and open sites.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
        <path d="M4 20h16" strokeLinecap="round" />
        <path d="M6 17l4.5-8 4 6 2.5-4.5L19 17" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx="17" cy="7" r="2.25" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Low running cost",
    text: "No wiring bills after install.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden>
        <path d="M13.2 2.4 4.8 14.2H12l-1.2 7.4L19.2 9.8H12l1.2-7.4Z" />
      </svg>
    ),
  },
  {
    title: "Project supply",
    text: "Available for bulk and corporate orders.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
        <path d="M4 8.5 6.2 4h11.6L20 8.5v11H4V8.5Z" strokeLinejoin="round" />
        <path d="M4 8.5h16" />
        <path d="M9.5 13h5" strokeLinecap="round" />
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
      <div className="container-page section-pad relative py-[clamp(2.75rem,5vw,4.5rem)]">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-12">
          <div className="order-2 lg:order-1">
            <p
              data-anim="fade"
              className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent"
            >
              Outdoor solar
            </p>
            <h2
              data-anim="lines"
              className="mt-2 max-w-lg text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.12] tracking-tight text-ink"
            >
              Solar street lighting for outdoor projects
            </h2>
            <p data-anim="fade" className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-soft">
              Reliable solar fixtures for pathways, compounds, and commercial outdoor areas. Practical
              to install and economical to run across Pakistan.
            </p>

            <ul data-anim="stagger" className="mt-6 grid gap-2.5 sm:grid-cols-2 sm:gap-3">
              {features.map((item) => (
                <li
                  key={item.title}
                  className="group flex gap-3 border border-line/80 bg-white/90 p-3.5 shadow-[0_1px_0_rgba(0,0,0,0.04)] transition-[border-color,box-shadow] duration-300 hover:border-accent/45 hover:shadow-[0_10px_28px_rgba(0,0,0,0.07)] sm:p-4"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-accent text-white shadow-[0_6px_16px_rgba(232,93,4,0.28)] transition-transform duration-300 group-hover:scale-[1.04]">
                    {item.icon}
                  </span>
                  <div className="min-w-0 pt-0.5">
                    <p className="text-sm font-semibold text-ink">{item.title}</p>
                    <p className="mt-0.5 text-[13px] leading-snug text-ink-soft">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div data-anim="fade" className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/categories/outdoor-light"
                className="inline-flex bg-accent px-6 py-3 text-[13px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-accent-deep"
              >
                Outdoor lights
              </Link>
              <Link
                href="/corporate"
                className="inline-flex border border-ink/15 bg-white px-6 py-3 text-[13px] font-semibold uppercase tracking-[0.06em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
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