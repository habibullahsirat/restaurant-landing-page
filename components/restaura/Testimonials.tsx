import Image from "next/image";
import { Star } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { fHead, GOLD } from "../../fonts";

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-white py-16 lg:pb-[100px] lg:pt-[90px]">
      <Image src="/images/testimonial-bg.jpg" alt="" fill sizes="100vw" className="object-cover opacity-10" />

      <div className="relative mx-auto max-w-[900px] px-6 text-center">
        <SectionHeading title="What Clients Say" subtitle="Latest News Updates You Dont Miss Out!" />

        <p className={`${fHead} mt-16 text-[12px] italic`} style={{ color: GOLD }}>
          This is the best Restaurant in the world
        </p>
        <p className="mx-auto mt-3 max-w-[720px] text-[12px] leading-[2] text-[#444]">
          Proin sodales dapibus magna, et porta leo convallis sed. Duis tincidunt libero ut neque mollis dignissim.
          Nullam ultricies sit amet quam non iaculis. Curabitur convallis nulla non nibh aliquet rhoncus. Donec at
          tempus felis.
        </p>

        <div className="relative mx-auto mt-8 h-[90px] w-[90px] overflow-hidden rounded-full border-4 border-white shadow">
          <Image src="/images/avatar.jpg" alt="Jonathon Doe" fill sizes="90px" className="object-cover" />
        </div>
        <h5 className="mt-3 text-[9px] font-bold uppercase tracking-wide text-[#222]">Jonathon Doe</h5>
        <div className="mt-2 flex justify-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={10} fill={GOLD} stroke={GOLD} />
          ))}
        </div>
        <div className="mt-4 flex justify-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#c9993a]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#d0d0d0]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#d0d0d0]" />
        </div>
      </div>
    </section>
  );
}
