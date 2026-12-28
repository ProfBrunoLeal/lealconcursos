# LEAL Fábrica de Apostilas — v0.3

Aplicativo local, sem instalar nada nem enviar o acervo à internet. Abra index.html no navegador. A v0.2 permanece independente e preservada.

## Uso
1. No Banco Central, aba Questões, Arquivo > Fazer download > CSV. Importe no campo Questões.
2. Na aba Textos de Apoio, faça o mesmo e importe no novo campo Textos de Apoio. A associação usa o ID de apoio da questão e o ID correspondente do texto (não adivinha relações).
3. Filtre concurso, ano de admissão, disciplina, assunto, dificuldade e tipo de gabarito. O filtro conservador de independência visual fica ativo por padrão. Ative “Permitir também questões com texto de apoio importado” para aceitar apoios que não tenham referência visual detectada. Para questões com tirinhas/figuras/referência visual, desmarque a independência visual e confira cada uma.
4. Em cada questão, clique “Abrir caderno original” (se houver URL), confira a página original e capture apenas a figura correta (PNG ou JPEG, até 5 MB). Use “Anexar recorte da questão” para figura ligada a ela; para figura do texto de apoio compartilhado, abra os detalhes do apoio e use “Anexar recorte do apoio”. A imagem fica na sessão local do navegador, e não é baixada automaticamente nem enviada ao Drive. Reimporte o CSV ou feche a página e os recortes da sessão serão perdidos; salve os originais e o Word/PDF.
5. Escolha título, turma, gabarito/resoluções, formato A4 ou 16 × 23 cm. Os textos importados aparecem antes da primeira questão associada (com numeração das questões que os usam) e não se repetem. Recortes são inseridos antes das alternativas ou junto ao texto de apoio. Confira a prévia e exporte para Word ou PDF.

## Limites
A v0.3 não extrai automaticamente imagens de PDFs nem restaura negrito/sublinhado perdidos no CSV. Os recortes manuais devem ser revisados; referências de imagem podem ser documentais. A inclusão de apoio textual não garante que o caderno seja independente de figuras. O app exibe aviso caso o apoio não esteja importado ou exista dependência visual. Questões sem enunciado ou sem alternativas textuais completas continuam excluídas pelo motor; não são convertidas automaticamente a partir de recortes. Não há alterações no Banco Central, Supabase, bots ou site.
O status de gabarito vem do cadastro, não de nova auditoria. Não publique o CSV privado no GitHub. O código não contém dados reais do banco.
Para PDF, confira as dimensões; se a caixa de impressão não oferecer 16 × 23 cm, salve o Word como PDF pelo Word. O modelo é de miolo, não uma publicação completa. Referência: https://suporte.uiclap.com/support/solutions/articles/67000747527-margens-sangrias-e-o-caminho-para-uma-impress%C3%A3o-perfeita

## Testes
node test-core.cjs
node test-v02.cjs
node test-v03.cjs

Validados por testes do motor e DOM simulado: CSV, associação por ID, apoio único, referências de questão, link HTTP(S), filtros, prévia, ZIP e OOXML. O Word 16 × 23 cm foi reaberto com python-docx; duas imagens e texto compartilhado confirmados. A visualização real no navegador e captura manual de imagens precisam do teste do professor. 
