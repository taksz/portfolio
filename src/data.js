export const USER = 'taksz'

export const LINKS = {
  github: 'https://github.com/taksz',
  linkedin: 'https://www.linkedin.com/in/arthur-gomes-822313446',
  email: 'arthurmagalhaes83@gmail.com',
}

export const status = {
  role: '6º semestre de Ciência da Computação',
  school: 'UDF · Brasília, DF',
  looking: 'Procurando o primeiro estágio em dados, automação ou Python',
}

export const snapshot = [
  ['foco', 'Python, automação e IA aplicada à análise de dados'],
  ['agora', 'pandas, SQL para análise, Power BI e estatística com R'],
  ['base', 'redes de computadores (Cisco) e suporte técnico de TI'],
]

const REPO = 'https://github.com/taksz'
// sleeps: true = servidor gratuito do Render, que demora a acordar
export const projects = [
  {
    name: 'Gastos do DF',
    file: 'gastos_df.py',
    icon: 'python',
    text: 'Mostra para onde vai o dinheiro do Distrito Federal: quanto o governo pagou, em quê e para quem, de 2019 até hoje, com dados abertos oficiais. Um robô atualiza os números todo mês.',
    stack: ['Python', 'GitHub Actions', 'JavaScript'],
    code: `${REPO}/gastos-df`,
    demo: 'https://taksz.github.io/gastos-df/',
    shot: 'shots/gastos-df.jpg',
  },
  {
    name: 'Radar de vagas',
    file: 'radar_vagas.py',
    icon: 'githubactions',
    text: 'Robô que procura todo dia vagas de estágio e júnior em Dados, Automação, Python e TI, com foco em remoto e no DF, e publica uma página com busca e filtros.',
    stack: ['Python', 'GitHub Actions', 'PyYAML'],
    code: `${REPO}/radar-vagas`,
    demo: 'https://taksz.github.io/radar-vagas/',
    shot: 'shots/radar-vagas.jpg',
  },
  {
    name: 'Gestor de anúncios',
    file: 'gestor_anuncios.py',
    icon: 'fastapi',
    text: 'Acompanha anúncios de veículos de revendas, junta o mesmo carro pela placa e compara o preço com a tabela FIPE.',
    stack: ['FastAPI', 'SQLite'],
    code: `${REPO}/portfolio-dados/tree/main/gestor-anuncios`,
    demo: 'https://gestor-anuncios-6xy4.onrender.com',
    shot: 'shots/gestor-anuncios.jpg',
    sleeps: true,
  },
  {
    name: 'Rastreador de preços',
    file: 'rastreador_precos.py',
    icon: 'python',
    text: 'Monitora preços na web, guarda o histórico e avisa quando o valor cai abaixo de um limite.',
    stack: ['Python', 'Scraping', 'SQLite'],
    code: `${REPO}/portfolio-dados/tree/main/rastreador-precos`,
    demo: 'https://rastreador-precos-4zyj.onrender.com',
    shot: 'shots/rastreador-precos.jpg',
    sleeps: true,
  },
  {
    name: 'Encurtador de URL',
    file: 'encurtador_url.py',
    icon: 'fastapi',
    text: 'Encurta links e mostra cliques por dia, navegador, sistema e origem.',
    stack: ['FastAPI'],
    code: `${REPO}/portfolio-dados/tree/main/encurtador-url`,
    demo: 'https://encurtador-url-amgn.onrender.com',
    shot: 'shots/encurtador-url.jpg',
    sleeps: true,
  },
  {
    name: 'Análise de vendas',
    file: 'analise_vendas.sql',
    icon: 'pandas',
    text: 'Consultas SQL, análise com pandas, comparação com dados do IBGE e dashboard.',
    stack: ['SQL', 'pandas', 'Power BI'],
    code: `${REPO}/portfolio-dados/tree/main/analise-vendas`,
  },
  {
    name: 'Filtragem de mensagens',
    file: 'filtro_mensagens.py',
    icon: 'scikitlearn',
    text: 'Sistema especialista que classifica mensagens em phishing, spam ou seguro, combinando regras com machine learning (trabalho em grupo).',
    stack: ['Python', 'scikit-learn'],
    code: `${REPO}/SE-filtragem-de-mensagens`,
  },
  {
    name: 'Gerenciador de notas',
    file: 'gerenciador_notas.py',
    icon: 'pytest',
    text: 'Cadastro, busca e estatísticas de notas de uma turma, com exportação para CSV.',
    stack: ['Python', 'pytest'],
    code: `${REPO}/Sistema-gerenciador-de-notas-`,
  },
  {
    name: 'Estrutura de dados',
    file: 'arvore_binaria.py',
    icon: 'git',
    text: 'Listas encadeadas, lista ordenada e árvore binária de busca feitas do zero.',
    stack: ['Python', 'pytest'],
    code: `${REPO}/Estrutura-de-Dados`,
  },
]

// Contagem de demos sai da lista acima: adicionou um projeto com demo, os textos se ajustam.
const demoCount = projects.filter((p) => p.demo).length

export const about = [
  'Comecei pela parte de redes e suporte técnico. Hoje meus projetos giram em torno de pegar dado bagunçado e transformar em algo útil: um alerta, um painel, uma API.',
  `${demoCount} deles têm demonstração no ar, e quase todos têm testes com pytest.`,
]

export const proof = [`${demoCount} demos no ar`, 'testes com pytest', '6º semestre · UDF']

export const facts = [
  ['6º', 'semestre na UDF'],
  [String(demoCount), 'projetos com demo no ar'],
  ['pytest', 'testes na maioria dos projetos'],
]

// slug = nome no Simple Icons (https://simpleicons.org)
export const tools = [
  ['Linguagens', [['Python', 'python'], ['R', 'r'], ['Java', 'openjdk'], ['C++', 'cplusplus']]],
  ['Dados', [['pandas', 'pandas'], ['scikit-learn', 'scikitlearn'], ['Power BI', 'powerbi'], ['MySQL', 'mysql'], ['SQLite', 'sqlite']]],
  ['Web e testes', [['FastAPI', 'fastapi'], ['pytest', 'pytest'], ['Git', 'git'], ['GitHub Actions', 'githubactions']]],
]

export const marquee = tools.flatMap(([, items]) => items)
