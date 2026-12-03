# Metria — Apresentação de Gerência de Projetos (Relatório Final)

Apresentação interativa em HTML, CSS e JavaScript puros do relatório final de **Gerência de Projetos** do aplicativo **Metria** (*Projeto Integrado III · UFC Quixadá 2026.2*), preparada para publicação direta no **GitHub Pages**.

- **GitHub Pages:** <https://cicerocarnauba.github.io/slide_gerencia/>
- **Repositório principal do projeto Metria:** <https://github.com/Layssaoliveira26/Projeto-Integrado-3>

---

## Estrutura dos 15 Slides

| Slide | Seção | Conteúdo principal |
| :---: | --- | --- |
| **01** | Capa | Identidade visual Metria, subtítulo e integrantes da equipe |
| **02** | Visão do Projeto | Problema, solução offline-first, cliente, orientadoras e stack |
| **03** | Processo e Limites do Escopo | Scrum adaptado, restrições, limitações técnicas e fora do escopo |
| **04** | Entregas | 5 entregas e 31 Histórias de Usuário implementadas |
| **05** | Divisão das Sprints | Metas planejadas e resultados da Pré-Sprint à Sprint 6 |
| **06** | Situação Final | KPIs de Escopo (31 HUs), Qualidade (178 testes), Custo (`R$ 0,00`) e Prazo (`03/12`) |
| **07** | Planejado × Realizado | Comparativo de escopo, prazo, custos e marcos de destaque |
| **08** | Cronograma | Linha do tempo da Sprint 3 (`29/10`) até a entrega final (`03/12`) |
| **09** | Riscos | Riscos ocorridos, não identificados antes e eficácia das respostas |
| **10** | Equipe e Governança | Papéis Fullstack dos 6 membros, decisões, registro e aceite |
| **11** | Partes Interessadas | Acompanhamento da cliente/orientadoras, validação parcial e contingência |
| **12** | Lições Aprendidas | 4 aprendizados e o que a equipe faria diferente |
| **13** | Avaliação Final | Critérios de sucesso, resultado, situação e próximos passos |
| **14** | Demonstração ao Vivo | Mockup clicável de smartphone para espelhar a janela do `scrcpy` |
| **15** | Encerramento e Evidências | Agradecimento, repositório (`59 PRs`), Release `1.0.0` e quadro ClickUp |

---

## Recursos e Animações

- **Transições direcionais suaves** entre slides ao avançar ou retroceder.
- **Entrada escalonada** (`fade-up`, `scale-in`, `slide-right`) dos cartões, listas e badges ao ativar cada slide.
- **Contadores animados** nos indicadores numéricos do Slide 06 (`31` HUs e `178` testes).
- **Linha do tempo editorial animada** no Slide 08 com eixo central e marcos alternados em cards.
- **Espelhamento de tela (`scrcpy`)** no Slide 14 usando `getDisplayMedia` direto no mockup do smartphone.
- **Órbitas SVG animadas** e logotipo oficial em vetor (`assets/metria-logo.svg`).
- **Visão em grade (índice)** para pular diretamente para qualquer slide.
- **Suporte a tela cheia, gestos de swipe (touch), URL hash (`#1`–`#15`), impressão/PDF e `prefers-reduced-motion`**.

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
