import Image from "next/image";
import { fHead, GOLD } from "../../fonts";

export default function Hero() {
  return (
    <section>
      <div className="relative h-[360px] w-full overflow-hidden min-[481px]:h-[420px] md:h-[540px] min-[992px]:h-[820px]">
        <Image
          src="/images/banner.jpg"
          alt="Delicious foods"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="relative z-10 flex h-full flex-col justify-center px-4 min-[992px]:pl-[calc(20%-30px)]">
          <h1 className={`${fHead} text-[24px] font-black leading-[1.1] min-[481px]:text-[35px] md:text-[36px] min-[992px]:text-[68px]`}>
            <span style={{ color: GOLD }}>Delicious Foods</span>
            <br />
            <span className="text-white">Specialty Of Foods</span>
          </h1>
          <p className="mt-4 max-w-[620px] text-[13px] leading-[1.8] text-white/90 min-[992px]:mt-6 min-[992px]:text-[16px]">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Animi dolor dolorem laudantium officia voluptas.
            Aspernatur cupiditate ducimus eligendi reprehenderit!
          </p>
          <a
            href="#book"
            className="mt-6 inline-flex h-[44px] w-[190px] items-center justify-center border text-[12px] font-bold uppercase tracking-[0.15em] transition hover:bg-[#c9993a] hover:text-white min-[992px]:mt-9 min-[992px]:h-[65px] min-[992px]:w-[215px]"
            style={{ borderColor: GOLD, color: GOLD }}
          >
            Reservation
          </a>
        </div>
      </div>
    </section>
  );
}
