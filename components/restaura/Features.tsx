import Image from "next/image";

const features = [
  { title: "Delicious food", icon: "/images/about-icon2.png" },
  { title: "Professional Service", icon: "/images/about-icon4.png" },
  { title: "Excelient Menu", icon: "/images/about-icon6.png" },
];

export default function Features() {
  return (
    <section className="bg-white py-16 lg:py-[110px]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-6 px-4 text-center md:grid-cols-3 md:gap-0">
        {features.map((f) => (
          <div key={f.title} className="flex flex-col items-center">
            <div className="relative h-[60px] w-[60px]">
              <Image src={f.icon} alt="" fill sizes="60px" className="object-contain" />
            </div>
            <h4 className="mt-5 text-[16px] font-bold uppercase tracking-[0.05em] text-[#222] md:text-[20px]">{f.title}</h4>
            <p className="mt-2 max-w-[260px] text-[13px] leading-[1.8] text-[#999] md:text-[16px]">
              Beetroot water spinach okra water chestnut ricebean pea.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
