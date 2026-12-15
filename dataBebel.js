const curriculoPT = {
  nome: "João Gabriel Vieira Silva",
  foto: "assets/foto-2026.jpg",
  dataNascimento: "2005-10-23",
  info: `
    Idade: {idade} anos<br>
    Telefone: +55 (83) 99408-5691<br>
    Email: <a href="mailto:joaogabriel61.cz@gmail.com">joaogabriel61.cz@gmail.com</a><br>
  `,

  formacao: [
    "Pós-graduação em **Ciência de Dados** - IFPB (em andamento)",
    "Pós-graduação em **Docência para o Ensino Superior** - Faculdade IMES (em andamento)",
    "Curso superior em **Análise e Desenvolvimento de Sistemas** - IFPB (2026)",
    "Graduação sanduíche em **Engenharia Informática** - Mondragon Unibertsitatea, Espanha (2026)"
  ],

  links: [
    { texto: "GitHub: ", link: { rotulo: "github.com/Osoapy", url: "https://github.com/Osoapy" } },
    { texto: "LinkedIn: ", link: { rotulo: "linkedin.com/in/joao-gabriel-vieira-silva", url: "https://www.linkedin.com/in/joao-gabriel-vieira-silva" } },
    { texto: "Portfólio: ", link: { rotulo: "osoapy.github.io/portrait/", url: "https://osoapy.github.io/portrait/" } }
  ],

  experiencia: [
    {
      empresa: "AM3 Soluções",
      cargo: "Desenvolvedor Full Stack Júnior",
      periodo: "05/2026 – {mesAnterior}",
      maxPartes: 4,
      partes: [
        { texto: "Desenvolvi e mantive aplicações web e mobile com Flutter/Dart e FlutterFlow.", fixa: true },
        { texto: "Cuidei das interfaces, montando telas, fluxos de navegação e deep links.", padrao: true, tags: ["web", "mobile"] },
        { texto: "Também integrei os aplicativos a terminais POS.", tags: ["api"] },
        { texto: "No back-end, conectei sistemas ERP às APIs de bancos usando VB.NET.", padrao: true },
        { texto: "Trabalhei a fundo com SQL e bancos de dados em um sistema na nuvem, com grandes volumes de dados.", padrao: true, tags: ["dados", "cloud"] },
        { texto: "No suporte de nível 3, atendi os chamados mais complexos dos clientes.", ativadores: ["suporte", "atendimento"] }
      ]
    },
    {
      empresa: "Fundação de Apoio à Pesquisa do Estado da Paraíba (FAPESQ)",
      cargo: "Bolsista de Iniciação Científica",
      periodo: "09/2025 – 02/2026",
      maxPartes: 2,
      partes: [
        { texto: "Como bolsista de iniciação científica, criei um produto educacional para ajudar outras pessoas a entender Redes Neurais Artificiais e Inteligência Artificial.", fixa: true },
        { texto: "A pesquisa aconteceu durante minha graduação sanduíche na Espanha." },
        { texto: "No caminho, também desenvolvi soluções com Python e aprendizado de máquina para problemas propostos pela OpenAI.", padrao: true }
      ]
    },
    {
      empresa: "Mondragon Unibertsitatea",
      cargo: "Pesquisador na área de Inteligência Artificial",
      periodo: "09/2025 – 01/2026",
      maxPartes: 2,
      opcional: true,
      padrao: true,
      ativadores: ["ia", "arquitetura", "seguranca", "pesquisa"],
      partes: [
        { texto: "Na Espanha, mergulhei no estudo de arquitetura de software para sistemas de contrainteligência que usam IA para combater golpistas.", fixa: true },
        { texto: "Também consumi APIs de chatbots para esgotar os recursos deles.", padrao: true }
      ]
    },
    {
      empresa: "Loopis Soluções Tecnológicas (Empresa Júnior)",
      cargo: "Diretor de Recursos Humanos e Scrum Master",
      periodo: "10/2023 – 06/2026",
      maxPartes: 3,
      partes: [
        { texto: "Na empresa júnior, fui Scrum Master e coordenei diferentes equipes de desenvolvimento ao longo das sprints.", fixa: true },
        { texto: "Também fiz o levantamento de requisitos com os clientes e documentei os projetos.", fixa: true },
        { texto: "Como diretor de RH, conduzi os processos seletivos que trouxeram novos desenvolvedores.", padrao: true },
        { texto: "Além do lado técnico, apoiei análises de mercado e a prospecção ativa de clientes." }
      ]
    },
    {
      empresa: "Infolight Tecnologia da Informação LTDA",
      cargo: "Analista de Sistemas estagiário",
      periodo: "09/2024 – 06/2025",
      maxPartes: 4,
      partes: [
        { texto: "Atuei no desenvolvimento de novos módulos e integrações para o ERP Tempus, incluindo um módulo web para substituir um sistema legado.", fixa: true, tags: ["api"] },
        { texto: "Esse módulo foi construído com React, TypeScript, CSS e Node.js.", padrao: true },
        { texto: "Como o Tempus é feito em Delphi, também trabalhei diretamente no código do sistema nessa linguagem.", padrao: true },
        { texto: "Lidei com grandes volumes de dados do ERP, utilizando Firebird SQL e bancos de dados na nuvem.", padrao: true, tags: ["dados", "cloud"] },
        { texto: "No dia a dia, implementei interfaces e regras de negócio." },
        { texto: "Além disso, escrevi testes e rotinas de processamento de arquivos XML." },
        { texto: "No suporte de nível 3, atendi os chamados mais complexos do Tempus.", ativadores: ["suporte", "atendimento"] }
      ]
    },
    {
      empresa: "Premium Brindes",
      cargo: "Auxiliar de Produção",
      periodo: "12/2022 – 02/2023",
      maxPartes: 2,
      opcional: true,
      ativadores: ["grafico", "producao", "atendimento"],
      partes: [
        { texto: "Atendia clientes e preparava artes e arquivos vetoriais para a personalização dos brindes.", fixa: true },
        { texto: "Na produção, confeccionava telas, operava os equipamentos de serigrafia e acompanhava cada pedido até ficar pronto." }
      ]
    }
  ],

  extracurricular: [
    {
      titulo: "Capacitação em Tecnologia da Interação: Parceria do SENAC e Pisada do Sertão",
      periodo: "Carga horária: 60 horas. 06/2026 - 07/2026",
      descricao: "Aprofundei meus conhecimentos em Figma, web design, desenvolvimento web e fundamentos de UI/UX por meio de atividades práticas."
    },
    {
      titulo: "Capacitação em Sistemas Embarcados e Edge AI: Parceria do PNAAT e Ministério da Ciência, Tecnologia e Inovação",
      periodo: "Carga horária: 74 horas.",
      descricao: "Estudei sistemas embarcados, Edge AI, eletrônica, programação e inteligência artificial."
    },
    {
      titulo: "Concluí o ciclo Pré Intermediate 3 do curso More English",
      opcional: true,
      ativadores: ["idiomas"],
      periodo: "Carga horária: 360 horas. 2018 - 2019",
      descricao: "Desenvolvi minha compreensão do inglês falado e minha comunicação oral por meio de atividades lúdicas e dinâmicas."
    },
  ],

  marcos: [
    { texto: "Atuei como monitor voluntário de **Algoritmos e Lógica de Programação**", grupo: "tecnicos" },
    { texto: "Ministrei o minicurso **Desvendando Lua: Do básico às APIs**", grupo: "tecnicos" },
    { texto: "Concluí o curso **Fundamentos em IoT e Edge AI** - PNAAT/Governo Federal", grupo: "tecnicos" },
    { texto: "Concluí o curso **Trilha de Edge AI** - PNAAT/Governo Federal", grupo: "tecnicos" },
    { texto: "Concluí o curso **Trilha de Eletrônica** - PNAAT/Governo Federal", grupo: "tecnicos" },
    { texto: "Concluí o curso **Trilha de Sistemas Embarcados** - PNAAT/Governo Federal", grupo: "tecnicos" },
    { texto: "Participei do minicurso **Hyperledger Fabric: Primeiros passos com Blockchain**", grupo: "tecnicos" },
    { texto: "Participei do minicurso **Animações: Do 2D ao 3D com GSAP e Three.js**", grupo: "tecnicos" },
    { texto: "Conquistei o 2º lugar no **Ideathon Startup Day 2026** - Sebrae Startups", grupo: "tecnicos" },
    { texto: "Conquistei o 2º lugar no **Hackathon do IV SertãoComp** - IFPB/Cajazeiras", grupo: "tecnicos" },
    { texto: "Participei do **IV e V SertãoComp** - IFPB", grupo: "tecnicos" },
  ],

  hardSkills: [
    "**Linguagens de programação:** TypeScript, JavaScript, Dart, Python, Lua e VB.NET",
    "**Front-end e back-end:** React, HTML, CSS e Node.js",
    "**Desenvolvimento multiplataforma:** Flutter e FlutterFlow",
    "**Integrações:** APIs de bancos, deep links, terminais POS e processamento de XML",
    "**Inteligência Artificial:** Aprendizado de máquina, redes neurais e Edge AI",
    "**Sistemas embarcados:** IoT e eletrônica",
    "**Ferramentas e práticas:** Figma, testes de software, levantamento de requisitos e documentação técnica",
    "**Idiomas:** Português nativo, inglês avançado e espanhol conversacional",
  ],

  softSkills: [
    "**Trabalho em equipe**",
    "**Comunicação clara**",
    "**Fácil adaptação**",
    "**Organização e cumprimento de prazos**",
    "**Resolução colaborativa de problemas**",
    "**Iniciativa e responsabilidade**",
  ]
};

