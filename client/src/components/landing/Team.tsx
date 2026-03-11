import { Card, CardContent, CardHeader } from "@/components/ui/card";
import joseImg from "@assets/dr_melo_1766567392582.webp";
import cintiaImg from "@assets/dra_cintia_1766567120140.jpeg";
import daniloImg from "@assets/dr_danilo_1766567275086.jpeg";
import gabriellyImg from "@assets/dra_gabrielly_1766567140557.jpg";
import julianaImg from "@assets/dra_juliana_1766567221263.jpg";
import cleiaImg from "@assets/WMA_2744_1767523060509.JPEG";

const team = [
  {
    name: "Dra. Cléia Marinho",
    role: "Sócia",
    specialty: "Periodontia e Implantodontia",
    cro: "CRO-AM 1381",
    image: cleiaImg
  },
  {
    name: "Dr. José Nunes de Mello",
    role: "Responsável Técnico e Sócio",
    specialty: "Mestre e Doutor em Prótese Dentária",
    cro: "CRO-AM 1399",
    image: joseImg
  },
  {
    name: "Dra. Cíntia Iara Carvalhal",
    role: "Especialista",
    specialty: "Mestre e Doutora em Odontopediatria",
    cro: "CRO-AM 2120",
    image: cintiaImg
  },
  {
    name: "Dr. Danilo Marinho",
    role: "Especialista",
    specialty: "Endodontia e Bucomaxilofacial",
    cro: "CRO-AM 4746",
    image: daniloImg
  },
  {
    name: "Dra. Gabrielly Pinheiro",
    role: "Especialista",
    specialty: "Harmonização Orofacial",
    cro: "CRO-AM 6057",
    image: gabriellyImg
  },
  {
    name: "Dra. Juliana Kaspars",
    role: "Especialista",
    specialty: "Ortodontia",
    cro: "CRO-AM 2843",
    image: julianaImg
  }
];

export default function Team() {
  return (
    <section id="team" className="py-24 bg-secondary/5 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Nossa Equipe
          </h2>
          <p className="text-muted-foreground text-lg">
            Nossa equipe é formada por profissionais experientes, com atuação acadêmica e clínica, comprometidos com a excelência em cada atendimento.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <Card key={index} className="overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300 group bg-white h-full flex flex-col">
              <CardHeader className="p-0">
                <div className="aspect-[4/5] overflow-hidden bg-slate-100 relative">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <p className="text-white font-medium">{member.specialty}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6 text-center flex-grow flex flex-col justify-center">
                <h3 className="font-heading font-bold text-xl text-primary mb-1 group-hover:text-secondary transition-colors">{member.name}</h3>
                <p className="text-sm font-medium text-accent mb-2">{member.specialty}</p>
                {member.role !== "Especialista" && (
                  <span className="inline-block px-3 py-1 bg-primary/5 text-primary text-xs rounded-full font-medium mb-2 mx-auto">
                    {member.role}
                  </span>
                )}
                <p className="text-xs text-muted-foreground mt-auto">{member.cro}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
