# LEAL Fábrica de Apostilas — v0.2

Aplicativo editorial local, independente do portal. Abra index.html no Chrome, Edge ou Firefox; nenhuma instalação, servidor, autenticação ou envio de dados.

## Como usar
1. Exporte a aba Questões do Banco Central em CSV. Não publique o CSV no GitHub.
2. Abra a Fábrica e importe CSV, JSON ou JSONL.
3. Filtre concurso, ano de admissão, disciplina, tema e dificuldade. Escolha o tipo de gabarito: qualquer fonte, oficial identificado (inclusive provisório), ou oficial definitivo identificado no cadastro.
4. Selecione questões manualmente ou por quantidade/sorteio; mudar filtros limpa a seleção anterior.
5. Escolha título, turma, gabarito/resoluções e modelo A4 ou 16 × 23 cm. Confira a prévia e exporte Word ou imprima/salve como PDF.

## Modelos
- A4: digital/folha didática, espaçamento mais amplo.
- 16 × 23 cm: miolo compacto, margem externa de 18 mm e interna de 25 mm, espelhada em Word. A prévia usa CSS de impressão. Se a caixa de impressão não oferecer a dimensão exata, exporte o DOCX e salve PDF no Word. Confira o tamanho final, fontes, páginas e visualizador antes de publicar; livros muito grossos podem precisar de margem interna maior. Sem capa, sangria ou publicação automática.
- Referência UICLAP: https://suporte.uiclap.com/support/solutions/articles/67000747527-margens-sangrias-e-o-caminho-para-uma-impress%C3%A3o-perfeita

## Integridade
A situação de gabarito é a do cadastro, não uma nova auditoria. Não se aceita resposta vazia, anulada ou incompatível com alternativas no filtro de gabarito. O filtro definitivo é conservador e depende de identificação explícita. O filtro de apoio/figura considera referências visuais e apoio; o filtro de revisão sinaliza enunciados que mencionem destaques e problemas editoriais. CSV não conserva sublinhados ou negritos do Google Sheets; revise ou use o caderno original quando necessários. Não se inventa formatação, texto, gabarito ou resolução. Sem dados do Banco Central incluídos no código. Não há Supabase, portal, bot ou dados privados alterados.

## Testes
- node test-core.cjs (parse, normalização, regras, prévia e ZIP/OOXML do Word)
- node test-v02.cjs (ano, gabarito, revisão, dependências, seleção, prévia e Word)
- Ambos os Word foram reabertos via python-docx; ZIP/XML válidos; tamanhos A4 e 16 × 23 cm, margens e espelhamento verificados.
- Navegador/diagramação PDF v0.2 ainda precisam de teste no notebook. O ambiente de teste não dispõe de binário Chromium funcional. A v0.1 foi testada pelo professor no Edge com 20.165 registros (11.292 válidos inicialmente).