// Cada idioma tem todos os textos do currículo no mesmo formato. Assim, trocar
// qualquer conteúdo não exige mexer no HTML nem no renderizador.
const curriculoEN = {
  nome: "João Gabriel Vieira Silva", foto: "assets/foto-2026.jpg", dataNascimento: "2005-10-23",
  info: `Age: {idade} years<br>Phone: +55 (83) 99408-5691<br>Email: <a href="mailto:joaogabriel61.cz@gmail.com">joaogabriel61.cz@gmail.com</a><br>`,
  formacao: [
    "Postgraduate studies in **Data Science** - IFPB (in progress)",
    "Postgraduate studies in **Higher Education Teaching** - Faculdade IMES (in progress)",
    "Higher education degree in **Systems Analysis and Development** - IFPB (2026)",
    "Study-abroad degree programme in **Computer Engineering** - Mondragon Unibertsitatea, Spain (2026)"
  ],
  links: [
    { texto: "GitHub: ", link: { rotulo: "github.com/Osoapy", url: "https://github.com/Osoapy" } },
    { texto: "LinkedIn: ", link: { rotulo: "linkedin.com/in/joao-gabriel-vieira-silva", url: "https://www.linkedin.com/in/joao-gabriel-vieira-silva" } },
    { texto: "Portfolio: ", link: { rotulo: "osoapy.github.io/portrait/?lang=en", url: "https://osoapy.github.io/portrait/?lang=en" } }
  ],
  experiencia: [
    {
      empresa: "AM3 Soluções",
      cargo: "Junior Full-Stack Developer",
      periodo: "05/2026 – {mesAnterior}",
      maxPartes: 4,
      partes: [
        { texto: "I built and maintained web and mobile apps with Flutter/Dart and FlutterFlow.", fixa: true },
        { texto: "I looked after the interfaces, building screens, navigation flows, and deep links.", padrao: true, tags: ["web", "mobile"] },
        { texto: "I also integrated the apps with POS terminals.", tags: ["api"] },
        { texto: "On the back end, I connected ERP systems to bank APIs using VB.NET.", padrao: true },
        { texto: "I worked extensively with SQL and databases in a cloud-hosted system, handling large volumes of data.", padrao: true, tags: ["dados", "cloud"] },
        { texto: "As level 3 support, I handled the most complex customer tickets.", ativadores: ["suporte", "atendimento"] }
      ]
    },
    {
      empresa: "Paraíba State Research Support Foundation (FAPESQ)",
      cargo: "Undergraduate Research Fellow",
      periodo: "09/2025 – 02/2026",
      maxPartes: 2,
      partes: [
        { texto: "As an undergraduate research fellow, I created an educational product to help people understand Artificial Neural Networks and Artificial Intelligence.", fixa: true },
        { texto: "The research took place during my study-abroad programme in Spain." },
        { texto: "Along the way, I also built Python and machine learning solutions for problems proposed by OpenAI.", padrao: true }
      ]
    },
    {
      empresa: "Mondragon Unibertsitatea",
      cargo: "Artificial Intelligence Researcher",
      periodo: "09/2025 – 01/2026",
      maxPartes: 2,
      opcional: true,
      padrao: true,
      ativadores: ["ia", "arquitetura", "seguranca", "pesquisa"],
      partes: [
        { texto: "In Spain, I dove into software architecture for counterintelligence systems that use Artificial Intelligence to fight scammers.", fixa: true },
        { texto: "I also consumed chatbot APIs to drain their resources.", padrao: true }
      ]
    },
    {
      empresa: "Loopis Soluções Tecnológicas (Junior Enterprise)",
      cargo: "Human Resources Director and Scrum Master",
      periodo: "10/2023 – 06/2026",
      maxPartes: 3,
      partes: [
        { texto: "At the junior enterprise, I worked as Scrum Master, coordinating different development teams throughout each sprint.", fixa: true },
        { texto: "I also gathered requirements with clients and looked after the project documentation.", fixa: true },
        { texto: "As Human Resources Director, I ran the selection processes that brought new developers into the company.", padrao: true },
        { texto: "Beyond the technical side, I supported market analysis and active client prospecting." }
      ]
    },
    {
      empresa: "Infolight Tecnologia da Informação LTDA",
      cargo: "Systems Analyst Intern",
      periodo: "09/2024 – 06/2025",
      maxPartes: 4,
      partes: [
        { texto: "I worked on new modules and integrations for the Tempus ERP, including a web module to replace a legacy system.", fixa: true, tags: ["api"] },
        { texto: "That module was built with React, TypeScript, CSS, and Node.js.", padrao: true },
        { texto: "Since Tempus is written in Delphi, I also worked directly on the system's code in that language.", padrao: true },
        { texto: "I handled large volumes of ERP data, using Firebird SQL and cloud databases.", padrao: true, tags: ["dados", "cloud"] },
        { texto: "Day to day, I implemented interfaces and business rules." },
        { texto: "Beyond that, I wrote tests and XML file-processing routines." },
        { texto: "As level 3 support, I handled the most complex tickets from Tempus customers.", ativadores: ["suporte", "atendimento"] }
      ]
    },
    {
      empresa: "Premium Brindes",
      cargo: "Production Assistant",
      periodo: "12/2022 – 02/2023",
      maxPartes: 2,
      opcional: true,
      ativadores: ["grafico", "producao", "atendimento"],
      partes: [
        { texto: "I served customers and prepared artwork and vector files to personalise promotional gifts.", fixa: true },
        { texto: "On the production floor, I made screens, operated the screen-printing equipment, and followed each order until it was ready." }
      ]
    }
  ],
  extracurricular: [
    { titulo: "Interaction Technology Training: SENAC and Pisada do Sertão Partnership", periodo: "Course load: 60 hours. 06/2026 - 07/2026", descricao: "I strengthened my skills in Figma, web design, web development, and UI/UX foundations through hands-on activities." },
    { titulo: "Embedded Systems and Edge AI Training: PNAAT and Ministry of Science, Technology and Innovation Partnership", periodo: "Course load: 74 hours.", descricao: "I studied embedded systems, Edge AI, electronics, programming, and artificial intelligence." },
    { titulo: "I completed the Pre-Intermediate 3 Cycle at More English", opcional: true, ativadores: ["idiomas"], periodo: "Course load: 360 hours. 2018 - 2019", descricao: "I developed my English listening and speaking skills through engaging activities." }
  ],
  marcos: [
    { texto: "I volunteered as a teaching assistant for **Algorithms and Programming Logic**", grupo: "tecnicos" },
    { texto: "I taught the short course **Unravelling Lua: From Basics to APIs**", grupo: "tecnicos" },
    { texto: "I completed **IoT and Edge AI Fundamentals** - PNAAT/Federal Government", grupo: "tecnicos" },
    { texto: "I completed the **Edge AI Track** - PNAAT/Federal Government", grupo: "tecnicos" },
    { texto: "I completed the **Electronics Track** - PNAAT/Federal Government", grupo: "tecnicos" },
    { texto: "I completed the **Embedded Systems Track** - PNAAT/Federal Government", grupo: "tecnicos" },
    { texto: "I attended the short course **Hyperledger Fabric: First Steps with Blockchain**", grupo: "tecnicos" },
    { texto: "I attended the short course **Animation: 2D to 3D with GSAP and Three.js**", grupo: "tecnicos" },
    { texto: "I won 2nd place at the **Startup Day 2026 Ideathon** - Sebrae Startups", grupo: "tecnicos" },
    { texto: "I won 2nd place at the **IV SertãoComp Hackathon** - IFPB/Cajazeiras", grupo: "tecnicos" },
    { texto: "I attended **IV and V SertãoComp** - IFPB", grupo: "tecnicos" },
  ],
  hardSkills: [
    "**Programming languages:** TypeScript, JavaScript, Dart, Python, Lua, and VB.NET",
    "**Front-end and back-end:** React, HTML, CSS, and Node.js",
    "**Cross-platform development:** Flutter and FlutterFlow",
    "**Integrations:** Bank APIs, deep links, POS terminals, and XML processing",
    "**Artificial Intelligence:** Machine learning, neural networks, and Edge AI",
    "**Embedded systems:** IoT and electronics",
    "**Tools and practices:** Figma, software testing, requirements gathering, and technical documentation",
    "**Languages:** Native Portuguese, advanced English, and conversational Spanish"
  ],
  softSkills: ["**Teamwork**", "**Clear communication**", "**Adaptability**", "**Organization and meeting deadlines**", "**Collaborative problem-solving**", "**Initiative and responsibility**"]
};

