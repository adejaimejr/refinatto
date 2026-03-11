import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const rootElement = document.getElementById("root")!;

// Limpa o conteúdo de SEO estático antes de montar o React para evitar erros de hidratação
rootElement.innerHTML = "";

createRoot(rootElement).render(<App />);

// Remove loading overlay com fade-out suave
const overlay = document.getElementById('loading-overlay');
if (overlay) {
  // Pequeno delay para garantir que o React renderizou completamente
  setTimeout(() => {
    overlay.style.opacity = '0';
    // Remove do DOM após a transição de fade
    setTimeout(() => {
      overlay.remove();
    }, 500);
  }, 100);
}
