"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Navbar from "@/components/Navbar";

type NewsCategory =
  | "Semua"
  | "Prestasi"
  | "Teknologi & PPLG"
  | "Otomotif & Mesin"
  | "Kegiatan"
  | "Karier & BKK";

type SortOption = "newest" | "oldest" | "popular";

type NewsArticle = {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  category: Exclude<NewsCategory, "Semua">;
  date: string;
  isoDate: string;
  readTime: string;
  views: number;
  image: string;
  author: string;
  authorRole: string;
  authorInitials: string;
  featured?: boolean;
};

const CATEGORIES: NewsCategory[] = [
  "Semua",
  "Prestasi",
  "Teknologi & PPLG",
  "Otomotif & Mesin",
  "Kegiatan",
  "Karier & BKK",
];

const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: "juara-lks-jabar-2026",
    title:
      "Siswa PPLG SMK Marhas Margahayu Raih Medali Emas LKS Tingkat Provinsi Jawa Barat",
    excerpt:
      "Inovasi aplikasi web manajemen bengkel berbasis cloud membawa tim SMK Marhas Margahayu mengungguli puluhan sekolah kejuruan lainnya.",
    content: [
      "Tim Pengembangan Perangkat Lunak dan Gim (PPLG) SMK Marhas Margahayu kembali menorehkan prestasi membanggakan di ajang Lomba Kompetensi Siswa (LKS) SMK tingkat Provinsi Jawa Barat tahun 2026.",
      "Dalam kompetisi yang berlangsung selama tiga hari di Bandung, perwakilan siswa kelas XII PPLG sukses merancang dan mengimplementasikan sistem web terintegrasi dengan standar industri modern dalam batas waktu ketat.",
      "Dewan juri dari praktisi industri teknologi memberikan nilai tertinggi pada aspek arsitektur API, keamanan data, antarmuka pengguna yang responsif, serta ketepatan pengujian otomatis.",
      "Kepala SMK Marhas Margahayu menyampaikan apresiasi penuh kepada para pembimbing, guru produktif, dan mitra industri yang terus mendampingi pembinaan talenta digital sekolah.",
    ],
    category: "Prestasi",
    date: "24 Nov 2026",
    isoDate: "2026-11-24",
    readTime: "5 mnt baca",
    views: 1420,
    image: "/images/pplg-hero-bg.webp",
    author: "Humas SMK Marhas",
    authorRole: "Redaksi Utama",
    authorInitials: "HM",
    featured: true,
  },
  {
    id: "sinkronisasi-kurikulum-industri-otomotif",
    title:
      "Sinkronisasi Kurikulum Teknik Mesin Plus Otomotif Bersama Mitra Industri Nasional",
    excerpt:
      "Pembaruan modul praktik CNC dan diagnostik kendaraan modern memastikan lulusan siap langsung kerja sejak hari pertama.",
    content: [
      "SMK Marhas Margahayu resmi menuntaskan agenda sinkronisasi kurikulum tahun ajaran 2026/2027 bersama mitra industri manufaktur dan otomotif nasional.",
      "Fokus pembaruan mencakup penguasaan mesin bubut presisi, pemrograman CNC dasar hingga lanjutan, serta perawatan sistem injeksi elektronik dan keselamatan kerja bengkel berstandar K3 industri.",
      "Melalui program kelas industri ini, siswa tidak hanya berlatih menggunakan unit praktik sekolah, tetapi juga menjalani asesmen kompetensi langsung oleh instruktur tersertifikasi dari perusahaan mitra.",
    ],
    category: "Otomotif & Mesin",
    date: "19 Nov 2026",
    isoDate: "2026-11-19",
    readTime: "4 mnt baca",
    views: 980,
    image: "/images/tmo-hero-bg.webp",
    author: "Tim Jurusan TMO",
    authorRole: "Teknik Mesin & Otomotif",
    authorInitials: "TM",
    featured: true,
  },
  {
    id: "spmb-gelombang-1-smk-marhas-2027",
    title:
      "Pembukaan SPMB 2027 SMK Marhas Margahayu: Jalur Prestasi dan Minat Bakat Resmi Dibuka",
    excerpt:
      "Calon peserta didik kini dapat mendaftar secara daring dengan pilihan program keahlian PPLG dan Teknik Mesin Plus Otomotif.",
    content: [
      "Panitia Sistem Penerimaan Murid Baru (SPMB) SMK Marhas Margahayu secara resmi membuka pendaftaran Gelombang 1 untuk tahun ajaran 2027/2028.",
      "Calon siswa dari SMP/MTs sederajat dapat memilih dua jurusan unggulan Pusat Keunggulan, yakni Pengembangan Perangkat Lunak dan Gim (PPLG) serta Teknik Mesin Plus Otomotif.",
      "Tersedia jalur prestasi akademik, prestasi non-akademik, serta tes minat bakat guna memetakan potensi siswa sejak awal masuk.",
    ],
    category: "Kegiatan",
    date: "14 Nov 2026",
    isoDate: "2026-11-14",
    readTime: "3 mnt baca",
    views: 1680,
    image: "/images/hero-marhas-bg.webp",
    author: "Panitia SPMB 2027",
    authorRole: "Informasi Sekolah",
    authorInitials: "SP",
    featured: true,
  },
  {
    id: "rekrutmen-kampus-bkk-marhas-november",
    title:
      "BKK SMK Marhas Gelar Campus Hiring Bersama 12 Perusahaan Manufaktur dan IT",
    excerpt:
      "Lebih dari 180 siswa kelas XII dan alumni mengikuti proses seleksi kerja langsung di aula utama kampus SMK Marhas.",
    content: [
      "Bursa Kerja Khusus (BKK) SMK Marhas Margahayu kembali memfasilitasi rekrutmen langsung bersama 12 mitra perusahaan dari sektor manufaktur otomotif dan teknologi informasi.",
      "Rangkaian kegiatan meliputi pemaparan profil perusahaan, psikotes, wawancara teknis oleh HRD dan user engineering, hingga pemberkasan kandidat lolos seleksi.",
      "Program rutin ini menjadi wujud nyata komitmen SMK Marhas dalam menjaga tingkat keterserapan lulusan di dunia usaha dan dunia industri.",
    ],
    category: "Karier & BKK",
    date: "10 Nov 2026",
    isoDate: "2026-11-10",
    readTime: "4 mnt baca",
    views: 1120,
    image: "/images/fasilitas-kampus.webp",
    author: "Unit BKK Marhas",
    authorRole: "Karier & Penyaluran",
    authorInitials: "BK",
  },
  {
    id: "workshop-ai-web-modern-pplg",
    title:
      "Workshop Full-Stack Development & Cloud Deployment untuk Siswa Kelas XI PPLG",
    excerpt:
      "Praktisi software engineer membagikan praktik terbaik membangun aplikasi modern dengan TypeScript, Next.js, dan database terstruktur.",
    content: [
      "Laboratorium Coding RPL SMK Marhas menggelar workshop intensif selama dua hari bersama praktisi industri perangkat lunak.",
      "Peserta mempraktikkan perancangan antarmuka modern, integrasi REST API, serta pengelolaan repositori Git layaknya tim pengembang profesional.",
      "Hasil proyek mini masing-masing kelompok langsung dipresentasikan dan masuk ke dalam portofolio digital siswa.",
    ],
    category: "Teknologi & PPLG",
    date: "04 Nov 2026",
    isoDate: "2026-11-04",
    readTime: "6 mnt baca",
    views: 870,
    image: "/images/fasilitas-coding.webp",
    author: "Rizki Ramadhan, S.Kom.",
    authorRole: "Kaprog PPLG",
    authorInitials: "RR",
  },
  {
    id: "uji-kompetensi-bengkel-bubut-presisi",
    title:
      "Sertifikasi BNSP Teknik Mesin: 100% Peserta Uji Kompetensi Dinyatakan Kompeten",
    excerpt:
      "Pengujian praktik pemesinan bubut dan frais berjalan lancar dengan pengawasan asesor eksternal dari LSP berlisensi.",
    content: [
      "Seluruh peserta uji sertifikasi kompetensi keahlian Teknik Pemesinan di Workshop Bubut SMK Marhas Margahayu berhasil memenuhi standar kelulusan dengan predikat kompeten.",
      "Setiap siswa diuji ketelitiannya membaca gambar teknik, mengkalibrasi alat ukur mikrometer, hingga menghasilkan komponen presisi sesuai toleransi industri.",
      "Sertifikat kompetensi BNSP ini menjadi bekal berharga bagi para siswa saat memasuki masa Praktik Kerja Lapangan maupun dunia kerja.",
    ],
    category: "Otomotif & Mesin",
    date: "28 Okt 2026",
    isoDate: "2026-10-28",
    readTime: "4 mnt baca",
    views: 760,
    image: "/images/fasilitas-bubut.webp",
    author: "Dedi Kurniawan, S.T.",
    authorRole: "Kepala Bengkel Mesin",
    authorInitials: "DK",
  },
  {
    id: "expo-karya-inovasi-siswa-2026",
    title:
      "Marhas Innovation Expo 2026 Pamerkan Puluhan Proyek IoT dan Modifikasi Otomotif",
    excerpt:
      "Pengunjung dari sekolah mitra dan wali murid antusias menyaksikan demo alat otomasi bengkel hingga gim edukasi karya siswa.",
    content: [
      "Lapangan utama SMK Marhas Margahayu dipadati pengunjung dalam gelaran tahunan Marhas Innovation Expo 2026.",
      "Stand PPLG menampilkan aplikasi absensi pintar, sistem informasi perpustakaan, serta prototipe gim edukasi lokal. Sementara stand Teknik Mesin memamerkan rancang bangun alat bantu bengkel hemat energi.",
      "Kegiatan ini melatih kemampuan presentasi, kolaborasi lintas jurusan, sekaligus jiwa kewirausahaan siswa.",
    ],
    category: "Kegiatan",
    date: "21 Okt 2026",
    isoDate: "2026-10-21",
    readTime: "5 mnt baca",
    views: 1290,
    image: "/images/bg-mesin.webp",
    author: "OSIS & Humas Marhas",
    authorRole: "Liputan Acara",
    authorInitials: "OS",
  },
  {
    id: "pelatihan-ui-ux-desain-produk-digital",
    title:
      "Kolaborasi Kelas Industri PPLG Rancang Sistem Pelayanan Sekolah Berbasis Mobile",
    excerpt:
      "Siswa dilatih melakukan riset pengguna, penyusunan wireframe, hingga pengujian prototipe interaktif sebelum tahap pemrograman.",
    content: [
      "Dalam proyek berbasis masalah nyata (Project-Based Learning), siswa kelas XI PPLG merancang purwarupa sistem layanan administrasi dan informasi sekolah yang mudah diakses lewat ponsel.",
      "Pendekatan design thinking diterapkan sejak awal agar solusi digital yang dibuat benar-benar menjawab kebutuhan siswa, guru, dan orang tua.",
    ],
    category: "Teknologi & PPLG",
    date: "15 Okt 2026",
    isoDate: "2026-10-15",
    readTime: "3 mnt baca",
    views: 645,
    image: "/images/bg-pplg.webp",
    author: "Nadia Putri, M.Kom.",
    authorRole: "Pembimbing PBL PPLG",
    authorInitials: "NP",
  },
  {
    id: "pembekalan-pkl-siap-industri-2026",
    title:
      "Pembekalan Etos Kerja & Budaya Industri untuk 320 Calon Peserta PKL Tahun 2026",
    excerpt:
      "Penanaman disiplin, komunikasi tim, dan standar keselamatan kerja menjadi prioritas sebelum pelepasan ke perusahaan mitra.",
    content: [
      "Menjelang pemberangkatan Praktik Kerja Lapangan (PKL), ratusan siswa SMK Marhas mengikuti pembekalan budaya kerja 5R (Ringkas, Rapi, Resik, Rawat, Rajin) bersama praktisi HR industri.",
      "Materi mencakup etika profesional di lingkungan kerja, pelaporan progres harian, serta pemecahan masalah teknis di lapangan.",
    ],
    category: "Karier & BKK",
    date: "08 Okt 2026",
    isoDate: "2026-10-08",
    readTime: "4 mnt baca",
    views: 810,
    image: "/images/hero-marhas-bg.webp",
    author: "Tim Hubin & BKK",
    authorRole: "Hubungan Industri",
    authorInitials: "HB",
  },
];

