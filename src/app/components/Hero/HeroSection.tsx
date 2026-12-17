import Image from "next/image";
import React from "react";
import ButtonGlow from "./ButtonGlow";
import { Download, Github, Linkedin } from "lucide-react";

const HeroSection = () => {
  return (
    <section
      id="init"
      className="flex flex-col lg:flex-row lg:justify-between w-full min-h-screen items-center px-10 max-w-[1410px] gap-y-6 pb-5 pt-25 lg:pt-5"
    >
      <div className="text-white max-w-[500px] lg:max-w-[600px] flex flex-col items-center lg:items-start">
        <div>
          <span className="text-lg opacity-70 text-center lg:text-left block">
            Hello World! 👋
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-semibold mb-3 text-center lg:text-left">
            Luigi Matheus
          </h1>
        </div>
        <span className="text-lg lg:text-2xl text-purple-400 font-semibold mb-3 text-center lg:text-left">
          Desenvolvedor Full Stack
        </span>
        <p className="text-sm lg:text-base opacity-85 mb-6 text-center lg:text-left leading-relaxed">
          Desenvolvo aplicações web com Next.js, React, TypeScript, Node.js e
          PostgreSQL há 2 anos, do front-end à infraestrutura em nuvem. Uso IA
          (Claude) no dia a dia, com a arquitetura, a revisão de código e a
          validação técnica sob minha condução.
        </p>
        <div className="flex flex-wrap gap-3 justify-center lg:justify-start items-center">
          <ButtonGlow />
          <a
            href="#projects"
            className="px-4 py-2.5 text-sm rounded-full border border-purple-500/60 font-semibold hover:bg-purple-500/15 transition-all"
          >
            Ver projetos
          </a>
          <a
            href="/curriculo-luigi-matheus.pdf"
            download
            className="px-4 py-2.5 text-sm rounded-full border border-white/20 font-semibold hover:bg-white/10 transition-all flex items-center gap-2"
          >
            <Download className="w-4 h-4" /> Baixar currículo
          </a>
        </div>
        <div className="flex gap-3 mt-5 hover:shadow-[0]">
          <a href="https://www.linkedin.com/in/luigimdev/" className="p-3 bg-slate-800 rounded-full relative before:absolute before:-z-[1] before:inset-1 before:bg-primary hover:before:blur-lg before:rounded-full cursor-pointer before:transition-all" aria-label="Linkedin do Luigi">
            <Linkedin />
          </a>
          <a href="https://github.com/luigimdev" className="p-3 bg-slate-800 rounded-full relative before:absolute before:-z-[1] before:inset-1 before:bg-primary hover:before:blur-lg before:rounded-full cursor-pointer before:transition-all" aria-label="Github do Luigi">
            <Github />
          </a>
        </div>
      </div>
      <div className="order-first lg:order-none rounded-full before:rounded-full after:rounded-full after:blur-lg aspect-square relative w-full lg:w-[455px] max-w-[160px] md:max-w-[320px] lg:max-w-[455px] drop-shadow-[0_0_60px_rgba(147,51,234,0.3)]">
        <Image
          src="/luigi-hero.jpg"
          className="object-cover rounded-full border-4 border-purple-500/40"
          alt="Foto de Luigi Matheus"
          fill
          priority
        />
      </div>
    </section>
  );
};

export default HeroSection;
