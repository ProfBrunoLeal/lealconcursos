# LEAL Fábrica de Apostilas — v0.1

Protótipo editorial independente do portal de alunos. Abra `index.html` em Chrome, Edge ou Firefox (sem instalar nada). O acervo demonstra 12 exercícios autorais de teste.

## Fluxo de uso
1. No Banco Central, abra a aba Questões. Exporte-a como CSV (Arquivo > Fazer download > CSV). Não publique esse CSV no GitHub.
2. Abra a Fábrica e importe o arquivo CSV (também aceita JSON/JSONL).
3. Filtre por concurso, disciplina, assunto, dificuldade; escolha manualmente ou selecione/sorteie uma quantidade.
4. Defina título, turma e opções de gabarito e resolução. Confira a prévia.
5. Baixe Word (.docx), ou use **Imprimir / salvar PDF** e selecione “Salvar como PDF” no navegador.

A importação processa os dados no navegador, sem servidor, telemetria ou dependências externas. Nenhum dado do Banco Central acompanha este código. Os gabaritos e comentários são preservados tal como importados, com situação da fonte; a aplicação não inventa respostas. O filtro de apoio/figura é heurístico, não garante independência visual ou validade matemática: revise antes de imprimir. Questões anuladas e ausentes de gabarito ficam fora com o filtro padrão. Importação de figuras, arquivos de apoio, autenticação e integração Supabase são etapas futuras; não insira chaves privadas no HTML.

## Testes
- `node test-core.cjs` valida leitura de CSV, normalização, regras, prévia e ZIP/OOXML do Word.
- O DOCX gerado foi reaberto com python-docx e teve seu ZIP/XML validado.
- A interface e impressão devem ser conferidas no browser do usuário; o teste de browser headless não executou neste ambiente por ausência do binário local.

## Próxima versão
Importar textos de apoio separadamente, preservar formatação matemática e figuras, expandir modelo de páginas e conectar a leitura autorizada ao Supabase. A conexão precisará de autenticação e consultas somente de leitura; nenhuma chave de serviço deve chegar ao navegador.
