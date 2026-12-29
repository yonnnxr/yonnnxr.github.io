export type Lang = 'pt' | 'en';
type L = { pt: string; en: string };
const t = (pt: string, en: string): L => ({ pt, en });
const same = (s: string): L => ({ pt: s, en: s });

export const email = 'carlosborges2007edu@gmail.com';
export const links = { linkedin: 'https://www.linkedin.com/in/kernely/', github: 'https://github.com/yonnnxr', bugcrowd: 'https://bugcrowd.com/h/kernely' };

export const ui = {
  title: t('Carlos Eduardo Borges (kernely), dev full stack e pesquisador de segurança', 'Carlos Eduardo Borges (kernely), full stack dev and security researcher'),
  description: t(
    'Portfólio de Carlos Eduardo Borges, o kernely. Dev full stack e pesquisador de segurança em Campo Grande, MS. Hall of Fame da NASA e da GSA.',
    'Portfolio of Carlos Eduardo Borges, aka kernely. Full stack dev and security researcher in Campo Grande, Brazil. NASA and GSA Hall of Fame.',
  ),
  skip: t('Pular para o conteúdo', 'Skip to content'),
  menu: same('Menu'),
  close: t('Fechar', 'Close'),
  mail: t('E-mail', 'Email'),
  cv: t('Currículo (PDF)', 'Resume (PDF)'),
  cvFile: t('/curriculo-carlos-borges.pdf', '/resume-carlos-borges.pdf'),
  dark: t('Escuro', 'Dark'),
  light: t('Claro', 'Light'),
  themeLabel: t('Trocar entre tema claro e escuro', 'Switch between light and dark theme'),
  otherLang: t('EN', 'PT'),
  otherLangLabel: t('EN, read in English', 'PT, ler em português'),
  nav: t('Seções', 'Sections'),
  seeLetter: t('Ver a carta', 'See the letter'),
  seeProjects: t('Ver os projetos', 'See the projects'),
  seeBugcrowd: t('Ver no Bugcrowd', 'See on Bugcrowd'),
  newTab: t('abre em nova aba', 'opens in a new tab'),
  enlarge: t('Ampliar foto', 'Enlarge photo'),
  previous: t('Anterior', 'Previous'),
  next: t('Próxima', 'Next'),
};

export const sections = [
  { id: 'sobre', label: t('Sobre', 'About') },
  { id: 'reconhecimentos', label: t('Reconhecimentos', 'Recognition') },
  { id: 'midia', label: t('Na mídia', 'In the press') },
  { id: 'experiencia', label: t('Experiência', 'Experience') },
  { id: 'formacao', label: t('Formação', 'Education') },
  { id: 'contato', label: t('Contato', 'Contact') },
] as const;

export const line = t('Dev full stack e pesquisador de segurança', 'Full stack dev and security researcher');
export const about = {
  prose: [
    t('Comecei na robótica aos 9 anos. Aos 15, entrei no Voucher Desenvolvedor.', 'I got into robotics at 9. At 15, I joined the Voucher Desenvolvedor program.'),
    t('Hoje trabalho como dev full stack e procuro falhas de segurança em bug bounty e CTFs. Estudo Defesa Cibernética na Estácio e Análise e Desenvolvimento de Sistemas no Senac.', 'Today I work as a full stack dev and look for security flaws in bug bounties and CTFs. I study Cyber Defense at Estácio and Systems Analysis and Development at Senac.'),
    t('Moro em Campo Grande, MS. Gosto de cubo mágico e xadrez. Na internet, sou o kernely.', 'I live in Campo Grande, Brazil. I like Rubik’s cubes and chess. Online, I go by kernely.'),
  ],
  stackTitle: same('Stack'),
  stack: 'Python, TypeScript, React, Node.js, PHP, SQL Server, PostgreSQL',
  workTitle: t('Disponibilidade', 'Availability'),
  work: t('Presencial, híbrido ou remoto', 'On-site, hybrid or remote'),
};

