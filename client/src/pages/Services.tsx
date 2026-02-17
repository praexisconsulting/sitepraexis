import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServiceCard } from "@/components/ServiceCard";
import { Database, BarChart3, Cpu, Bot, ShieldCheck, LineChart } from "lucide-react";

const SERVICES = [
  {
    title: "Dados & Analytics",
    description: "Estruturamos sua base de dados para garantir integridade e acessibilidade. Criamos data warehouses e data lakes modernos.",
    icon: <Database className="w-8 h-8" />,
    href: "/servicos/dados-analytics",
  },
  {
    title: "Business Intelligence",
    description: "Desenvolvimento de dashboards em Power BI, Tableau ou Looker. Visualize seus indicadores em tempo real.",
    icon: <BarChart3 className="w-8 h-8" />,
    href: "/servicos/business-intelligence",
  },
  {
    title: "Engenharia de Dados",
    description: "Pipelines ETL/ELT robustos. Integração de fontes de dados diversas (CRM, ERP, APIs, Planilhas) em um único lugar.",
    icon: <Cpu className="w-8 h-8" />,
    href: "/servicos/engenharia-de-dados",
  },
  {
    title: "Automação (RPA)",
    description: "Elimine tarefas manuais e repetitivas. Robôs de software que trabalham 24/7 com precisão e velocidade.",
    icon: <Bot className="w-8 h-8" />,
    href: "/servicos/automacao-rpa",
  },
  {
    title: "Data Science & IA",
    description: "Modelos preditivos para churn, vendas, e segmentação de clientes. Use a IA a favor do seu negócio.",
    icon: <LineChart className="w-8 h-8" />,
    href: "/servicos/data-science-ia",
  },
  {
    title: "Governança de Dados",
    description: "Garanta a conformidade com LGPD, segurança da informação e qualidade dos dados em toda a organização.",
    icon: <ShieldCheck className="w-8 h-8" />,
    href: "/servicos/governanca-de-dados",
  }
];

export default function Services() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f0f7fc]">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-[#0e2a47] mb-6">
              Nossos Serviços
            </h1>
            <p className="text-xl text-[#3a5a7a]">
              Soluções completas para cada etapa da jornada de dados da sua empresa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <ServiceCard 
                key={index}
                title={service.title}
                description={service.description}
                icon={service.icon}
                href={service.href}
                delay={index * 100}
              />
            ))}
          </div>

          {/* Process Section */}
          <div className="mt-32">
            <h2 className="text-3xl font-bold text-center text-[#0e2a47] mb-16">Como Trabalhamos</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { step: "01", title: "Imersão", desc: "Entendemos profundamente seu negócio e seus desafios." },
                { step: "02", title: "Planejamento", desc: "Desenhamos a melhor arquitetura e estratégia de solução." },
                { step: "03", title: "Execução", desc: "Desenvolvimento ágil com entregas constantes e validação." },
                { step: "04", title: "Evolução", desc: "Monitoramento e melhoria contínua dos resultados." }
              ].map((item, i) => (
                <div key={i} className="relative">
                  <div className="text-6xl font-black text-[#184E82]/10 absolute -top-8 -left-4 z-0">
                    {item.step}
                  </div>
                  <div className="relative z-10 pt-4 pl-4">
                    <h3 className="text-xl font-bold text-[#0e2a47] mb-2">{item.title}</h3>
                    <p className="text-[#3a5a7a] text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
