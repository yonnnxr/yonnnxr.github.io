"""Gera o currículo em PDF (português e inglês). Edite os textos abaixo e rode: python3 gerar.py"""
import html, os, pathlib, subprocess, tempfile
AQUI = pathlib.Path(__file__).resolve().parent
F = AQUI.parent / 'node_modules'
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
SITE = [('carlosborges.cepbsolutions.com.br', 'https://carlosborges.cepbsolutions.com.br/'), ('linkedin.com/in/kernely', 'https://www.linkedin.com/in/kernely/'), ('github.com/yonnnxr', 'https://github.com/yonnnxr'), ('bugcrowd.com/h/kernely', 'https://bugcrowd.com/h/kernely')]
MAIL = 'carlosborges2007edu@gmail.com'
VEJA = 'https://veja.abril.com.br/ciencia/a-nasa-me-reconheceu/'

PT = dict(lang='pt-BR', arquivo='curriculo-carlos-borges', titulo='Currículo de Carlos Eduardo Borges',
  cargo='Desenvolvedor Full Stack e Pesquisador de Segurança', local='Campo Grande, MS. Presencial, híbrido ou remoto',
  secoes=[
  ('Resumo', [('p', 'Trabalho com desenvolvimento full stack, automação e integração de sistemas, e hoje também respondo pela segurança da aplicação na Scale2Clinic. Também sou fundador da CEPB Solutions. Na pesquisa em segurança, tive dois reportes P1 reconhecidos: um pela NASA e outro pela GSA, do governo dos Estados Unidos. Gosto de entender o problema antes de escolher a tecnologia.')]),
  ('Experiência', [
    ('job', 'Fundador', 'CEPB Solutions', 'dez. 2026 – atual', 'Campo Grande, MS', ['Faço sites, landing pages, sistemas sob medida e automações para negócios de qualquer área.', 'Atendo cada cliente direto, da primeira conversa à entrega e ao suporte.', 'Portfólio com 12 projetos conceito, entre sites, sistemas, marcas e divulgação: <a href="https://cepbsolutions.com.br/">cepbsolutions.com.br</a>']),
    ('job', 'Desenvolvedor Full Stack', 'Scale2Clinic', 'nov. 2026 – atual', 'Remoto, tempo integral', ['Desenvolvo a aplicação de ponta a ponta e sou o responsável pela segurança dela.']),
    ('job', 'COO e sócio', 'JELCH Group', 'jun. 2026 – atual', 'Campo Grande, MS. Híbrido', ['Cuido de prioridades, prazos e entregas do grupo.', 'Acompanho desenvolvimento, testes e usabilidade do Achô!, plataforma de descoberta de produtos, serviços e eventos da região.']),
    ('job', 'Pentester', 'Empresa confidencial, freelance', 'mar. 2026 – mai. 2026', 'Remoto, dentro de escopo autorizado', ['Testei aplicações web em produção, buscando falhas do OWASP Top 10 e de lógica de negócio.', 'Escrevi os relatórios com evidências, prova de conceito, impacto e correção, e apresentei os riscos aos responsáveis.']),
    ('job', 'Desenvolvedor de Sistemas, estágio', 'Sanesul', 'abr. 2025 – dez. 2026', 'Campo Grande, MS. Presencial', ['Desenvolvi e mantive aplicações web com Python no backend e React com JavaScript ou TypeScript no frontend.', 'Criei automações e ferramentas internas para reduzir tarefas manuais e organizar relatórios.', 'Trabalhei com modelagem, consultas e integração de bases em SQL Server, com grande volume de dados por município.', 'Apoiei testes, documentação e ferramentas móveis em Kotlin.']),
  ]),
  ('Pesquisa em segurança', [('ul', [
    '<b>NASA, P1:</b> execução remota de código em um repositório do Goddard Space Flight Center, por desserialização insegura com pickle (CWE-502). Fiz a prova de conceito, a falha foi validada e corrigida, e recebi uma Letter of Appreciation. Hall of Fame, 2026.',
    '<b>GSA, governo dos EUA, P1:</b> exposição de dados pessoais. Hall of Fame, 2026. Detalhes em sigilo, conforme o programa.',
    '<b>Google e Red Bull:</b> uma falha reportada para cada em 2026, ambas classificadas como duplicadas.'])]),
  ('Competições e reconhecimentos', [('ul', [
    '<b>CTFs em 2026:</b> 23º nas Américas no Kaspersky CTF, solo, entre mais de 300 times; 46º entre quase 2.400 na Operação Curupira 3.0, com 100% dos desafios; 187º entre 5.637 equipes no Hack The Box Holmes, com 109 de 111; 81º entre 400 times no NNS CTF, solo.',
    '<b>Maratona de Programação do Senac:</b> campeão em 2024 e 2025, 3º lugar em 2026.',
    '<b>Prêmio Nacional Universalizar AESBE 2025:</b> 1º lugar em Inovação, com a equipe do Lo.i.r.a, da Sanesul.',
    '<b>Prêmio Inova Sanesul 2025:</b> participei de dois projetos vencedores, Lo.i.r.a e API Tapa Buraco.',
    '<b>Governo de Mato Grosso do Sul:</b> homenagem no evento Raízes do Futuro, 2026.',
    f'<b>Revista VEJA:</b> <a href="{VEJA}">“A Nasa me reconheceu”</a>, seção Primeira Pessoa, junho de 2026.',
    '<b>OBMEP 2025:</b> Menção Honrosa.'])]),
  ('Conhecimentos técnicos', [('ul', [
    '<b>Desenvolvimento:</b> Python, Flask, Node.js, TypeScript, JavaScript, React, Next.js, PHP e Kotlin.',
    '<b>Dados e integração:</b> SQL Server, PostgreSQL, APIs REST e automação.',
    '<b>Segurança:</b> pentest web e de API, OWASP Top 10, revisão de código, prova de conceito e reporte responsável.',
    '<b>Geoprocessamento:</b> Leaflet, WebGIS, QGIS e GeoJSON.',
    '<b>Infraestrutura e ferramentas:</b> Linux, Docker, Git, GitHub Actions, AWS, Azure, Cloudflare, Burp Suite, Nmap e Metasploit.'])]),
  ('Projetos', [('ul', [
    '<b>Portfólio pessoal, 2026:</b> site em português e inglês, com temas claro e escuro e animações. Astro, TypeScript e GSAP. <a href="https://carlosborges.cepbsolutions.com.br/">Ver o site</a>',
    '<b>CEPB Solutions, 2026, projetos conceito:</b> <a href="https://rotivo.cepbsolutions.com.br/">Rotivo</a>, sistema de agenda, clientes e financeiro para empresas de ar-condicionado; <a href="https://serenalto.cepbsolutions.com.br/">Clínica Serenalto</a>, site com pedido de consulta; <a href="https://tardinha.cepbsolutions.com.br/">Tardinha</a>, marca e embalagens de erva para tereré; <a href="https://cepbsolutions.com.br/divulgacao">Segunda Fome</a>, posts e cardápio de hamburgueria.',
    '<b>Se Acha Pantanal, 2025:</b> arquitetura frontend de uma plataforma turística com mapas, rotas, filtros, acessibilidade e versões em português e inglês. Venceu o Hackathon Pantanal Tech e foi incubado. React 18, Vite, Tailwind CSS e Leaflet.',
    '<b>SISGETI, 2025:</b> página de apresentação de um sistema de gestão territorial para gestores públicos. Next.js e Tailwind CSS.'])]),
  ('Formação', [('ul', [
    '<b>Tecnologia em Defesa Cibernética,</b> Estácio. 2026 a 2028, cursando.',
    '<b>Tecnologia em Análise e Desenvolvimento de Sistemas,</b> Senac. 2026 a 2028, cursando.',
    '<b>Técnico em Desenvolvimento de Sistemas,</b> Senac, Voucher Desenvolvedor. 2024 a 2025.'])]),
  ('Cursos e certificações', [('ul', [
    '<b>Segurança:</b> Hackers do Bem, Nivelamento e Básico (RNP); Introduction to Cybersecurity (Cisco).',
    '<b>Desenvolvimento:</b> React e Next.js, 50h (Senac MS); TypeScript, Node.js e Git (DIO); Python Essentials 1 e 2 e JavaScript Essentials 1 (Cisco).',
    '<b>Inteligência artificial:</b> Artificial Intelligence Fundamentals (IBM); IA Generativa e Ética em IA (Enap).'])]),
  ('Comunidade', [('p', 'Sou administrador da DevHub, comunidade de programação com mais de 900 membros. Ajudei a organizar e corrigir a primeira maratona, com mais de 130 exercícios resolvidos em duas horas.')]),
])

