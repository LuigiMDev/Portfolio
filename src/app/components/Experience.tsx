import React from "react";

const experiences = [
  {
    role: "Desenvolvedor Full Stack Junior",
    company: "Acordo Fechado",
    place: "Remoto",
    period: "Set 2025 - Dez 2026",
    items: [
      "Front-end, APIs e microsserviços serverless no Google Cloud (Cloud Functions, Pub/Sub, Datastore), com mais de 1.000 commits em 19 repositórios.",
      "Aumento da captura de contatos de advogados e partes: integração da Solucionare e cadeia de fallbacks (APIs de processos, banco de dados e extração com IA da petição inicial).",
      "Implementação do envio de SMS (Twilio), com rastreamento de entrega no histórico dos casos.",
      "Soluções com IA (Gemini) para extração de dados de sentenças e documentos, e regras de negócio para cálculos jurídicos.",
    ],
  },
  {
    role: "Head of Product Development e Líder de Front-End",
    company: "Lummi",
    place: "Remoto",
    period: "Jun 2025 - Set 2025",
    items: [
      "Liderança técnica e de produto: acompanhamento do desenvolvimento e da evolução dos produtos digitais sob demanda.",
      "Arquitetura de front-end e interfaces modernas com React.js e Next.js.",
    ],
  },
  {
    role: "Estágio em Desenvolvimento Front-end",
    company: "Avanti",
    place: "Florianópolis (híbrido)",
    period: "Mar 2025 - Abr 2025",
    items: [
      "Lojas na plataforma VTEX com interfaces personalizadas, responsivas e de boa performance (React.js e TypeScript).",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="px-3 lg:px-10 mb-10 scroll-mt-20 text-white">
      <h2 className="text-3xl md:text-5xl font-semibold mb-10 text-center">
        Experiência <span className="text-purple-500">Profissional</span>
      </h2>
      <ol className="relative border-l border-purple-500/40 max-w-5xl mx-auto space-y-8">
        {experiences.map((exp) => (
          <li key={exp.company} className="ml-6">
            <span className="absolute -left-2 mt-2 w-4 h-4 rounded-full bg-purple-500 shadow-[0_0_12px_rgba(147,51,234,0.8)]" />
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6">
              <div className="flex flex-col md:flex-row md:justify-between md:items-baseline gap-1 mb-3">
                <h3 className="text-xl font-semibold">
                  {exp.role}{" "}
                  <span className="text-purple-400">· {exp.company}</span>
                </h3>
                <span className="text-sm opacity-70 shrink-0">
                  {exp.period} · {exp.place}
                </span>
              </div>
              <ul className="list-disc pl-5 space-y-1 text-sm opacity-85 leading-relaxed">
                {exp.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Experience;
