import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServiceCard } from "@/components/ServiceCard";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { 
  BarChart3, 
  Database, 
  Cpu, 
  Bot, 
  ShieldCheck, 
  LineChart,
  ArrowRight,
  CheckCircle2
} from "lucide-react";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-[#f0f7fc]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#38B6E8]/15 via-transparent to-transparent opacity-50" />
          
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-4xl"
            >
              <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-[#38B6E8]/10 text-[#184E82] font-semibold text-sm tracking-wide">
                Consultoria em Inteligência de Dados
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-[#0e2a47] leading-[1.1] mb-6 tracking-tight">
                Transformamos dados em <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#184E82] to-[#38B6E8]">decisões estratégicas</span>
              </h1>
              <p className="text-xl md:text-2xl text-[#3a5a7a] mb-10 max-w-2xl leading-relaxed">
                Consultoria especializada em Analytics, Business Intelligence, Automação e Estratégia para impulsionar o seu negócio.
              </p>
              
              <div className="flex flex-col sm:flex-row flex-wrap gap-4">
                <Link href="/servicos">
                  <button className="px-8 py-4 bg-[#184E82] text-white font-semibold rounded-md text-lg hover:bg-[#184E82]/90 transition-all shadow-xl shadow-[#184E82]/20 hover:-translate-y-0.5" data-testid="button-hero-services">
                    Conheça a Praexis
                  </button>
                </Link>
                <Link href="/contato">
                  <button className="px-8 py-4 bg-white text-[#184E82] border-2 border-[#184E82]/15 font-semibold rounded-md text-lg hover:border-[#184E82]/30 transition-all" data-testid="button-hero-contact">
                    Fale Conosco
                  </button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-[#0e2a47] mb-4">
                Nossas Soluções
              </h2>
              <p className="text-lg text-[#3a5a7a]">
                Oferecemos um conjunto completo de serviços para estruturar, analisar e automatizar seus processos de negócio.
              </p>
            </div>

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <motion.div variants={itemVariants}>
                <ServiceCard 
                  title="Dados & Analytics"
                  description="Transforme dados brutos em insights valiosos. Implementamos pipelines de dados modernos e escaláveis."
                  icon={<Database className="w-7 h-7" />}
                  href="/servicos/dados-analytics"
                />
              </motion.div>
              <motion.div variants={itemVariants}>
                <ServiceCard 
                  title="Business Intelligence"
                  description="Dashboards interativos e relatórios em tempo real para monitorar seus KPIs mais importantes."
                  icon={<BarChart3 className="w-7 h-7" />}
                  href="/servicos/business-intelligence"
                />
              </motion.div>
              <motion.div variants={itemVariants}>
                <ServiceCard 
                  title="Engenharia de Dados"
                  description="Arquitetura robusta para processamento de grandes volumes de dados com segurança e performance."
                  icon={<Cpu className="w-7 h-7" />}
                  href="/servicos/engenharia-de-dados"
                />
              </motion.div>
              <motion.div variants={itemVariants}>
                <ServiceCard 
                  title="Automação (RPA)"
                  description="Automatize tarefas repetitivas e aumente a eficiência operacional da sua equipe."
                  icon={<Bot className="w-7 h-7" />}
                  href="/servicos/automacao-rpa"
                />
              </motion.div>
              <motion.div variants={itemVariants}>
                <ServiceCard 
                  title="Data Science & IA"
                  description="Implementação de modelos preditivos e IA para antecipar tendências de mercado."
                  icon={<LineChart className="w-7 h-7" />}
                  href="/servicos/data-science-ia"
                />
              </motion.div>
              <motion.div variants={itemVariants}>
                <ServiceCard 
                  title="Governança de Dados"
                  description="Garanta conformidade com LGPD, segurança e qualidade dos dados em toda a organização."
                  icon={<ShieldCheck className="w-7 h-7" />}
                  href="/servicos/governanca-de-dados"
                />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Trust Section + Testimonials */}
        <section className="py-24 bg-[#f0f7fc] border-y border-[#184E82]/10">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#0e2a47] mb-6">
                  Por que escolher a Praexis?
                </h2>
                <p className="text-lg text-[#3a5a7a] mb-8">
                  Nossa metodologia une expertise técnica com visão de negócios, garantindo que cada projeto entregue valor real e mensurável.
                </p>
                
                <ul className="space-y-4">
                  {[
                    "Equipe sênior multidisciplinar",
                    "Metodologia ágil e focada em resultados",
                    "Tecnologias modernas e escaláveis",
                    "Suporte contínuo e transferência de conhecimento"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-[#38B6E8] shrink-0 mt-0.5" />
                      <span className="text-[#2a4a65] font-medium">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-10">
                  <Link href="/sobre">
                    <button className="text-[#184E82] font-bold hover:text-[#38B6E8] transition-colors flex items-center gap-2" data-testid="button-about-link">
                      Saiba mais sobre nós <ArrowRight className="w-4 h-4" />
                    </button>
                  </Link>
                </div>
              </div>

              <div>
                <TestimonialsCarousel />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-[#0e2a47] to-[#184E82] text-white text-center">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              Pronto para transformar sua empresa?
            </h2>
            <p className="text-lg text-[#a0c4e0] mb-10 max-w-2xl mx-auto">
              Agende uma consultoria gratuita e descubra como podemos ajudar a otimizar seus processos e decisões através de dados.
            </p>
            <Link href="/contato">
              <button className="px-8 py-4 bg-[#38B6E8] text-white font-bold rounded-md text-lg hover:bg-[#38B6E8]/90 transition-all shadow-lg hover:shadow-[#38B6E8]/25 hover:-translate-y-0.5" data-testid="button-cta-contact">
                Iniciar Conversa
              </button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