export default function BeritaPage() {
  const featuredArticles = useMemo(
    () => NEWS_ARTICLES.filter((a) => a.featured),
    [],
  );
  const [heroIndex, setHeroIndex] = useState(0);
  const [isHeroPaused, setIsHeroPaused] = useState(false);
  const [activeCategory, setActiveCategory] = useState<NewsCategory>("Semua");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(
    null,
  );
  const heroTouchStartX = useRef<number | null>(null);

  const handleHeroTouchStart = (e: React.TouchEvent) => {
    setIsHeroPaused(true);
    heroTouchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleHeroTouchEnd = (e: React.TouchEvent) => {
    const startX = heroTouchStartX.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    if (startX !== null && endX !== null && featuredArticles.length > 1) {
      const dx = endX - startX;
      if (dx < -40) {
        setHeroIndex((prev) => (prev + 1) % featuredArticles.length);
      } else if (dx > 40) {
        setHeroIndex(
          (prev) =>
            (prev - 1 + featuredArticles.length) % featuredArticles.length,
        );
      }
    }
    heroTouchStartX.current = null;
    setIsHeroPaused(false);
  };

  // Auto-advance featured banner carousel only when visible near top & tab active
  useEffect(() => {
    if (isHeroPaused || selectedArticle || featuredArticles.length <= 1) {
      return;
    }
    const timer = setInterval(() => {
      if (!document.hidden && window.scrollY < 560) {
        setHeroIndex((prev) => (prev + 1) % featuredArticles.length);
      }
    }, 4500);
    return () => clearInterval(timer);
  }, [isHeroPaused, selectedArticle, featuredArticles.length]);

  // Close modal with Escape key
  useEffect(() => {
    if (!selectedArticle) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedArticle(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedArticle]);

  const activeHero = featuredArticles[heroIndex] ?? NEWS_ARTICLES[0];

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = NEWS_ARTICLES.filter((item) => {
      const matchCategory =
        activeCategory === "Semua" || item.category === activeCategory;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "oldest") {
        return a.isoDate.localeCompare(b.isoDate);
      }
      if (sortBy === "popular") {
        return b.views - a.views;
      }
      return b.isoDate.localeCompare(a.isoDate);
    });
  }, [activeCategory, sortBy, searchQuery]);

  return (
    <div className="min-h-screen bg-white text-[#0b2340]">
      <Navbar variant="hero" />

      <main>
        {/* Top Hero Banner Band with Main Marhas Sky/Cloud Background & Side Models */}
        <section
          aria-label="Berita Utama"
          className="relative overflow-hidden border-b border-slate-200/80 bg-[#0a3c6b] pt-24 pb-0 sm:pt-28 lg:pt-32"
        >
          {/* Main Marhas Pure Sky & Clouds Background (no building in backdrop) */}
          <img
            src="/images/hero-sky-bg.webp"
            alt="Langit biru SMK Marhas Margahayu"
            aria-hidden="true"
            fetchPriority="high"
            decoding="async"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[5]"
            style={{
              background:
                "linear-gradient(180deg, rgba(6,34,66,0.38) 0%, rgba(6,34,66,0.08) 38%, rgba(255,255,255,0.45) 82%, rgba(255,255,255,0.96) 100%)",
            }}
          />

          {/* Side Student Models brought closer toward the center */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 z-10 hidden xl:left-4 xl:block 2xl:left-16"
          >
            <img
              src="/images/model-left.webp"
              alt="Siswi SMK Marhas Margahayu"
              loading="lazy"
              decoding="async"
              className="h-[460px] w-auto object-contain object-bottom drop-shadow-[0_14px_28px_rgba(6,22,44,0.28)] 2xl:h-[520px]"
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 z-10 hidden xl:right-4 xl:block 2xl:right-16"
          >
            <img
              src="/images/model-right.webp"
              alt="Siswi SMK Marhas Margahayu"
              loading="lazy"
              decoding="async"
              className="h-[460px] w-auto object-contain object-bottom drop-shadow-[0_14px_28px_rgba(6,22,44,0.28)] 2xl:h-[520px]"
            />
          </div>

          {/* Full-Width Centered Featured Hero Banner (same max-w-[1280px] as grid below) */}
          <div className="relative z-20 mx-auto max-w-[1280px] px-5 pb-12 sm:px-8 sm:pb-14">
              <div
                onMouseEnter={() => setIsHeroPaused(true)}
                onMouseLeave={() => setIsHeroPaused(false)}
                onTouchStart={handleHeroTouchStart}
                onTouchEnd={handleHeroTouchEnd}
                className="group relative touch-pan-y overflow-hidden rounded-[22px] bg-neutral-900 shadow-[0_20px_50px_rgba(15,23,42,0.12)] sm:rounded-[26px]"
              >
                <div className="relative min-h-[380px] w-full sm:h-[440px] lg:h-[480px]">
                  <img
                    src={activeHero.image}
                    alt={activeHero.title}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10"
                  />

                  {/* Top Search Overlay Bar inside Hero */}
                  <div className="absolute top-4 right-4 left-4 z-10 flex items-center justify-end gap-3 sm:top-6 sm:right-7 sm:left-7">
                    <div className="relative hidden w-64 sm:block md:w-72">
                      <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Cari berita atau kegiatan..."
                        aria-label="Cari berita atau kegiatan"
                        className="w-full rounded-xl border border-white/25 bg-white/15 py-2 pr-10 pl-4 text-xs text-white placeholder:text-white/75 backdrop-blur-md transition focus:border-white/50 focus:bg-white/20 focus:outline-none sm:text-sm"
                      />
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-white/80"
                        aria-hidden="true"
                      >
                        <circle cx="11" cy="11" r="7" />
                        <path d="m20 20-3.5-3.5" />
                      </svg>
                    </div>
                  </div>

                  {/* Bottom Content Overlay */}
                  <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end p-6 sm:p-8 lg:p-9">
                    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                      {/* Bottom Left: Category Badge + Headline + Excerpt + Dots */}
                      <div className="max-w-xl">
                        <span className="inline-flex rounded-full bg-white/20 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-md">
                          {activeHero.category}
                        </span>

                        <h1
                          onClick={() => setSelectedArticle(activeHero)}
                          className="font-display mt-3.5 cursor-pointer text-xl font-semibold leading-snug tracking-tight text-white transition-colors hover:text-white/85 sm:text-2xl lg:text-[1.85rem]"
                        >
                          {activeHero.title}
                        </h1>

                        <p className="mt-2 line-clamp-2 max-w-lg text-xs leading-relaxed text-white/85 sm:text-sm">
                          {activeHero.excerpt}
                        </p>

                        {/* Carousel Dots */}
                        <div className="mt-4 flex items-center gap-2">
                          {featuredArticles.map((item, idx) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setHeroIndex(idx)}
                              aria-label={`Tampilkan berita utama ${idx + 1}`}
                              className={`h-2 rounded-full transition-all duration-300 ${
                                idx === heroIndex
                                  ? "w-6 bg-white"
                                  : "w-2 bg-white/45 hover:bg-white/75"
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Bottom Right: Author & Metadata */}
                      <div className="flex shrink-0 flex-col items-start gap-2 md:items-end">
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-xs font-bold text-white ring-1 ring-white/40 backdrop-blur-md">
                            {activeHero.authorInitials}
                          </div>
                          <span className="text-xs font-medium text-white sm:text-sm">
                            {activeHero.author}
                          </span>
                        </div>
                        <p className="text-xs text-white/80">
                          {activeHero.date} &bull; {activeHero.readTime}
                        </p>
                        <button
                          type="button"
                          onClick={() => setSelectedArticle(activeHero)}
                          className="mt-1 inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#0b2340] shadow-sm transition hover:bg-slate-100"
                        >
                          Baca Selengkapnya
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          >
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
        </section>

        {/* Full-Width Clean News Grid Section */}
        <section
          aria-label="Berita dan Artikel"
          className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 sm:py-14 lg:py-16"
        >
          {/* Section Heading + Mobile Search */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0b2340] sm:text-3xl">
                Berita &amp; Artikel
              </h2>
              <p className="mt-1.5 text-sm text-slate-500">
                Informasi terbaru seputar prestasi siswa, inovasi jurusan,
                bursa kerja, dan agenda resmi SMK Marhas Margahayu.
              </p>
            </div>

            {/* Mobile Search */}
            <div className="relative w-full sm:hidden">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari berita atau kegiatan..."
                aria-label="Cari berita atau kegiatan"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-10 pl-4 text-sm text-[#0b2340] placeholder:text-slate-400 focus:border-[#007cc3] focus:bg-white focus:outline-none"
              />
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </div>
          </div>

          {/* Filter Tabs & Sort Bar */}
          <div className="mt-6 flex flex-col gap-4 border-b border-slate-100 pb-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex touch-pan-x items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`shrink-0 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors sm:text-[13px] ${
                      isActive
                        ? "bg-slate-100 font-semibold text-[#0b2340]"
                        : "text-slate-500 hover:bg-slate-50 hover:text-[#0b2340]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-2.5 sm:justify-end">
              <label
                htmlFor="sort-news"
                className="text-xs font-medium text-slate-500"
              >
                Urutkan:
              </label>
              <select
                id="sort-news"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0b2340] focus:border-[#007cc3] focus:outline-none sm:text-[13px]"
              >
                <option value="newest">Terbaru</option>
                <option value="popular">Terpopuler</option>
                <option value="oldest">Terlama</option>
              </select>
            </div>
          </div>

          {/* 3-Column News Cards Grid */}
          <div className="mt-8">
            {filteredArticles.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-6 py-14 text-center">
                <p className="text-sm font-semibold text-[#0b2340]">
                  Belum ada berita yang cocok dengan pencarian Anda.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory("Semua");
                    setSearchQuery("");
                  }}
                  className="mt-3 rounded-lg bg-[#007cc3] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0069a6]"
                >
                  Reset Filter
                </button>
              </div>
            ) : (
              <div className="flex touch-pan-x snap-x snap-mandatory gap-5 overflow-x-auto pb-4 lg:grid lg:grid-cols-3 lg:gap-x-6 lg:gap-y-10 lg:overflow-visible lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {filteredArticles.map((article) => (
                  <article
                    key={article.id}
                    onClick={() => setSelectedArticle(article)}
                    className="group flex w-[82vw] max-w-[350px] shrink-0 snap-center cursor-pointer flex-col sm:w-[46vw] sm:max-w-[370px] lg:w-auto lg:max-w-none"
                  >
                    {/* Thumbnail + Floating Category Pill */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-100">
                      <img
                        src={article.image}
                        alt={article.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-black/45 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                        {article.category}
                      </span>
                    </div>

                    {/* Date & Read Time */}
                    <p className="mt-3.5 text-xs font-medium text-slate-400">
                      {article.date} &bull; {article.readTime}
                    </p>

                    {/* Title */}
                    <h3 className="mt-1.5 line-clamp-2 text-base font-bold leading-snug text-[#0b2340] transition-colors group-hover:text-[#007cc3] sm:text-lg">
                      {article.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-500 sm:text-sm">
                      {article.excerpt}
                    </p>

                    {/* Author Footer */}
                    <div className="mt-4 flex items-center gap-2.5 pt-1">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#007cc3]/12 text-[11px] font-bold text-[#007cc3]">
                        {article.authorInitials}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-[#0b2340]">
                          {article.author}
                        </p>
                        <p className="truncate text-[11px] text-slate-400">
                          {article.authorRole}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Interactive Article Reader Modal */}
      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedArticle.title}
          onClick={() => setSelectedArticle(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061528]/70 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[24px] bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedArticle(null)}
              aria-label="Tutup artikel"
              className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md transition hover:bg-black/75"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="h-4 w-4"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>

            <div className="relative h-60 w-full bg-slate-100 sm:h-80">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="h-full w-full object-cover object-center"
              />
              <span className="absolute bottom-4 left-6 rounded-full bg-[#007cc3] px-3.5 py-1 text-xs font-semibold text-white shadow">
                {selectedArticle.category}
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                <span className="font-semibold text-[#0b2340]">
                  {selectedArticle.author}
                </span>
                <span>&bull;</span>
                <span>{selectedArticle.date}</span>
                <span>&bull;</span>
                <span>{selectedArticle.readTime}</span>
              </div>

              <h2 className="font-display mt-3 text-2xl font-bold leading-snug text-[#0b2340] sm:text-3xl">
                {selectedArticle.title}
              </h2>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                {selectedArticle.content.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