EN = dict(lang='en', arquivo='resume-carlos-borges', titulo='Resume of Carlos Eduardo Borges',
  cargo='Full Stack Developer and Security Researcher', local='Campo Grande, Brazil. On-site, hybrid or remote',
  secoes=[
  ('Summary', [('p', 'I work with full stack development, automation and systems integration, and I am currently also responsible for application security at Scale2Clinic. I am also the founder of CEPB Solutions. In security research, I have had two P1 reports recognized: one by NASA and one by the GSA, of the US government. I like to understand the problem before choosing the technology.')]),
  ('Experience', [
    ('job', 'Founder', 'CEPB Solutions', 'Dec 2026 – present', 'Campo Grande, Brazil', ['I build websites, landing pages, custom systems and automations for businesses of any kind.', 'I work directly with each client, from first conversation to delivery and support.', 'Portfolio of 12 concept projects, covering websites, systems, brands and promotion: <a href="https://cepbsolutions.com.br/">cepbsolutions.com.br</a>']),
    ('job', 'Full Stack Developer', 'Scale2Clinic', 'Nov 2026 – present', 'Remote, full time', ['I develop the application end to end and am responsible for its security.']),
    ('job', 'COO and partner', 'JELCH Group', 'Jun 2026 – present', 'Campo Grande, Brazil. Hybrid', ['I handle the group’s priorities, deadlines and delivery.', 'I oversee development, testing and usability of Achô!, a platform for discovering local products, services and events.']),
    ('job', 'Penetration Tester', 'Confidential company, freelance', 'Mar 2026 – May 2026', 'Remote, within an authorized scope', ['Tested production web applications for OWASP Top 10 and business logic flaws.', 'Wrote reports with evidence, proof of concept, impact and remediation, and presented the risks to stakeholders.']),
    ('job', 'Systems Developer, internship', 'Sanesul', 'Apr 2025 – Dec 2026', 'Campo Grande, Brazil. On-site', ['Built and maintained web applications with Python on the backend and React with JavaScript or TypeScript on the frontend.', 'Created automations and internal tools to reduce manual work and organize reports.', 'Worked on modeling, queries and integration of SQL Server databases, with large data volumes per city.', 'Supported testing, documentation and mobile tools in Kotlin.']),
  ]),
  ('Security research', [('ul', [
    '<b>NASA, P1:</b> remote code execution in a Goddard Space Flight Center repository, through insecure deserialization with pickle (CWE-502). I built the proof of concept, the flaw was validated and fixed, and I received a Letter of Appreciation. Hall of Fame, 2026.',
    '<b>GSA, US government, P1:</b> personal data exposure. Hall of Fame, 2026. Details undisclosed, per program rules.',
    '<b>Google and Red Bull:</b> one flaw reported to each in 2026, both classified as duplicates.'])]),
  ('Competitions and recognition', [('ul', [
    '<b>CTFs in 2026:</b> 23rd in the Americas at Kaspersky CTF, solo, among 300+ teams; 46th among nearly 2,400 at Operação Curupira 3.0, with 100% of the challenges; 187th among 5,637 teams at Hack The Box Holmes, with 109 of 111; 81st among 400 teams at NNS CTF, solo.',
    '<b>Senac Programming Marathon:</b> champion in 2024 and 2025, 3rd place in 2026.',
    '<b>AESBE Universalizar National Award 2025:</b> 1st place in Innovation, with the Lo.i.r.a team at Sanesul.',
    '<b>Inova Sanesul Award 2025:</b> took part in two winning projects, Lo.i.r.a and API Tapa Buraco.',
    '<b>Government of Mato Grosso do Sul:</b> honored at the Raízes do Futuro event, 2026.',
    f'<b>VEJA magazine:</b> <a href="{VEJA}">“A Nasa me reconheceu”</a> (“NASA recognized me”), June 2026.',
    '<b>OBMEP 2025, Brazilian math olympiad:</b> Honorable Mention.'])]),
  ('Technical skills', [('ul', [
    '<b>Development:</b> Python, Flask, Node.js, TypeScript, JavaScript, React, Next.js, PHP and Kotlin.',
    '<b>Data and integration:</b> SQL Server, PostgreSQL, REST APIs and automation.',
    '<b>Security:</b> web and API pentesting, OWASP Top 10, code review, proof of concept and responsible disclosure.',
    '<b>Geoprocessing:</b> Leaflet, WebGIS, QGIS and GeoJSON.',
    '<b>Infrastructure and tools:</b> Linux, Docker, Git, GitHub Actions, AWS, Azure, Cloudflare, Burp Suite, Nmap and Metasploit.'])]),
  ('Projects', [('ul', [
    '<b>Personal portfolio, 2026:</b> website in Portuguese and English, with light and dark themes and animations. Astro, TypeScript and GSAP. <a href="https://carlosborges.cepbsolutions.com.br/en/">See the site</a>',
    '<b>CEPB Solutions, 2026, concept projects:</b> <a href="https://rotivo.cepbsolutions.com.br/">Rotivo</a>, a scheduling, client and finance system for air conditioning companies; <a href="https://serenalto.cepbsolutions.com.br/">Clínica Serenalto</a>, a clinic website with appointment requests; <a href="https://tardinha.cepbsolutions.com.br/">Tardinha</a>, brand and packaging for a tereré herb; <a href="https://cepbsolutions.com.br/divulgacao">Segunda Fome</a>, posts and menu for a burger place.',
    '<b>Se Acha Pantanal, 2025:</b> frontend architecture of a tourism platform with maps, routes, filters, accessibility and Portuguese and English versions. Won the Pantanal Tech Hackathon and was incubated. React 18, Vite, Tailwind CSS and Leaflet.',
    '<b>SISGETI, 2025:</b> presentation page of a land management system for public administrators. Next.js and Tailwind CSS.'])]),
  ('Education', [('ul', [
    '<b>Technology degree in Cyber Defense,</b> Estácio. 2026 to 2028, in progress.',
    '<b>Technology degree in Systems Analysis and Development,</b> Senac. 2026 to 2028, in progress.',
    '<b>Technical course in Systems Development,</b> Senac, Voucher Desenvolvedor. 2024 to 2025.'])]),
  ('Courses and certificates', [('ul', [
    '<b>Security:</b> Hackers do Bem, Foundation and Basic (RNP); Introduction to Cybersecurity (Cisco).',
    '<b>Development:</b> React and Next.js, 50h (Senac MS); TypeScript, Node.js and Git (DIO); Python Essentials 1 and 2 and JavaScript Essentials 1 (Cisco).',
    '<b>Artificial intelligence:</b> Artificial Intelligence Fundamentals (IBM); Generative AI and AI Ethics (Enap).'])]),
  ('Community', [('p', 'Administrator of DevHub, a programming community with over 900 members. Helped organize and grade its first marathon, with more than 130 exercises solved in two hours.')]),
])

