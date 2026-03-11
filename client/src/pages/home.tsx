import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Services from "@/components/landing/Services";
import About from "@/components/landing/About";
import Footer from "@/components/landing/Footer";
import Team from "@/components/landing/Team";
import ctaBg from "@assets/generated_images/happy_patient_perfect_smile.webp";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { ImagePreloader } from "@/components/ImagePreloader";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-body text-foreground overflow-x-hidden selection:bg-accent/30">
      <ImagePreloader />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Team />
        
        {/* Premium CTA Section */}
        <section className="relative py-32 overflow-hidden group">
          {/* Background Image with Parallax-like feel */}
          <div className="absolute inset-0 z-0">
            <img 
              src={ctaBg} 
              alt="Sorriso Perfeito" 
              className="w-full h-full object-cover transform scale-105 group-hover:scale-110 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#134860]/95 via-[#134860]/80 to-transparent md:to-[#134860]/40" />
          </div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-2xl text-white">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-heading leading-tight tracking-tight text-white">
                <span className="block md:inline">Seu sorriso</span>
                <span className="block md:inline"> merece um </span>
                <span className="block md:inline text-white">cuidado completo</span>
              </h2>
              <p className="text-white/90 text-xl mb-10 leading-relaxed font-light">
                Agende sua avaliação e conheça a experiência Refinatto. Segurança, tecnologia e previsibilidade em cada detalhe do seu tratamento.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg"
                  className="bg-white text-primary hover:bg-slate-100 font-bold h-14 px-8 rounded-full shadow-2xl hover:shadow-white/20 transition-all hover:-translate-y-1 text-base"
                  onClick={() => window.open("https://wa.me/5592981990000", "_blank")}
                >
                  Falar com um especialista
                </Button>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
