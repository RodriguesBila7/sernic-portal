export type SectionId =
  | 'inicio'
  | 'sobre'
  | 'investigacao'
  | 'procurados'
  | 'denuncia'
  | 'noticias'
  | 'direccoes'
  | 'legislacao'
  | 'contactos';

export type ForensicIconKey =
  | 'lupa'
  | 'luva'
  | 'marca'
  | 'pasta'
  | 'fita'
  | 'bloco'
  | 'pegada'
  | 'lanterna'
  | 'detective';

export interface SectionMeta {
  id: SectionId;
  title: string;
  hint?: string;
}

export const SECTIONS: readonly SectionMeta[] = [
  { id: 'inicio', title: 'Início' },
  { id: 'sobre', title: 'Sobre', hint: 'Missão, visão e valores' },
  { id: 'investigacao', title: 'Investigação', hint: 'Siga as pistas de uma investigação' },
  { id: 'procurados', title: 'Procurados', hint: 'Pesquisar fichas por nome ou província' },
  { id: 'denuncia', title: 'Denúncia', hint: 'Partilhar uma informação' },
  { id: 'noticias', title: 'Notícias', hint: 'Comunicados e actualidade' },
  { id: 'direccoes', title: 'Direcções', hint: 'Atendimento nas províncias' },
  { id: 'legislacao', title: 'Legislação', hint: 'Leis e regulamentos' },
  { id: 'contactos', title: 'Contactos', hint: 'Telefone, email e endereço' },
] as const;

export const ORBIT_SECTIONS = SECTIONS.slice(1);

export const THEME_BANNERS: Record<SectionId, [string, string, ForensicIconKey[]]> = {
  inicio: [
    'Ciência forense',
    'ADN, impressões digitais e balística ajudam a reconstruir os factos.',
    ['detective', 'lupa', 'pegada'],
  ],
  sobre: [
    'A importância da ética',
    'A justiça procura-se sem comprometer os direitos de cada pessoa.',
    ['luva', 'lupa'],
  ],
  investigacao: [
    'O local do crime',
    'Tudo começa aqui: o menor vestígio pode mudar o rumo do caso.',
    ['detective', 'lanterna'],
  ],
  procurados: [
    'Interrogatório de suspeitos',
    'Estratégia e rigor, sempre dentro da lei.',
    ['lanterna', 'detective'],
  ],
  denuncia: [
    'Entrevista a testemunhas',
    'Cada relato pode esclarecer contradições e completar a cronologia.',
    ['marca', 'pasta'],
  ],
  noticias: [
    'Tecnologia na investigação',
    'Análise de dados e perícia digital reforçam os métodos tradicionais.',
    ['fita', 'pasta'],
  ],
  direccoes: [
    'Recolha de provas',
    'Provas físicas, digitais e testemunhais, preservadas e documentadas.',
    ['bloco', 'fita'],
  ],
  legislacao: [
    'Estudos de caso',
    'Aprender com casos passados melhora a investigação futura.',
    ['bloco', 'pegada'],
  ],
  contactos: [
    'Introdução à investigação criminal',
    'Recolher provas, analisar factos e descobrir a verdade.',
    ['marca', 'luva'],
  ],
};

export const FORENSIC_ICONS: Record<ForensicIconKey, string> = {
  lupa: '<svg viewBox="0 0 100 100" stroke="#1d1b1a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><circle cx="40" cy="40" r="28" fill="#cfe9f5" stroke-width="8"/><path d="M60 60l28 28" stroke-width="12"/></svg>',
  luva: '<svg viewBox="0 0 100 100" stroke="#1d1b1a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M28 92V60L14 42q-2-9 7-7l11 12V16q5-8 10 0v26V9q5-8 10 0v33V13q5-8 10 0v31V23q5-8 10 0v45L64 92Z" fill="#4f9ac4"/></svg>',
  marca: '<svg viewBox="0 0 100 100" stroke="#1d1b1a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M62 14l28 70H64Z" fill="#b89b28"/><path d="M20 14h42l8 74H10Z" fill="#f2cd30"/><path d="M36 38l8-6v36" fill="none" stroke-width="8"/></svg>',
  pasta: '<svg viewBox="0 0 100 100" stroke="#1d1b1a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M8 22h32l8 9h42v55H8Z" fill="#c9975a"/><path d="M14 34h70v12H14Z" fill="#fff"/><path d="M8 42h82v44H8Z" fill="#e4b672"/></svg>',
  fita: '<svg viewBox="0 0 100 100" stroke="#1d1b1a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M50 48h44v30H50Z" fill="#e9b93f"/><ellipse cx="38" cy="38" rx="30" ry="18" fill="#f6cf63"/><path d="M8 38v28q10 18 42 12V56q-32 6-42-18" fill="#e9b93f"/><ellipse cx="38" cy="38" rx="11" ry="6" fill="#8a6d28"/></svg>',
  bloco: '<svg viewBox="0 0 100 100" stroke="#1d1b1a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M24 10h58v80H24Z" fill="#e8dabc"/><path d="M16 22h16M16 36h16M16 50h16M16 64h16M16 78h16" stroke-width="5"/><path d="M42 30h28M42 44h28M42 58h18" fill="none"/></svg>',
  pegada: '<svg viewBox="0 0 100 100" stroke="#1d1b1a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><g fill="#8b8e8d"><path d="M34 8q30-6 32 26 0 16-10 28H36Q22 42 24 26q2-14 10-18Z"/><rect x="36" y="68" width="22" height="24" rx="10"/></g><path d="M32 22h30M30 34h34M34 46h28" /></svg>',
  lanterna: '<svg viewBox="0 0 100 100" stroke="#1d1b1a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><g transform="rotate(35 50 50)"><path d="M28 10h44L62 36H38Z" fill="#8b8e8d"/><rect x="38" y="36" width="24" height="56" rx="6" fill="#4d5052"/><ellipse cx="50" cy="12" rx="22" ry="7" fill="#f6e3b0"/><circle cx="50" cy="52" r="4" fill="#ddd"/></g></svg>',
  detective: '<svg viewBox="0 0 100 100" stroke="#1d1b1a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M12 96q4-34 24-38h28q22 4 26 38Z" fill="#5e452f"/><circle cx="50" cy="48" r="18" fill="#e3b06f"/><path d="M30 40h40v9H54l-4-4-4 4H30Z" fill="#555"/><path d="M14 34q36-12 72 0-36 12-72 0ZM30 30q2-26 20-22 20-4 20 22Z" fill="#6b4c32"/><path d="M40 68l10 28 10-28" fill="#555"/></svg>',
};

export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export function isSectionId(id: string): id is SectionId {
  return SECTIONS.some((s) => s.id === id);
}
