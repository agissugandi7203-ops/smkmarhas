import type { Metadata } from "next";
import SubpageHeroBanner from "@/components/SubpageHeroBanner";

export const metadata: Metadata = {
  title: "Ekstrakurikuler",
  description:
    "Kegiatan ekstrakurikuler, organisasi, dan pengembangan minat bakat siswa SMK Marhas Margahayu.",
};

type EkskulItem = {
  title: string;
  category: string;
  schedule: string;
  desc: string;
  image: string;
};

const EKSKUL_LIST: EkskulItem[] = [
  {
    title: "Marhas Coding & Game Dev Club",
    category: "Teknologi & Sains",
    schedule: "Setiap Selasa & Kamis",
    desc: "Wadah siswa mengasah pemrograman web, UI/UX, serta persiapan Lomba Kompetensi Siswa (LKS).",
    image: "/images/fasilitas-coding.webp",
  },
  {
    title: "Otomotif & Safety Riding",
    category: "Teknik & Otomotif",
    schedule: "Setiap Rabu",
    desc: "Pelatihan modifikasi ringan, penyetelan mesin kendaraan, dan edukasi berkendara aman bersama mitra otomotif.",
    image: "/images/tmo-hero-bg.webp",
  },
  {
    title: "Pramuka SMK Marhas",
    category: "Kepanduan & Karakter",
    schedule: "Setiap Jumat",
    desc: "Membangun jiwa kepemimpinan, kedisiplinan, kerja sama tim, dan kemandirian di alam terbuka.",
    image: "/images/fasilitas-kampus.webp",
  },
  {
    title: "Paskibra Satria Marhas",
    category: "Baris-Berbaris",
    schedule: "Setiap Senin & Kamis",
    desc: "Pembinaan baris-berbaris, formasi pengibaran bendera, dan kesiapan kompetisi PBB antar sekolah.",
    image: "/images/hero-marhas-bg.webp",
  },
  {
    title: "Futsal & Olahraga Prestasi",
    category: "Olahraga",
    schedule: "Setiap Selasa & Sabtu",
    desc: "Latihan fisik, strategi permainan tim, serta persiapan turnamen pelajar se-Bandung Raya.",
    image: "/images/bg-mesin.webp",
  },
  {
    title: "Rohis & Seni Hadroh",
    category: "Keagamaan & Seni",
    schedule: "Setiap Jumat",
    desc: "Penguatan karakter religius siswa melalui kajian rutin, tadarus, dan seni musik Islami.",
    image: "/images/bg-pplg.webp",
  },
];

export default function EkstrakurikulerPage() {
  return (
    <div className="min-h-screen bg-white text-[#0b2340]">
      <SubpageHeroBanner
        badge="Minat & Bakat Siswa"
        title="Ekstrakurikuler & Pengembangan Karakter"
        subtitle="Beragam kegiatan organisasi, teknologi, olahraga, dan seni untuk mengasah potensi siswa di luar jam pelajaran."
        image="/images/fasilitas-kampus.webp"
        imageAlt="Kegiatan ekstrakurikuler SMK Marhas Margahayu"
        metaTitle="6+ Pilihan Ekstrakurikuler"
        metaSub="Aktif Sepanjang Tahun Ajaran"
        ctaLabel="Gabung Bersama Kami"
        ctaHref="/kontak"
      />

      <main className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16">
        <div className="border-b border-slate-100 pb-5">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#0b2340] sm:text-3xl">
            Daftar Ekstrakurikuler
          </h2>
          <p className="mt-1.5 text-sm text-slate-500">
            Menyalurkan minat, bakat, dan prestasi siswa SMK Marhas Margahayu.
          </p>
        </div>

        <div className="mt-8 flex touch-pan-x snap-x snap-mandatory gap-4 overflow-x-auto pb-4 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {EKSKUL_LIST.map((item) => (
            <article
              key={item.title}
              className="w-[82vw] max-w-[340px] shrink-0 snap-center overflow-hidden rounded-[22px] border border-slate-200/80 bg-white shadow-[0_6px_22px_rgba(11,35,64,0.04)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(11,35,64,0.08)] sm:w-[46vw] sm:max-w-[360px] lg:w-auto lg:max-w-none"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-3 left-3 rounded-full bg-black/50 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                  {item.category}
                </span>
              </div>

              <div className="p-5">
                <p className="text-[11px] font-semibold text-[#007cc3]">
                  {item.schedule}
                </p>
                <h3 className="mt-1.5 text-lg font-bold text-[#0b2340]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-500 sm:text-sm">
                  {item.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
