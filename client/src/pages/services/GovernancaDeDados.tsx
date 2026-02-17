import { ServiceDetailPage } from "@/components/ServiceDetailPage";

export default function GovernancaDeDados() {
  return (
    <ServiceDetailPage
      title="Governança de Dados"
      subtitle="Conformidade, segurança e confiança nos dados da organização."
      deliverables={[
        "Padrões e políticas de dados",
        "Regras de qualidade e monitoramento",
        "Documentação e dicionário de dados",
        "Padronização de métricas e ownership",
        "Apoio à conformidade (LGPD) e controles",
      ]}
      bestPractices={[
        "Data ownership (papéis e responsabilidades)",
        "Data quality por dimensão (completude, unicidade, validade)",
        "Linhagem e auditoria",
        "Glossário de negócio",
        "Controle de acesso por perfil",
        "Contratos de dados e validações automáticas (quando aplicável)",
      ]}
      technologies={["SQL", "Git", "Databricks", "Unity Catalog", "Ferramentas de Catálogo"]}
      faq={[
        { question: "Governança de dados é só para empresas grandes?", answer: "Não. Empresas de qualquer porte se beneficiam de práticas de governança. Adaptamos o nível de formalidade ao estágio de maturidade da organização." },
        { question: "Vocês ajudam com adequação à LGPD?", answer: "Sim. Apoiamos na identificação de dados sensíveis, definição de políticas de acesso e implementação de controles para conformidade com a LGPD." },
        { question: "Por onde começar com governança de dados?", answer: "Começamos com um diagnóstico do estado atual, mapeamento de dados críticos e definição de quick wins que geram valor rapidamente." },
      ]}
    />
  );
}
