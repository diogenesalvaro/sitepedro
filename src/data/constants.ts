export const LOGO_URL = "https://storage.googleapis.com/aistudio-user-uploads-731396701163/3z2udfxvginjxtypajfxvw/logo.png";

// Imagem circular em destaque no Hero
export const HERO_IMAGE_URL = "/hero.jpg";

// Imagem de fundo do Hero (public/hero-fundo.png)
export const HERO_BG_IMAGE_URL = "/hero-fundo.png";

// Configurações de Contato & WhatsApp
export const WHATSAPP_PHONE = "5584981085040";
export const WHATSAPP_MESSAGE = "Olá! Vim pelo site do Vade Concursos e gostaria de tirar uma dúvida sobre os materiais.";
export const WHATSAPP_DISPLAY = "(84) 98108-5040";

export interface Testimonial {
  id: string;
  text: string;
  name: string;
  role: string;
  initials?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "depoimento-1",
    name: "Felipe Macena",
    role: "Aprovado PMPB",
    initials: "FM",
    text: "O excelente material de vocês foi primordial para a minha aprovação na PMPB.",
  },
  {
    id: "depoimento-2",
    name: "Aluno aprovado",
    role: "PPES e PPMG",
    initials: "A",
    text: "Eu e minha esposa estamos aprovados na PPES e também na PPMG, na objetiva e na redação. Obrigado pelas apostilas.",
  },
  {
    id: "depoimento-3",
    name: "Aluno aprovado",
    role: "PMTO",
    initials: "A",
    text: "Utilizei o material de vocês para a PMTO no ano passado, gostei bastante. Inclusive, fui aprovado lá.",
  },
];
