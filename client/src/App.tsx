import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Contact from "@/pages/Contact";
import DadosAnalytics from "@/pages/services/DadosAnalytics";
import BusinessIntelligence from "@/pages/services/BusinessIntelligence";
import EngenhariaDeDados from "@/pages/services/EngenhariaDeDados";
import AutomacaoRPA from "@/pages/services/AutomacaoRPA";
import DataScienceIA from "@/pages/services/DataScienceIA";
import GovernancaDeDados from "@/pages/services/GovernancaDeDados";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/sobre" component={About} />
      <Route path="/servicos" component={Services} />
      <Route path="/contato" component={Contact} />
      <Route path="/servicos/dados-analytics" component={DadosAnalytics} />
      <Route path="/servicos/business-intelligence" component={BusinessIntelligence} />
      <Route path="/servicos/engenharia-de-dados" component={EngenhariaDeDados} />
      <Route path="/servicos/automacao-rpa" component={AutomacaoRPA} />
      <Route path="/servicos/data-science-ia" component={DataScienceIA} />
      <Route path="/servicos/governanca-de-dados" component={GovernancaDeDados} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