const curriculos = {
  "pt-BR": { dados: curriculoPT, alternativo: "EN-EU", exportar: "Exportar para PDF", menu: "Opções", mudarIdioma: "Ver em inglês", temaEscuro: "Modo escuro", temaClaro: "Modo claro", vaga: { botao: "Adaptar à vaga", ativa: "Vaga: ", titulo: "Adaptar o currículo a uma vaga", ajuda: "Cole a descrição da vaga. As descrições das experiências e a ordem dos cursos, conquistas e habilidades serão ajustadas ao que ela pede. Nenhum texto novo é inventado: Só são escolhidas as partes do seu currículo que mais combinam.", texto: "Descrição da vaga", nome: "Nome da vaga", termos: "Termos reconhecidos", semTermos: "Nenhum termo reconhecido ainda.", aplicar: "Salvar e aplicar", atualizar: "Atualizar e aplicar", padrao: "Usar currículo padrão", salvas: "Vagas salvas", nenhuma: "Nenhuma vaga salva ainda.", usar: "Usar", editar: "Editar", excluir: "Excluir", emUso: "em uso", fechar: "Fechar", nova: "Nova vaga", catalogoFixa: "Sempre aparece", catalogoSemTermos: "Nenhum termo", catalogoMaximo: "Até {n} partes", catalogoMaximoUm: "Só 1 parte", catalogoPadrao: "Padrão sem vaga", catalogoSoCom: "Só com vaga de: {termos}", catalogoOpcional: "Experiência opcional, aparece com: {termos}", catalogoOpcionalPadrao: "Experiência opcional, aparece sem vaga e com: {termos}" }, layoutTitulo: "Layout", layouts: { classico: "Clássico", moderno: "Moderno", lateral: "Lateral", minimalista: "Minimalista" }, titulo: "Currículo - João Gabriel", secoes: { formacao: "Formação Acadêmica", links: "Links Importantes", experiencia: "Experiência Profissional", extracurricular: "Cursos e Capacitações", marcosTecnicos: "Formação e Conquistas Técnicas", hardSkills: "Hard skills", softSkills: "Soft skills" } },
  "en-EU": { dados: curriculoEN, alternativo: "PT-BR", exportar: "Export as PDF", menu: "Options", mudarIdioma: "View in Portuguese", temaEscuro: "Dark mode", temaClaro: "Light mode", vaga: { botao: "Tailor to a job", ativa: "Job: ", titulo: "Tailor the CV to a job posting", ajuda: "Paste the job description. Experience descriptions and the order of courses, achievements, and skills will be adjusted to what it asks for. No new text is invented: Only the parts of your CV that match best are chosen.", texto: "Job description", nome: "Job name", termos: "Recognised terms", semTermos: "No terms recognised yet.", aplicar: "Save and apply", atualizar: "Update and apply", padrao: "Use default CV", salvas: "Saved jobs", nenhuma: "No saved jobs yet.", usar: "Use", editar: "Edit", excluir: "Delete", emUso: "in use", fechar: "Close", nova: "New job", catalogoFixa: "Always shown", catalogoSemTermos: "No terms", catalogoMaximo: "Up to {n} parts", catalogoMaximoUm: "Only 1 part", catalogoPadrao: "Default without a job", catalogoSoCom: "Only for jobs with: {termos}", catalogoOpcional: "Optional experience, shown for: {termos}", catalogoOpcionalPadrao: "Optional experience, shown without a job and for: {termos}" }, layoutTitulo: "Layout", layouts: { classico: "Classic", moderno: "Modern", lateral: "Sidebar", minimalista: "Minimal" }, titulo: "CV - João Gabriel", secoes: { formacao: "Education", links: "Important Links", experiencia: "Professional Experience", extracurricular: "Courses and Training", marcosTecnicos: "Technical Training and Achievements", hardSkills: "Hard skills", softSkills: "Soft skills" } }
};
