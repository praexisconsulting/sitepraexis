import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  href?: string;
  delay?: number;
}

export function ServiceCard({ title, description, icon, href = "/servicos", delay = 0 }: ServiceCardProps) {
  return (
    <div 
      className="group bg-white p-8 rounded-md shadow-sm border border-[#184E82]/8 hover:shadow-xl hover:border-[#184E82]/15 hover:-translate-y-0.5 transition-all duration-300 flex flex-col h-full"
      style={{ animationDelay: `${delay}ms` }}
      data-testid={`card-service-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="w-14 h-14 rounded-md bg-[#38B6E8]/10 text-[#184E82] flex items-center justify-center mb-6 group-hover:bg-[#184E82] group-hover:text-white transition-colors duration-300">
        {icon}
      </div>
      
      <h3 className="text-xl font-bold text-[#0e2a47] mb-3 group-hover:text-[#184E82] transition-colors">
        {title}
      </h3>
      
      <p className="text-[#3a5a7a] text-sm leading-relaxed mb-6 flex-grow">
        {description}
      </p>

      <div className="pt-4 border-t border-[#184E82]/5 mt-auto">
        <Link href={href} className="inline-flex items-center text-sm font-semibold text-[#184E82] group-hover:translate-x-1 transition-transform" data-testid={`link-saiba-mais-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          Saiba mais <ArrowRight className="w-4 h-4 ml-1" />
        </Link>
      </div>
    </div>
  );
}
