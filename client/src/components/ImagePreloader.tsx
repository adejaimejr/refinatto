import { useImagePreload } from "@/hooks/use-image-preload";

// About
import aboutImage from "@assets/friendly_dentist_1766569685667.webp";

// Services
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

// Team (PNGs only, as per conversion, but wait, Team had some JPGs. I should include JPGs too if I want to preload them, user said "todas as outras". I'll include the JPGs too)
import joseImg from "@assets/dr_melo_1766567392582.webp";
import cintiaImg from "@assets/dra_cintia_1766567120140.jpeg";
import daniloImg from "@assets/dr_danilo_1766567275086.jpeg";
import gabriellyImg from "@assets/dra_gabrielly_1766567140557.jpg";
import julianaImg from "@assets/dra_juliana_1766567221263.jpg";
import cleiaImg from "@assets/WMA_2744_1767523060509.JPEG";

// Hero Images
import heroImg1 from "../assets/hero_1.webp";
import heroImg2 from "../assets/hero_2.webp";

// Footer
import logoFooter from "@assets/logo_oficial_300x150-dark_1766573758969.webp";

const imagesToPreload = [
  heroImg1, heroImg2,
  aboutImage,
  implantImg, alignerImg, digitalImg, harmonyImg, 
  periodonticsImg, prosthesisImg, aestheticImg, endodonticsImg, 
  bucoImg, rehabImg, pediatricImg,
  joseImg, cintiaImg, daniloImg, gabriellyImg, julianaImg, cleiaImg,
  logoFooter
];

export function ImagePreloader() {
  useImagePreload(imagesToPreload, 1500); // 1.5s delay
  return null;
}
