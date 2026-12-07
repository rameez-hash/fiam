"use client";

import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { storeCities, storeContact } from "@/data/stores";
import { company } from "@/data/products";
import { mediaUrl } from "@/lib/media";

export type FaqItem = {
  question: string;
  answer: string;
};

const storeCount = storeCities.reduce((n, c) => n + c.stores.length, 0);

const highlights = [
  { label: "Partner stores", value: `${storeCount}+` },
  { label: "Cities", value: String(storeCities.length) },
  { label: "Importer since", value: "1980" },
];

export function FaqSection({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState(0);
  const panels = useRef<(HTMLDivElement | null)[]>([]);

  const toggle = (index: number) => {
    const next = openIndex === index ? -1 : index;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 0 : 0.45;

    panels.current.forEach((panel, i) => {
      if (!panel) return;
      if (i === next) {
        gsap.fromTo(
          panel,
          { height: 0, autoAlpha: 0 },
          { height: "auto", autoAlpha: 1, duration, ease: "power3.inOut" }
        );
      } else if (i === openIndex) {
        gsap.to(panel, { height: 0, autoAlpha: 0, duration, ease: "power3.inOut" });
      }
    });
    setOpenIndex(next);
  };

  return (
    <section className="border-t border-line bg-bg">
      <div className="grid lg:min-h-[min(720px,92vh)] lg:grid-cols-2 lg:items-stretch">
        <div className="order-2 flex flex-col justify-center px-5 py-10 sm:px-8 lg:order-1 lg:py-12 lg:pl-[max(1.25rem,calc((100vw-1180px)/2))] lg:pr-10 xl:pr-12">
          <p
            data-anim="fade"
            className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent"
          >
            FAQ
          </p>

          <h2
            data-anim="lines"
            className="mt-2 text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold leading-[1.12] tracking-tight text-ink"
          >
            Have a question?
            <br />
            <span className="text-ink/45">We can help</span>
          </h2>

          <p data-anim="fade" className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-soft">
            Products, store locations, and project or bulk order support from Fiam Pakistan.
          </p>

          <div
            data-anim="stagger"
            className="mt-5 flex flex-wrap gap-2 border-b border-line pb-5"
          >
            <a
              href={`tel:${storeContact.phoneTel}`}
              className="inline-flex items-center gap-2 border border-line bg-white px-3 py-2 text-[13px] font-medium text-ink transition-colors hover:border-accent/60"
            >
              <span className="text-accent" aria-hidden>
                ☎
              </span>
              {storeContact.phone}
            </a>
            <a
              href={`mailto:${storeContact.email}`}
              className="inline-flex items-center gap-2 border border-line bg-white px-3 py-2 text-[13px] font-medium text-ink transition-colors hover:border-accent/60"
            >
              <span className="text-accent" aria-hidden>
                ✉
              </span>
              {storeContact.email}
            </a>
            <Link
              href="/stores"
              className="inline-flex items-center gap-2 border border-line bg-white px-3 py-2 text-[13px] font-medium text-ink transition-colors hover:border-accent/60"
            >
              <span className="text-accent" aria-hidden>
                ◉
              </span>
              {storeCities.length} cities · {storeCount}+ stores
            </Link>
          </div>

          <div data-anim="stagger" className="mt-1 border-t border-line">
            {items.map((item, index) => {
              const open = openIndex === index;

              return (
                <div key={item.question} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    className="group flex w-full items-start gap-3 py-4 text-left sm:gap-4"
                    aria-expanded={open}
                  >
                    <span
                      className={`pt-0.5 text-xs font-semibold tabular-nums transition-colors ${
                        open ? "text-accent" : "text-ink/35"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`flex-1 text-[15px] font-semibold leading-snug transition-colors sm:text-base ${
                        open ? "text-ink" : "text-ink/80 group-hover:text-ink"
                      }`}
                    >
                      {item.question}
                    </span>
                    <span className="relative mt-1.5 h-3 w-3 shrink-0" aria-hidden>
                      <span className="absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 bg-ink" />
                      <span
                        className={`absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-ink transition-transform duration-300 ${
                          open ? "scale-y-0" : "scale-y-100"
                        }`}
                      />
                    </span>
                  </button>
                  <div
                    ref={(el) => {
                      panels.current[index] = el;
                    }}
                    className="overflow-hidden"
                    style={index === 0 ? undefined : { height: 0, visibility: "hidden" }}
                  >
                    <p className="pb-4 pl-8 pr-4 text-sm leading-relaxed text-ink-soft sm:pl-10">
                      {item.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div data-anim="fade" className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-deep"
            >
              Contact us
            </Link>
            <Link
              href="/stores"
              className="inline-flex border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              Find a store
            </Link>
          </div>
        </div>

        <div
          data-anim="image"
          className="relative order-1 min-h-[340px] overflow-hidden bg-bg-deep sm:min-h-[400px] lg:order-2 lg:min-h-full"
        >
          <Image
            src={mediaUrl("/sections/faq-showroom.jpg")}
            alt="FIAM lighting showroom with decorative and commercial fixtures"
            fill
            unoptimized
            priority={false}
            quality={92}
            sizes="(max-width:1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
          <Image
            src={mediaUrl("/sections/faq-living.jpg")}
            alt=""
            fill
            unoptimized
            aria-hidden
            className="object-cover object-center opacity-0 mix-blend-soft-light lg:opacity-[0.22]"
            sizes="(max-width:1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />

          <div className="relative flex h-full min-h-[340px] flex-col justify-between p-5 sm:min-h-[400px] sm:p-6 lg:min-h-full lg:p-8">
            <p className="max-w-[14rem] text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">
              {company.hours}
            </p>

            <div>
              <div className="grid grid-cols-3 gap-2 border border-white/15 bg-black/45 p-3 backdrop-blur-sm sm:gap-3 sm:p-4">
                {highlights.map((h) => (
                  <div key={h.label} className="text-center sm:text-left">
                    <p className="text-lg font-semibold tabular-nums tracking-tight text-white sm:text-xl">
                      {h.value}
                    </p>
                    <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/55">
                      {h.label}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-4 sm:mt-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/60">
                  Showroom
                </p>
                <p className="mt-1 max-w-sm text-base font-semibold leading-snug tracking-tight text-white sm:text-lg">
                  See the range in person at partner stores nationwide
                </p>
                <Link
                  href="/stores"
                  className="mt-3 inline-flex text-sm font-medium text-white/85 underline-offset-4 transition-colors hover:text-white hover:underline"
                >
                  View store locator →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}