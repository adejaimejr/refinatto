import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import aboutImage from "@assets/friendly_dentist_1766569685667.webp";

export default function About() {
  const differentials = [
    "Mais de 30 anos de história",
    "Tecnologia e equipamentos exclusivos",
    "Atendimento sem dor",
    "Planejamento digital personalizado",
    "Equipe multidisciplinar de especialistas",
    "Clínica completa em um único local"
  ];

  return (
    <section id="about" className="py-16 md:py-24 lg:py-32 bg-muted/30 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary/5 rounded-bl-full -z-10" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-accent/5 rounded-tr-full -z-10" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* Desktop Image Section */}
          <div className="relative order-2 lg:order-1 hidden lg:block">
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/10 to-accent/10 rounded-[2rem] blur-2xl opacity-70" />
            
            {/* Image Container */}
            <div className="relative rounded-[1.5rem] overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] lg:aspect-[5/4]">
              <img 
                src={aboutImage} 
                alt="Especialista da Clínica Refinatto Odontologia em Manaus realizando atendimento" 
                loading="lazy"
                className="w-full h-full object-cover object-top transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            </div>
            
            {/* Floating Card - Refined */}
            <div className="absolute -bottom-8 -right-6 md:-right-12 bg-white p-6 rounded-[1.5rem] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)] border border-border/50 max-w-[200px] hidden md:block animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.2)] transition-all duration-300">
              <div className="flex items-baseline gap-1 mb-1">
                <p className="font-heading font-bold text-4xl text-primary">30</p>
                <span className="text-2xl font-bold text-accent">+</span>
              </div>
              <p className="text-xs text-muted-foreground font-medium leading-relaxed">Anos de excelência cuidando de sorrisos.</p>
            </div>
          </div>

          <div className="order-1 lg:order-2 flex flex-col">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-6 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
              Quem somos
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6 leading-tight">
              Tradição e excelência no <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary-light">cuidado odontológico</span>
            </h2>
            
            {/* Mobile Image Section (inserted between title and text) */}
            <div className="lg:hidden mb-8 relative rounded-[1.5rem] overflow-hidden shadow-xl border-4 border-white aspect-[4/3]">
              <img 
                src={aboutImage} 
                alt="Especialista da Clínica Refinatto Odontologia em Manaus realizando atendimento" 
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </div>
            
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed max-w-[65ch]">
              Há mais de 30 anos, a Clínica Refinatto cuida de sorrisos com excelência, tecnologia e responsabilidade.
            </p>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed max-w-[65ch]">
              Reunimos em um só lugar uma equipe completa de especialistas, equipamentos modernos e um atendimento pensado para oferecer conforto, segurança e previsibilidade em cada tratamento.
            </p>

            <div className="grid sm:grid-cols-2 gap-x-4 gap-y-6 mb-12">
              {differentials.map((item, index) => (
                <div key={index} className="flex items-start gap-3 group">
                  <div className="w-6 h-6 rounded-full bg-white border border-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm group-hover:border-primary/50 transition-colors">
                    <CheckCircle2 className="text-primary w-4 h-4" />
                  </div>
                  <span className="text-foreground/90 font-medium text-sm leading-snug">{item}</span>
                </div>
              ))}
            </div>

            <Button 
              size="lg" 
              className="bg-primary text-white rounded-full px-8 h-12 shadow-lg shadow-primary/20 hover:bg-[#0D3545] hover:-translate-y-[2px] hover:shadow-[0_4px_14px_rgba(19,72,96,0.25)] transition-all duration-200 w-full sm:w-auto text-base"
              onClick={() => document.getElementById('team')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Conheça Nossa Equipe
            </Button>
          </div>

        </div>
      </div>
    </section>
  );
}