export type Row = { result: L; name: L; detail: L };
const row = (result: L, name: L, detail: L): Row => ({ result, name, detail });

export const reports = {
  title: t('Falhas reportadas', 'Reported vulnerabilities'),
  rows: [
    row(same('P1'), same('NASA'), t('RCE em um repositório do Goddard, via pickle. Hall of Fame.', 'RCE in a Goddard repository, via pickle. Hall of Fame.')),
    row(same('P1'), t('GSA, governo dos EUA', 'GSA, US government'), t('Exposição de dados pessoais. Hall of Fame.', 'Personal data exposure. Hall of Fame.')),
  ],
};

export const duplicates = {
  name: t('Google e Red Bull', 'Google and Red Bull'),
  detail: t('Também reportei uma falha para cada em 2026. As duas deram duplicada.', 'I also reported a flaw to each in 2026. Both were duplicates.'),
};

export const ctfs = {
  title: t('CTFs em 2026', 'CTFs in 2026'),
  rows: [
    row(t('23º', '23rd'), t('Kaspersky CTF, Américas', 'Kaspersky CTF, Americas'), t('Solo, entre mais de 300 times.', 'Solo, among 300+ teams.')),
    row(t('46º', '46th'), same('Operação Curupira 3.0'), t('100% dos desafios, entre quase 2.400 pessoas.', '100% of the challenges, among nearly 2,400 people.')),
    row(t('81º', '81st'), t('NNS CTF, Noruega', 'NNS CTF, Norway'), t('Solo, entre 400 times. 46 de 80 desafios.', 'Solo, among 400 teams. 46 of 80 challenges.')),
    row(t('187º', '187th'), same('Hack The Box Holmes CTF'), t('Entre 5.637 equipes. Faltaram 2 flags para fechar as 111.', 'Among 5,637 teams. Two flags short of all 111.')),
    row(same('100%'), same('TryHackMe CCT2019'), t('Sala Insane.', 'Insane room.')),
  ],
};

export const awards = {
  title: t('Programação e prêmios', 'Programming and awards'),
  rows: [
    row(t('1º', '1st'), t('Prêmio Universalizar AESBE', 'AESBE Universalizar Award'), t('Inovação, 2025. Com o time do Lo.i.r.a.', 'Innovation, 2025. With the Lo.i.r.a team.')),
    row(t('1º', '1st'), same('Hackathon Pantanal Tech'), t('2025. Com o Se Acha Pantanal.', '2025. With Se Acha Pantanal.')),
    row(t('1º', '1st'), t('Maratona de Programação', 'Programming Marathon'), same('Senac, 2025.')),
    row(t('1º', '1st'), t('Maratona de Programação', 'Programming Marathon'), same('Senac, 2024.')),
    row(t('3º', '3rd'), t('Maratona de Programação', 'Programming Marathon'), t('Senac, 2026. Cheguei enferrujado e ainda deu pódio.', 'Senac, 2026. Showed up rusty and still made the podium.')),
    row(same('2×'), t('Prêmio Inova Sanesul', 'Inova Sanesul Award'), t('2025. Dois projetos premiados, com os times do Lo.i.r.a e da API Tapa Buraco.', '2025. Two winning projects, with the Lo.i.r.a and API Tapa Buraco teams.')),
  ],
};

export const obmep = { name: same('OBMEP 2025'), detail: t('Menção Honrosa.', 'Honorable Mention, Brazilian math olympiad.') };

export const veja = {
  outlet: 'VEJA',
  headline: '“A Nasa me reconheceu”',
  when: t('Primeira Pessoa, 5 de junho de 2026', 'Primeira Pessoa section, June 5, 2026'),
  cta: t('Ler na VEJA', 'Read it on VEJA'),
  url: 'https://veja.abril.com.br/ciencia/a-nasa-me-reconheceu/',
};

