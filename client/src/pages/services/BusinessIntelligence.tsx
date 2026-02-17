import { ServiceDetailPage } from "@/components/ServiceDetailPage";

export default function BusinessIntelligence() {
  return (
    <ServiceDetailPage
      title="Business Intelligence"
      subtitle="Dashboards rápidos, confiáveis e com storytelling de negócio."
      deliverables={[
        "Dashboards executivos e operacionais",
        "Modelagem para BI (performance e clareza)",
        "Padronização de métricas e medidas",
        "Otimização de performance e redução de complexidade",
        "Storytelling/UX para tomada de decisão",
      ]}
      bestPractices={[
        "Star schema para BI",
        "Medidas centralizadas e reutilizáveis",
        "Glossário de negócio e governança de KPIs",
        "Remoção de redundâncias e melhoria de performance",
        "Padrão visual consistente e acessível",
        "Controle de granularidade e agregações",
      ]}
      technologies={["Power BI", "Tableau", "Looker", "Looker Studio", "SQL", "DAX"]}
      faq={[
        { question: "Vocês trabalham com Power BI ou Tableau?", answer: "Trabalhamos com ambos, além de Looker e Looker Studio. Escolhemos a melhor ferramenta de acordo com o cenário e necessidade do cliente." },
        { question: "Meus dashboards estão lentos. Vocês podem otimizar?", answer: "Sim. Fazemos diagnóstico de performance, revisamos modelagem e medidas, e implementamos boas práticas para reduzir o tempo de carregamento." },
        { question: "Vocês ajudam na definição de KPIs?", answer: "Sim. Trabalhamos junto com as áreas de negócio para definir, padronizar e documentar indicadores relevantes e confiáveis." },
      ]}
    />
  );
}
