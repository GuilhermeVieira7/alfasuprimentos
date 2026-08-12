const VALUES = [
  {
    code: "A",
    title: "Variedade de categorias",
    description:
      "Descartáveis, higiene, limpeza, EPI, EPC, food service e embalagens em um único fornecedor.",
  },
  {
    code: "B",
    title: "Atendimento comercial",
    description:
      "Suporte direto para empresas na definição de pedidos e reposições.",
  },
  {
    code: "C",
    title: "Soluções para diferentes segmentos",
    description:
      "De operações industriais a estabelecimentos de atendimento ao público.",
  },
  {
    code: "D",
    title: "Orçamento facilitado",
    description: "Solicitação simples, direta e sem burocracia.",
  },
];

export function B2BSection() {
  return (
    <section id="empresas" className="relative overflow-hidden bg-alfa-paper-dim py-20 lg:py-28">
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-1/3 opacity-[0.04]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(#0f2e82 1px, transparent 1px), linear-gradient(90deg, #0f2e82 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-alfa-blue">
              <span className="h-px w-8 bg-alfa-orange" />
              Para empresas
            </p>
            <h2 className="font-display text-3xl font-extrabold leading-[1.05] tracking-[-0.01em] text-alfa-ink sm:text-4xl lg:text-[2.8rem]">
              Para empresas que não podem parar.
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-alfa-ink-soft lg:text-base">
              Uma operação eficiente depende de fornecimento confiável. A
              Alfa reúne produtos essenciais para facilitar compras,
              reposições e rotinas de diferentes negócios.
            </p>
            <a
              href="#contato"
              className="mt-8 inline-flex items-center gap-2 border-b-2 border-alfa-orange pb-1 font-body text-sm font-bold uppercase tracking-[0.04em] text-alfa-blue"
            >
              Falar com o time comercial <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="lg:col-span-7">
            <dl className="grid grid-cols-1 gap-x-8 gap-y-0 sm:grid-cols-2">
              {VALUES.map((v) => (
                <div
                  key={v.code}
                  className="border-t border-alfa-line py-7 first:border-t sm:[&:nth-child(3)]:border-t sm:[&:nth-child(4)]:border-t"
                >
                  <dt className="mb-3 flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center border border-alfa-blue/30 font-mono text-xs text-alfa-blue">
                      {v.code}
                    </span>
                    <span className="font-display text-base font-bold text-alfa-ink">
                      {v.title}
                    </span>
                  </dt>
                  <dd className="pl-11 text-sm leading-relaxed text-alfa-ink-soft">
                    {v.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
