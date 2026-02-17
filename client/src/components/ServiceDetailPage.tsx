import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ChevronRight, CheckCircle2, ArrowRight } from "lucide-react";

interface ServiceDetailProps {
  title: string;
  subtitle: string;
  deliverables: string[];
  bestPractices: string[];
  technologies: string[];
  faq: { question: string; answer: string }[];
}

const PROCESS_STEPS = [
  { title: "Diagnóstico", desc: "Entendemos o cenário atual, dores e objetivos." },
  { title: "Plano", desc: "Definimos escopo, cronograma e entregáveis." },
  { title: "Implementação", desc: "Executamos com sprints, entregas incrementais e validação." },
  { title: "Validação", desc: "Revisamos resultados, ajustamos e garantimos qualidade." },
  { title: "Sustentação", desc: "Suporte, monitoramento e transferência de conhecimento." },
];

export function ServiceDetailPage({
  title,
  subtitle,
  deliverables,
  bestPractices,
  technologies,
  faq,
}: ServiceDetailProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-grow">
        {/* Breadcrumbs */}
        <div className="pt-24 bg-[#f0f7fc]">
          <div className="container mx-auto px-4 md:px-6 py-4">
            <nav className="flex items-center flex-wrap gap-2 text-sm text-[#3a5a7a]" aria-label="Breadcrumb" data-testid="nav-breadcrumb">
              <Link href="/" className="hover:text-[#184E82] transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/servicos" className="hover:text-[#184E82] transition-colors">Serviços</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-[#0e2a47] font-medium">{title}</span>
            </nav>
          </div>
        </div>

        {/* Hero */}
        <section className="bg-[#f0f7fc] pb-16 pt-8">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <h1 className="text-4xl md:text-5xl font-bold text-[#0e2a47] mb-4" data-testid="text-service-title">
                {title}
              </h1>
              <p className="text-xl text-[#3a5a7a] mb-8">{subtitle}</p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-4">
                <Link href="/contato">
                  <button className="px-6 py-3 bg-[#184E82] text-white font-semibold rounded-md hover:bg-[#184E82]/90 transition-all shadow-md" data-testid="button-request-quote">
                    Solicitar orçamento
                  </button>
                </Link>
                <Link href="/servicos">
                  <button className="px-6 py-3 bg-white text-[#184E82] border border-[#184E82]/15 font-semibold rounded-md hover:bg-[#f0f7fc] transition-all" data-testid="button-all-services">
                    Ver todos os serviços
                  </button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Deliverables */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-2xl md:text-3xl font-bold text-[#0e2a47] mb-8">O que entregamos</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {deliverables.map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-md bg-[#f0f7fc] border border-[#184E82]/8">
                  <CheckCircle2 className="w-5 h-5 text-[#38B6E8] shrink-0 mt-0.5" />
                  <span className="text-[#2a4a65]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Best Practices */}
        <section className="py-16 bg-[#f0f7fc]">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-2xl md:text-3xl font-bold text-[#0e2a47] mb-8">Boas práticas que aplicamos</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {bestPractices.map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4">
                  <div className="w-2 h-2 rounded-full bg-[#38B6E8] shrink-0 mt-2" />
                  <span className="text-[#2a4a65]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technologies */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-2xl md:text-3xl font-bold text-[#0e2a47] mb-8">Tecnologias que dominamos</h2>
            <div className="flex flex-wrap gap-3">
              {technologies.map((tech, i) => (
                <span key={i} className="px-4 py-2 bg-[#38B6E8]/10 text-[#184E82] rounded-full text-sm font-medium border border-[#38B6E8]/20" data-testid={`badge-tech-${tech.toLowerCase().replace(/\s+/g, '-')}`}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-16 bg-[#f0f7fc]">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-2xl md:text-3xl font-bold text-[#0e2a47] mb-12">Como trabalhamos</h2>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {PROCESS_STEPS.map((step, i) => (
                <div key={i} className="relative">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-[#184E82] text-white font-bold flex items-center justify-center text-sm shrink-0">
                      {i + 1}
                    </div>
                    {i < PROCESS_STEPS.length - 1 && (
                      <ArrowRight className="w-5 h-5 text-[#184E82]/25 hidden md:block" />
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-[#0e2a47] mb-1">{step.title}</h3>
                  <p className="text-sm text-[#3a5a7a]">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 md:px-6 max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-bold text-[#0e2a47] mb-8">Perguntas Frequentes</h2>
            <div className="space-y-6">
              {faq.map((item, i) => (
                <div key={i} className="p-6 bg-[#f0f7fc] rounded-md border border-[#184E82]/8">
                  <h3 className="text-lg font-bold text-[#0e2a47] mb-2">{item.question}</h3>
                  <p className="text-[#3a5a7a]">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-gradient-to-br from-[#0e2a47] to-[#184E82] text-white text-center">
          <div className="container mx-auto px-4 md:px-6 max-w-3xl">
            <h2 className="text-3xl font-bold mb-4 text-white">Pronto para começar?</h2>
            <p className="text-[#a0c4e0] mb-8">Entre em contato e vamos conversar sobre como transformar seus dados em resultados.</p>
            <Link href="/contato">
              <button className="px-8 py-4 bg-[#38B6E8] text-white font-bold rounded-md text-lg hover:bg-[#38B6E8]/90 transition-all shadow-lg" data-testid="button-cta-contact">
                Fale Conosco
              </button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
