import Image from "next/image";
import { fHead } from "../../fonts";

export default function History() {
  return (
    <section className="relative min-h-[560px] overflow-hidden bg-[#f4f4f4] lg:h-[650px]">
      {/* Spice image (right) */}
      <div className="absolute inset-y-0 right-3 hidden w-[58%] sm:right-[30px] md:block lg:w-[52%]">
        <Image src="/images/history.jpg" alt="Spices" fill sizes="52vw" className="object-cover object-left" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#f4f4f4] via-[#f4f4f4]/70 to-transparent" />
      </div>

      <div className="relative z-10 flex h-full items-center px-6 py-20 sm:px-16 lg:pl-[10%]">
        <div className="max-w-[560px] text-center">
          <h2 className={`${fHead} text-[30px] font-bold text-[#222] lg:text-[38px]`}>Restaurant History</h2>

          <p className="relative mx-auto mt-14 max-w-[480px] text-[12px] leading-[1.9] text-[#444]">
            <span className={`${fHead} absolute -left-8 -top-2 text-[40px] leading-none text-[#c9993a]/50`}>“</span>
            Aeenasan quis, vulputate sit amet sapien. Curabitur euismod vulputate nulla, non fringilla neque condimentum
            placerat.Integer egestas ullamcorper purus.
            <span className={`${fHead} absolute -right-8 bottom-0 text-[40px] leading-none text-[#c9993a]/50`}>”</span>
          </p>

          <p className="mx-auto mt-8 max-w-[520px] text-[11px] leading-[2] text-[#777]">
            Pellentesque habitant morbi tristique senectus netus at malesuada fames turpis egestas. Vestibulum tortor
            quam, feugiat vitae, ultricies eget, tempor sit amet, ante. Donec eu libero sit amet quam egestas semper.
            Aenean ultricies mi vitae est. Mauris placerat eleifend leo. Donec eu libero sit amet quam egestas semper.
            Aenean ultricies mi vitae est mauris tristique senectus et netus et malesuada leo.
          </p>

          <a
            href="#"
            className="mt-9 inline-block border border-[#ccc] bg-white px-7 py-2.5 text-[9px] font-bold uppercase tracking-[0.15em] text-[#222] transition hover:border-[#c9993a] hover:text-[#c9993a]"
          >
            Read More
          </a>
        </div>
      </div>
    </section>
  );
}
