import { Play } from "lucide-react";
import { fHead, GOLD } from "../../fonts";

export default function PromoVideo() {
  return (
    <section className="bg-[#4a4b4d] py-16 text-center lg:py-[80px]">
      <h3 className={`${fHead} text-[22px] lg:text-[26px]`} style={{ color: GOLD }}>
        Watch Our Promo video!
      </h3>
      <p className={`${fHead} mt-1 text-[22px] text-white lg:text-[26px]`}>How to make an online order</p>
      <button
        aria-label="Play promo video"
        className="mx-auto mt-6 flex h-[60px] w-[60px] items-center justify-center rounded-full bg-white text-[#222] transition hover:scale-105"
      >
        <Play size={16} fill="#222" />
      </button>
    </section>
  );
}
