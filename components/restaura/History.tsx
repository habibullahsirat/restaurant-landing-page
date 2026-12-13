import { fHead } from "../../fonts";

export default function History() {
  return (
    <section id="about" className="relative min-h-[560px] overflow-hidden bg-cover bg-top bg-no-repeat lg:min-h-[720px]" style={{ backgroundImage: "url('/images/about-bg.jpg')" }}>
      <div className="relative z-10 flex h-full items-center px-4 py-16 md:px-10 lg:py-[150px] lg:pl-[7%]">
        <div className="max-w-[560px] text-center">
          <h2 className={`${fHead} text-[34px] font-bold text-[#222] md:text-[36px] min-[992px]:text-[42px]`}>Restaurant History</h2>

          <p className="relative mx-auto mt-14 max-w-[480px] text-[16px] leading-[1.9] text-[#444]">
            <span className={`${fHead} absolute -left-8 -top-2 text-[40px] leading-none text-[#c9993a]/50`}>“</span>
            Accumsan quis, vulputate sit amet sapien. Curabitur euismod vulputate nulla, non fringilla neque condimentum
            placerat.Integer egestas ullamcorper purus.
            <span className={`${fHead} absolute -right-8 bottom-0 text-[40px] leading-none text-[#c9993a]/50`}>”</span>
          </p>

          <p className="mx-auto mt-8 max-w-[520px] text-[16px] leading-[1.7] text-[#777]">
            Pellentesque habitant morbi tristique senectus netus at malesuada fames turpis egestas. Vestibulum tortor
            quam, feugiat vitae, ultricies eget, tempor sit amet, ante. Donec eu libero sit amet quam egestas semper.
            Aenean ultricies mi vitae est. Mauris placerat eleifend leo. Donec eu libero sit amet quam egestas semper.
            Aenean ultricies mi vitae est mauris tristique senectus et netus et malesuada leo.
          </p>

          <a
            href="#"
            className="mt-9 inline-block border border-[#ccc] bg-white px-7 py-2.5 text-[14px] font-bold uppercase tracking-[0.15em] text-[#222] transition hover:border-[#c9993a] hover:text-[#c9993a]"
          >
            Read More
          </a>
        </div>
      </div>
    </section>
  );
}
