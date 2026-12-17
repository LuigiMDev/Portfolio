import React from "react";
import Image from "next/image";
import { GraduationCap, Rocket, ShieldCheck } from "lucide-react";

const AboutMe = () => {
  return (
    <section id="about-me" className="relative text-white mb-10 scroll-mt-20">
      <div className="h-12 bg-gradient-to-b from-transparent to-[#0d0d1d] absolute inset-x-0 top-0" />
      <div className="h-12 bg-gradient-to-b to-transparent from-[#0d0d1d] absolute inset-x-0 bottom-0" />
      <div className="absolute top-12 left-0 right-0 bottom-12 bg-gradient-to-b from-[#0d0d1d] via-[#111122] to-[#0d0d1d]"></div>

      <div className="relative z-10 px-10 py-15 max-w-[1410px] mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">
          Quem sou <span className="text-purple-500">eu?</span>
        </h2>

        <div className="flex flex-col lg:flex-row items-center gap-10 mb-16 justify-center">
          <div className="hidden md:block relative shrink-0 w-[220px] h-[220px] rounded-full overflow-hidden shadow-[0_0_60px_rgba(147,51,234,0.3)]">
            <Image
              src="/luigi-about.jpg"
              alt="Luigi Matheus"
              fill
              className="object-cover"
            />
          </div>

          <div className="text-base opacity-85 leading-relaxed max-w-3xl text-center lg:text-left">
            <p className="mb-4">
              Sou o <strong>Luigi</strong>, desenvolvedor Full Stack de
              Palhoça (SC). Comecei como estagiário de front-end na{" "}
              <strong>Avanti</strong>, liderei o front-end na{" "}
              <strong>Lummi</strong> e hoje estou na{" "}
              <strong>Acordo Fechado</strong>, onde trabalho em sistemas
              jurídicos com front-end, APIs e microsserviços no Google Cloud.
            </p>
            <p className="mb-4">
              Atualmente uso <strong>desenvolvimento assistido por IA (Claude)</strong> no
              dia a dia: a IA acelera o trabalho repetitivo e eu conduzo a
              arquitetura, a revisão de código e a validação técnica.
            </p>
            <p>
              O que me move é ver o sistema funcionando na mão de quem usa:
              entender o problema do negócio, propor a solução e acompanhar até
              ela rodar bem em produção.
            </p>
          </div>
        </div>

        {/* Cards com tópicos */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:scale-[1.02] transition-all">
            <h3 className="text-xl font-semibold text-purple-400 mb-3 flex items-center gap-2">
              <Rocket className="w-5 h-5" /> Sistemas em produção
            </h3>
            <p className="text-sm opacity-80 leading-relaxed">
              Jornada Trips, NósCRM e as plataformas da Acordo Fechado: código
              em uso por clientes e equipes reais.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:scale-[1.02] transition-all">
            <h3 className="text-xl font-semibold text-purple-400 mb-3 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5" /> Qualidade e segurança
            </h3>
            <p className="text-sm opacity-80 leading-relaxed">
              Testes automatizados, revisão de código, CI/CD e auditoria de
              segurança com 19 falhas corrigidas no Jornada Trips.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:scale-[1.02] transition-all">
            <h3 className="text-xl font-semibold text-purple-400 mb-3 flex items-center gap-2">
              <GraduationCap className="w-5 h-5" /> Formação
            </h3>
            <p className="text-sm opacity-80 leading-relaxed">
              Cursando Engenharia de Software na Estácio e formado no programa
              Jovem Programador do Senac.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
