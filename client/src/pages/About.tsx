import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Users, Target, Rocket } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-grow pt-32 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center mb-20"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-[#0e2a47] mb-6">Sobre a Praexis</h1>
            <p className="text-xl text-[#3a5a7a] leading-relaxed">
              Somos uma consultoria apaixonada por dados e tecnologia. Nossa missão é empoderar empresas através da inteligência analítica.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center mb-24">
             <div className="relative h-96 rounded-md overflow-hidden shadow-2xl">
               <img 
                 src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80" 
                 alt="Equipe colaborando" 
                 className="w-full h-full object-cover"
               />
               <div className="absolute inset-0 bg-[#184E82]/20 mix-blend-multiply" />
             </div>
             <div>
               <h2 className="text-3xl font-bold text-[#0e2a47] mb-6">Nossa História</h2>
               <p className="text-[#3a5a7a] mb-4 leading-relaxed">
                 Fundada com a visão de preencher a lacuna entre a complexidade técnica e a estratégia de negócios, a Praexis nasceu para descomplicar o universo de dados.
               </p>
               <p className="text-[#3a5a7a] mb-4 leading-relaxed">
                 Acreditamos que dados são apenas números se não levarem a ações concretas. Por isso, nosso foco sempre foi entregar soluções que geram ROI tangível e melhoram a vida das pessoas que utilizam nossos sistemas.
               </p>
               <p className="text-[#3a5a7a] leading-relaxed">
                 Atuamos em diversos setores, desde financeiro até varejo e saúde, sempre trazendo as melhores práticas de engenharia de software e análise de dados.
               </p>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#f0f7fc] p-8 rounded-md border border-[#184E82]/8 text-center hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 bg-[#38B6E8]/15 text-[#184E82] rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-[#0e2a47] mb-3">Missão</h3>
              <p className="text-[#3a5a7a]">Transformar organizações através da cultura data-driven, tornando processos mais inteligentes e eficientes.</p>
            </div>
            <div className="bg-[#f0f7fc] p-8 rounded-md border border-[#184E82]/8 text-center hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 bg-[#38B6E8]/15 text-[#184E82] rounded-full flex items-center justify-center mx-auto mb-6">
                <Rocket className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-[#0e2a47] mb-3">Visão</h3>
              <p className="text-[#3a5a7a]">Ser referência nacional em consultoria de Analytics e Automação, reconhecida pela excelência técnica e humana.</p>
            </div>
            <div className="bg-[#f0f7fc] p-8 rounded-md border border-[#184E82]/8 text-center hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 bg-[#38B6E8]/15 text-[#184E82] rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-[#0e2a47] mb-3">Valores</h3>
              <p className="text-[#3a5a7a]">Transparência, Excelência Técnica, Foco no Cliente e Aprendizado Contínuo.</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
