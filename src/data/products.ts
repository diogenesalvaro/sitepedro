/**
 * ============================================================================
 * FONTE ÚNICA DE DADOS DOS PRODUTOS — VADE CONCURSOS
 * ============================================================================
 * Os produtos abaixo são exemplos (placeholders).
 * Para adicionar, editar ou remover um produto, basta alterar o array `PRODUCTS`
 * abaixo — o catálogo, os filtros e os cards serão atualizados automaticamente,
 * sem precisar mexer no layout.
 *
 * Dica: coloque as imagens de capa em `public/materiais/` e referencie como
 * `/materiais/nome-da-imagem.png`.
 */

export type TipoMaterial =
  | "Materiais isolados"
  | "Vade Mecum"
  | "Cadernos de questões"
  | "Combo completo";

export interface Product {
  /** Identificador único interno */
  id: string;
  /** Trecho amigável para a URL (ex.: "combo-policia-penal-pe-2026") */
  slug: string;
  /** Nome exibido no card e na página de detalhes */
  nome: string;
  /** Concurso / área (usado no filtro "Concurso") */
  concurso: string;
  /** Tipo do produto (usado no filtro "Tipo de material") */
  tipoMaterial: TipoMaterial;
  /** Preço atual exibido em destaque (ex.: "R$ 77") */
  preco: string;
  /** Preço antigo riscado (opcional) */
  precoAntigo?: string;
  /** Texto de parcelamento (opcional, ex.: "12x de R$ 7,70") */
  parcelamento?: string;
  /** Resumo curto exibido no card da vitrine */
  descricaoCurta: string;
  /** Texto completo exibido na página de detalhes do produto */
  descricaoCompleta: string;
  /** Caminho da imagem/capa (ex.: "/materiais/policia-penal-pe.png") */
  imagem: string;
  /** Link de pagamento externo (ex.: Kiwify) */
  linkCheckout: string;
  /** Selo de destaque opcional no topo do card (ex.: "Mais Vendido") */
  tag?: string;
  /** Nota opcional (ex.: 4.9) */
  avaliacao?: number;
  /** Quantidade de avaliações opcional */
  avaliacoes?: number;
  /** Lista opcional de itens inclusos para a página de detalhes */
  destaques?: string[];
}

export const TIPOS_MATERIAL: readonly ("Todos" | TipoMaterial)[] = [
  "Todos",
  "Materiais isolados",
  "Vade Mecum",
  "Cadernos de questões",
  "Combo completo",
] as const;

