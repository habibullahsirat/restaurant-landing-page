"use client";

import { useState } from "react";
import Image from "next/image";
import { CalendarDays } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { GOLD } from "../../fonts";

const field =
  "h-[48px] w-full border border-[#e3e3e3] bg-white px-4 text-[10px] text-[#555] outline-none transition placeholder:text-[#b5b5b5] focus:border-[#c9993a]";

type Form = { name: string; email: string; phone: string; guests: string; date: string; time: string };

export default function BookTable() {
  const [form, setForm] = useState<Form>({ name: "", email: "", phone: "", guests: "", date: "", time: "" });

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Reservation:", form);
  };

  return (
    <section id="book" className="relative overflow-hidden bg-white py-16 lg:py-[110px]">
      {/* Illustration (top right) */}
      <div className="pointer-events-none absolute right-0 top-0 hidden h-[250px] w-[420px] md:block lg:w-[500px]">
        <Image src="/images/book-illustration.png" alt="" fill sizes="500px" className="object-contain object-right-top" />
      </div>

      <div className="relative mx-auto max-w-[850px] px-6">
        <SectionHeading title="Book A Table" subtitle="Some Trendy And Popular Courses Offerd" />

        <p className="mt-12 text-center text-[9px] uppercase tracking-[0.05em] text-[#555]">
          Monday - Friday: <b>08AM - 12PM</b> &nbsp;&nbsp; Saturday - Sunday: <b>10AM - 11PM</b>
        </p>

        <form onSubmit={onSubmit} className="mt-6">
          <div className="grid grid-cols-1 gap-x-1 gap-y-3 sm:grid-cols-2">
            <input className={field} name="name" placeholder="Enter Your Name" value={form.name} onChange={onChange} />
            <input className={field} type="email" name="email" placeholder="Email Address" value={form.email} onChange={onChange} />
            <input className={field} name="phone" placeholder="Telephone Number" value={form.phone} onChange={onChange} />
            <select className={field} name="guests" value={form.guests} onChange={onChange}>
              <option value="">Number of Guests</option>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
            <div className="flex">
              <input className={field} name="date" placeholder="Date (format: mm-dd-yyyy)" value={form.date} onChange={onChange} />
              <span className="flex w-[40px] shrink-0 items-center justify-center border border-l-0 border-[#e3e3e3] bg-[#f4f4f4] text-[#777]">
                <CalendarDays size={12} />
              </span>
            </div>
            <select className={field} name="time" value={form.time} onChange={onChange}>
              <option value="">Time</option>
              {["10:00 AM", "12:00 PM", "02:00 PM", "06:00 PM", "08:00 PM"].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>

          <div className="mt-10 flex justify-center">
            <button
              type="submit"
              className="h-[50px] w-[200px] border text-[10px] font-bold uppercase tracking-[0.15em] transition hover:bg-[#c9993a] hover:text-white"
              style={{ borderColor: GOLD, color: GOLD }}
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
