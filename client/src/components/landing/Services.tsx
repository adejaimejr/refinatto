import { 
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import implantImg from "@assets/generated_images/dental_implant_procedure_close_up.webp";
import alignerImg from "@assets/generated_images/invisible_orthodontic_aligners.webp";
import digitalImg from "@assets/generated_images/digital_dentistry_scanning.webp";
import harmonyImg from "@assets/generated_images/facial_harmonization_concept.webp";
import periodonticsImg from "@assets/generated_images/periodontics_gum_health.webp";
import prosthesisImg from "@assets/generated_images/dental_prosthesis_crown.webp";
import aestheticImg from "@assets/generated_images/aesthetic_dentistry_restoration.webp";
import endodonticsImg from "@assets/generated_images/modern_endodontics_equipment.webp";
import bucoImg from "@assets/generated_images/maxillofacial_surgery_concept.webp";
import rehabImg from "@assets/generated_images/oral_rehabilitation_smile.webp";
import pediatricImg from "@assets/generated_images/pediatric_dentistry_office.webp";

const allServices = [
  {
    title: "Ortodontia",
    description: "Correção do posicionamento dentário com aparelhos modernos e alinhadores invisíveis.",
    image: alignerImg,
  },
  {
    title: "Implantodontia",
    description: "Recupere a função e a estética do seu sorriso com implantes de alta tecnologia.",
    image: implantImg,
  },
  {
    title: "Odontologia Digital",
    description: "Precisão absoluta com escaneamento intraoral e planejamento digital do sorriso.",
    image: digitalImg,
  },
  {
    title: "Harmonização Orofacial",
    description: "Equilíbrio das proporções faciais para realçar sua beleza natural com naturalidade.",
    image: harmonyImg,
  },
  {
    title: "Periodontia",
    description: "Prevenção e tratamento das doenças da gengiva e tecidos de sustentação dos dentes.",
    image: periodonticsImg,
  },
  {
    title: "Prótese Dentária",
    description: "Reabilitação funcional e estética com próteses fixas e removíveis de alta qualidade.",
    image: prosthesisImg,
  },
  {
    title: "Dentística",
    description: "Restaurações estéticas, facetas em resina e lentes de contato dental.",
    image: aestheticImg,
  },
  {
    title: "Endodontia",
    description: "Tratamento de canal moderno e indolor, realizado com tecnologia Easy Root Pro para máxima precisão.",
    image: endodonticsImg,
  },
  {
    title: "Cirurgia Bucomaxilofacial",
    description: "Diagnóstico e tratamento cirúrgico de problemas funcionais e estéticos da face.",
    image: bucoImg,
  },
  {
    title: "Reabilitação Oral",
    description: "Planejamento integrado para devolver a função mastigatória e a estética do sorriso.",
    image: rehabImg,
  },
  {
    title: "Odontopediatria",
    description: "Cuidado especializado e preventivo para a saúde bucal de bebês e crianças.",
    image: pediatricImg,
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            Especialidades Premium
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Combinamos ciência, arte e tecnologia para oferecer tratamentos odontológicos de excelência em todas as áreas.
          </p>
        </div>

        {/* Unified Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {allServices.map((service, index) => (
            <div 
              key={index} 
              className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-slate-100 hover:border-primary/20 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
              onClick={() => window.open(`https://wa.me/5592981990000?text=Olá, tenho interesse em ${service.title} e gostaria de agendar uma avaliação.`, "_blank")}
            >
              {/* Image Container */}
              <div className="relative h-52 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                
                {/* Overlay Title on Mobile/Card */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white drop-shadow-md">{service.title}</h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1">
                  {service.description}
                </p>
                
                {/* Subtle Action - Arrow Icon instead of Button */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <span className="text-sm font-semibold text-primary group-hover:translate-x-1 transition-transform">
                    Saiba mais
                  </span>
                  <div className="w-8 h-8 rounded-full bg-primary/5 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
