import { ServiceDetailPage } from "@/components/ServiceDetailPage";

export default function EngenhariaDeDados() {
  return (
    <ServiceDetailPage
      title="Engenharia de Dados"
      subtitle="Pipelines robustos, escaláveis e prontos para produção."
      deliverables={[
        "Pipelines ETL/ELT (batch e incremental)",
        "Integração de fontes (CRM, ERP, APIs, planilhas)",
        "Orquestração e automação de cargas",
        "Modelagem e disponibilização de dados para consumo",
        "Monitoramento e confiabilidade dos jobs",
      ]}
      bestPractices={[
        "Incremental load e idempotência",
        "Versionamento de schema e contratos (quando aplicável)",
        "Observabilidade (logs, métricas, alertas)",
        "Particionamento e otimização",
        "Tratamento de erros e reprocessamento controlado",
      ]}
      technologies={["Databricks", "PySpark", "Python", "SQL", "Delta Lake", "APIs", "Git"]}
      faq={[
        { question: "Qual a diferença entre ETL e ELT?", answer: "ETL transforma os dados antes de carregar no destino. ELT carrega primeiro e transforma depois, aproveitando o poder de processamento do destino. Escolhemos a abordagem mais adequada ao cenário." },
        { question: "Vocês trabalham com dados em tempo real?", answer: "Sim. Podemos implementar pipelines de streaming e near real-time conforme a necessidade do negócio, usando ferramentas como Databricks e Spark Structured Streaming." },
        { question: "Como garantem que os dados estão corretos?", answer: "Aplicamos testes de qualidade, validações automatizadas e monitoramento contínuo para garantir integridade e confiabilidade dos dados processados." },
      ]}
    />
  );
}
