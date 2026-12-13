"use client";

import { useState } from "react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { fSans, GOLD } from "../../fonts";

const tabs = ["Speacial", "Breakfast", "Lunch", "Dinner", "Drinks"];

type Tile = { name: string; type: string; image: string; categories: number[] };

const tiles: Tile[] = [
  { name: "Pizza", type: "Italian Food", image: "/images/menu/menu1.jpg", categories: [1] },
  { name: "Soup", type: "Indian Food", image: "/images/menu/menu2.jpg", categories: [2] },
  { name: "Kabab", type: "American Food", image: "/images/menu/menu3.jpg", categories: [4, 1] },
  { name: "Stack", type: "American Food", image: "/images/menu/menu4.jpg", categories: [3] },
  { name: "Burger", type: "American Food", image: "/images/menu/menu5.jpg", categories: [2, 1] },
  { name: "Subway", type: "American Food", image: "/images/menu/menu6.jpg", categories: [4] },
  { name: "Pizza", type: "American Food", image: "/images/menu/menu7.jpg", categories: [4, 3] },
];

export default function OurMenu() {
  const [active, setActive] = useState(0);

  return (
    <section id="menu" className="bg-cover bg-center px-3 pb-3 pt-16 sm:px-[30px] sm:pb-[30px] lg:pt-[110px]" style={{ backgroundImage: "linear-gradient(#282b2ecc,#282b2ecc),url('/images/banner.jpg')" }}>
      <SectionHeading title="Offerd Menu" subtitle="Some Trendy And Popular Courses Offerd" light />

      {/* Tabs */}
      <div className="mt-12 flex justify-center overflow-x-auto">
        <div className="flex border border-white/10">
          {tabs.map((t, i) => (
            <button
              key={t}
              onClick={() => setActive(i)}
              className={`relative flex h-[50px] w-[100px] flex-col items-center justify-center transition sm:w-[110px] lg:w-[130px] ${
                i === active ? "bg-[#37383a]" : "bg-[#5b5c5e] hover:bg-[#525355]"
              }`}
            >
              <span
                className="text-[13px] font-bold lg:text-[16px]"
                style={{ color: i === active ? GOLD : "#fff" }}
              >
                {t}
              </span>
              <span className="text-[9px] text-[#a0a0a0] lg:text-[11px]">Fresh &amp; Delicious</span>
              {i === active && (
                <span className="absolute -bottom-[5px] left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 bg-[#37383a]" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="mx-auto mt-6 grid max-w-[1140px] grid-cols-1 gap-0 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.filter((t) => active === 0 || t.categories.includes(active)).map((t, i) => (
          <a
            key={`${t.name}-${i}`}
            href="#"
            className="group relative block h-[280px] overflow-hidden lg:h-[300px]"
          >
            <Image
              src={t.image}
              alt={t.name}
              fill
              sizes="(min-width:1024px) 33vw, 100vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute bottom-3 left-5">
              <h3 className={`${fSans} text-[30px] font-light tracking-wide text-white lg:text-[42px]`}>{t.name}</h3>
              <p className="mt-0.5 text-[12px] lg:text-[16px]" style={{ color: GOLD }}>
                {t.type}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
