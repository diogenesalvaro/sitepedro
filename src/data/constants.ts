export const LOGO_URL = "https://storage.googleapis.com/aistudio-user-uploads-731396701163/3z2udfxvginjxtypajfxvw/logo.png";

// Imagem circular em destaque no Hero
export const HERO_IMAGE_URL = "/hero.jpg";

// Imagem de fundo do Hero (placeholder — para trocar depois, basta salvar a foto
// policial em `public/`, ex.: `public/hero-bg.jpg`, e alterar apenas esta linha)
export const HERO_BG_IMAGE_URL = "/hero.jpg";

// Configurações de Contato & WhatsApp
export const WHATSAPP_PHONE = "5584981085040";
export const WHATSAPP_MESSAGE = "Olá! Vim pelo site do Vade Concursos e gostaria de tirar uma dúvida sobre os materiais.";
export const WHATSAPP_DISPLAY = "(84) 98108-5040";

export interface Testimonial {
  id: string;
  text: string;
  name: string;
  role: string;
  /** Marque como `false` (ou remova) ao substituir por depoimentos reais */
  isPlaceholder?: boolean;
}

/**
 * PLACEHOLDERS DE DEPOIMENTOS
 * Substitua os 3 itens abaixo pelos depoimentos reais enviados pelo cliente
 * e remova `isPlaceholder: true` (ou mude para `false`).
 */
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "depoimento-1",
    name: "Nome do Aluno 1",
    role: "Cargo / Concurso (ex.: Aprovado Polícia Penal)",
    text: "[Exemplo de depoimento] Substitua este texto pelo relato real do aluno sobre como o material ajudou na preparação.",
    isPlaceholder: true,
  },
  {
    id: "depoimento-2",
    name: "Nome do Aluno 2",
    role: "Cargo / Concurso (ex.: Aprovada Polícia Militar)",
    text: "[Exemplo de depoimento] Substitua este texto pelo relato real do aluno destacando o que mais gostou nos resumos e questões.",
    isPlaceholder: true,
  },
  {
    id: "depoimento-3",
    name: "Nome do Aluno 3",
    role: "Cargo / Concurso (ex.: Aprovado em Concurso Policial)",
    text: "[Exemplo de depoimento] Substitua este texto pelo relato real do aluno contando como organizou os estudos com o Vade Concursos.",
    isPlaceholder: true,
  },
];
