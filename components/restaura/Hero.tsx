import Image from "next/image";
import { fHead, GOLD } from "../../fonts";

export default function Hero() {
  return (
    <section className="px-3 pt-3 sm:px-[30px] sm:pt-[30px]">
      <div className="relative h-[520px] w-full overflow-hidden sm:h-[640px] lg:h-[840px]">
        <Image
          src="/images/hero.jpg"
          alt="Spicy specialty foods"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/45" />

        <div className="relative z-10 flex h-full flex-col justify-center px-6 pt-24 sm:px-16 lg:pl-[calc(20%-30px)] lg:pt-16">
          <h1 className={`${fHead} text-[40px] font-bold leading-[1.1] sm:text-[52px] lg:text-[60px]`}>
            <span style={{ color: GOLD }}>Hot And Spicy</span>
            <span className="ml-1 inline-block h-[0.9em] w-px translate-y-[0.1em] bg-white/80" />
            <br />
            <span className="text-white">Specialty Of Foods</span>
          </h1>
          <p className="mt-6 max-w-[620px] text-[12px] leading-[1.9] text-white/90 sm:text-[13px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Animi dolor dolorem, laudantium officia voluptas.
            Aspernatur cupiditate ducimus aliquids reprehenderit.
          </p>
          <a
            href="#book"
            className="mt-9 inline-flex h-[56px] w-[200px] items-center justify-center border text-[11px] font-bold uppercase tracking-[0.15em] transition hover:bg-[#c9993a] hover:text-white lg:h-[65px] lg:w-[215px]"
            style={{ borderColor: GOLD, color: GOLD }}
          >
            Reservation
          </a>
        </div>
      </div>
    </section>
  );
}
