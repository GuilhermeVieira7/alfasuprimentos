import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ProductPlate } from "./ProductPlate";

type Category = {
  code: string;
  title: string;
  description: string;
  tone: "blue" | "orange" | "ink";
  variant: 1 | 2 | 3 | 4 | 5 | 6;
};

const CATEGORIES: Category[] = [
  {
    code: "01",
    title: "Higiene & Limpeza",
    description:
      "Produtos para limpeza profissional, manutenção e rotina operacional.",
    tone: "blue",
    variant: 1,
  },
  {
    code: "02",
    title: "Descartáveis & Embalagens",
    description:
      "Soluções para atendimento, armazenamento e uso diário.",
    tone: "orange",
    variant: 2,
  },
  {
    code: "03",
    title: "Food Service",
    description:
      "Itens para estabelecimentos que trabalham com alimentação e atendimento ao público.",
    tone: "ink",
    variant: 3,
  },
  {
    code: "04",
    title: "EPI & EPC",
    description: "Produtos voltados à segurança e proteção operacional.",
    tone: "blue",
    variant: 4,
  },
  {
    code: "05",
    title: "Sinalização",
    description: "Cones e itens para organização e segurança de ambientes.",
    tone: "orange",
    variant: 5,
  },
  {
    code: "06",
    title: "Uso Geral",
    description: "Produtos para diferentes necessidades do dia a dia.",
    tone: "ink",
    variant: 6,
  },
];

export function Categories() {
  const [active, setActive] = useState(0);

  return (
    <section id="categorias" className="relative bg-alfa-paper py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="mb-14 max-w-2xl lg:mb-20">
          <p className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-alfa-blue">
            <span className="h-px w-8 bg-alfa-orange" />
            Categorias
          </p>
          <h2 className="font-display text-3xl font-extrabold leading-[1.05] tracking-[-0.01em] text-alfa-ink sm:text-4xl lg:text-5xl">
            Soluções para diferentes necessidades do seu negócio.
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-alfa-ink-soft lg:text-base">
            Da rotina de limpeza à segurança da operação, encontre diferentes
            categorias em um único parceiro.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-12">
          {/* List */}
          <ul id="solucoes" className="lg:col-span-6" role="list">
            {CATEGORIES.map((cat, i) => (
              <li key={cat.code} className="border-b border-alfa-line first:border-t">
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={`flex w-full items-center gap-5 py-6 text-left transition-colors lg:gap-8 lg:py-7 ${
                    active === i ? "text-alfa-blue" : "text-alfa-ink"
                  }`}
                  aria-current={active === i}
                >
                  <span
                    className={`font-mono text-xs tracking-widest transition-colors ${
                      active === i ? "text-alfa-orange" : "text-alfa-ink-soft/60"
                    }`}
                  >
                    {cat.code}
                  </span>
                  <span className="flex-1">
                    <span className="block font-display text-xl font-bold tracking-[-0.01em] sm:text-2xl lg:text-[1.7rem]">
                      {cat.title}
                    </span>
                    <span
                      className={`mt-1 block text-sm leading-snug text-alfa-ink-soft transition-all duration-300 lg:hidden`}
                    >
                      {cat.description}
                    </span>
                    <span
                      className={`mt-1.5 hidden overflow-hidden text-sm leading-snug text-alfa-ink-soft transition-all duration-300 lg:block ${
                        active === i ? "max-h-12 opacity-100" : "max-h-0 opacity-0"
                      }`}
                    >
                      {cat.description}
                    </span>
                  </span>
                  <span
                    className={`hidden font-display text-lg transition-transform duration-300 sm:inline-block ${
                      active === i ? "translate-x-1 text-alfa-orange" : "text-alfa-ink-soft/40"
                    }`}
                    aria-hidden="true"
                  >
                    →
                  </span>
                </button>
              </li>
            ))}
          </ul>

          {/* Image */}
          <div className="relative mt-10 hidden lg:col-span-6 lg:mt-0 lg:block">
            <div className="sticky top-28 h-[520px] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full w-full"
                >
                  <ProductPlate
                    label={CATEGORIES[active].title.toLowerCase()}
                    code={`CAT.${CATEGORIES[active].code}`}
                    tone={CATEGORIES[active].tone}
                    variant={CATEGORIES[active].variant}
                    className="h-full w-full"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
