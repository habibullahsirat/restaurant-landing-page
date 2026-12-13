"use client";

import { useState } from "react";
import { fHead, GOLD } from "../../fonts";

const posts = [
  { month: "Aug", day: "17", title: "Brace for the oil, food and financial Crash of 2018" },
  { month: "Nov", day: "12", title: "Why the Next President Will Need a National Food Policy" },
  { month: "Dec", day: "14", title: "The Beginners Guide to Composition in Food Photography" },
  { month: "Oct", day: "02", title: "Why our food is the single biggest election issue not on the table" },
];

const excerpt = "Yet the full, striking import of the report, concerning the world’s permanent entry into a new age of global decline, was never really explained. The report didn’t just ...";

export default function Blog() {
  const [page, setPage] = useState(0);
  return (
    <section id="news" className="bg-[#f1f1f1] py-16 lg:py-[100px]">
      <div className="mx-auto grid max-w-[1170px] grid-cols-1 gap-12 px-[15px] min-[768px]:grid-cols-2 md:gap-8">
        {posts.slice(page * 2, page * 2 + 2).map((post) => (
          <article key={post.title} className="flex gap-5 px-2">
            <div className="mt-1 shrink-0 text-center text-[16px] uppercase leading-6 text-[#282b2e]/70">
              {post.month}
              <div className={`${fHead} text-[40px] leading-[1.15]`} style={{ color: GOLD }}>{post.day}</div>
            </div>
            <div>
              <h3 className={`${fHead} text-[17px] font-bold leading-[1.25] text-[#282b2e] md:text-[20px] min-[992px]:text-[26px]`}>{post.title}</h3>
              <p className="mt-4 text-[13px] leading-[1.8] text-[#505355] md:text-[16px]">{excerpt}</p>
              <a href="#news" className="mt-5 inline-block border border-[#b98d36] px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#b98d36] transition hover:bg-[#b98d36] hover:text-white">Read More</a>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-10 flex justify-center gap-2">
        {[0, 1].map((n) => (
          <button key={n} aria-label={`News page ${n + 1}`} onClick={() => setPage(n)} className={`h-2 w-2 rounded-full ${n === page ? "bg-[#b98d36]" : "bg-[#d0d0d0]"}`} />
        ))}
      </div>
    </section>
  );
}