export const PRODUCTS: Product[] = [
  {
    id: "policia-penal-pe",
    slug: "combo-policia-penal-pe-2026",
    nome: "Combo Polícia Penal PE 2026 (PPPE)",
    concurso: "Polícia Penal",
    tipoMaterial: "Combo completo",
    preco: "R$ 77",
    precoAntigo: "R$ 197",
    parcelamento: "12x de R$ 7,70",
    descricaoCurta:
      "PDFs esquematizados, legislação estadual comentada, +1.500 questões gabaritadas e cronograma tático de reta final.",
    descricaoCompleta:
      "O Combo Polícia Penal PE 2026 (PPPE) foi estruturado para quem deseja estudar de forma direta, organizada e alinhada ao edital. Reúne resumos esquematizados com Visual Law, legislação estadual e de execução penal comentadas artigo por artigo, além de um caderno com mais de 1.500 questões gabaritadas da banca e cronograma tático de reta final. Todo o material é entregue em PDF de alta resolução para leitura digital ou impressão, com acesso imediato após a confirmação do pagamento.",
    imagem: "/materiais/policia-penal-pe.png",
    linkCheckout: "https://pay.kiwify.com.br/ZoOCK5D",
    tag: "Edital Iminente 🔥",
    avaliacao: 4.9,
    avaliacoes: 382,
    destaques: [
      "PDFs esquematizados com foco total no edital PPPE",
      "Legislação Estadual e Execução Penal comentadas",
      "+1.500 questões gabaritadas da banca",
      "Cronograma tático de reta final",
    ],
  },
  {
    id: "redacao-pppe",
    slug: "curso-redacao-nota-maxima-pppe-2026",
    nome: "Curso de Redação Nota Máxima PPPE 2026",
    concurso: "Redação & Discursivas",
    tipoMaterial: "Materiais isolados",
    preco: "R$ 47",
    precoAntigo: "R$ 147",
    parcelamento: "12x de R$ 4,70",
    descricaoCurta:
      "Estruturas prontas, temas quentes de Segurança Pública de PE, critérios da banca e folhas de treino oficial.",
    descricaoCompleta:
      "O Curso de Redação Nota Máxima PPPE 2026 oferece um passo a passo objetivo para dominar a prova discursiva. Inclui estruturas prontas e modelos comentados, repertórios e temas prováveis voltados à Segurança Pública de Pernambuco, explicação detalhada dos critérios de correção da banca examinadora e folhas oficiais para treino. Ideal para destravar a escrita e ganhar pontos decisivos na classificação.",
    imagem: "/materiais/redacao-pppe.png",
    linkCheckout: "https://pay.kiwify.com.br/ZoOCK5D",
    tag: "Diferencial Aprovado ✍️",
    avaliacao: 5.0,
    avaliacoes: 219,
    destaques: [
      "Estruturas prontas e modelos de redação comentados",
      "Temas quentes focados na Segurança Pública de PE",
      "Critérios de correção detalhados da banca examinadora",
      "Folhas de treino oficial e técnicas anti-bloqueio",
    ],
  },
  {
    id: "combo-pmma",
    slug: "combo-completo-pmma-2026",
    nome: "Combo Completo PMMA 2026 (Soldado & Oficial)",
    concurso: "Polícia Militar",
    tipoMaterial: "Combo completo",
    preco: "R$ 87",
    precoAntigo: "R$ 247",
    parcelamento: "12x de R$ 8,70",
    descricaoCurta:
      "Teoria esquematizada completa, Vade Mecum com legislação militar do MA e banco de questões fundamentado.",
    descricaoCompleta:
      "O Combo Completo PMMA 2026 reúne todo o conteúdo necessário para a preparação de Soldado e Oficial da Polícia Militar do Maranhão. Você recebe a teoria esquematizada das disciplinas do concurso, Vade Mecum organizado com a legislação militar do estado e um banco de questões com gabarito fundamentado. Material 100% em PDF, pronto para baixar e estudar offline.",
    imagem: "/materiais/combo-pmma.png",
    linkCheckout: "https://pay.kiwify.com.br/ZoOCK5D",
    tag: "Mais Vendido 🚀",
    avaliacao: 4.9,
    avaliacoes: 467,
    destaques: [
      "Teoria esquematizada de todas as matérias do concurso",
      "Vade Mecum com Legislação Militar do Maranhão",
      "Banco de questões com gabarito fundamentado",
      "Acesso imediato e atualizações pós-edital",
    ],
  },
  {
    id: "policia-penal-pb",
    slug: "policia-penal-paraiba-pppb-reta-final",
    nome: "Polícia Penal da Paraíba (PPPB - Reta Final)",
    concurso: "Polícia Penal",
    tipoMaterial: "Cadernos de questões",
    preco: "R$ 67",
    precoAntigo: "R$ 197",
    parcelamento: "12x de R$ 6,70",
    descricaoCurta:
      "Caderno verticalizado conforme o edital da PB com questões comentadas de Direito e específicas para revisão.",
    descricaoCompleta:
      "O material Polícia Penal da Paraíba (PPPB - Reta Final) foi pensado para revisão estratégica por meio de resolução intensiva de questões e resumos diretos. Traz conteúdo verticalizado conforme o edital da PB, mapas mentais de alta retenção, questões comentadas de Direito e matérias específicas e revisão dos tópicos com maior incidência em prova.",
    imagem: "/materiais/policia-penal-pb.png",
    linkCheckout: "https://pay.kiwify.com.br/ZoOCK5D",
    tag: "Super Completo 🎯",
    avaliacao: 4.8,
    avaliacoes: 315,
    destaques: [
      "Conteúdo verticalizado conforme o edital da PB",
      "Resumos visuais e mapas mentais de alta retenção",
      "Questões comentadas de Direito e específicas",
      "Revisão estratégica dos assuntos de maior incidência",
    ],
  },
];

/**
 * Lista dinâmica de concursos gerada automaticamente a partir dos produtos.
 * Ao adicionar um produto com um novo concurso, ele aparece no filtro sem
 * precisar editar nenhum componente.
 */
export const CONCURSOS_FILTRO: string[] = [
  "Todos",
  ...Array.from(new Set(PRODUCTS.map((product) => product.concurso))),
];

/** Utilitário para localizar um produto pelo slug da URL */
export const getProductBySlug = (slug: string): Product | undefined =>
  PRODUCTS.find((product) => product.slug === slug);
