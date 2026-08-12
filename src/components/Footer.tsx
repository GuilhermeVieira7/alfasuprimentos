import logoAlfa from "../assets/alfa/logo-alfa.jpg";

export function Footer() {
  return (
    <footer id="sobre" className="bg-alfa-ink py-10">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8 lg:px-10">
        <div className="flex items-center gap-3">
          <img src={logoAlfa} alt="ALFA Suprimentos & Embalagens" className="h-8 w-8" />
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">
            ALFA · Suprindo do corporativo ao seu dia a dia · Desde 1993
          </span>
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/30">
          Prévia de conceito — Duo Studio
        </p>
      </div>
    </footer>
  );
}