// Para incluir outra aparição (TV, podcast, jornal), copie uma linha. Sem url, o item não aparece no site.
export type Press = { outlet: string; headline: string; when: L; url: string };
export const press: Press[] = [
  { outlet: 'Midiamax', headline: 'Jovem de MS que identificou falha de segurança na Nasa recebe homenagem do Governo', when: t('2 jun. 2026', 'Jun 2, 2026'), url: 'https://midiamax.com.br/cotidiano/2026/jovem-ms-identificou-falha-seguranca-nasa-recebe-homenagem-governo/' },
  { outlet: 'Descomplica', headline: 'Estudante reconhecido pela Nasa via Voucher Desenvolvedor', when: t('19 mai. 2026', 'May 19, 2026'), url: 'https://descomplica.com.br/blog/aluno-voucher-desenvolvedor-reconhecimento-nasa-2/' },
  { outlet: 'Campo Grande News', headline: 'Jovem da Capital comemora “obrigado” da Nasa ao relatar falha na segurança', when: t('11 mai. 2026', 'May 11, 2026'), url: 'https://www.campograndenews.com.br/educacao-e-tecnologia/jovem-da-capital-comemora-obrigado-da-nasa-ao-relatar-falha-na-seguranca' },
  { outlet: 'Só Notícia Boa', headline: 'Nasa agradece a jovem brasileiro que descobriu falha na segurança na agência espacial', when: t('13 mai. 2026', 'May 13, 2026'), url: 'https://www.sonoticiaboa.com.br/2026/05/13/nasa-agradece-jovem-brasileiro-descobriu-falha-seguranca-agencia-espacial' },
  { outlet: 'Governo de MS', headline: 'Aluno formado pelo Voucher Desenvolvedor recebe reconhecimento da Nasa após identificar falha crítica', when: t('Mai. 2026', 'May 2026'), url: 'https://agenciadenoticias.ms.gov.br/aluno-formado-pelo-voucher-desenvolvedor-recebe-reconhecimento-da-nasa-apos-identificar-falha-critica/' },
  { outlet: 'Primeira Página', headline: 'NASA reconhece aluno de MS por descobrir falha grave em seus sistemas', when: t('18 mai. 2026', 'May 18, 2026'), url: 'https://primeirapagina.com.br/tecnologia/nasa-reconhece-aluno-de-ms-por-descobrir-falha-grave-em-seus-sistemas/' },
  { outlet: 'RCN67', headline: 'Nasa agradece jovem de Campo Grande por identificar falha na agência espacial', when: t('13 mai. 2026', 'May 13, 2026'), url: 'https://www.rcn67.com.br/rcn67/nasa-agradece-jovem-de-campo-grande-por-identificar-falha-na-agencia-espacial/' },
  { outlet: 'Diário Digital', headline: 'Sul-mato-grossense recebe reconhecimento oficial da NASA', when: t('22 mai. 2026', 'May 22, 2026'), url: 'https://www.diariodigital.com.br/geral/sul-mato-grossense-recebe-reconhecimento-oficial-da-nasa' },
];
export const more = {
  title: t('Também saiu em', 'Also in'),
  items: [
    { outlet: 'Fecomércio MS', url: 'https://fecomercio-ms.portaldocomercio.org.br/sem-categoria/aluno-formado-pelo-voucher-desenvolvedor-recebe-reconhecimento-da-nasa-apos-identificar-falha-critica/' },
    { outlet: 'Perfil News', url: 'https://www.perfilnews.com.br/2026/06/02/talentos-do-voucher-desenvolvedor-recebem-reconhecimento-em-lancamento-do-governo-do-estado/' },
    { outlet: 'Diário MS News', url: 'https://diariomsnews.com.br/noticias/jovem-de-campo-grande-encontra-falha-em-sistema-da-nasa-e-recebe-reconhecimento-oficial/' },
    { outlet: 'A Gazeta de Dourados', url: 'https://www.agazetadedourados.com.br/noticias/estado/aluno-de-ms-recebe-reconhecimento-da-nasa-apos-identificar-falha-critica/19/05/2026/' },
    { outlet: 'Idest', url: 'https://idest.com.br/educacao/aluno-do-senac-recebe-reconhecimento-da-nasa-apos-identificar-falha-critica-em-sistema-digital' },
    { outlet: 'Correio do MS', url: 'https://www.correiodoms.com.br/2026/05/18/aluno-formado-pelo-voucher-desenvolvedor-recebe-reconhecimento-da-nasa-apos-identificar-falha-critica/' },
  ],
};

