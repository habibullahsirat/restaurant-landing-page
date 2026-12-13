"use client";

import { useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { fHead, GOLD } from "../../fonts";

const slides = [
  {
    title: "Italian Burger",
    offer: "Buy 1 Get 1 Offer",
    image: "/images/offer-slide1.jpg",
    points: ["Offer for 2 days", "Only Buy One Get One Offer", "Buy One Get One Offer Only 2 days"],
  },
  {
    title: "Pizza Zone",
    offer: "Mega 50% Offer",
    image: "/images/offer-slide2.jpg",
    points: ["Only Buy One Get On Offer", "Buy One Get On Offer Only 2 days", "Buy One Get On Offer"],
  },
  {
    title: "Subway Zone",
    offer: "50% Offer on",
    image: "/images/offer-slide3.jpg",
    points: ["Buy One Get On Offer", "Only Buy One Get On Offer", "Buy One Get On Offer Only 2 days"],
  },
];

export default function FeaturedSlide() {
  const [active, setActive] = useState(0);
  const s = slides[active];

  return (
    <section className="relative bg-[#f4f4f4] pb-16">
      <div className="relative mx-auto max-w-[1140px] px-[4%] min-[481px]:px-[8%] min-[992px]:px-0">
        <div className="relative min-[992px]:h-[490px]">
          {/* Image */}
          <div className="relative aspect-[780/508] w-full min-[992px]:absolute min-[992px]:left-0 min-[992px]:top-0 min-[992px]:h-[490px] min-[992px]:w-[750px]">
            <Image src={s.image} alt={s.title} fill sizes="(min-width:1024px) 750px, 100vw" className="object-cover" />
          </div>

          {/* Card */}
          <div className="relative bg-white px-7 py-4 min-[992px]:absolute min-[992px]:right-0 min-[992px]:top-0 min-[992px]:flex min-[992px]:h-[420px] min-[992px]:w-1/2 min-[992px]:items-center min-[992px]:px-12">
            <div>
              <h3 className={`${fHead} text-[22px] font-bold text-[#222] min-[992px]:text-[26px]`}>{s.title}</h3>
              <p className="mt-3 text-[15px] tracking-wide" style={{ color: GOLD }}>
                {s.offer}
              </p>
              <ul className="mt-5 space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-[13px] text-[#666] lg:text-[16px]">
                    <Check size={12} className="text-[#6bbf4b]" strokeWidth={3} />
                    {p}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className="mt-7 inline-block border border-[#ccc] px-6 py-2.5 text-[12px] font-bold uppercase tracking-[0.15em] text-[#222] transition hover:border-[#c9993a] hover:text-[#c9993a] lg:text-[14px]"
              >
                Read More
              </a>
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="mt-8 flex justify-center gap-2 lg:mt-12 lg:pl-[calc(20%-30px-375px)]">
          {slides.map((_, i) => (
            <button
              key={i}
              aria-label={`Slide ${i + 1}`}
              onClick={() => setActive(i)}
              className={`h-1.5 w-1.5 rounded-full transition ${i === active ? "bg-[#c9993a]" : "bg-[#d0d0d0]"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
