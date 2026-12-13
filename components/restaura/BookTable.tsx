"use client";

import { useState } from "react";
import { CalendarDays } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { GOLD } from "../../fonts";

const field =
  "h-[40px] w-full border border-[#e3e3e3] bg-white px-4 text-[14px] text-[#555] outline-none transition placeholder:text-[#b5b5b5] focus:border-[#c9993a]";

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
      <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 hidden h-[300px] w-full bg-right-top bg-no-repeat md:block" style={{ backgroundImage: "url('/images/reservation-top.png')" }} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden bg-left-bottom bg-no-repeat md:block" style={{ backgroundImage: "url('/images/reservation-bottom.png')" }} />
      <div className="relative mx-auto max-w-[1200px] px-[15px] py-6">
        <SectionHeading title="Book A Table" subtitle="Some Trendy And Popular Courses Offerd" />

        <p className="mt-12 text-center text-[14px] uppercase tracking-[0.05em] text-[#555]">
          Monday - Friday: <b>08AM - 12PM</b> &nbsp;&nbsp; Saturday - Sunday: <b>10AM - 11PM</b>
        </p>

        <form onSubmit={onSubmit} className="mt-6">
          <div className="grid grid-cols-1 gap-x-1 gap-y-3 min-[768px]:grid-cols-2">
            <input className={field} name="name" placeholder="Enter Your Name" value={form.name} onChange={onChange} />
            <input className={field} type="email" name="email" placeholder="Email Address" value={form.email} onChange={onChange} />
            <input className={field} name="phone" placeholder="Telephone Number" value={form.phone} onChange={onChange} />
            <select className={field} name="guests" value={form.guests} onChange={onChange}>
              <option value="">Number of Guests</option>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
              <option value="more">More than 10</option>
            </select>
            <div className="flex">
              <input className={field} name="date" placeholder="Date (format: mm-dd-yyyy)" value={form.date} onChange={onChange} />
              <span className="flex w-[40px] shrink-0 items-center justify-center border border-l-0 border-[#e3e3e3] bg-[#f4f4f4] text-[#777]">
                <CalendarDays size={12} />
              </span>
            </div>
            <select className={field} name="time" value={form.time} onChange={onChange}>
              <option value="">Time</option>
              {["Breakfast", "Lunch", "Dinner"].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>

          <div className="mt-10 flex justify-center">
            <button
              type="submit"
              className="h-[40px] w-[180px] border text-[12px] font-bold uppercase tracking-[0.15em] transition hover:bg-[#c9993a] hover:text-white md:h-[52px] md:w-[200px] md:text-[14px]"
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
