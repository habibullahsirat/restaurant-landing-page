import Image from "next/image";
import Link from "next/link";
import { Search, ShoppingCart } from "lucide-react";
import { fHead } from "../../fonts";

const links = ["Home", "Menu", "Special", "Blog", "Pages", "Contact"];

export default function Navbar() {
  return (
    <header className="absolute left-0 top-0 z-30 w-full">
      <div className="relative mx-auto max-w-[1920px]">
        {/* Logo box */}
        <Link
          href="/"
          className="absolute left-4 top-0 flex h-[110px] w-[104px] flex-col items-center justify-center bg-white shadow-sm sm:left-10 lg:left-[20%] lg:h-[200px] lg:w-[206px]"
        >
          <div className="relative h-[52px] w-[52px] lg:h-[100px] lg:w-[100px]">
            <Image src="/images/logo-mark.png" alt="Restaura" fill className="object-contain" sizes="100px" />
          </div>
          <span className={`${fHead} mt-1 text-[16px] font-bold text-[#222] lg:text-[28px]`}>
            resta<span className="text-[#c9993a]">u</span>ra
          </span>
        </Link>

        {/* Links */}
        <nav className="absolute right-4 top-6 flex items-center gap-4 sm:right-10 sm:gap-6 lg:right-[10px] lg:top-[28px] lg:gap-8">
          <div className="hidden items-center gap-5 md:flex lg:gap-8">
            {links.map((l) => (
              <Link
                key={l}
                href="#"
                className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#d9d9d9] transition hover:text-[#c9993a]"
              >
                {l}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3 text-[#222] lg:mr-6">
            <Search size={18} strokeWidth={2.5} />
            <span className="relative">
              <ShoppingCart size={18} className="text-[#c9993a]" />
              <span className="absolute -right-2 -top-2 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#c9993a] text-[8px] text-white">
                0
              </span>
            </span>
          </div>
        </nav>
      </div>
    </header>
  );
}
