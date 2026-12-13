import { fHead, GOLD } from "../../fonts";

const posts = [
  { month: "AUG", day: "17", title: "Brace for the oil, food and financial Crash of 2018" },
  { month: "NOV", day: "12", title: "Why the Next President Will Need a National Food Policy" },
];

export default function Blog() {
  return (
    <section className="bg-[#f4f4f4] pb-14 pt-14 lg:pt-[70px]">
      <div className="mx-auto grid max-w-[900px] grid-cols-1 gap-12 px-6 md:grid-cols-2 md:gap-16">
        {posts.map((p) => (
          <article key={p.title} className="flex gap-4">
            <div className="shrink-0 text-center">
              <div className="text-[8px] text-[#999]">{p.month}</div>
              <div className={`${fHead} text-[44px] font-bold leading-none`} style={{ color: GOLD }}>
                {p.day}
              </div>
            </div>
            <div>
              <h3 className={`${fHead} text-[15px] font-bold leading-snug text-[#222]`}>{p.title}</h3>
              <p className="mt-3 text-[9px] leading-[1.9] text-[#999]">
                Yet the full, striking import of the report, concerning the world&apos;s permanent entry into a new age
                of global decline, was never really explained. The report didn&apos;t just...
              </p>
              <a
                href="#"
                className="mt-4 inline-block border border-[#ccc] bg-white px-4 py-1.5 text-[8px] font-bold uppercase tracking-[0.12em] text-[#222] transition hover:border-[#c9993a] hover:text-[#c9993a]"
              >
                Read More
              </a>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-10 flex justify-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-[#c9993a]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#d0d0d0]" />
      </div>
    </section>
  );
}
