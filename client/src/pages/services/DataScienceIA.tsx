import { ServiceDetailPage } from "@/components/ServiceDetailPage";

export default function DataScienceIA() {
  return (
    <ServiceDetailPage
      title="Data Science & IA"
      subtitle="IA aplicada ao negócio: previsões, segmentação e decisões melhores."
      deliverables={[
        "Modelos preditivos (churn, demanda, vendas)",
        "Segmentação e clustering",
        "Classificação e scoring",
        "Pipeline de features e preparação de dados",
        "Validação e métricas de performance",
      ]}
      bestPractices={[
        "Separação treino/validação/teste",
        "Reprodutibilidade (dados/código versionados)",
        "Monitoramento de drift/performance",
        "Explainability quando necessário",
        "Boas práticas de privacidade e uso responsável",
      ]}
      technologies={["Python", "Pandas", "Scikit-learn", "PySpark", "Databricks", "SQL"]}
      faq={[
        { question: "Preciso de muitos dados para usar IA?", answer: "Depende do problema. Alguns modelos funcionam bem com poucos dados, enquanto outros exigem volumes maiores. Avaliamos viabilidade antes de iniciar." },
        { question: "Os modelos funcionam em produção?", answer: "Sim. Entregamos modelos prontos para produção, com monitoramento e pipeline automatizado de retreino quando necessário." },
        { question: "Vocês garantem explicabilidade dos modelos?", answer: "Sim. Quando o contexto exige transparência (como crédito ou saúde), utilizamos técnicas de explainability para que as decisões dos modelos sejam compreensíveis." },
      ]}
    />
  );
}