export const photos = {
  carta: { alt: t('Carta de reconhecimento da NASA endereçada a kernely', 'Letter of recognition from NASA addressed to kernely'), caption: t('Carta da NASA para kernely, maio de 2026', 'NASA letter to kernely, May 2026') },
  veja: { alt: t('Revista VEJA aberta na página com o retrato de Carlos e o título A Nasa me reconheceu', 'VEJA magazine open on a page with Carlos’s portrait and a headline about NASA recognizing him'), caption: t('Revista VEJA, seção Primeira Pessoa, 5 de junho de 2026', 'VEJA magazine, Primeira Pessoa section, June 5, 2026') },
  homenagem: { alt: t('Carlos no palco durante a homenagem do Governo de Mato Grosso do Sul', 'Carlos on stage being honored by the Government of Mato Grosso do Sul'), caption: t('Homenagem do Governo de MS no Raízes do Futuro, 2026', 'Honored by the Government of Mato Grosso do Sul at Raízes do Futuro, 2026') },
  medalha: { alt: t('Carlos segurando a placa e a medalha de primeiro lugar', 'Carlos holding the first-place plaque and medal'), caption: t('Maratona do Senac, 2024', 'Senac marathon, 2024') },
  trofeu: { alt: t('Carlos segurando o troféu de primeiro lugar', 'Carlos holding the first-place trophy'), caption: t('Maratona do Senac, 2025', 'Senac marathon, 2025') },
  medalha26: { alt: t('Medalha e troféu de terceiro lugar em cima da mesa', 'Third-place medal and trophy on a table'), caption: t('Maratona do Senac, 2026', 'Senac marathon, 2026') },
  trofeus: { alt: t('Troféus e medalhas dos prêmios Universalizar e Inova Sanesul', 'Trophies and medals from the Universalizar and Inova Sanesul awards'), caption: t('Troféus do Universalizar e do Inova Sanesul, 2025', 'Universalizar and Inova Sanesul trophies, 2025') },
  hackathon: { alt: t('Equipe do Se Acha Pantanal com a organização do Hackathon Pantanal Tech', 'Se Acha Pantanal team with the Hackathon Pantanal Tech organizers'), caption: t('Hackathon Pantanal Tech, 2025', 'Hackathon Pantanal Tech, 2025') },
  inova: { alt: t('Carlos e mais quatro pessoas da equipe com as medalhas do Inova Sanesul', 'Carlos and four teammates with their Inova Sanesul medals'), caption: t('Equipe no Inova Sanesul, 2025', 'Team at Inova Sanesul, 2025') },
  formatura: { alt: t('Turma do Voucher Desenvolvedor de beca no palco da formatura', 'Voucher Desenvolvedor class in graduation gowns on stage'), caption: t('Formatura do Voucher Desenvolvedor, Senac', 'Voucher Desenvolvedor graduation, Senac') },
};
export type PhotoKey = keyof typeof photos;

