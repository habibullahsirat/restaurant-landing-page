import Image from "next/image";
import { fHead, GOLD } from "../../fonts";

export default function Hero() {
  return (
    <section>
      <div className="relative h-[520px] w-full overflow-hidden sm:h-[640px] lg:h-[820px]">
        <Image
          src="/images/banner.jpg"
          alt="Delicious foods"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="relative z-10 flex h-full flex-col justify-center px-6 pt-24 sm:px-16 lg:pl-[calc(20%-30px)] lg:pt-16">
          <h1 className={`${fHead} text-[40px] font-black leading-[1.1] sm:text-[52px] lg:text-[68px]`}>
            <span style={{ color: GOLD }}>Delicious Foods</span>
            <br />
            <span className="text-white">Specialty Of Foods</span>
          </h1>
          <p className="mt-6 max-w-[620px] text-[12px] leading-[1.9] text-white/90 sm:text-[13px]">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Animi dolor dolorem laudantium officia voluptas.
            Aspernatur cupiditate ducimus eligendi reprehenderit!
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
