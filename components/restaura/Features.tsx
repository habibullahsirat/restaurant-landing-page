import { BadgeCheck, ChefHat, UtensilsCrossed } from "lucide-react";

const features = [
  { title: "Delicious Food", icon: ChefHat },
  { title: "Professional Service", icon: BadgeCheck },
  { title: "Excellent Menu", icon: UtensilsCrossed },
];

export default function Features() {
  return (
    <section className="bg-white py-20 lg:py-[110px]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-14 px-6 text-center md:grid-cols-3 md:gap-0">
        {features.map((f) => (
          <div key={f.title} className="flex flex-col items-center">
            <div className="flex h-[60px] w-[60px] items-center justify-center text-[#c9993a]">
              <f.icon size={42} strokeWidth={1.5} aria-hidden="true" />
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
