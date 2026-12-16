# Arthur Gomes — Portfólio

🔗 **Acesse o portfólio ao vivo: https://taksz.github.io/portfolio/**

Portfólio de Arthur Gomes, estudante do 6º semestre de Ciência da Computação na UDF (Brasília), em busca do primeiro estágio em dados, automação ou Python. O visual segue o banner e as cores do perfil do GitHub.

- GitHub: https://github.com/taksz
- LinkedIn: https://www.linkedin.com/in/arthur-gomes-822313446

## O que tem no site

- Banner animado com ondas, foto, terminal que digita sozinho e janelas flutuantes
- Faixas de ferramentas em movimento
- Projetos com captura de tela da demo ao vivo e link para o código
- Números do GitHub carregados pela API pública (guardados por 1 hora no navegador)
- Imagem de pré-visualização para quando o link é compartilhado

## Tecnologias

React 19 · Vite · CSS puro · Vitest + Testing Library · ESLint · GitHub Pages

## Rodando localmente

```bash
npm install
npm run dev
```

O site abre em `http://localhost:5173/portfolio/`.

| Comando | O que faz |
|---|---|
| `npm test` | roda os testes |
| `npm run test:coverage` | testes com relatório de cobertura |
| `npm run lint` | confere o código com o ESLint |
| `npm run build` | gera a versão de produção em `dist/` |

## Estrutura

```
src/
  App.jsx        monta a página
  components/    uma seção por arquivo (Hero, Projects, Tools...)
  hooks/         números do GitHub e efeitos de rolagem
  data.js        textos, projetos, ferramentas e links
  styles.css     estilos e cores (tokens em :root)
public/
  icons/         ícones das ferramentas (Simple Icons, CC0)
  shots/         capturas das demos
  og.png         imagem de compartilhamento
  404.html       página de erro
```

Para adicionar um projeto, basta incluí-lo em `src/data.js`: com `demo` e `shot`, ele ganha o selo "No ar" e a contagem de demos se ajusta sozinha.

O deploy é automático: cada push na branch `main` roda lint, testes e build no GitHub Actions e só publica se tudo passar.
