import type { Lang } from './i18n';
import type { SectionId } from './sections';

export interface SubUnit {
  id: string;
  article: string;
  group?: Record<Lang, string>;
  name: Record<Lang, string>;
  direction?: Record<Lang, string>;
  summary: Record<Lang, string>;
  functions: Record<Lang, string[]>;
}

export interface CentralUnit {
  id: string;
  alinea: string;
  articleRef: string;
  label: Record<Lang, string>;
  shortTag: Record<Lang, string>;
  leadership: Record<Lang, string>;
  description: Record<Lang, string>;
  highlights?: Record<Lang, string[]>;
  subUnits?: readonly SubUnit[];
  targetSection: SectionId;
  // Percent position on the 8-point symmetrical constellation (viewBox 1000 x 760)
  left: number;
  top: number;
}

export const CENTRAL_UNITS: readonly CentralUnit[] = [
  {
    id: 'direccao-geral',
    alinea: 'a)',
    articleRef: 'Arts. 21.º, 22.º–26.º',
    label: {
      pt: 'Direcção-Geral',
      en: 'General Directorate',
    },
    shortTag: {
      pt: 'AL. A) · ARTS. 22.º–26.º',
      en: 'PARA. A) · ARTS. 22–26',
    },
    leadership: {
      pt: 'Dirigida por um Director-Geral, coadjuvado por um Director-Geral Adjunto, nomeados em comissão de serviço pelo Primeiro-Ministro, sob proposta do Procurador-Geral da República (mandato de 3 anos, renovável uma vez).',
      en: 'Headed by a Director-General assisted by a Deputy Director-General, appointed by the Prime Minister upon proposal of the Attorney General (3-year term, renewable once).',
    },
    description: {
      pt: 'Órgão superior de direcção, orientação, coordenação estratégica e representação institucional do SERNIC a nível nacional.',
      en: 'Top executive body responsible for direction, strategic coordination, and institutional representation of SERNIC nationwide.',
    },
    subUnits: [
      {
        id: 'dg',
        article: 'Art. 23.º',
        name: { pt: 'Director-Geral', en: 'Director-General' },
        summary: {
          pt: 'Dirige, orienta, coordena e representa o SERNIC, convoca órgãos colectivos, expede directivas e assegura planos de actividades e orçamento.',
          en: 'Directs, guides, coordinates, and represents SERNIC, chairs collective bodies, issues directives, and oversees plans and budget.',
        },
        functions: {
          pt: [
            'Dirigir, orientar, coordenar e representar o SERNIC;',
            'Convocar e presidir às sessões dos órgãos colectivos;',
            'Emitir directivas, ordens e instruções de serviço;',
            'Submeter a proposta do Plano Estratégico ao Conselho Coordenador;',
            'Nomear e exonerar dirigentes (excepto os previstos no Art. 5.º, n.º 3, al. c);',
            'Coordenar investigações complexas que envolvam mais de uma unidade orgânica.',
          ],
          en: [
            'Direct, guide, coordinate, and represent SERNIC;',
            'Convene and preside over collective bodies;',
            'Issue directives, orders, and service instructions;',
            'Submit the Strategic Plan proposal to the Coordinating Council;',
            'Appoint and dismiss managers (except those under Art. 5(3)(c));',
            'Coordinate complex investigations involving multiple organic units.',
          ],
        },
      },
      {
        id: 'dga',
        article: 'Art. 25.º',
        name: { pt: 'Director-Geral Adjunto', en: 'Deputy Director-General' },
        summary: {
          pt: 'Coadjuva o Director-Geral, substitui-o nas suas ausências e coordena as estruturas operacionais e administrativo-financeiras designadas.',
          en: 'Assists the Director-General, substitutes in absences, and coordinates assigned operational and administrative-financial structures.',
        },
        functions: {
          pt: [
            'Exercer competências delegadas pelo Director-Geral e substituí-lo nas ausências;',
            'Coordenar estruturas operacionais de investigação criminal e administrativo-financeiras.',
          ],
          en: [
            'Exercise powers delegated by the Director-General and substitute during absences;',
            'Coordinate assigned operational criminal investigation and administrative-financial units.',
          ],
        },
      },
      {
        id: 'gab-dg',
        article: 'Art. 26.º',
        name: { pt: 'Gabinete do Director-Geral', en: 'Office of the Director-General' },
        direction: {
          pt: 'Dirigido por Chefe de Gabinete (estatuto de Chefe de Departamento Central, Sub-Inspector ou Perito).',
          en: 'Led by a Chief of Staff (Central Department Head rank, Sub-Inspector or Expert).',
        },
        summary: {
          pt: 'Gabinete de apoio directo ao Director-Geral e ao Director-Geral Adjunto.',
          en: 'Direct support office for the Director-General and Deputy Director-General.',
        },
        functions: {
          pt: [
            'Organizar o programa de trabalho do Director-Geral e Adjunto;',
            'Elaborar convocatórias e documentação para reuniões;',
            'Secretariar e apoiar técnica e administrativamente a direcção;',
            'Organizar tramitação de despachos, arquivo e controlo de execução das decisões.',
          ],
          en: [
            'Organize the work schedule of the Director-General and Deputy;',
            'Prepare notices and documentation for meetings;',
            'Provide technical and administrative secretariat support;',
            'Manage dispatch processing, archives, and decision tracking.',
          ],
        },
      },
    ],
    targetSection: 'sobre',
    left: 50,
    top: 7,
  },
  {
    id: 'inspeccao',
    alinea: 'b)',
    articleRef: 'Arts. 21.º, 36.º',
    label: {
      pt: 'Inspecção Nacional',
      en: 'National Inspectorate',
    },
    shortTag: {
      pt: 'AL. B) · ART. 36.º',
      en: 'PARA. B) · ART. 36',
    },
    leadership: {
      pt: 'Dirigida por um Inspector Nacional com categoria de Inspector ou Especialista, nomeado pelo Procurador-Geral da República.',
      en: 'Headed by a National Inspector (Inspector or Specialist rank), appointed by the Attorney General.',
    },
    description: {
      pt: 'Unidade orgânica de controlo inspectivo, integridade, disciplina e conformidade legal em todas as unidades do SERNIC.',
      en: 'Organic unit responsible for inspection, integrity, discipline, and legal compliance across all SERNIC units.',
    },
    highlights: {
      pt: [
        'Realizar inspecções, inquéritos e sindicâncias às unidades orgânicas do SERNIC;',
        'Zelar pelo cumprimento das normas de funcionamento, ética e disciplina;',
        'Recolher informação sobre o serviço e mérito dos membros;',
        'Propor medidas para melhoria da integridade e desempenho do serviço;',
        'Contribuir para o cumprimento das leis, regulamentos e instruções de serviço.',
      ],
      en: [
        'Conduct inspections, inquiries, and audits of SERNIC units;',
        'Enforce operating standards, ethics, and staff discipline;',
        'Collect information on service performance and member merit;',
        'Propose measures to enhance integrity and operational quality;',
        'Ensure compliance with laws, regulations, and service instructions.',
      ],
    },
    targetSection: 'sobre',
    left: 82,
    top: 21,
  },
  {
    id: 'direccoes-nacionais',
    alinea: 'c)',
    articleRef: 'Arts. 21.º, 27.º–30.º e 37.º–40.º',
    label: {
      pt: 'Direcções Nacionais',
      en: 'National Directorates',
    },
    shortTag: {
      pt: 'AL. C) · ARTS. 27.º–30.º · 37.º–40.º',
      en: 'PARA. C) · ARTS. 27–30 · 37–40',
    },
    leadership: {
      pt: 'Cada Direcção Nacional é dirigida a nível central por um Director Nacional nomeado pelo Procurador-Geral da República.',
      en: 'Each National Directorate is headed centrally by a National Director appointed by the Attorney General.',
    },
    description: {
      pt: 'Integram as 4 Direcções técnicas de investigação e perícia (Subsecção I) e as 4 Direcções de controlo e apoio ao desenvolvimento institucional (Subsecção III).',
      en: 'Comprise the 4 technical investigation and forensic Directorates (Subsection I) and the 4 internal control and institutional support Directorates (Subsection III).',
    },
    subUnits: [
      {
        id: 'diic',
        article: 'Art. 27.º',
        group: { pt: 'Natureza Técnica', en: 'Technical Nature' },
        name: {
          pt: 'Direcção de Investigação e Instrução Criminal',
          en: 'Criminal Investigation and Instruction Directorate',
        },
        direction: {
          pt: 'Director Nacional com categoria de Inspector.',
          en: 'National Director (Inspector rank).',
        },
        summary: {
          pt: 'Realiza investigação e instrução preparatória dos processos-crime, recolha de provas e integra as Unidades Especializadas.',
          en: 'Performs criminal investigation and preliminary instruction, gathers evidence, and integrates the Specialized Units.',
        },
        functions: {
          pt: [
            'Realizar os actos necessários à investigação e instrução preparatória dos processos-crime;',
            'Proceder à recolha de elementos probatórios;',
            'Coligir, analisar e tratar informação criminal para prevenção e combate à criminalidade;',
            'Integrar as Unidades Especializadas previstas na Lei n.º 5/2025.',
          ],
          en: [
            'Carry out investigation and preliminary instruction of criminal cases;',
            'Collect evidentiary elements;',
            'Compile, analyze, and process criminal intelligence;',
            'Integrate the Specialized Units established by Law No. 5/2025.',
          ],
        },
      },
      {
        id: 'dio',
        article: 'Art. 28.º',
        group: { pt: 'Natureza Técnica', en: 'Technical Nature' },
        name: {
          pt: 'Direcção de Investigação Operativa',
          en: 'Operative Investigation Directorate',
        },
        direction: {
          pt: 'Director Nacional com categoria de Inspector.',
          en: 'National Director (Inspector rank).',
        },
        summary: {
          pt: 'Conduz a recolha sistemática e análise de informação operativa criminal e vigilância sobre indivíduos e locais suspeitos.',
          en: 'Conducts systematic operative intelligence gathering, analysis, and surveillance of suspects and high-risk locations.',
        },
        functions: {
          pt: [
            'Recolher, investigar e processar informação operativa de natureza criminal;',
            'Coligir, analisar e tratar informação para prevenção e repressão da criminalidade;',
            'Realizar vigilância sobre indivíduos e locais suspeitos, nos termos da lei;',
            'Coordenar com demais sectores a acção operativa de busca de informação criminal.',
          ],
          en: [
            'Collect, investigate, and process operative criminal intelligence;',
            'Analyze intelligence for crime prevention and enforcement;',
            'Conduct lawful surveillance of suspects and locations;',
            'Coordinate intelligence-gathering operations with partner agencies.',
          ],
        },
      },
      {
        id: 'dtc',
        article: 'Art. 29.º',
        group: { pt: 'Natureza Técnica', en: 'Technical Nature' },
        name: {
          pt: 'Direcção da Técnica Criminalística',
          en: 'Forensic Science Directorate',
        },
        direction: {
          pt: 'Director Nacional com categoria de Especialista.',
          en: 'National Director (Specialist rank).',
        },
        summary: {
          pt: 'Coordena e executa perícias criminalísticas, recolha e tratamento de vestígios e laboratórios forenses.',
          en: 'Coordinates and executes forensic examinations, crime-scene evidence processing, and forensic laboratories.',
        },
        functions: {
          pt: [
            'Coordenar, supervisionar e executar perícias criminalísticas;',
            'Pesquisar, revelar, recolher, transportar, registar e tratar vestígios no local do facto;',
            'Aprovisionar equipamentos e reagentes para os laboratórios de criminalística;',
            'Pesquisar e difundir metodologias científicas e emitir pareceres técnico-científicos.',
          ],
          en: [
            'Coordinate, supervise, and execute forensic examinations;',
            'Locate, collect, transport, record, and process crime-scene traces;',
            'Supply equipment and reagents to forensic laboratories;',
            'Research scientific methodologies and issue technical opinions.',
          ],
        },
      },
      {
        id: 'dirp',
        article: 'Art. 30.º',
        group: { pt: 'Natureza Técnica', en: 'Technical Nature' },
        name: {
          pt: 'Direcção de Identificação e Registo Policial',
          en: 'Identification and Police Records Directorate',
        },
        direction: {
          pt: 'Director Nacional com categoria de Especialista.',
          en: 'National Director (Specialist rank).',
        },
        summary: {
          pt: 'Gere bancos de identificação, livro de denúncias, cadastro policial, pessoas desaparecidas e certidões de registo policial.',
          en: 'Manages identification databases, report books, criminal records, missing persons registries, and police certificates.',
        },
        functions: {
          pt: [
            'Recolher, processar e conservar dados individualizadores de suspeitos e condenados;',
            'Emitir certidão de registo policial a requerimento dos interessados;',
            'Gerir o banco de dados de identificação, livro de denúncias e catálogos criminais;',
            'Difundir informação para identificação de pessoas procuradas e desaparecidas.',
          ],
          en: [
            'Collect, process, and preserve identifying data of suspects and convicts;',
            'Issue police record certificates upon request;',
            'Manage identification databases, report books, and crime registries;',
            'Disseminate information to identify wanted and missing persons.',
          ],
        },
      },
      {
        id: 'dcii',
        article: 'Art. 37.º',
        group: { pt: 'Apoio e Controlo', en: 'Support & Control' },
        name: {
          pt: 'Direcção de Contra-inteligência Interna',
          en: 'Internal Counter-Intelligence Directorate',
        },
        direction: {
          pt: 'Director Nacional (Inspector ou Especialista).',
          en: 'National Director (Inspector or Specialist rank).',
        },
        summary: {
          pt: 'Assegura o controlo operativo interno dos membros, prevenção de desvios e verificação de antecedentes.',
          en: 'Ensures internal operational oversight of personnel, misconduct prevention, and vetting.',
        },
        functions: {
          pt: [
            'Efectuar o controlo operativo dos membros desde a nomeação até à cessação;',
            'Identificar e investigar causas de comportamentos desviantes;',
            'Informar sobre antecedentes para funções de direcção, chefia e confiança;',
            'Monitorar transferências, destacamentos, processos disciplinares e desligamentos.',
          ],
          en: [
            'Perform operational oversight of personnel throughout tenure;',
            'Identify and investigate causes of deviant conduct;',
            'Provide background reports for leadership and trust positions;',
            'Track transfers, deployments, disciplinary outcomes, and separations.',
          ],
        },
      },
      {
        id: 'dalf',
        article: 'Art. 38.º',
        group: { pt: 'Apoio e Controlo', en: 'Support & Control' },
        name: {
          pt: 'Direcção de Administração, Logística e Finanças',
          en: 'Administration, Logistics and Finance Directorate',
        },
        direction: {
          pt: 'Director Nacional nomeado pelo PGR.',
          en: 'National Director appointed by the Attorney General.',
        },
        summary: {
          pt: 'Prepara e executa o orçamento, logística, património, aquisições de bens e manutenção de infra-estruturas.',
          en: 'Prepares and executes the budget, logistics, assets, procurement, and facility maintenance.',
        },
        functions: {
          pt: [
            'Preparar, executar e controlar o orçamento do SERNIC;',
            'Aprovisionar e distribuir materiais logísticos, meios e equipamentos;',
            'Elaborar relatórios de prestação de contas e gerir o património;',
            'Assegurar manutenção, segurança e conservação das infra-estruturas.',
          ],
          en: [
            'Prepare, execute, and oversee the SERNIC budget;',
            'Procure and distribute logistical supplies and equipment;',
            'Prepare accountability reports and manage assets;',
            'Maintain and protect institutional facilities and infrastructure.',
          ],
        },
      },
      {
        id: 'drh',
        article: 'Art. 39.º',
        group: { pt: 'Apoio e Controlo', en: 'Support & Control' },
        name: {
          pt: 'Direcção de Recursos Humanos',
          en: 'Human Resources Directorate',
        },
        direction: {
          pt: 'Director Nacional nomeado pelo PGR.',
          en: 'National Director appointed by the Attorney General.',
        },
        summary: {
          pt: 'Administra o pessoal, processos individuais, avaliação de desempenho, assistência médica/social e formação.',
          en: 'Manages personnel, individual records, performance reviews, medical/social assistance, and training.',
        },
        functions: {
          pt: [
            'Gerir recursos humanos e actualizar processos individuais e base de dados;',
            'Acompanhar instrução de processos disciplinares e avaliação de desempenho;',
            'Controlar efectividade, assiduidade e assistência médica/social;',
            'Garantir a formação e desenvolvimento profissional do pessoal.',
          ],
          en: [
            'Administer staff and maintain personnel files and databases;',
            'Track disciplinary proceedings and performance evaluations;',
            'Oversee attendance, medical care, and social assistance programs;',
            'Ensure ongoing training and professional development.',
          ],
        },
      },
      {
        id: 'daj',
        article: 'Art. 40.º',
        group: { pt: 'Apoio e Controlo', en: 'Support & Control' },
        name: {
          pt: 'Direcção de Assuntos Jurídicos',
          en: 'Legal Affairs Directorate',
        },
        direction: {
          pt: 'Director Nacional nomeado pelo PGR.',
          en: 'National Director appointed by the Attorney General.',
        },
        summary: {
          pt: 'Elabora pareceres jurídicos, propostas legislativas, interpretação de normas e patrocínio jurídico ao pessoal.',
          en: 'Produces legal opinions, draft legislation, regulatory interpretation, and legal defense for staff.',
        },
        functions: {
          pt: [
            'Elaborar estudos, pareceres e propostas de legislação para o SERNIC;',
            'Preparar instruções para correcta aplicação da legislação vigente;',
            'Manter actualizada a legislação, jurisprudência e doutrina;',
            'Garantir o patrocínio jurídico e judiciário ao pessoal nos termos da lei.',
          ],
          en: [
            'Draft legal studies, opinions, and legislation proposals;',
            'Prepare guidelines for accurate enforcement of laws;',
            'Maintain up-to-date legislation, case law, and legal doctrine;',
            'Provide legal and judicial representation to staff as provided by law.',
          ],
        },
      },
    ],
    targetSection: 'direccoes',
    left: 90,
    top: 50,
  },
  {
    id: 'interpol',
    alinea: 'd)',
    articleRef: 'Arts. 21.º, 41.º',
    label: {
      pt: 'Gabinete da INTERPOL',
      en: 'INTERPOL Bureau',
    },
    shortTag: {
      pt: 'AL. D) · ART. 41.º',
      en: 'PARA. D) · ART. 41',
    },
    leadership: {
      pt: 'Dirigido por um Director Nacional com, pelo menos, a categoria de Sub-Inspector, nomeado pelo Procurador-Geral da República.',
      en: 'Headed by a National Director with at least Sub-Inspector rank, appointed by the Attorney General.',
    },
    description: {
      pt: 'Garante a articulação e cooperação internacional no domínio da investigação criminal entre instituições nacionais e os países membros da INTERPOL.',
      en: 'Ensures international cooperation and coordination in criminal investigation between national institutions and INTERPOL member states.',
    },
    highlights: {
      pt: [
        'Articulação e cooperação internacional entre instituições nacionais e órgãos dos países membros da INTERPOL;',
        'Tramitação de pedidos de prisão preventiva para efeitos de extradição de indivíduos procurados;',
        'Coordenação com polícias estrangeiras na entrega ou recepção de extraditados.',
      ],
      en: [
        'International cooperation with national entities and INTERPOL member states;',
        'Processing provisional arrest requests for extradition of wanted individuals;',
        'Coordinating handover and receipt of extradited individuals with foreign police.',
      ],
    },
    targetSection: 'contactos',
    left: 82,
    top: 79,
  },
  {
    id: 'unidades-especializadas',
    alinea: 'e)',
    articleRef: 'Arts. 21.º, 31.º–35.º',
    label: {
      pt: 'Unidades Especializadas',
      en: 'Specialized Units',
    },
    shortTag: {
      pt: 'AL. E) · ARTS. 31.º–35.º',
      en: 'PARA. E) · ARTS. 31–35',
    },
    leadership: {
      pt: 'Integradas na Direcção de Investigação e Instrução Criminal; Directores nomeados pelo Procurador-Geral da República (Art. 5.º, n.º 3, al. c).',
      en: 'Integrated into the Criminal Investigation and Instruction Directorate; Directors appointed by the Attorney General (Art. 5(3)(c)).',
    },
    description: {
      pt: 'Cinco unidades dedicadas à investigação de criminalidade complexa, organizada, transnacional, financeira, corrupção e cibercriminalidade.',
      en: 'Five specialized units targeting complex, organized, transnational, financial, corruption, and cyber crime.',
    },
    subUnits: [
      {
        id: 'ue-cot',
        article: 'Art. 31.º',
        name: {
          pt: 'Unidade Especializada de Combate à Criminalidade Organizada e Transnacional',
          en: 'Organized and Transnational Crime Unit',
        },
        summary: {
          pt: 'Previne, investiga e instrui processos relativos ao terrorismo, branqueamento, tráfico humano, raptos, drogas, armas e segurança do Estado.',
          en: 'Investigates terrorism, money laundering, human trafficking, kidnappings, drugs, arms trafficking, and state security crimes.',
        },
        functions: {
          pt: [
            'Terrorismo e seu financiamento; branqueamento de capitais precedente;',
            'Imigração ilegal e tráfico de pessoas, órgãos e partes do corpo humano;',
            'Raptos, sequestros e tráfico internacional de drogas e armas;',
            'Crimes contra a segurança do Estado e associação criminosa para o tráfico.',
          ],
          en: [
            'Terrorism, financing of terrorism, and predicate money laundering;',
            'Illegal immigration and trafficking in persons, organs, or body parts;',
            'Kidnapping, abduction, and international drug and arms trafficking;',
            'Crimes against state security and criminal association.',
          ],
        },
      },
      {
        id: 'ue-ra',
        article: 'Art. 32.º',
        name: {
          pt: 'Unidade Especializada de Recuperação de Activos',
          en: 'Asset Recovery Unit',
        },
        summary: {
          pt: 'Identifica activos, bens e produtos de crime a nível nacional e internacional e realiza investigação financeira/patrimonial.',
          en: 'Identifies crime-related assets nationwide and internationally and conducts financial/patrimonial investigations.',
        },
        functions: {
          pt: [
            'Identificar activos, bens e produtos suspeitos ligados a crimes;',
            'Propor técnicas e tácticas eficazes para recuperação de activos;',
            'Realizar investigação patrimonial, incluindo património cultural, histórico e artístico;',
            'Tratar estatísticas processuais sobre apreensão e perda de bens.',
          ],
          en: [
            'Identify assets and proceeds suspected of criminal origin;',
            'Propose effective asset recovery strategies and tactics;',
            'Conduct financial/patrimonial investigations including cultural heritage;',
            'Compile statistical data on seizures and confiscations.',
          ],
        },
      },
      {
        id: 'ue-cc',
        article: 'Art. 33.º',
        name: {
          pt: 'Unidade Especializada de Combate à Corrupção',
          en: 'Anti-Corruption Unit',
        },
        summary: {
          pt: 'Previne, investiga e instrui crimes de corrupção, peculato, concussão, tráfico de influências, enriquecimento ilícito e delitos conexos.',
          en: 'Investigates corruption, embezzlement, extortion, influence peddling, illicit enrichment, and related financial offenses.',
        },
        functions: {
          pt: [
            'Corrupção, peculato, concussão e participação económica ilícita;',
            'Tráfico de influências, enriquecimento ilícito e abuso de cargo ou função;',
            'Administração danosa, agiotagem e burla em investimentos financeiros;',
            'Circulação não autorizada de moedas, desvio de aplicação e branqueamento conexo.',
          ],
          en: [
            'Corruption, embezzlement, extortion, and illicit economic participation;',
            'Influence peddling, illicit enrichment, and abuse of office;',
            'Mismanagement, usury, and investment fraud;',
            'Unauthorized currency circulation, misappropriation, and related laundering.',
          ],
        },
      },
      {
        id: 'ue-ciber',
        article: 'Art. 34.º',
        name: {
          pt: 'Unidade Especializada de Prevenção e Combate à Cibercriminalidade',
          en: 'Cybercrime Prevention and Combat Unit',
        },
        summary: {
          pt: 'Previne, detecta e investiga crimes cibernéticos e apoia crimes comuns praticados com recurso a tecnologias informáticas.',
          en: 'Prevents, detects, and investigates cybercrime and assists with tech-enabled conventional offenses.',
        },
        functions: {
          pt: [
            'Prevenção, detecção e investigação de crimes de natureza cibernética;',
            'Coadjuvação técnica em crimes comuns praticados através de meios informáticos.',
          ],
          en: [
            'Prevention, detection, and investigation of cyber offenses;',
            'Technical assistance in conventional crimes committed via digital means.',
          ],
        },
      },
      {
        id: 'ue-pfc',
        article: 'Art. 35.º',
        name: {
          pt: 'Unidade Especializada de Perícia Financeira e Contabilística',
          en: 'Financial and Accounting Forensics Unit',
        },
        summary: {
          pt: 'Realiza perícias financeiras, contabilísticas, fiscais, aduaneiras e bancárias e coadjuva as autoridades judiciais.',
          en: 'Executes financial, accounting, tax, customs, and banking forensic analyses to support courts.',
        },
        functions: {
          pt: [
            'Perícias e análises financeiras, contabilísticas, fiscais, aduaneiras e bancárias;',
            'Assessoria técnica na recolha e análise de documentos e meios de prova;',
            'Coadjuvação judicial nas fases de instrução, audiência preliminar e julgamento.',
          ],
          en: [
            'Financial, accounting, tax, customs, and banking forensic exams;',
            'Technical support in collecting and analyzing documentary evidence;',
            'Assistance during instruction, preliminary hearing, and trial phases.',
          ],
        },
      },
    ],
    targetSection: 'procurados',
    left: 50,
    top: 93,
  },
  {
    id: 'departamentos-centrais',
    alinea: 'f)',
    articleRef: 'Arts. 21.º, 42.º–47.º',
    label: {
      pt: 'Departamentos Centrais Autónomos',
      en: 'Autonomous Central Departments',
    },
    shortTag: {
      pt: 'AL. F) · ARTS. 42.º–47.º',
      en: 'PARA. F) · ARTS. 42–47',
    },
    leadership: {
      pt: 'Cada Departamento Central Autónomo é dirigido por um Chefe de Departamento Central, nomeado pelo Director-Geral do SERNIC.',
      en: 'Each Autonomous Central Department is led by a Central Department Head appointed by the Director-General.',
    },
    description: {
      pt: 'Seis departamentos autónomos essenciais ao suporte operacional, tecnológico, comunicação, estatística, cooperação e contratações públicas.',
      en: 'Six autonomous departments supporting operations, IT, communications, statistics, international cooperation, and procurement.',
    },
    subUnits: [
      {
        id: 'dep-as',
        article: 'Art. 42.º',
        name: { pt: 'Armamento e Segurança', en: 'Armament and Security' },
        direction: {
          pt: 'Chefe de Departamento (mín. Sub-Inspector ou Perito).',
          en: 'Department Head (min. Sub-Inspector or Expert).',
        },
        summary: {
          pt: 'Controla armamento, munições, segurança do pessoal/instalações e instrução de tiro.',
          en: 'Controls weapons, ammunition, facility/personnel security, and marksmanship training.',
        },
        functions: {
          pt: [
            'Registar, guardar, distribuir e controlar armamento e equipamentos de segurança;',
            'Garantir a segurança do pessoal e das instalações do SERNIC;',
            'Programar instrução de tiro e verificação anual de destreza.',
          ],
          en: [
            'Register, store, distribute, and track firearms and safety equipment;',
            'Ensure security of personnel and SERNIC facilities;',
            'Deliver firearms training and annual proficiency checks.',
          ],
        },
      },
      {
        id: 'dep-epae',
        article: 'Art. 43.º',
        name: {
          pt: 'Estudos, Planificação, Análise e Estatística',
          en: 'Studies, Planning, Analysis and Statistics',
        },
        summary: {
          pt: 'Estuda fenómenos criminais, elabora planos/programas e sistematiza estatísticas do SERNIC.',
          en: 'Studies crime trends, prepares work plans, and manages institutional statistics.',
        },
        functions: {
          pt: [
            'Realizar estudos e análise permanente dos fenómenos criminais;',
            'Preparar planos/programas de actividades e acompanhar execução;',
            'Recolher e analisar estatísticas e promover publicações técnicas.',
          ],
          en: [
            'Conduct ongoing analysis of crime phenomena;',
            'Prepare activity plans and monitor execution;',
            'Collect statistical reports and publish technical studies.',
          ],
        },
      },
      {
        id: 'dep-rpci',
        article: 'Art. 44.º',
        name: {
          pt: 'Relações Públicas, Comunicação e Imagem',
          en: 'Public Relations, Communication and Image',
        },
        summary: {
          pt: 'Assegura informação ao público, ligação com a imprensa, protocolo, cerimoniais e boletim informativo.',
          en: 'Handles public information, media relations, protocol, ceremonies, and newsletters.',
        },
        functions: {
          pt: [
            'Assegurar informação pública e ligação com a comunicação social;',
            'Promover participação comunitária na prevenção do crime;',
            'Encaminhar reclamações internas e gerir protocolo e boletim informativo.',
          ],
          en: [
            'Manage public communication and media engagement;',
            'Promote community involvement in crime prevention;',
            'Channel internal complaints and manage protocol and newsletters.',
          ],
        },
      },
      {
        id: 'dep-ci',
        article: 'Art. 45.º',
        name: { pt: 'Cooperação Internacional', en: 'International Cooperation' },
        summary: {
          pt: 'Assiste a Direcção em acordos bilaterais/multilaterais e cooperação internacional na investigação.',
          en: 'Supports leadership with bilateral/multilateral agreements and international cooperation.',
        },
        functions: {
          pt: [
            'Participar na elaboração e arquivo de acordos e convenções internacionais;',
            'Contribuir para a eficácia da cooperação internacional e imagem externa.',
          ],
          en: [
            'Assist in drafting and archiving international agreements and conventions;',
            'Support effective international cooperation and global image.',
          ],
        },
      },
      {
        id: 'dep-tic',
        article: 'Art. 46.º',
        name: {
          pt: 'Tecnologias de Informação e Comunicação',
          en: 'Information and Communication Technologies',
        },
        summary: {
          pt: 'Concebe e protege redes, comunicações criptográficas, sistemas informáticos e desenvolvimento tecnológico.',
          en: 'Designs and secures networks, encrypted comms, IT systems, and tech innovation.',
        },
        functions: {
          pt: [
            'Instalação, exploração e segurança criptográfica dos sistemas de comunicação;',
            'Gestão, manutenção e segurança dos equipamentos informáticos e redes;',
            'Apoio técnico à prevenção e investigação criminal.',
          ],
          en: [
            'Deployment and cryptographic security of communication systems;',
            'Maintenance and security of IT equipment and networks;',
            'Technical support for crime prevention and investigation.',
          ],
        },
      },
      {
        id: 'dep-aq',
        article: 'Art. 47.º',
        name: { pt: 'Aquisições', en: 'Procurement' },
        summary: {
          pt: 'Unidade autónoma funcional responsável pela planificação anual de contratações, concursos e contratos.',
          en: 'Functionally autonomous unit handling procurement planning, tenders, and contracts.',
        },
        functions: {
          pt: [
            'Planificação sectorial anual, elaboração de concursos e gestão de contratos;',
            'Submeter documentação de contratação ao Ministério Público e Tribunal Administrativo;',
            'Prestar assistência ao júri e guardar documentação de contratação.',
          ],
          en: [
            'Annual procurement planning, tender documentation, and contract oversight;',
            'Submit procurement files to the Public Prosecutor and Administrative Court;',
            'Support tender juries and maintain procurement archives.',
          ],
        },
      },
    ],
    targetSection: 'noticias',
    left: 18,
    top: 79,
  },
  {
    id: 'reparticoes',
    alinea: 'g)',
    articleRef: 'Arts. 21.º, 52.º–56.º',
    label: {
      pt: 'Repartições',
      en: 'Divisions',
    },
    shortTag: {
      pt: 'AL. G) · ART. 21.º · ARTS. 52.º–56.º',
      en: 'PARA. G) · ART. 21 · ARTS. 52–56',
    },
    leadership: {
      pt: 'As Repartições Centrais Autónomas e Repartições integram a estrutura operacional e têm assento nos Órgãos Colectivos (Arts. 53.º e 54.º).',
      en: 'Central Autonomous Divisions and Divisions form part of the operational structure and hold seats on Collective Bodies (Arts. 53–54).',
    },
    description: {
      pt: 'Subunidades orgânicas previstas a nível central para execução técnica e administrativa especializada, em articulação com os Órgãos Colectivos do SERNIC.',
      en: 'Central organic sub-units executing specialized technical and administrative tasks in coordination with SERNIC Collective Bodies.',
    },
    highlights: {
      pt: [
        'Conselho Coordenador (Art. 53.º): delibera sobre plano, orçamento e Plano Estratégico (reunião anual);',
        'Conselho Consultivo (Art. 54.º): acompanha movimento processual e relatórios periódicos (quinzenal);',
        'Conselho Técnico (Art. 55.º): emite pareceres sobre questões técnicas de especialidade;',
        'Conselho de Ética e Disciplina (Art. 56.º): carácter consultivo em ética e disciplina policial.',
      ],
      en: [
        'Coordinating Council (Art. 53): deliberates on plan, budget, and Strategic Plan (annual);',
        'Advisory Council (Art. 54): reviews case flow and periodic reports (biweekly);',
        'Technical Council (Art. 55): issues opinions on specialized technical matters;',
        'Ethics and Discipline Council (Art. 56): advisory body on police ethics and discipline.',
      ],
    },
    targetSection: 'legislacao',
    left: 10,
    top: 50,
  },
  {
    id: 'instituto-formacao',
    alinea: 'h)',
    articleRef: 'Arts. 21.º n.ºs 2–3, 59.º, 75.º',
    label: {
      pt: 'Instituto de Formação',
      en: 'Training Institute',
    },
    shortTag: {
      pt: 'AL. H) · ARTS. 21.º, 59.º E 75.º',
      en: 'PARA. H) · ARTS. 21, 59 & 75',
    },
    leadership: {
      pt: 'O Instituto de Formação do SERNIC é regulamentado por diploma específico (Art. 21.º, n.º 3).',
      en: 'The SERNIC Training Institute is regulated by a specific legal decree (Art. 21(3)).',
    },
    description: {
      pt: 'Responsável pela formação especializada e preparação para o ingresso nas carreiras específicas do SERNIC (licenciados, mínimo 22 anos, juramento à Bandeira).',
      en: 'Responsible for specialized training and entry preparation into SERNIC careers (degree holders, min. age 22, Oath to the Flag).',
    },
    highlights: {
      pt: [
        'Carreiras de especialidade (Art. 57.º): Investigação e Instrução Criminal, Investigação Operativa, Técnica Criminalística e Identificação e Registo Policial;',
        'Escalas profissionais (Art. 58.º): Básica (Agentes/Técnicos), Média (Sub-inspectores/Peritos) e Superior (Inspectores/Especialistas);',
        'Regime transitório (Art. 75.º): enquanto não entrar em funcionamento, a formação decorre em estabelecimentos policiais e equiparados.',
      ],
      en: [
        'Specialized careers (Art. 57): Criminal Investigation, Operative Investigation, Forensic Science, and Identification & Records;',
        'Professional tiers (Art. 58): Basic (Agents/Technicians), Mid (Sub-Inspectors/Experts), and Senior (Inspectors/Specialists);',
        'Transitional rule (Art. 75): until operational, training continues at police and equivalent academies.',
      ],
    },
    targetSection: 'sobre',
    left: 18,
    top: 21,
  },
] as const;

