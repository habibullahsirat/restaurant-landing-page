import Image from "next/image";

const features = [
  { title: "Delicious Food", icon: "/images/icon-food.png" },
  { title: "Professional Service", icon: "/images/icon-service.png" },
  { title: "Excellent Menu", icon: "/images/icon-menu.png" },
];

export default function Features() {
  return (
    <section className="bg-white py-20 lg:py-[110px]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-14 px-6 text-center md:grid-cols-3 md:gap-0">
        {features.map((f) => (
          <div key={f.title} className="flex flex-col items-center">
            <div className="relative h-[60px] w-[60px]">
              <Image src={f.icon} alt={f.title} fill sizes="60px" className="object-contain" />
            </div>
            <h4 className="mt-5 text-[11px] font-bold uppercase tracking-[0.05em] text-[#222]">{f.title}</h4>
            <p className="mt-2 max-w-[190px] text-[10px] leading-[1.8] text-[#999]">
              Beetroot water spinach okra water chestnut ricebean pea.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
