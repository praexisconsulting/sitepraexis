import { ServiceDetailPage } from "@/components/ServiceDetailPage";

export default function DadosAnalytics() {
  return (
    <ServiceDetailPage
      title="Dados & Analytics"
      subtitle="Transforme dados dispersos em insights confiáveis e acessíveis."
      deliverables={[
        "Estruturação de base analítica para decisões",
        "Modelagem dimensional (fatos/dimensões) e camadas analíticas",
        "Definição de KPIs e métricas consistentes",
        "Padronização e documentação de dados",
        "Camadas prontas para BI e análises avançadas",
        "Integração entre fontes e consolidação de indicadores",
      ]}
      bestPractices={[
        "Naming convention e padronização",
        "Linhagem e rastreabilidade",
        "Dicionário de dados e catálogo mínimo",
        "Regras de qualidade (completude, unicidade, validade)",
        "Governança de métricas (definição única de KPI)",
        "Separação por camadas (bronze/silver/gold/diamond, quando aplicável)",
      ]}
      technologies={["SQL", "Power BI", "Python", "Databricks", "Delta Lake", "APIs", "Git"]}
      faq={[
        { question: "Quanto tempo leva para estruturar uma base analítica?", answer: "Depende do volume e complexidade dos dados, mas em geral de 4 a 12 semanas para uma primeira entrega funcional com valor de negócio." },
        { question: "Vocês trabalham com qualquer fonte de dados?", answer: "Sim. Integramos CRMs, ERPs, planilhas, APIs e bancos de dados diversos em uma base analítica unificada." },
        { question: "Preciso ter um time de dados interno?", answer: "Não necessariamente. Podemos atuar como extensão do seu time ou transferir conhecimento para a equipe interna ao longo do projeto." },
      ]}
    />
  );
}
