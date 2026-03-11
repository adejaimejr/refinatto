import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import logo from "@assets/logo_oficial_300x150_1766565864131.webp";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Início", href: "#home" },
    { name: "Quem somos", href: "#about" },
    { name: "Especialidades", href: "#services" },
    { name: "Equipe", href: "#team" },
    { name: "Contato", href: "#contact" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 transition-all duration-300 border-b border-transparent",
        mobileMenuOpen ? "z-[60] bg-white border-b-border/20" : "z-50",
        isScrolled && !mobileMenuOpen
          ? "bg-white/90 backdrop-blur-md shadow-sm border-white/20 py-2"
          : !mobileMenuOpen ? "bg-transparent py-6" : "py-4"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between relative z-[60]">
        {/* Logo */}
        <a 
          href="#home"
          className="block cursor-pointer"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <img src={logo} alt="Logo Refinatto Odontologia" className="h-12 w-auto md:h-16 transition-all" />
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors",
                isScrolled 
                  ? "text-muted-foreground hover:text-primary" 
                  : "text-primary/90 hover:text-primary font-semibold"
              )}
            >
              {link.name}
            </a>
          ))}
          <Button 
            className={cn(
              "bg-primary hover:bg-[#0D3545] text-white rounded-full px-6 shadow-md hover:shadow-lg transition-all duration-300",
              isScrolled ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"
            )}
            onClick={() => window.open("https://wa.me/5592981990000", "_blank")}
          >
            Agendar via WhatsApp
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-primary"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-[55] bg-white h-[100dvh] pt-24 px-6 animate-in fade-in duration-200 flex flex-col overflow-y-auto">
          <div className="flex flex-col space-y-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-2xl font-medium text-foreground py-2 border-b border-border/50"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <Button 
              className="w-full bg-primary text-white h-12 text-lg mt-4 shadow-lg"
              onClick={() => window.open("https://wa.me/5592981990000", "_blank")}
            >
              Agendar via WhatsApp
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
