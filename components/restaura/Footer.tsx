import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";
import { GOLD } from "../../fonts";

const hours = [
  ["Saturday - Sunday", "10:00 Am - 11:00 PM"],
  ["Saturday - Sunday", "10:00 Am - 11:00 PM"],
  ["Saturday - Sunday", "10:00 Am - 11:00 PM"],
];
const menu = ["Special Items", "Fresh Breakfast", "Lunch Menu", "Dinner Items", "Fresh Food Zone", "We Ordered Food"];

// Inline SVG brand icons (lucide-react no longer ships brand icons)
const social = [
  {
    label: "Facebook",
    d: "M9 8h-3v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.378 14.192 5 15.115 5H18V0h-3.808C10.596 0 9 1.583 9 4.615V8z",
  },
  {
    label: "Twitter",
    d: "M24 4.557a9.83 9.83 0 0 1-2.828.775 4.932 4.932 0 0 0 2.165-2.724 9.864 9.864 0 0 1-3.127 1.195 4.916 4.916 0 0 0-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 0 0-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 0 1-2.228-.616v.06a4.923 4.923 0 0 0 3.946 4.827 4.996 4.996 0 0 1-2.212.085 4.937 4.937 0 0 0 4.604 3.417A9.867 9.867 0 0 1 0 21.543a13.94 13.94 0 0 0 7.548 2.212c9.142 0 14.307-7.721 13.995-14.646A10.025 10.025 0 0 0 24 4.557z",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#282b2e] text-center text-[#9a9a9a]">
      <Image src="/images/footer-bg.jpg" alt="" fill sizes="100vw" className="object-cover opacity-10" />

      <div className="relative mx-auto max-w-[1200px] px-4 pb-8 pt-16">
        <div className="grid grid-cols-1 gap-10 min-[481px]:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1.3fr]">
          {/* Brand */}
          <div>
            <Image src="/images/logo-footer.png" alt="Restaura" width={170} height={90} className="mx-auto mb-4 h-auto w-[150px]" />
            <ul className="mt-5 space-y-3 text-[13px] leading-[1.7] lg:text-[16px]">
              <li className="flex justify-center gap-2">
                <MapPin size={10} className="mt-0.5 shrink-0" />
                51 Francis Street, Darlinghurst NSW 2010, United States
              </li>
              <li className="flex justify-center gap-2">
                <Phone size={10} className="mt-0.5 shrink-0" />
                +61 (0)2 9 541 368
              </li>
              <li className="flex justify-center gap-2">
                <Mail size={10} className="mt-0.5 shrink-0" />
                office@educationalpha.com
              </li>
            </ul>
          </div>

          {/* Opening time */}
          <div>
            <h6 className="text-[18px] font-bold uppercase tracking-[0.12em] text-white lg:text-[22px]">Opening Time</h6>
            <ul className="mt-5 space-y-3 text-[13px] leading-[1.6] lg:text-[16px]">
              {hours.map(([d, t], i) => (
                <li key={i}>
                  {d}
                  <br />
                  <span style={{ color: GOLD }}>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* The menu */}
          <div>
            <h6 className="text-[18px] font-bold uppercase tracking-[0.12em] text-white lg:text-[22px]">The Menu</h6>
            <ul className="mt-5 space-y-2 text-[13px] lg:text-[16px]">
              {menu.map((m) => (
                <li key={m}>
                  <a href="#" className="transition hover:text-[#c9993a]">
                    {m}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h6 className="text-[18px] font-bold uppercase tracking-[0.12em] text-white lg:text-[22px]">Newsletter</h6>
            <p className="mt-5 text-[13px] leading-[1.7] lg:text-[16px]">Don&apos;t miss any updates all the astonishing offers we bring for you.</p>
            <input
              type="email"
              placeholder="Ex: thomsun@gmail.com"
              className="mx-auto mt-4 block h-[40px] w-full max-w-[300px] bg-white px-3 text-[13px] text-[#555] outline-none placeholder:text-[#b5b5b5] lg:text-[16px]"
            />
            <button
              className="mx-auto mt-3 block h-[48px] w-[150px] border text-[14px] font-bold uppercase tracking-[0.12em] transition hover:bg-[#c9993a] hover:text-white"
              style={{ borderColor: GOLD, color: GOLD }}
            >
              Subscribe
            </button>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 text-[12px] md:flex-row">
          <p>
            © 2017 Restaura Is powered by <span style={{ color: GOLD }}>Themearth</span>. The property of their owners
          </p>
          <div className="flex gap-4">
            {social.map((s) => (
              <a key={s.label} href="#" aria-label={s.label} className="transition hover:text-[#c9993a]">
                <svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor">
                  <path d={s.d} />
                </svg>
              </a>
            ))}
            <a href="#" aria-label="Instagram" className="transition hover:text-[#c9993a]">
              <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.2">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
