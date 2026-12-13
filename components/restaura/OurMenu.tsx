"use client";

import { useState } from "react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { fSans, GOLD } from "../../fonts";

const tabs = ["Special", "Breakfast", "Lunch", "Dinner", "Drinks"];

type Tile = { name: string; type: string; image: string; area: string };

const tiles: Tile[] = [
  { name: "PIZZA", type: "Italian Food", image: "/images/menu-pizza.jpg", area: "lg:col-start-1 lg:row-start-1" },
  { name: "STACK", type: "American Food", image: "/images/menu-stack.jpg", area: "lg:col-start-1 lg:row-start-2 lg:row-span-2" },
  { name: "SOUP", type: "Italian Food", image: "/images/menu-soup.jpg", area: "lg:col-start-2 lg:row-start-1" },
  { name: "BURGER", type: "American Food", image: "/images/menu-burger.jpg", area: "lg:col-start-2 lg:row-start-2" },
  { name: "SUBWAY", type: "American Food", image: "/images/menu-subway.jpg", area: "lg:col-start-2 lg:row-start-3" },
  { name: "KABAB", type: "American Food", image: "/images/menu-kabab.jpg", area: "lg:col-start-3 lg:row-start-1 lg:row-span-2" },
  { name: "PIZZA", type: "American Food", image: "/images/menu-pizza-2.jpg", area: "lg:col-start-3 lg:row-start-3" },
];

export default function OurMenu() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-[#4a4b4d] px-3 pb-3 pt-16 sm:px-[30px] sm:pb-[30px] lg:pt-[110px]">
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
                className="text-[11px] font-bold"
                style={{ color: i === active ? GOLD : "#fff" }}
              >
                {t}
              </span>
              <span className="text-[7px] text-[#a0a0a0]">Fresh &amp; Delicious</span>
              {i === active && (
                <span className="absolute -bottom-[5px] left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 bg-[#37383a]" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="mt-6 grid grid-cols-1 gap-0 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-3">
        {tiles.map((t, i) => (
          <a
            key={`${t.name}-${i}`}
            href="#"
            className={`group relative block h-[240px] overflow-hidden lg:h-auto lg:min-h-[270px] ${t.area}`}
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
              <h3 className={`${fSans} text-[24px] font-light tracking-wide text-white lg:text-[28px]`}>{t.name}</h3>
              <p className="mt-0.5 text-[9px]" style={{ color: GOLD }}>
                {t.type}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
