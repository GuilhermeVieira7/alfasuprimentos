import { ProductPlate } from "./ProductPlate";

const PLATES = [
  { label: "estoque organizado", code: "STK.01", tone: "blue" as const, variant: 1 as const },
  { label: "limpeza profissional", code: "STK.02", tone: "orange" as const, variant: 3 as const },
  { label: "sinalização de ambientes", code: "STK.03", tone: "ink" as const, variant: 5 as const },
];

export function ShowcaseStrip() {
  return (
    <section aria-label="Vitrine de produtos" className="bg-alfa-paper py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="mb-10 flex flex-col justify-between gap-4 lg:mb-12 lg:flex-row lg:items-end">
          <h2 className="max-w-xl font-display text-2xl font-extrabold leading-tight tracking-[-0.01em] text-alfa-ink sm:text-3xl lg:text-4xl">
            Do estoque à operação, cada detalhe importa.
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-alfa-ink-soft">
            Produtos organizados por categoria, prontos para abastecer a
            rotina do seu negócio.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {PLATES.map((p) => (
            <ProductPlate
              key={p.code}
              label={p.label}
              code={p.code}
              tone={p.tone}
              variant={p.variant}
              className="h-64 lg:h-80"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
