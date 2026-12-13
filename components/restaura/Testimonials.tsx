import Image from "next/image";
import { Star } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { fHead, GOLD } from "../../fonts";

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-white bg-cover bg-center py-16 lg:pb-[100px] lg:pt-[90px]" style={{ backgroundImage: "linear-gradient(#ffffffed,#ffffffed),url('/images/testi-bg.jpg')" }}>

      <div className="relative mx-auto max-w-[900px] px-[15px] text-center">
        <SectionHeading title="What Clients Say" subtitle="Latest News Updates You Dont Miss Out!" />

        <p className={`${fHead} mt-16 text-[20px] italic`} style={{ color: GOLD }}>
          This is the best Restaurant in the world
        </p>
        <p className="mx-auto mt-3 max-w-[900px] text-[16px] leading-[1.8] text-[#444]">
          Proin sodales dapibus magna, et porta leo convallis sed. Duis tincidunt libero ut neque mollis dignissim.
          Nullam ultricies sit amet quam non iaculis. Curabitur convallis nulla non nibh aliquet rhoncus. Donec at
          tempus felis.
        </p>

        <div className="relative mx-auto mt-8 h-[90px] w-[90px] overflow-hidden rounded-full border-4 border-white shadow">
          <Image src="/images/testimonials/author1.jpg" alt="Jonathon Doe" fill sizes="90px" className="object-cover" />
        </div>
        <h5 className="mt-3 text-[16px] font-bold uppercase tracking-wide text-[#222]">Jonathon Doe</h5>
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