CSS = f"""
@font-face {{ font-family: A; src: url('{(F/'@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2').as_uri()}'); font-weight: 100 900; }}
@font-face {{ font-family: N; src: url('{(F/'@fontsource/archivo-narrow/files/archivo-narrow-latin-700-normal.woff2').as_uri()}'); font-weight: 700; }}
@page {{ size: A4; margin: 14mm 16mm 13mm; }}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
body {{ font: 10pt/1.46 A, Arial, sans-serif; color: #121417; }}
a {{ color: #173c8f; text-decoration: none; }}
h1 {{ font: 700 30pt/1 N, sans-serif; letter-spacing: -.02em; }}
.cargo {{ font-weight: 600; font-size: 11.5pt; color: #173c8f; margin: 5pt 0 4pt; }}
.contato {{ color: #555a61; }}
.contato a, .contato span {{ margin-right: 12pt; white-space: nowrap; }}
section:not(:nth-of-type(2)) {{ break-inside: avoid; }}
h2 {{ font: 700 14.5pt/1.1 N, sans-serif; margin: 15pt 0 6pt; break-after: avoid; }}
ul {{ list-style: none; }}
li {{ margin-bottom: 3.4pt; break-inside: avoid; }}
.job {{ margin-bottom: 7pt; break-inside: avoid; }}
.job header {{ display: flex; justify-content: space-between; gap: 12pt; }}
.job .meta {{ color: #555a61; }}
.job li {{ padding-left: 9pt; position: relative; margin-bottom: 1.4pt; }}
.job li::before {{ content: '–'; position: absolute; left: 0; color: #555a61; }}
b {{ font-weight: 600; }}
"""

