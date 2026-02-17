import { Link } from "wouter";
import { Linkedin, Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0e2a47] text-[#c0d8ec] py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 items-stretch">

          <div className="flex flex-col justify-between">
            <div>
              <h3 className="text-white font-semibold mb-6">Praexis Consultoria</h3>
              <p className="text-[#7a9fbe] text-sm leading-relaxed">
                Transformamos dados complexos em estratégias claras. Consultoria especializada em Analytics, BI e Automação para impulsionar o seu negócio.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <h3 className="text-white font-semibold mb-6">Navegação</h3>
              <ul className="space-y-3">
                <li><Link href="/" className="text-[#7a9fbe] hover:text-white transition-colors">Home</Link></li>
                <li><Link href="/sobre" className="text-[#7a9fbe] hover:text-white transition-colors">Sobre Nós</Link></li>
                <li><Link href="/servicos" className="text-[#7a9fbe] hover:text-white transition-colors">Serviços</Link></li>
                <li><Link href="/contato" className="text-[#7a9fbe] hover:text-white transition-colors">Contato</Link></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <h3 className="text-white font-semibold mb-6">Contato</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-[#7a9fbe] text-sm">
                  <MapPin className="w-5 h-5 text-[#38B6E8] shrink-0" />
                  <span>Av. Paulista, 1000 - Bela Vista<br />São Paulo - SP</span>
                </li>
                <li className="flex items-center gap-3 text-[#7a9fbe] text-sm">
                  <Phone className="w-5 h-5 text-[#38B6E8] shrink-0" />
                  <span>(11) 3333-4444</span>
                </li>
                <li className="flex items-center gap-3 text-[#7a9fbe] text-sm">
                  <Mail className="w-5 h-5 text-[#38B6E8] shrink-0" />
                  <span>contato@praexisconsulting.com.br</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <h3 className="text-white font-semibold mb-6">Siga-nos</h3>
              <div className="flex flex-wrap gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-[#184E82] flex items-center justify-center text-[#7a9fbe] hover:bg-[#38B6E8] hover:text-white transition-all" aria-label="LinkedIn">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-[#184E82] flex items-center justify-center text-[#7a9fbe] hover:bg-[#38B6E8] hover:text-white transition-all" aria-label="Instagram">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-[#184E82] flex items-center justify-center text-[#7a9fbe] hover:bg-[#38B6E8] hover:text-white transition-all" aria-label="Facebook">
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#184E82]/40 mt-12 pt-8 text-center text-[#5a8aab] text-sm">
          &copy; {new Date().getFullYear()} Praexis Consultoria. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
