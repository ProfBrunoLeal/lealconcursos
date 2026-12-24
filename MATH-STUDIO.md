# Matemática em Movimento

Área pública do Leal Math Studio integrada ao site oficial. A página `matematica-em-movimento.html` usa CSS e JavaScript nativos, sem bibliotecas ou serviços pagos. Não altera autenticação, painel do professor nem banco de questões.

## Conteúdo e manutenção

- Laboratório: Pitágoras, ângulos alternos internos e porcentagem, com controles de teclado e toque.
- Questão do dia: 12 exercícios autorais em rotação pela data de São Paulo; `Outro desafio` permite treinar todos. Para aumentar o banco, acrescente objetos ao array `questions` em `math-studio.js`, mantendo alternativas, índice `correct` (começa em 0) e resolução em `steps`. Não atribua exercícios autorais a bancas oficiais.
- Vídeos: os dois shorts já divulgados na aba Bizus do site oficial; adicionar vídeos do Studio somente após revisão e publicação com link acessível aos estudantes.
- O laboratório funciona sem cadastro. A integração com Leal Questões e novos vídeos será feita posteriormente.

## Verificação

Execute `node --check math-studio.js` e `node test-math-studio.cjs` para os testes locais de lógica (DOM simulado); eles não substituem a revisão visual no navegador. Abra a página em um navegador desktop e em um celular, teste os três controles, as respostas correta/incorreta, a navegação e os links de estudo.
