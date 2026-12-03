# Metria — Apresentação de Gerência de Projetos (Relatório Final)

Apresentação interativa em HTML, CSS e JavaScript puros do relatório final de **Gerência de Projetos** do aplicativo **Metria** (*Projeto Integrado III · UFC Quixadá 2026.2*), preparada para publicação direta no **GitHub Pages**.

- **GitHub Pages:** <https://cicerocarnauba.github.io/slide_gerencia/>
- **Repositório principal do projeto Metria:** <https://github.com/Layssaoliveira26/Projeto-Integrado-3>

---

## Estrutura dos 13 Slides

| Slide | Seção | Conteúdo principal |
| :---: | --- | --- |
| **01** | Capa | Identidade visual Metria, subtítulo e integrantes da equipe |
| **02** | Visão do Projeto | Problema, solução offline-first, cliente, orientadoras e stack |
| **03** | Processo, Escopo e Entregas | Scrum adaptado, restrições, fora do escopo e as 5 entregas (31 HUs) |
| **04** | Cronograma e Divisão das Sprints | Linha do tempo da Pré-Sprint à Sprint 5 e mitigação da Sprint 6 |
| **05** | Situação Final | KPIs de Escopo (31 HUs), Qualidade (178 testes), Custo (`R$ 0,00`) e Prazo (`03/12`) |
| **06** | Planejado × Realizado | Comparativo de escopo, prazo, custos e marcos de destaque |
| **07** | Riscos | Riscos ocorridos, não identificados antes e eficácia das respostas |
| **08** | Equipe e Governança | Papéis Fullstack dos 6 membros, decisões, registro e aceite |
| **09** | Partes Interessadas | Validação parcial, contingência e evidência fotográfica da reunião de `09/09` |
| **10** | Lições Aprendidas | 4 aprendizados e o que a equipe faria diferente |
| **11** | Avaliação Final | Critérios de sucesso, resultado, situação e próximos passos |
| **12** | Demonstração ao Vivo | Mockup clicável de smartphone para espelhar a janela do `scrcpy` |
| **13** | Encerramento e Evidências | Agradecimento, repositório (`59 PRs`), Release `1.0.0` e quadro ClickUp |

---

## Recursos e Animações

- **Transições direcionais suaves** entre slides ao avançar ou retroceder.
- **Entrada escalonada** (`fade-up`, `scale-in`, `slide-right`) dos cartões, listas e badges ao ativar cada slide.
- **Contadores animados** nos indicadores numéricos do Slide 05 (`31` HUs e `178` testes).
- **Linha do tempo editorial animada** no Slide 04 com eixo central e marcos alternados em cards.
- **Espelhamento de tela (`scrcpy`)** no Slide 12 com zoom, arraste e reajuste direto no mockup do smartphone.
- **Órbitas SVG animadas** e logotipo oficial em vetor (`assets/metria-logo.svg`).
- **Visão em grade (índice)** para pular diretamente para qualquer slide.
- **Suporte a tela cheia, gestos de swipe (touch), URL hash (`#1`–`#13`), impressão/PDF e `prefers-reduced-motion`**.

---

## Atalhos de Teclado

| Tecla | Ação |
| --- | --- |
| `→` / `Espaço` / `PageDown` | Próximo slide |
| `←` / `PageUp` | Slide anterior |
| `Home` / `End` | Primeiro / último slide |
| `G` | Abrir ou fechar visão em grade (índice) |
| `F` | Alternar modo tela cheia |
| `Esc` | Fechar visão em grade |

---

## Como Executar Localmente

Como o projeto não possui etapa de build, basta abrir `index.html` no navegador ou servir os arquivos estáticos localmente:

```bash
python3 -m http.server 8080
```

Depois acesse `http://localhost:8080`.

---

## Publicação no GitHub Pages

1. Acesse o repositório no GitHub (`cicerocarnauba/slide_gerencia`).
2. Vá em **Settings → Pages**.
3. Em **Build and deployment**, selecione **Deploy from a branch**.
4. Escolha a branch `main` e a pasta `/ (root)` e clique em **Save**.

---

## Equipe Metria

- **Cícero Higor** — Fullstack e Suporte Técnico / Code Review
- **Emilly Pinheiro** — Product Owner e Fullstack
- **Gabriel Ribeiro** — Fullstack (Núcleo Lógico e Navegação)
- **Kawan Torres** — Fullstack (Dados e QA)
- **Layssa Oliveira** — Arquiteta de Software e Fullstack
- **Mel Barbosa** — UX/UI e Fullstack

**Cliente:** Aline Oliveira · **Orientadoras:** Diana Braga e Leonara Braz · **UFC Quixadá 2026.2**
