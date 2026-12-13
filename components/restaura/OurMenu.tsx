"use client";

import { useState } from "react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { fSans, fHead } from "../../fonts";

const tabs = ["Speacial", "Breakfast", "Lunch", "Dinner", "Drinks"];
const gold = "#b98d36";

type Tile = { name: string; type: string; image: string; categories: number[]; area: string; tall?: boolean };

const tiles: Tile[] = [
  { name: "Pizza", type: "Italian Food", image: "/images/menu/menu1.jpg", categories: [1], area: "min-[992px]:col-start-1 min-[992px]:row-start-1" },
  { name: "Soup", type: "Indian Food", image: "/images/menu/menu2.jpg", categories: [2], area: "min-[992px]:col-start-2 min-[992px]:row-start-1" },
  { name: "Kabab", type: "American Food", image: "/images/menu/menu3.jpg", categories: [4, 1], area: "min-[992px]:col-start-3 min-[992px]:row-start-1", tall: true },
  { name: "Stack", type: "American Food", image: "/images/menu/menu4.jpg", categories: [3], area: "min-[992px]:col-start-1 min-[992px]:row-start-2", tall: true },
  { name: "Burger", type: "American Food", image: "/images/menu/menu5.jpg", categories: [2, 1], area: "min-[992px]:col-start-2 min-[992px]:row-start-2" },
  { name: "Subway", type: "American Food", image: "/images/menu/menu6.jpg", categories: [4], area: "min-[992px]:col-start-3 min-[992px]:row-start-3" },
  { name: "Pizza", type: "American Food", image: "/images/menu/menu7.jpg", categories: [4, 3], area: "min-[992px]:col-start-1 min-[992px]:row-start-4" },
];

export default function OurMenu() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="menu"
      className="bg-cover bg-center py-16 min-[992px]:py-[110px]"
      style={{
        backgroundImage: "linear-gradient(rgba(40,43,46,.8),rgba(40,43,46,.8)),url('/images/banner.jpg')",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="mx-auto max-w-[1170px] px-[15px]">
        <SectionHeading title="Offerd Menu" subtitle="Some Trendy And Popular Courses Offerd" light />

        <div className="mt-9 min-[992px]:mt-[42px]">
          <ul className="flex flex-wrap justify-center">
            {tabs.map((tab, index) => (
              <li key={tab}>
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  aria-pressed={active === index}
                  className={`relative inline-block border px-4 py-[5px] text-left transition-colors ${fHead} text-[16px] font-bold leading-[1.5] text-white md:max-[991px]:text-[17px] min-[992px]:text-[20px] ${
                    active === index
                      ? "border-[#b98d36] bg-[rgba(40,43,46,.7)] px-7 text-[#b98d36]"
                      : "border-transparent bg-white/10 hover:text-[#b98d36]"
                  }`}
                >
                  {tab}
                  <span className={`block text-[11px] font-normal leading-[1.5] text-white/50 min-[992px]:text-[14px] ${active === index ? "text-white opacity-100" : ""}`}>
                    Fresh &amp; Delicious
                  </span>
                  {active === index && <span aria-hidden="true" className="absolute -bottom-[11px] left-1/2 hidden -translate-x-1/2 border-x-[15px] border-t-[15px] border-x-transparent border-t-[#b98d36] min-[768px]:block" />}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="restaura-menu-grid mt-6">
        {tiles.filter((tile) => active === 0 || tile.categories.includes(active)).map((tile) => (
          <a
            key={tile.image}
            href="#menu"
            className={`group relative block overflow-hidden ${tile.tall ? "row-span-2" : ""} ${active === 0 ? tile.area : ""}`}
          >
            <Image
              src={tile.image}
              alt={tile.name}
              fill
              sizes="(min-width:1140px) 380px, (min-width:992px) 33.33vw, (min-width:768px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-150"
            />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-transparent to-[#1c1a1d]" />
            <span aria-hidden="true" className="absolute inset-0 bg-[#b98d36]/65 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <span className="absolute bottom-5 left-5 transition-all duration-500 group-hover:bottom-[15%] group-hover:left-[8%] min-[992px]:bottom-[26px] min-[992px]:left-[26px]">
              <span className={`${fSans} block text-[34px] font-light uppercase leading-[1.5] text-white md:text-[36px] min-[992px]:text-[42px]`}>{tile.name}</span>
              <span className={`${fHead} block text-[13px] leading-6 text-[#b98d36] min-[992px]:text-[16px]`}>{tile.type}</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
