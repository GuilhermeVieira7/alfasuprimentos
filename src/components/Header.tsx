import { useEffect, useState } from "react";
import logoAlfa from "../assets/alfa/logo-alfa.jpg";

const NAV_LINKS = [
  { label: "Produtos", href: "#categorias" },
  { label: "Soluções", href: "#solucoes" },
  { label: "Empresas", href: "#empresas" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-alfa-line/70 bg-alfa-paper/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(15,46,130,0.06)]"
          : "border-b border-transparent bg-alfa-paper/0"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-10">
        <a href="#top" className="flex items-center gap-3" aria-label="ALFA Suprimentos & Embalagens — início">
          <img
            src={logoAlfa}
            alt="ALFA Suprimentos & Embalagens"
            className="h-10 w-10 lg:h-12 lg:w-12"
          />
          <span className="hidden flex-col leading-none sm:flex">
            <span className="font-display text-base font-extrabold tracking-tight text-alfa-blue lg:text-lg">
              ALFA
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-alfa-ink-soft">
              Suprimentos &amp; Embalagens
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative font-body text-[13px] font-semibold uppercase tracking-[0.06em] text-alfa-ink-soft transition-colors hover:text-alfa-blue"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 bg-alfa-orange transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contato"
            className="hidden rounded-sm bg-alfa-orange px-5 py-2.5 font-body text-[13px] font-bold uppercase tracking-[0.04em] text-white transition-colors hover:bg-alfa-blue sm:inline-block"
          >
            Solicitar orçamento
          </a>
          <button
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] lg:hidden"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span
              className={`h-[2px] w-6 bg-alfa-ink transition-transform duration-300 ${
                menuOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-[2px] w-6 bg-alfa-ink transition-opacity duration-300 ${
                menuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`h-[2px] w-6 bg-alfa-ink transition-transform duration-300 ${
                menuOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`fixed inset-x-0 top-16 z-40 origin-top border-t border-alfa-line bg-alfa-paper transition-all duration-300 lg:hidden ${
          menuOpen
            ? "pointer-events-auto max-h-[calc(100vh-4rem)] opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
        } overflow-hidden`}
      >
        <nav className="flex flex-col gap-1 px-5 py-6" aria-label="Navegação mobile">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-alfa-line/70 py-4 font-display text-lg font-bold text-alfa-ink"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={() => setMenuOpen(false)}
            className="mt-5 rounded-sm bg-alfa-orange px-5 py-3.5 text-center font-body text-sm font-bold uppercase tracking-[0.04em] text-white"
          >
            Solicitar orçamento
          </a>
        </nav>
      </div>
    </header>
  );
}
