import { ArrowUpRightIcon } from "@/components/Navbar";

export default function MobileSpmbCta() {
  return (
    <div className="fixed inset-x-0 bottom-5 z-40 flex items-center justify-center gap-2 px-4 sm:hidden">
      <a
        href="https://spmb.smkmarhas.sch.id/"
        target="_blank"
        rel="noopener noreferrer"
        className="cursor-pointer rounded-full bg-white px-5 py-3 text-[12.5px] font-semibold tracking-[0.01em] text-[#111827] shadow-[0_10px_28px_rgba(0,0,0,0.32)] ring-1 ring-slate-200/80 transition-transform active:scale-[0.98]"
      >
        Daftar SPMB Sekarang
      </a>
      <a
        href="https://spmb.smkmarhas.sch.id/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Buka portal pendaftaran SPMB SMK Marhas"
        className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-[#111827] shadow-[0_10px_28px_rgba(0,0,0,0.32)] ring-1 ring-slate-200/80 transition-transform active:scale-[0.97]"
      >
        <ArrowUpRightIcon className="h-4 w-4" />
      </a>
    </div>
  );
}
