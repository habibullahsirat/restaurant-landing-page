"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, ChevronDown, Menu as MenuIcon, X } from "lucide-react";
import { fHead } from "../../fonts";

const links = ["Home", "Pages", "About", "Menu", "Speacial", "News"];
const homePages = ["Home (Default)", "Home Two", "Home Three", "Home Four", "Home Five", "Home Six"];
const pages = ["About", "Services", "Food Menu", "Reservation", "Our Chefs", "News", "Special Items", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className={`left-0 top-0 z-50 h-20 w-full transition-colors duration-300 ${scrolled ? "fixed bg-[#25282a]" : "relative bg-[#f1f1f1] max-md:bg-[#282b2e]"}`}
    >
      <div className="relative mx-auto h-full max-w-[1132px] px-4 xl:px-0">
        <Link
          href="/"
          aria-label="Restaura home"
          className={`absolute left-4 top-0 z-10 flex items-center justify-center bg-white transition-all duration-300 xl:left-0 ${
            scrolled ? "h-20 w-[130px]" : "h-[136px] w-[226px]"
          } max-md:left-0 max-md:h-20 max-md:w-[100px] md:max-lg:h-20 md:max-lg:w-[100px]`}
        >
          <Image
            src="/images/logo-squre2.png"
            alt="Restaura"
            width={226}
            height={238}
            priority
            className={`absolute top-0 h-auto transition-all duration-300 max-md:left-0 max-md:w-[80px] max-md:p-4 md:max-lg:left-0 md:max-lg:w-[100px] md:max-lg:p-4 ${scrolled ? "w-[100px] p-2" : "w-[226px] px-12 pt-3"}`}
          />
        </Link>

        <nav className="flex h-full items-center justify-end gap-3 sm:gap-5 lg:gap-[22px] xl:gap-[25px] max-md:hidden">
          <div className="hidden items-center gap-5 md:flex lg:gap-[25px]">
            {links.map((label, index) => (
              <div key={label} className="group relative">
                <Link
                  href={label === "Home" ? "/" : label === "About" ? "#about" : label === "Menu" ? "#menu" : label === "News" ? "#news" : "#"}
                  className={`flex items-center gap-1 whitespace-nowrap ${fHead} text-[14px] font-bold uppercase leading-none transition-colors md:max-lg:text-[12px] lg:text-[16px] ${
                    scrolled ? "text-[#ddd] hover:text-white" : "text-[#363638] hover:text-[#a66b0d]"
                  }`}
                >
                  {label}
                  {(index === 0 || index === 1) && <ChevronDown size={11} fill="currentColor" strokeWidth={2} />}
                </Link>
                {(index === 0 || index === 1) && (
                  <div className="invisible absolute left-0 top-full z-20 mt-6 min-w-[210px] translate-y-2 bg-white py-2 opacity-0 shadow-xl transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    {(index === 0 ? homePages : pages).map((item) => (
                      <Link key={item} href={item === "Reservation" ? "#book" : item === "Menu Items" ? "#menu" : "#"} className="block px-5 py-2 text-[13px] text-[#363638] hover:bg-[#f1f1f1] hover:text-[#b98d36]">
                        {item}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <Link
            href="#book"
            className={`hidden h-[44px] items-center justify-center border px-6 ${fHead} text-[14px] font-bold uppercase tracking-[0.04em] transition-colors md:flex lg:w-[178px] ${
              scrolled
                ? "border-[#bd8b2d] text-[#ddd] hover:bg-[#bd8b2d] hover:text-white"
                : "border-[#bd8b2d] text-[#555] hover:bg-[#bd8b2d] hover:text-white"
            }`}
          >
            Reservation
          </Link>

          <button aria-label="Search" onClick={() => setSearchOpen((open) => !open)} className={`${scrolled ? "text-white" : "text-[#20272d]"} max-md:text-white`}>
            <Search size={25} strokeWidth={3} />
          </button>
          {searchOpen && (
            <form action="#" className="absolute right-12 top-[68px] z-20 flex w-[min(340px,calc(100vw-2rem))] bg-white p-2 shadow-xl">
              <input name="q" autoFocus placeholder="Search for snippets and hit enter" className="min-w-0 flex-1 px-3 py-2 text-sm text-[#282b2e] outline-none" />
              <button aria-label="Close search" type="button" onClick={() => setSearchOpen(false)} className="px-2 text-[#282b2e]"><X size={18} /></button>
            </form>
          )}
          <button aria-label="Shopping cart" className="relative mr-1">
            <Image src="/images/cart-icon.png" alt="" width={31} height={31} />
            <span className="absolute -right-[12px] -top-[10px] flex h-6 w-6 items-center justify-center rounded-full bg-[#dedede] text-[10px] font-bold text-[#555]">
              2
            </span>
          </button>
        </nav>
        <button aria-label="Toggle menu" onClick={() => setMobileOpen((open) => !open)} className="absolute right-4 top-1/2 -translate-y-1/2 text-white md:hidden">
          {mobileOpen ? <X size={22} /> : <MenuIcon size={22} />}
        </button>
        {mobileOpen && (
          <div className="absolute left-0 right-0 top-20 z-20 bg-[#282b2e] px-6 py-3 shadow-lg md:hidden">
            {["Home", "About", "Menu", "Speacial", "News", "Reservation"].map((item) => (
              <Link key={item} href={item === "Home" ? "/" : item === "About" ? "#about" : item === "Menu" ? "#menu" : item === "News" ? "#news" : "#book"} onClick={() => setMobileOpen(false)} className="block border-b border-white/10 py-3 text-sm font-bold uppercase text-white">{item}</Link>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
