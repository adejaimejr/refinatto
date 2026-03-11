import { Instagram, MapPin, Mail, Phone, Clock, Heart } from "lucide-react";
import logo from "@assets/logo_oficial_300x150-dark_1766573758969.webp";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#0f3a4d] text-white pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-24 mb-16">
          
          {/* Brand & About */}
          <div className="space-y-8 flex flex-col items-center lg:items-start h-full justify-center">
            <div className="max-w-xs md:max-w-sm w-full">
              <img src={logo} alt="Logo Refinatto Odontologia" className="w-full h-auto" />
            </div>
            <p className="text-gray-300 leading-relaxed text-lg max-w-sm font-light text-justify lg:text-left">
              Tradição, tecnologia e atendimento humanizado. Cuidamos do seu sorriso com a excelência que você merece há mais de 30 anos.
            </p>
          </div>

          {/* Contact & Hours */}
          <div className="space-y-8">
            <h4 className="text-2xl font-bold text-white mb-6">Contato & Localização</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white flex-shrink-0 group-hover:bg-white group-hover:text-[#0f3a4d] transition-colors duration-300">
                  <MapPin size={20} />
                </div>
                <span className="text-gray-200 leading-relaxed group-hover:text-white transition-colors">
                  Av. Umberto Calderaro, 455<br />
                  Cristal Tower, Sala 1216<br/>
                  Adrianópolis, Manaus - AM
                </span>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white flex-shrink-0 group-hover:bg-white group-hover:text-[#0f3a4d] transition-colors duration-300">
                  <Instagram size={20} />
                </div>
                <a 
                  href="https://www.instagram.com/refinatto_odontologia" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-200 group-hover:text-white transition-colors hover:underline"
                >
                  @refinatto_odontologia
                </a>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white flex-shrink-0 group-hover:bg-white group-hover:text-[#0f3a4d] transition-colors duration-300">
                  <Phone size={20} />
                </div>
                <a 
                  href="tel:+5592981990000"
                  className="text-gray-200 group-hover:text-white transition-colors text-lg font-medium hover:underline"
                >
                  (92) 98199-0000
                </a>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white flex-shrink-0 group-hover:bg-white group-hover:text-[#0f3a4d] transition-colors duration-300">
                  <Mail size={20} />
                </div>
                <a 
                  href="mailto:contato@refinatto.com.br"
                  className="text-gray-200 group-hover:text-white transition-colors hover:underline"
                >
                  contato@refinatto.com.br
                </a>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white flex-shrink-0 group-hover:bg-white group-hover:text-[#0f3a4d] transition-colors duration-300">
                  <Clock size={20} />
                </div>
                <div className="text-gray-200 group-hover:text-white transition-colors">
                  <p>Seg - Sex: 08:30h às 20h</p>
                  <p>Sáb: 08:30h às 14h</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Map */}
          <div className="space-y-6 flex flex-col h-full">
             <h4 className="text-2xl font-bold text-white mb-6">
                <a 
                  href="https://maps.google.com/?q=REFINATTO+Odontologia+Integrada,Manaus" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:underline hover:text-accent transition-colors"
                >
                  Como Chegar
                </a>
             </h4>
             <a 
                href="https://maps.google.com/?q=REFINATTO+Odontologia+Integrada,Manaus" 
                target="_blank" 
                rel="noopener noreferrer"
                className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl flex-1 min-h-[300px] relative group block cursor-pointer"
             >
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.964573734751!2d-60.0103125!3d-3.1040674!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x926c05605fa5c34b%3A0x1bf43a109c607d06!2sREFINATTO%20Odontologia%20Integrada!5e0!3m2!1spt-BR!2sbr!4v1766572977253!5m2!1spt-BR!2sbr" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="transition-all duration-500 pointer-events-none"
                />
                <div className="absolute inset-0 border-4 border-white/5 pointer-events-none rounded-2xl group-hover:border-white/20 transition-colors" />
             </a>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col items-center justify-center gap-4 text-white/40 text-sm">
          <p>© 2026 Refinatto Odontologia Integrada.</p>
          <div className="flex items-center gap-1.5 opacity-70 hover:opacity-100 transition-opacity">
            <span>Criado com</span>
            <Heart size={14} className="text-red-400 fill-red-400 animate-pulse" />
            <span>por</span>
            <a 
              href="https://i92tecnologia.com.br" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="font-semibold text-white hover:text-accent transition-colors border-b border-transparent hover:border-accent"
            >
              i92Tech
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
