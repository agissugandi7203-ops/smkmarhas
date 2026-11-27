import type { Metadata } from "next";
import SubpageHeroBanner from "@/components/SubpageHeroBanner";

export const metadata: Metadata = {
  title: "Guru & Staf",
  description:
    "Daftar guru produktif, pimpinan, dan tenaga kependidikan SMK Marhas Margahayu.",
};

type StaffMember = {
  name: string;
  role: string;
  unit: string;
  photo?: string;
  initials: string;
};

const STAFF_MEMBERS: StaffMember[] = [
  {
    name: "Hj. Siti Maryam, S.H., M.M.",
    role: "Kepala Sekolah",
    unit: "Pimpinan Sekolah",
    photo: "/images/kepsek-cutout.webp",
    initials: "SM",
  },
  {
    name: "Ahmad Fauzi, S.Pd., M.Pd.",
    role: "Wakasek Kurikulum",
    unit: "Manajemen Akademik",
    initials: "AF",
  },
  {
    name: "Rizki Ramadhan, S.Kom.",
    role: "Ketua Program Keahlian PPLG",
    unit: "Program Keahlian PPLG",
    initials: "RR",
  },
  {
    name: "Dedi Kurniawan, S.T.",
    role: "Ketua Program Teknik Mesin Plus Otomotif",
    unit: "Program Keahlian TMO",
    initials: "DK",
  },
  {
    name: "Nadia Putri, M.Kom.",
    role: "Guru Produktif Rekayasa Perangkat Lunak",
    unit: "Program Keahlian PPLG",
    initials: "NP",
  },
  {
    name: "Hendra Wijaya, S.T.",
    role: "Instruktur Workshop CNC & Otomotif",
    unit: "Program Keahlian TMO",
    initials: "HW",
  },
  {
    name: "Siti Nurhaliza, S.Psi.",
    role: "Koordinator BKK & Bimbingan Konseling",
    unit: "Bursa Kerja Khusus",
    initials: "SN",
  },
  {
    name: "Budi Santoso, S.E.",
    role: "Kepala Tata Usaha & Layanan Administrasi",
    unit: "Tenaga Kependidikan",
    initials: "BS",
  },
];

export default function GuruStafPage() {
  return (
    <div className="min-h-screen bg-white text-[#0b2340]">
      <SubpageHeroBanner
        badge="Tenaga Pendidik"
        title="Guru & Staf Profesional SMK Marhas"
        subtitle="Didukung pendidik berpengalaman, praktisi industri tersertifikasi, serta staf layanan pendidikan yang berdedikasi."
        image="/images/hero-marhas-bg.webp"
        imageAlt="Kampus SMK Marhas Margahayu"
        metaTitle="Pendidik & Tenaga Kependidikan"
        metaSub="PPLG • Teknik Mesin • Manajemen"
        ctaLabel="Hubungi Sekolah"
        ctaHref="/kontak"
      />

      <main className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16">
        <div className="border-b border-slate-100 pb-5">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#0b2340] sm:text-3xl">
            Profil Guru &amp; Staf
          </h2>
          <p className="mt-1.5 text-sm text-slate-500">
            Mengenal jajaran pimpinan, ketua program keahlian, guru produktif,
            dan tenaga kependidikan SMK Marhas Margahayu.
          </p>
        </div>

        <div className="mt-8 flex touch-pan-x snap-x snap-mandatory gap-4 overflow-x-auto pb-4 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {STAFF_MEMBERS.map((person) => (
            <article
              key={person.name}
              className="w-[78vw] max-w-[300px] shrink-0 snap-center overflow-hidden rounded-[22px] border border-slate-200/80 bg-white shadow-[0_6px_22px_rgba(11,35,64,0.04)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(11,35,64,0.08)] sm:w-[44vw] sm:max-w-[320px] lg:w-auto lg:max-w-none"
            >
              <div className="relative flex aspect-[4/4.3] w-full items-end justify-center overflow-hidden bg-gradient-to-b from-sky-50 via-[#eef5fc] to-slate-100">
                {person.photo ? (
                  <img
                    src={person.photo}
                    alt={person.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain object-bottom px-4 pt-4"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#eef4fc] to-slate-100">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#007cc3]/15 font-display text-2xl font-bold text-[#007cc3]">
                      {person.initials}
                    </div>
                  </div>
                )}
              </div>

              <div className="p-5">
                <span className="inline-flex rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#007cc3]">
                  {person.unit}
                </span>
                <h3 className="mt-2.5 text-base font-bold leading-snug text-[#0b2340]">
                  {person.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  {person.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