export interface LawChapter {
  number: string;
  articles: string;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
}

export const LEI_5_2025_CHAPTERS: readonly LawChapter[] = [
  {
    number: 'Capítulo I',
    articles: 'Arts. 1.º – 18.º',
    title: { pt: 'Disposições Gerais', en: 'General Provisions' },
    summary: {
      pt: 'Natureza policial com autonomia administrativa, técnica e táctica; 9 princípios fundamentais; missão de coadjuvar autoridades judiciárias; superintendência e fiscalização do Procurador-Geral da República; competências gerais, específicas (criminalidade organizada e transnacional) e de prevenção; segredo de justiça, interoperabilidade e dever de colaboração.',
      en: 'Police service with administrative, technical, and tactical autonomy; 9 core principles; mission to assist judicial authorities; oversight by the Attorney General; general, specific, and preventive powers; confidentiality, interoperability, and duty of cooperation.',
    },
  },
  {
    number: 'Capítulo II',
    articles: 'Arts. 19.º – 20.º',
    title: {
      pt: 'Autoridades dos Serviços de Investigação Criminal',
      en: 'Criminal Investigation Authorities',
    },
    summary: {
      pt: 'Define quem são as autoridades para efeitos do Código de Processo Penal (Director-Geral, Adjunto, Directores de Investigação/Operativa, Directores de Unidades Especializadas, Provinciais, Distritais, Inspectores e Sub-inspectores Chefes) e as suas competências mediante delegação do Ministério Público.',
      en: 'Defines criminal investigation authorities under the Criminal Procedure Code and their delegated powers for surveillance, inspections, forensics, searches, and seizures.',
    },
  },
  {
    number: 'Capítulo III',
    articles: 'Arts. 21.º – 51.º',
    title: {
      pt: 'Organização, Direcção e Funções',
      en: 'Organization, Leadership and Functions',
    },
    summary: {
      pt: 'Estrutura central (Direcção-Geral, Inspecção, 8 Direcções Nacionais, Gabinete da INTERPOL, 5 Unidades Especializadas, 6 Departamentos Centrais Autónomos, Repartições e Instituto de Formação) e estrutura local (Direcções Provinciais/Cidade de Maputo e Direcções Distritais).',
      en: 'Central structure (General Directorate, Inspectorate, 8 National Directorates, INTERPOL Bureau, 5 Specialized Units, 6 Autonomous Central Departments, Divisions, Training Institute) and local Provincial/District Directorates.',
    },
  },
  {
    number: 'Capítulo IV',
    articles: 'Arts. 52.º – 56.º',
    title: { pt: 'Órgãos Colectivos', en: 'Collective Bodies' },
    summary: {
      pt: 'Institui o Conselho Coordenador (anual), Conselho Consultivo (quinzenal), Conselho Técnico e Conselho de Ética e Disciplina.',
      en: 'Establishes the Coordinating Council (annual), Advisory Council (biweekly), Technical Council, and Ethics and Discipline Council.',
    },
  },
  {
    number: 'Capítulo V',
    articles: 'Arts. 57.º – 58.º',
    title: {
      pt: 'Especialidades e Escalas Profissionais',
      en: 'Specialties and Professional Tiers',
    },
    summary: {
      pt: 'Estabelece as 4 especialidades profissionais e as escalas básica, média e superior (1.º e 2.º escalões).',
      en: 'Sets out the 4 professional specialties and Basic, Mid, and Senior career tiers.',
    },
  },
  {
    number: 'Capítulo VI',
    articles: 'Arts. 59.º – 60.º',
    title: {
      pt: 'Ingresso e Juramento à Bandeira',
      en: 'Recruitment and Oath to the Flag',
    },
    summary: {
      pt: 'Ingresso reservado a cidadão moçambicano licenciado com idade mínima de 22 anos, formação especializada e prestação de juramento público à Bandeira.',
      en: 'Entry reserved for Mozambican citizens with a university degree, minimum age 22, specialized training, and public Oath to the Flag.',
    },
  },
  {
    number: 'Capítulo VII',
    articles: 'Arts. 61.º – 69.º',
    title: { pt: 'Estatuto Profissional', en: 'Professional Statute' },
    summary: {
      pt: 'Incompatibilidades, subsídio de exclusividade, proibição de actividade política, deveres profissionais, direitos (assistência jurídica, passaportes, porte de arma, habitação, transporte), diuturnidade especial (7, 12 e 18 anos), foro especial, imunidade, reserva e reforma.',
      en: 'Incompatibilities, exclusivity allowance, political neutrality, duties, rights, seniority bonuses (7, 12, 18 years), special jurisdiction, reserve, and retirement.',
    },
  },
  {
    number: 'Capítulo VIII',
    articles: 'Arts. 70.º – 74.º',
    title: {
      pt: 'Símbolos e Datas Comemorativas',
      en: 'Symbols and Commemorative Dates',
    },
    summary: {
      pt: 'Define o Emblema (Brasão), o Estandarte, a Flâmula e o significado das quatro cores (amarelo-dourado, vermelho, branco e azul). Consagra 18 de Outubro como data comemorativa do SERNIC (Decreto-Lei n.º 25/75).',
      en: 'Defines the Emblem, Standard, Pennant, the meaning of the four colors (gold, red, white, blue), and October 18 as SERNIC commemorative day.',
    },
  },
  {
    number: 'Capítulo IX',
    articles: 'Arts. 75.º – 80.º',
    title: {
      pt: 'Disposições Transitórias e Finais',
      en: 'Transitional and Final Provisions',
    },
    summary: {
      pt: 'Formação transitória, Tabela Salarial Única, prazo de 180 dias para o Estatuto Orgânico, revogação da Lei n.º 2/2017 (excepto Art. 1.º), salvaguarda de direitos adquiridos e entrada em vigor a 13 de Junho de 2025.',
      en: 'Transitional training, Single Salary Table, 180-day deadline for the Organic Statute, repeal of Law No. 2/2017 (except Art. 1), acquired rights protection, and entry into force on June 13, 2025.',
    },
  },
] as const;
