import Link from "next/link";

/** Cities aligned with store locator / SEO (src/data/stores.ts). */
const CITIES = [
  "Karachi",
  "Lahore",
  "Islamabad",
  "Multan",
  "Faisalabad",
  "Peshawar",
  "Rawalpindi",
  "Hyderabad",
] as const;

const testimonials = [
  {
    quote: "Clear specs and reliable delivery for our commercial fit-out in Karachi.",
    name: "Ahmed R.",
    place: "Karachi",
    focus: "Commercial fit-out",
  },
  {
    quote: "Good support on outdoor and linear packages for a hospitality project.",
    name: "Sara K.",
    place: "Lahore",
    focus: "Hospitality project",
  },
  {
    quote: "Straightforward bulk quoting when we needed several fixture families together.",
    name: "Bilal H.",
    place: "Islamabad",
    focus: "Bulk order",
  },
  {
    quote: "Downlights and panels arrived on schedule for our Gulberg showroom refresh.",
    name: "Hina M.",
    place: "Lahore",
    focus: "Retail showroom",
  },
  {
    quote: "Helpful guidance on IP-rated outdoor fittings for a compound in Bahria Town.",
    name: "Usman T.",
    place: "Rawalpindi",
    focus: "Outdoor campus",
  },
  {
    quote: "We source decorative pendants and wall lights for villa projects across the city.",
    name: "Farah N.",
    place: "Karachi",
    focus: "Residential project",
  },
  {
    quote: "Track and linear options were well documented for our warehouse lighting upgrade.",
    name: "Kamran S.",
    place: "Faisalabad",
    focus: "Industrial unit",
  },
  {
    quote: "Quick responses on MR16 housings and modules for a clinic fit-out.",
    name: "Dr. Ayesha",
    place: "Multan",
    focus: "Healthcare fit-out",
  },
  {
    quote: "Outdoor bollards and step lights worked well for our hotel entrance in Peshawar.",
    name: "Imran J.",
    place: "Peshawar",
    focus: "Hotel façade",
  },
  {
    quote: "Corporate team handled a mixed order of commercial and decorative lines smoothly.",
    name: "Zainab A.",
    place: "Hyderabad",
    focus: "Mixed corporate order",
  },
  {
    quote: "Reliable partner for LED modules and recessed fixtures on office towers.",
    name: "Omar F.",
    place: "Karachi",
    focus: "Office tower",
  },
  {
    quote: "Linear wall washers and floodlights for a mosque courtyard — specs were clear.",
    name: "Hassan Q.",
    place: "Lahore",
    focus: "Institutional project",
  },
  {
    quote: "Restaurant chain rollout across Islamabad — consistent stock and packing.",
    name: "Maria P.",
    place: "Islamabad",
    focus: "F&B rollout",
  },
  {
    quote: "Good range of outdoor solar and wired options for a university pathway.",
    name: "Rashid K.",
    place: "Multan",
    focus: "Campus lighting",
  },
  {
    quote: "Dealer support in Faisalabad made it easy to source panels for a textile mill.",
    name: "Nadeem W.",
    place: "Faisalabad",
    focus: "Factory lighting",
  },
  {
    quote: "Chandeliers and decorative lines for a banquet hall — clients loved the finish.",
    name: "Sana L.",
    place: "Rawalpindi",
    focus: "Banquet hall",
  },
] satisfies { quote: string; name: string; place: (typeof CITIES)[number]; focus: string }[];

function TestimonialCard({ t, index }: { t: (typeof testimonials)[number]; index: number }) {
  return (
    <blockquote className="testimonial-card relative flex w-[min(88vw,360px)] shrink-0 flex-col border border-white/12 bg-white/[0.04] p-6 sm:w-[380px] sm:p-8">
      <span className="text-[2rem] leading-none text-accent" aria-hidden>
        “
      </span>
      <p className="mt-2 text-[15px] leading-relaxed text-white/88 sm:text-[1rem]">{t.quote}</p>
      <footer className="mt-auto pt-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/38">
          {String((index % testimonials.length) + 1).padStart(2, "0")} · {t.focus}
        </p>
        <p className="mt-2 text-sm font-semibold tracking-tight text-white">
          {t.name}
          <span className="font-normal text-white/50"> · {t.place}</span>
        </p>
      </footer>
    </blockquote>
  );
}

export function Testimonials() {
  const loop = [...testimonials, ...testimonials];

  return (
    <section className="relative isolate overflow-hidden bg-bg-deep text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_12%_0%,rgba(232,93,4,0.12),transparent_55%),radial-gradient(ellipse_45%_40%_at_88%_100%,rgba(232,93,4,0.08),transparent_50%)]"
      />

      <div className="section-pad relative pb-0">
      <div className="container-page">
        <div className="mb-6 flex flex-col gap-3 md:mb-7 md:flex-row md:items-end md:justify-between">
          <div className="max-w-lg">
            <p data-anim="fade" className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">
              Client feedback
            </p>
            <h2
              data-anim="lines"
              className="mt-2 text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-tight tracking-tight"
            >
              What clients say
            </h2>
            <p data-anim="fade" className="mt-3 text-sm leading-relaxed text-white/55">
              Reviews from projects across{" "}
              {CITIES.slice(0, 4).join(", ")}
              {", and more."}
            </p>
          </div>
          <Link
            data-anim="fade"
            href="/corporate"
            className="self-start text-sm font-medium text-white/70 transition-colors hover:text-white md:self-auto"
          >
            <span className="link-underline">Request a quotation</span>
          </Link>
        </div>
      </div>

      <div
        data-anim="fade"
        className="testimonial-marquee border-t border-white/12 pt-6 pb-[clamp(2rem,4vw,3rem)]"
      >
        <div className="testimonial-marquee__viewport">
          <div className="testimonial-marquee__track flex gap-5 sm:gap-6">
            {loop.map((t, i) => (
              <TestimonialCard key={`${t.name}-${t.place}-${i}`} t={t} index={i} />
            ))}
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}