type Job = { company: L; when: L; role: L; what: L; url?: string };
export const jobs: Job[] = [
  { company: same('CEPB Solutions'), when: t('Dez. 2026 – hoje', 'Dec 2026 – present'), role: t('Fundador', 'Founder'), what: t('Faço sites, sistemas sob medida, automações e marcas para negócios de qualquer área. Atendo cada cliente direto, da primeira conversa à entrega.', 'I build websites, custom systems, automations and brands for businesses of any kind. I work directly with each client, from first conversation to delivery.'), url: 'https://cepbsolutions.com.br/' },
  { company: same('Scale2Clinic'), when: t('Nov. 2026 – hoje', 'Nov 2026 – present'), role: t('Desenvolvedor full stack', 'Full stack developer'), what: t('Desenvolvo a aplicação e sou o responsável pela segurança dela. Remoto, em tempo integral.', 'I develop the application and am responsible for its security. Remote, full time.') },
  { company: same('JELCH Group'), when: t('Jun. 2026 – hoje', 'Jun 2026 – present'), role: t('COO e sócio', 'COO and partner'), what: t('Cuido de prioridade, prazo e entrega. No Achô!, acompanho desenvolvimento, teste e usabilidade.', 'I handle priorities, deadlines and delivery. On Achô!, I oversee development, testing and usability.') },
  { company: t('Confidencial', 'Confidential'), when: t('Mar. – mai. 2026', 'Mar – May 2026'), role: t('Pentester freelance', 'Freelance pentester'), what: t('Testei aplicações web em produção, com o OWASP Top 10 como base. Escrevi os relatórios, com PoC e como corrigir, e expliquei os riscos para os responsáveis.', 'Tested production web applications, based on the OWASP Top 10. Wrote the reports, with PoCs and fixes, and walked stakeholders through the risks.') },
  { company: same('Sanesul'), when: t('Abr. 2025 – dez. 2026', 'Apr 2025 – Dec 2026'), role: t('Desenvolvedor de sistemas, estágio', 'Systems developer, internship'), what: t('Sistemas internos em Python e React, automação de processos, bastante SQL Server e um pouco de Kotlin no mobile.', 'Internal systems in Python and React, process automation, plenty of SQL Server and some Kotlin on mobile.') },
];

export const studying = [
  { name: t('Defesa Cibernética', 'Cyber Defense'), detail: t('Estácio, 2026 a 2028', 'Estácio, 2026 to 2028') },
  { name: t('Análise e Desenvolvimento de Sistemas', 'Systems Analysis and Development'), detail: t('Senac, 2026 a 2028', 'Senac, 2026 to 2028') },
];
export const training = [
  { title: t('Técnicos e cursos', 'Technical and other courses'), items: [
    t('Desenvolvimento de Sistemas, Senac, 2024 a 2025', 'Systems Development, Senac, 2024 to 2025'),
    t('Recursos Humanos, Senac, 2024', 'Human Resources, Senac, 2024'),
    t('Marketing Digital e Administração, EE Aracy Eudociak, 2023', 'Digital Marketing and Business Administration, EE Aracy Eudociak, 2023'),
    t('Robótica com Lego, SESI, 2019', 'Lego Robotics, SESI, 2019'),
  ] },
  { title: t('Certificados em segurança e dev', 'Security and dev certificates'), items: [
    t('Hackers do Bem, Nivelamento e Básico, RNP', 'Hackers do Bem, Foundation and Basic, RNP'),
    same('Introduction to Cybersecurity, Cisco'),
    t('Python Essentials 1 e 2, Cisco', 'Python Essentials 1 and 2, Cisco'),
    same('JavaScript Essentials 1, Cisco'),
    t('React e Next.js, Senac MS', 'React and Next.js, Senac MS'),
    t('Fundamentos de Desenvolvimento Web, IBM', 'Web Development Fundamentals, IBM'),
  ] },
  { title: t('Certificados complementares', 'Other certificates'), items: [
    t('Node.js, TypeScript, Git e Java, DIO', 'Node.js, TypeScript, Git and Java, DIO'),
    same('Artificial Intelligence Fundamentals, IBM'),
    t('IA generativa e ética em IA, Enap', 'Generative AI and AI ethics, Enap'),
    t('Orientação a objetos, Fundação Bradesco', 'Object-oriented programming, Fundação Bradesco'),
  ] },
];
