import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage1 from "../../assets/hero_1.webp";
import heroImage2 from "../../assets/hero_2.webp";
import heroImageMobile from "../../assets/hero_mobile.webp";

// Inverted order as requested
const heroImages = [heroImage2, heroImage1];

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative w-full min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0 bg-[#f8f9fa]">
        {/* Desktop Carousel */}
        <div className="hidden md:block w-full h-full">
          {heroImages.map((img, index) => (
            <picture 
              key={img} 
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                index === currentImageIndex ? "opacity-100" : "opacity-0"
              }`}
            >
              <img
                src={img}
                alt="Recepção e equipe da Clínica Refinatto Odontologia em Manaus"
                className="w-full h-full object-cover object-[right_center]" 
                fetchPriority={index === 0 ? "high" : "auto"}
              />
            </picture>
          ))}
        </div>

        {/* Mobile Static Image */}
        <div className="block md:hidden w-full h-full absolute inset-0">
          <picture className="w-full h-full">
            <img
              src={heroImageMobile}
              alt="Recepção e equipe da Clínica Refinatto Odontologia em Manaus"
              className="w-full h-full object-cover object-[75%_center]" 
              fetchPriority="high"
            />
          </picture>
        </div>

        {/* Desktop gradient - left to right */}
        <div className="absolute inset-0 z-10 hidden md:block bg-gradient-to-r from-white via-white/80 via-15% to-transparent to-40%" />
        
        {/* Mobile gradient - Restored to full white overlay from top to bottom */}
        <div className="absolute inset-0 z-10 md:hidden bg-gradient-to-b from-white via-white/90 via-50% to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl animate-fade-in-up order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 border border-primary/20 backdrop-blur-sm relative z-20">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
              Mais de 30 anos de excelência
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#134860] leading-[1.1] tracking-[-0.02em] mb-6 drop-shadow-sm relative z-20">
              Odontologia integrada, <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">tecnologia avançada</span> e cuidado em cada detalhe.
            </h1>
            
            <p className="text-lg md:text-xl text-slate-700 md:text-muted-foreground mb-8 leading-[1.625] max-w-[65ch] font-medium relative z-20">
              Na Clínica Refinatto, você encontra especialistas em diversas áreas da odontologia, com atendimento humanizado, planejamento digital e foco em resultados seguros e duradouros.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-[#0D3545] text-white rounded-full px-8 h-12 text-base shadow-lg shadow-primary/25 hover:shadow-[0_4px_14px_rgba(19,72,96,0.25)] hover:-translate-y-[2px] transition-all duration-200 ease-out"
                onClick={() => window.open("https://wa.me/5592981990000?text=Olá, gostaria de solicitar uma avaliação na Refinatto.", "_blank")}
              >
                Quero solicitar avaliação
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="rounded-full px-8 h-12 text-base border-primary/20 text-primary hover:bg-primary/5 hover:text-primary hover:border-primary/50 bg-white/50 backdrop-blur-sm group hover:-translate-y-[2px] transition-all duration-200"
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Nossas Especialidades <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
