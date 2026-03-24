export const navLinks = [
  { label: "A Portal", href: "/a-portal" },
  { label: "Serviços", href: "/servicos" },
  { label: "Carreiras", href: "/carreiras" },
  { label: "Contato", href: "/contato" }
];

export const socialLinks = [
  { platform: "facebook", url: "https://facebook.com/portalpublicidade" },
  { platform: "instagram", url: "https://instagram.com/portalpublicidade" },
  { platform: "linkedin", url: "https://linkedin.com/company/portalpublicidade" },
  { platform: "tiktok", url: "https://tiktok.com/@portalpublicidade" }
];

export const hero = {
  headline: "Nosso negócio é entender do seu.",
  subheadline: "50 ANOS DE LEGADO",
  ctaLabel: "Fale com a gente",
  ctaHref: "/contato",
  ctaTarget: "#sobre",
  scrollText: "Role para explorar"
};

export const about = {
  sectionTag: "CONHEÇA A PORTAL",
  headline: "Mais de 50 anos construindo o futuro do seu negócio.",
  body: "Somos a agência de publicidade que não apenas executa, mas mergulha no seu negócio de forma consultiva e ativa. Do planejamento estratégico à criação de campanhas de alta performance, contribuímos diretamente para gerar resultados que transformam marcas.",
  tags: ["COMUNICAÇÃO", "ESTRATÉGIA", "CONSULTORIA"],
  backgroundWord: "legado",
  videoUrl: "https://www.youtube.com/embed/iJq7ImHFUok" // atualizado
};

export const bigNumbers = [
  { icon: "clock", value: "+50 ANOS", label: "Acompanhando a evolução de marcas e mercados." },
  { icon: "users", value: "+300 CLIENTES", label: "Histórias de sucesso construídas com confiança." },
  { icon: "star", value: "EQUIPE PRO", label: "Mais de 60 especialistas apaixonados por comunicação." },
  { icon: "user-check", value: "LEGADO", label: "Especializados em criar significado e resultados para as marcas." }
];

export const bus = [
  {
    icon: "tr",
    title: "Trade & Retail",
    tagline: "PONTOS DE CONTATO VENDEM",
    description: "Conectamos marcas ao varejo com excelência de entrega técnica e resultados consistentes. Do planejamento à execução no PDV.",
    tags: ["TRADE", "PDV", "VAREJO"],
    href: "/servicos/trade-retail",
    imageUrl: "/trade_retail_bu_1774379683702.png"
  },
  {
    icon: "pc",
    title: "People & Culture",
    tagline: "CULTURA QUE GERA IMPACTO",
    description: "A gente transforma cultura em experiência. Engajamento end-to-end nas jornadas de equipes, campanhas de incentivo, canais de comunicação e endomarketing.",
    tags: ["CULTURA", "ENDOMARKETING", "D&I"],
    href: "/servicos/people-culture",
    imageUrl: "/people_culture_bu_1774379817050.png"
  },
  {
    icon: "hw",
    title: "Health & Wellness",
    tagline: "COMUNICAÇÃO QUE CUIDA",
    description: "Cuidamos de marcas que cuidam de pessoas. Ajudamos ecossistemas de saúde a levar bem-estar e conexões mais saudáveis com expertise técnica.",
    tags: ["SAÚDE", "BEM-ESTAR", "FARMACÊUTICO"],
    href: "/servicos/health-wellness",
    imageUrl: "/health_wellness_bu_1774379840360.png"
  },
  {
    icon: "re",
    title: "Real Estate",
    tagline: "PRECISÃO NO MERCADO IMOBILIÁRIO",
    description: "Impulsionamos empreendimentos imobiliários com precisão do pré-lançamento à manutenção da marca, com agilidade nas entregas de ponta a ponta.",
    tags: ["IMOBILIÁRIO", "CAMPANHAS", "LANÇAMENTOS"],
    href: "/servicos/real-estate",
    imageUrl: "/real_estate_bu_1774379870084.png"
  }
];

export const ecosystem = [
  {
    name: "Live Marketing",
    description: "Uma empresa de live marketing especialista em eventos e ativações.",
    logoUrl: "/empresas/live.svg"
  },
  {
    name: "Grou",
    description: "Consultoria de cultura, marca e treinamento que constrói narrativas para empresas em movimento.",
    logoUrl: "/empresas/grou.svg"
  },
  {
    name: "Beat",
    description: "Agência de marketing esportivo focada no universo do beach tennis.",
    logoUrl: "/empresas/beat.svg"
  },
  {
    name: "Linq",
    description: "A Linq é uma solução em performance baseada em inteligência artificial e dados.",
    logoUrl: "/empresas/linq.svg"
  }
];

export const footer = {
  ctaHeadline: "Conectamos estratégia e inovação para gerar resultados ainda melhores.",
  ctaLabel: "Fale com a gente",
  ctaHref: "/contato",
  contact: {
    email: "portal@portalpublicidade.com.br",
    phones: ["+55 19 3294-8458"]
  },
  copyrightYear: new Date().getFullYear()
};

export const portfolioClients = [
  { id: "3z", name: "3Z Realty", logo_url: "/clientes/3z.svg" },
  { id: "azul", name: "Azul Linhas Aéreas", logo_url: "/clientes/azul.svg" },
  { id: "bild", name: "Bild", logo_url: "/clientes/bild.svg" },
  { id: "cia", name: "Cia Athletica", logo_url: "/clientes/cia_athletica.svg" },
  { id: "claro", name: "Claro", logo_url: "/clientes/claro.svg" },
  { id: "cogna", name: "Cogna", logo_url: "/clientes/cogna.svg" },
  { id: "jti", name: "JTI", logo_url: "/clientes/jti.svg" },
  { id: "montreal", name: "Montreal", logo_url: "/clientes/montreal.svg" },
  { id: "sylvamo", name: "Sylvamo", logo_url: "/clientes/sylvamo.svg" }
];

export const mockedTestimonials = [
  {
    id: "t1",
    client_name: "Azul Linhas Aéreas",
    quote: "A expertise técnica e o entendimento do mercado construíram uma parceria de longa data que só traz resultados ano após ano.",
    author_name: "Diretor de Marketing",
    author_role: "Azul",
    author_avatar_url: "",
    clients: { logo_url: "/clientes/azul.svg" }
  },
  {
    id: "t2",
    client_name: "Claro",
    quote: "Uma agência que não apenas executa, mas mergulha na cultura da marca desenvolvendo narrativas e experiências únicas.",
    author_name: "Head de Comunicação",
    author_role: "Claro Brasil",
    author_avatar_url: "",
    clients: { logo_url: "/clientes/claro.svg" }
  },
  {
    id: "t3",
    client_name: "Bild",
    quote: "Conectar tradição com inovação nunca é fácil, mas na Portal encontramos o olhar estético e a agilidade nas entregas de ponta a ponta.",
    author_name: "Gerente Produto",
    author_role: "Bild",
    author_avatar_url: "",
    clients: { logo_url: "/clientes/bild.svg" }
  },
  {
    id: "t4",
    client_name: "Cogna",
    quote: "Velocidade impressionante ao adaptar conceitos globais para a nossa realidade. É a segurança que precisamos.",
    author_name: "Coordenador",
    author_role: "Cogna Educação",
    author_avatar_url: "",
    clients: { logo_url: "/clientes/cogna.svg" }
  }
];
