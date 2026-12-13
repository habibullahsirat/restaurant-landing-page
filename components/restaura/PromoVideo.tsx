"use client";

import { useState } from "react";
import { Play, X } from "lucide-react";
import { fHead, GOLD } from "../../fonts";

export default function PromoVideo() {
  const [open, setOpen] = useState(false);
  return (
    <section
      className="bg-cover bg-center py-16 text-center lg:py-[80px]"
      style={{ backgroundImage: "linear-gradient(#282b2ecc,#282b2ecc),url('/images/video-bg.jpg')" }}
    >
      <h3 className={`${fHead} text-[22px] lg:text-[26px]`} style={{ color: GOLD }}>
        Watch Our Promo video!
      </h3>
      <p className={`${fHead} mt-1 text-[22px] text-white lg:text-[26px]`}>How to make an online order</p>
      <button
        aria-label="Play promo video"
        onClick={() => setOpen(true)}
        className="mx-auto mt-6 flex h-[60px] w-[60px] items-center justify-center rounded-full bg-white text-[#222] transition hover:scale-105"
      >
        <Play size={16} fill="#222" />
      </button>
      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4" role="dialog" aria-modal="true" aria-label="Restaurant promo video">
          <button onClick={() => setOpen(false)} aria-label="Close video" className="absolute right-6 top-6 text-white"><X size={28} /></button>
          <iframe className="aspect-video w-full max-w-4xl" src="https://www.youtube.com/embed/gApAi3B0iUY?autoplay=1" title="How to make an online order" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        </div>
      )}
    </section>
  );
}
