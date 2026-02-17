import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useSubmitContact } from "@/hooks/use-contact";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactSchema, type InsertContactSubmission } from "@shared/schema";
import { Loader2, Send } from "lucide-react";
import { useState } from "react";
import { 
  Form, 
  FormControl, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  const mutation = useSubmitContact();
  const [honeypot, setHoneypot] = useState("");
  
  const form = useForm<InsertContactSubmission>({
    resolver: zodResolver(insertContactSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      message: ""
    }
  });

  const onSubmit = (data: InsertContactSubmission) => {
    if (honeypot) return;
    mutation.mutate(data, {
      onSuccess: () => {
        form.reset();
      }
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-grow pt-32 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-[#0e2a47] mb-6">
                Vamos conversar?
              </h1>
              <p className="text-xl text-[#3a5a7a] mb-10 leading-relaxed">
                Estamos prontos para entender seus desafios e propor as melhores soluções em dados e tecnologia. Preencha o formulário e entraremos em contato rapidamente.
              </p>
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-bold text-[#0e2a47] mb-2">Endereço</h3>
                  <p className="text-[#3a5a7a]">Av. Paulista, 1000 - Bela Vista<br />São Paulo - SP, 01310-100</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#0e2a47] mb-2">Contato</h3>
                  <p className="text-[#3a5a7a]">contato@praexisconsulting.com.br<br />(11) 3333-4444</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#0e2a47] mb-2">Horário de Atendimento</h3>
                  <p className="text-[#3a5a7a]">Segunda a Sexta<br />09:00 - 18:00</p>
                </div>
              </div>
            </div>

            <div className="bg-[#f0f7fc] p-8 md:p-10 rounded-md border border-[#184E82]/10 shadow-xl">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  {/* Honeypot - invisible to users */}
                  <div className="absolute opacity-0 pointer-events-none" style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true">
                    <label htmlFor="website_url">Website</label>
                    <input
                      type="text"
                      id="website_url"
                      name="website_url"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nome Completo</FormLabel>
                        <FormControl>
                          <Input placeholder="Seu nome" className="bg-white border-[#184E82]/15" {...field} data-testid="input-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Corporativo</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="nome@empresa.com" className="bg-white border-[#184E82]/15" {...field} data-testid="input-email" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="company"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Empresa</FormLabel>
                          <FormControl>
                            <Input placeholder="Nome da sua empresa" className="bg-white border-[#184E82]/15" {...field} value={field.value || ''} data-testid="input-company" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Como podemos ajudar?</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Descreva brevemente seu projeto ou desafio..." 
                            className="bg-white border-[#184E82]/15 min-h-[150px] resize-none" 
                            {...field}
                            data-testid="input-message"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <button 
                    type="submit" 
                    disabled={mutation.isPending}
                    className="w-full py-3 bg-[#184E82] text-white font-bold rounded-md hover:bg-[#184E82]/90 transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-[#184E82]/25 disabled:opacity-70"
                    data-testid="button-submit-contact"
                  >
                    {mutation.isPending ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      <>
                        Enviar Mensagem
                        <Send className="w-5 h-5" />
                      </>
                    )}
                  </button>

                  {mutation.isSuccess && (
                    <p className="text-green-600 text-center font-medium" data-testid="text-success-message">
                      Mensagem enviada com sucesso!
                    </p>
                  )}
                  {mutation.isError && (
                    <p className="text-red-600 text-center font-medium" data-testid="text-error-message">
                      Não foi possível enviar agora. Tente novamente em instantes.
                    </p>
                  )}
                </form>
              </Form>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
