"use client";

import { FormEvent, useState } from "react";
import Navbar from "@/components/Navbar";

export default function ContactPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !email.trim() || !message.trim() || !agreed) {
      return;
    }
    setSubmitted(true);
    setFirstName("");
    setLastName("");
    setEmail("");
    setMessage("");
    setAgreed(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dce9fe] via-[#cfe0fc] to-[#bed5fb] text-[#0f172a]">
      <Navbar variant="light" />

      <main className="mx-auto max-w-[1160px] px-5 pt-28 pb-16 sm:px-8 sm:pt-32 lg:pt-36 lg:pb-24">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left Card: Contact Form (matches screenshot 1) */}
          <div className="flex flex-col justify-between rounded-[28px] bg-white p-7 shadow-[0_24px_60px_rgba(15,45,95,0.08)] sm:p-10 lg:col-span-6">
            <div>
              <p className="text-xs font-semibold tracking-wide text-orange-500 sm:text-[13px]">
                Hubungi Kami
              </p>
              <h1 className="font-display mt-2 text-3xl font-bold leading-[1.15] tracking-tight text-[#0f172a] sm:text-4xl lg:text-[2.55rem]">
                Mari Berdiskusi, Hubungi Kami
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-slate-500">
                Punya pertanyaan seputar SPMB 2027, program keahlian, atau kerja
                sama industri? Kirim pesan Anda dan tim kami akan membalas dalam
                1x24 jam.
              </p>

              <div className="my-6 h-px w-full bg-slate-100" />

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="first-name"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Nama Depan
                    </label>
                    <input
                      id="first-name"
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Nama depan"
                      className="mt-1.5 w-full rounded-xl bg-slate-50 px-4 py-3 text-sm text-[#0f172a] placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-[#0057d9]/25 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="last-name"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Nama Belakang
                    </label>
                    <input
                      id="last-name"
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Nama belakang"
                      className="mt-1.5 w-full rounded-xl bg-slate-50 px-4 py-3 text-sm text-[#0f172a] placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-[#0057d9]/25 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Alamat Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="mt-1.5 w-full rounded-xl bg-slate-50 px-4 py-3 text-sm text-[#0f172a] placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-[#0057d9]/25 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Pesan
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tuliskan pertanyaan atau pesan Anda di sini..."
                    className="mt-1.5 w-full resize-none rounded-xl bg-slate-50 px-4 py-3 text-sm text-[#0f172a] placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-[#0057d9]/25 focus:outline-none"
                  />
                </div>

                <label className="flex cursor-pointer items-center gap-2.5 pt-1 text-xs text-slate-500">
                  <input
                    type="checkbox"
                    required
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-[#0057d9] focus:ring-[#0057d9]"
                  />
                  <span>
                    Saya menyetujui{" "}
                    <span className="underline">kebijakan privasi</span> SMK
                    Marhas Margahayu
                  </span>
                </label>

                {submitted && (
                  <div className="rounded-xl bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-700">
                    Terima kasih! Pesan Anda telah kami terima dan akan segera
                    ditindaklanjuti oleh tim SMK Marhas Margahayu.
                  </div>
                )}

                <button
                  type="submit"
                  className="mt-2 w-full cursor-pointer rounded-xl bg-[#0057d9] py-3.5 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(0,87,217,0.28)] transition hover:bg-[#0046b3] active:scale-[0.99]"
                >
                  Kirim Pesan
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: Portrait Card with Concentric Rings + 3 Info Rows */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            {/* Top Right: Students Cutout on Concentric Blue Circle Rings */}
            <div className="relative flex min-h-[320px] flex-1 items-end justify-center overflow-hidden rounded-[28px] bg-[#d3e4ff] px-4 pt-6 shadow-[0_24px_60px_rgba(15,45,95,0.08)] sm:min-h-[360px]">
              {/* Concentric rings matching reference screenshot */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[22px] border-[#b7d1fb]/65"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[22px] border-[#b7d1fb]/50"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[22px] border-[#b7d1fb]/35"
              />

              <img
                src="/images/contact-students.webp"
                alt="Siswa-siswi SMK Marhas Margahayu"
                className="relative z-10 max-h-[340px] w-auto object-contain object-bottom drop-shadow-[0_12px_24px_rgba(15,45,95,0.18)] sm:max-h-[370px]"
              />
            </div>

            {/* Bottom Right: White Info Card (Email, Phone, Address) */}
            <div className="rounded-[28px] bg-white p-5 shadow-[0_24px_60px_rgba(15,45,95,0.08)] sm:p-6">
              <div className="space-y-3">
                {/* Email */}
                <a
                  href="mailto:info@smkmarhas.sch.id"
                  className="flex items-center gap-4 rounded-2xl bg-slate-50/90 p-3.5 transition hover:bg-sky-50/70"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100/90 text-[#0057d9]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.9}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                    >
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#0f172a]">Email</p>
                    <p className="truncate text-xs text-slate-500 sm:text-[13px]">
                      info@smkmarhas.sch.id
                    </p>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href="tel:0225410926"
                  className="flex items-center gap-4 rounded-2xl bg-slate-50/90 p-3.5 transition hover:bg-sky-50/70"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100/90 text-[#0057d9]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.9}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#0f172a]">Telepon</p>
                    <p className="text-xs text-slate-500 sm:text-[13px]">
                      (022) 5410926
                    </p>
                  </div>
                </a>

                {/* Address */}
                <div className="flex items-center gap-4 rounded-2xl bg-slate-50/90 p-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100/90 text-[#0057d9]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.9}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                    >
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#0f172a]">Alamat</p>
                    <p className="text-xs leading-relaxed text-slate-500 sm:text-[13px]">
                      Jl. Terusan Kopo No.385/299, Margahayu Sel., Kec.
                      Margahayu, Kab. Bandung, Jawa Barat 40226
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
