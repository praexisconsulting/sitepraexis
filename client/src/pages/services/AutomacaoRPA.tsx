import { ServiceDetailPage } from "@/components/ServiceDetailPage";

export default function AutomacaoRPA() {
  return (
    <ServiceDetailPage
      title="Automação (RPA)"
      subtitle="Elimine tarefas manuais e ganhe velocidade com automações seguras."
      deliverables={[
        "Automação de rotinas administrativas/operacionais",
        "Integrações entre sistemas (e-mail, planilhas, ERPs)",
        "Fluxos com aprovações e trilha de auditoria",
        "Bots para tarefas repetitivas",
        "Padronização e documentação dos fluxos",
      ]}
      bestPractices={[
        "Governança de automações (padrões e versionamento)",
        "Logs e rastreabilidade",
        "Tratamento de exceções",
        "Controle de acessos e permissões",
        "Monitoramento e manutenção",
      ]}
      technologies={["Power Automate", "Power Apps", "SharePoint", "Teams", "APIs", "SQL"]}
      faq={[
        { question: "Qual tipo de processo pode ser automatizado?", answer: "Qualquer processo repetitivo e baseado em regras: envio de relatórios, preenchimento de planilhas, integrações entre sistemas, aprovações, e muito mais." },
        { question: "A automação substitui pessoas?", answer: "Não. A automação libera as pessoas de tarefas repetitivas para que possam focar em atividades estratégicas e de maior valor para o negócio." },
        { question: "Preciso de licenças especiais?", answer: "Depende da ferramenta escolhida. Orientamos sobre o melhor modelo de licenciamento conforme o volume e complexidade das automações." },
      ]}
    />
  );
}
