export function FinalCTA() {
  return (
    <section id="contato" className="relative overflow-hidden bg-alfa-blue-deep py-24 lg:py-32">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(#f7f8fa 1px, transparent 1px), linear-gradient(90deg, #f7f8fa 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-alfa-orange/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 text-center sm:px-8 lg:px-10">
        <p className="mb-5 flex items-center justify-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-alfa-orange-soft">
          <span className="h-px w-8 bg-alfa-orange" />
          Fale com a Alfa
          <span className="h-px w-8 bg-alfa-orange" />
        </p>
        <h2 className="mx-auto max-w-2xl font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.01em] text-white sm:text-4xl lg:text-5xl">
          Precisa abastecer sua empresa?
        </h2>
        <p className="mx-auto mt-6 max-w-md text-[15px] leading-relaxed text-white/70 lg:text-base">
          Fale com a Alfa e solicite um orçamento para os produtos que sua
          operação precisa.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="https://wa.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-sm bg-alfa-orange px-8 py-4 text-center font-body text-sm font-bold uppercase tracking-[0.04em] text-white transition-colors hover:bg-white hover:text-alfa-blue sm:w-auto"
          >
            Solicitar orçamento pelo WhatsApp
          </a>
          <a
            href="#categorias"
            className="w-full rounded-sm border border-white/25 px-8 py-4 text-center font-body text-sm font-bold uppercase tracking-[0.04em] text-white transition-colors hover:border-white sm:w-auto"
          >
            Ver categorias
          </a>
        </div>
      </div>
    </section>
  );
}
