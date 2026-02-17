import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import logoImg from "@assets/ChatGPT_Image_16_de_fev._de_2026,_00_30_19_1771216581849.png";
import logoText from "@assets/ChatGPT_Image_16_de_fev._de_2026,_00_38_25_1771216735489.png";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/sobre", label: "Sobre" },
  { href: "/servicos", label: "Serviços" },
  { href: "/contato", label: "Contato" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 border-b",
        scrolled
          ? "bg-white/90 backdrop-blur-md border-[#184E82]/10 py-3 shadow-sm"
          : "bg-transparent border-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <img
            src={logoImg}
            alt="Praexis Consulting"
            className="h-14 w-auto object-contain"
            data-testid="img-logo-navbar"
          />
          <img
            src={logoText}
            alt="Praexis"
            className="h-8 w-auto object-contain"
            data-testid="img-logo-text-navbar"
          />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-[#38B6E8] relative py-1",
                location === link.href ? "text-[#184E82] font-semibold" : "text-[#3a5a7a]",
                location === link.href && "after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#38B6E8]"
              )}
              data-testid={`link-nav-${link.label.toLowerCase()}`}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/contato">
            <button
              className="px-5 py-2.5 bg-[#184E82] text-white text-sm font-semibold rounded-md hover:bg-[#184E82]/90 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
              data-testid="button-nav-contact"
            >
              Fale Conosco
            </button>
          </Link>
        </nav>

        <button 
          className="md:hidden p-2 text-[#0e2a47]"
          onClick={() => setIsOpen(!isOpen)}
          data-testid="button-mobile-menu"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-[#184E82]/10 shadow-xl md:hidden flex flex-col p-4 animate-in slide-in-from-top-5">
          {NAV_LINKS.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={cn(
                "py-4 border-b border-[#184E82]/5 last:border-0 text-lg font-medium",
                location === link.href ? "text-[#184E82]" : "text-[#3a5a7a]"
              )}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-4">
            <Link href="/contato" onClick={() => setIsOpen(false)}>
              <button className="w-full px-5 py-3 bg-[#184E82] text-white font-semibold rounded-md">
                Fale Conosco
              </button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