def pagina(d):
    corpo = []
    for titulo, blocos in d['secoes']:
        corpo.append(f'<section><h2>{titulo}</h2>')
        for b in blocos:
            if b[0] == 'p': corpo.append(f'<p>{b[1]}</p>')
            elif b[0] == 'ul': corpo.append('<ul>' + ''.join(f'<li>{x}</li>' for x in b[1]) + '</ul>')
            else:
                _, cargo, empresa, quando, onde, itens = b
                corpo.append(f'<div class="job"><header><span><b>{cargo}</b>, {empresa}</span><span class="meta">{quando}</span></header><p class="meta">{onde}</p><ul>' + ''.join(f'<li>{x}</li>' for x in itens) + '</ul></div>')
        corpo.append('</section>')
    links = ''.join(f'<a href="{u}">{t}</a>' for t, u in SITE)
    return f'<!doctype html><html lang="{d["lang"]}"><head><meta charset="utf-8"><title>{d["titulo"]}</title><style>{CSS}</style></head><body><h1>Carlos Eduardo Borges</h1><p class="cargo">{d["cargo"]}</p><p class="contato"><span>{d["local"]}</span><a href="mailto:{MAIL}">{MAIL}</a></p><p class="contato">{links}</p>{"".join(corpo)}</body></html>'

PUBLICO = AQUI.parent / 'public'
for d in (PT, EN):
    with tempfile.TemporaryDirectory() as t:
        h = pathlib.Path(t) / 'cv.html'; h.write_text(pagina(d), encoding='utf-8')
        saida = PUBLICO / f'{d["arquivo"]}.pdf'
        subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--allow-file-access-from-files', f'--user-data-dir={t}/perfil', f'--print-to-pdf={saida}', h.as_uri()], check=True, capture_output=True, timeout=60)
        print(saida.name, saida.stat().st_size)

# endereço antigo, já enviado a outras pessoas
(PUBLICO / 'curriculo.pdf').write_bytes((PUBLICO / 'curriculo-carlos-borges.pdf').read_bytes())
