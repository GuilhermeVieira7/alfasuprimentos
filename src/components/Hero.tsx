import { motion } from "framer-motion";
import { ProductPlate } from "./ProductPlate";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-alfa-paper pt-16 lg:pt-20">
      {/* Blueprint grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(#0f2e82 1px, transparent 1px), linear-gradient(90deg, #0f2e82 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative mx-auto max-w-[1400px] px-5 pb-14 pt-10 sm:px-8 lg:px-10 lg:pb-0 lg:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-6">
          {/* Text column */}
          <div className="lg:col-span-6 lg:pt-8">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-alfa-blue"
            >
              <span className="h-px w-8 bg-alfa-orange" />
              Suprimentos · Embalagens · Higiene · Segurança
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.08 }}
              className="font-display text-[13vw] font-extrabold leading-[0.94] tracking-[-0.02em] text-alfa-ink sm:text-6xl lg:text-[4.4rem] xl:text-[5rem]"
            >
              Tudo o que sua
              <br />
              operação precisa.
              <br />
              <span className="text-alfa-blue">Em um só </span>
              <span className="relative inline-block text-alfa-orange">
                fornecedor.
                <svg
                  className="absolute -bottom-1 left-0 w-full"
                  viewBox="0 0 200 10"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M0,6 Q100,-2 200,6" stroke="#EA681B" strokeWidth="4" fill="none" opacity="0.5" />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.18 }}
              className="mt-7 max-w-md text-[15px] leading-relaxed text-alfa-ink-soft lg:text-base"
            >
              Soluções em descartáveis, higiene, limpeza profissional, EPI,
              EPC, food service e embalagens para empresas que precisam de
              praticidade e confiança no fornecimento.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.26 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#contato"
                className="rounded-sm bg-alfa-blue px-7 py-3.5 font-body text-sm font-bold uppercase tracking-[0.04em] text-white transition-colors hover:bg-alfa-orange"
              >
                Solicitar orçamento
              </a>
              <a
                href="#categorias"
                className="group flex items-center gap-2 font-body text-sm font-bold uppercase tracking-[0.04em] text-alfa-ink"
              >
                Conhecer soluções
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-alfa-ink-soft/80"
            >
              Atendimento para empresas e consumidores
            </motion.p>
          </div>

          {/* Visual composition column */}
          <div className="relative mt-12 lg:col-span-6 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}
              className="relative grid h-[420px] grid-cols-5 grid-rows-6 gap-2.5 sm:h-[480px] lg:h-[560px]"
            >
              <ProductPlate
                label="composição de produtos"
                code="COMP.01"
                tone="blue"
                variant={1}
                className="col-span-3 row-span-4"
              />
              <ProductPlate
                label="embalagens"
                code="EMB.02"
                tone="orange"
                variant={2}
                className="col-span-2 row-span-3"
              />
              <ProductPlate
                label="EPI & segurança"
                code="EPI.03"
                tone="ink"
                variant={3}
                className="col-span-2 row-span-3"
              />
              <ProductPlate
                label="food service"
                code="FS.04"
                tone="blue"
                variant={4}
                className="col-span-3 row-span-2"
              />

              {/* Technical corner marks */}
              <span className="pointer-events-none absolute -left-2.5 -top-2.5 h-5 w-5 border-l-2 border-t-2 border-alfa-orange" />
              <span className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-5 w-5 border-b-2 border-r-2 border-alfa-orange" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
