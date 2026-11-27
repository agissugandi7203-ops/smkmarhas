import Link from "next/link";

type Partner = {
  name: string;
  logo: string;
  isWordmark: boolean;
};

const ROW_ONE: Partner[] = [
  { name: "Honda", logo: "/images/partners/honda.svg", isWordmark: false },
  { name: "Toyota", logo: "/images/partners/toyota.svg", isWordmark: false },
  { name: "Suzuki", logo: "/images/partners/suzuki.svg", isWordmark: false },
  { name: "Yamaha", logo: "/images/partners/yamaha.svg", isWordmark: false },
  { name: "Bosch", logo: "/images/partners/bosch.svg", isWordmark: false },
];

const ROW_TWO: Partner[] = [
  {
    name: "Mitsubishi",
    logo: "/images/partners/mitsubishi.svg",
    isWordmark: false,
  },
  { name: "Intel", logo: "/images/partners/intel.svg", isWordmark: true },
  { name: "Cisco", logo: "/images/partners/cisco.svg", isWordmark: true },
  { name: "Lenovo", logo: "/images/partners/lenovo.svg", isWordmark: true },
  { name: "ASUS", logo: "/images/partners/asus.svg", isWordmark: true },
];

function MarqueeRow({
  items,
  slow = false,
}: {
  items: Partner[];
  slow?: boolean;
}) {
  // Duplicate 4x (2 halves of 2x) so -50% loop covers ultra-wide screens seamlessly
  const half = [...items, ...items];
  const track = [...half, ...half];

  return (
    <div
      className={`flex w-max items-center gap-5 py-2 sm:gap-7 ${
        slow ? "animate-marquee-rtl-slow" : "animate-marquee-rtl"
      }`}
    >
      {track.map((partner, idx) => (
        <div
          key={`${partner.name}-${idx}`}
          className="flex h-28 shrink-0 items-center justify-center gap-4 rounded-2xl bg-slate-50 px-9 shadow-[0_8px_24px_rgba(11,35,64,0.05)] transition-transform duration-300 hover:scale-[1.03] sm:h-32 sm:px-12"
        >
          <img
            src={partner.logo}
            alt={`Logo ${partner.name}`}
            loading="lazy"
            decoding="async"
            className={
              partner.isWordmark
                ? "h-11 w-auto max-w-[155px] object-contain sm:h-12"
                : "h-12 w-12 object-contain sm:h-14 sm:w-14"
            }
          />
          {!partner.isWordmark && (
            <span className="font-display text-xl font-bold tracking-tight text-[#0f172a] sm:text-2xl">
              {partner.name}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export default function PartnersMarqueeSection() {
  return (
    <section
      id="bkk"
      className="cv-auto overflow-hidden bg-white py-16 text-[#0b2340] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-6 text-center sm:px-10 lg:px-14">
        <p className="text-xs font-semibold tracking-[0.22em] text-[#007cc3] uppercase">
          BKK &amp; Kemitraan
        </p>
        <h2 className="font-display mt-2.5 text-3xl font-semibold tracking-tight text-[#0b2340] sm:text-4xl lg:text-[2.5rem]">
          Mitra Industri Kami
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Dipercaya berbagai perusahaan manufaktur, otomotif, dan teknologi
          untuk program PKL serta penyaluran kerja lulusan SMK Marhas Margahayu.
        </p>
      </div>

      {/* 2-Row Large Seamless Right-to-Left Marquee */}
      <div className="relative mt-12 w-full space-y-5 overflow-hidden sm:space-y-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-36"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-36"
        />

        <MarqueeRow items={ROW_ONE} />
        <MarqueeRow items={ROW_TWO} slow />
      </div>

      {/* Centered Kerja Sama CTA Button */}
      <div className="mt-10 flex justify-center px-6">
        <Link
          href="/kontak"
          className="inline-flex items-center gap-2 rounded-full bg-[#0b2340] px-7 py-3.5 text-xs font-semibold tracking-wide text-white shadow-[0_10px_24px_rgba(11,35,64,0.16)] transition hover:bg-[#123763] sm:text-sm"
        >
          <span>Ajukan Kerja Sama Industri</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
