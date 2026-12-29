# LEAL Fábrica de Apostilas — v1.0 RC

Aplicativo editorial local, sem instalação, internet, credenciais ou envio de dados. Abra index.html. As versões anteriores são preservadas em branches próprias.

## Apostilas
1. Importe o CSV da aba Questões do Banco Central. Importe também o CSV da aba Textos de Apoio, se necessário. A associação usa IDs exatos e insere o texto uma vez antes da primeira questão.
2. Filtre concurso, ano de admissão, disciplina, tema, dificuldade e fonte do gabarito. Os filtros conservadores de imagens e revisão continuam ativos; é possível aceitar textos de apoio importados ou desmarcar a independência visual para selecionar questões com figuras.
3. Abra a fonte original, capture a figura correspondente e vincule localmente PNG/JPEG de até 5 MB na questão ou no apoio. Os recortes não são baixados automaticamente e duram a sessão.
4. Escolha A4 ou 16 × 23 cm, título, gabaritos e resoluções. Confira prévia. Exporte Word ou use imprimir/salvar PDF. Para 16 × 23, confira tamanho; se não for oferecido pelo navegador, exporte Word e salve PDF no Word. Não inclui capa/sangria/publicação.

## Novo: Recuperação do acervo
Após importar, vá ao painel 4. Ele mostra os registros que o motor anterior excluía e os separa por formato: aberta/discursiva, julgamentos, enunciado curto/recorte, falta de alternativas ou lacunas. Esses rótulos são triagem, não diagnóstico definitivo; muitas questões abertas legitimamente não têm alternativas.
- Filtre por motivo, concurso, disciplina ou ID. Abra o caderno original e clique Conferir/recuperar.
- Transcreva somente o enunciado e alternativas que constam no original. Se a questão original é aberta, selecione o formato aberto. Confira antes de marcar a caixa de confirmação. O gabarito e seu status original não mudam; não se permite promoção de alternativa incompatível, ID sem identificação/duplicado ou novo conteúdo repetido. 
- A recuperação aumenta o acervo da sessão; a questão aparece com etiqueta Recuperada localmente, e os filtros continuam valendo. Para resposta aberta, imprime-se espaço de resposta e preserva-se o gabarito textual disponível (não se interpreta letra A–E como resposta aberta).
- Salve o JSON das recuperações antes de fechar/trocar de arquivo. Depois importe o mesmo CSV e reabra esse JSON. O sistema compara o registro original, exige a confirmação registrada e ignora divergências e duplicatas; não escreve no Google Sheets. Guarde JSON no Drive privado, nunca no GitHub público.
- Questões com alternativas exclusivamente gráficas ainda exigem transcrição/fluxo próprio; não se inventa alternativas.

## Evidência e limites
Teste técnico no CSV integral da aba Questões (20.165 registros, em 28/12/2026): 11.292 válidos pelo critério inicial, 1 duplicidade de conteúdo/ID, 8.872 na fila. Na fila: 3.692 enunciados curtos ou vinculados a recorte, 1.768 alternativas ausentes, 462 julgamentos, 2.950 abertas/discursivas. Todos os 8.872 têm URL recuperável pelo aplicativo; isso não verifica permissões nem conteúdo da página. Nenhuma dessas questões foi alterada no Banco Central.
Os três testes anteriores e test-v04.cjs passaram, incluindo reabertura de Word com questão aberta e resposta textual. A interface v0.4 será conferida no notebook. Não há alteração em site, Supabase, bots nem banco original. CSV não conserva destaques; confira as fontes.

## Novo na v0.5: recortes integrais sem transcrição
1. Importe o CSV de Questões.
2. Em “Importar pacote de recortes (.zip)”, selecione diretamente o ZIP LEAL original (não precisa descompactar). O aplicativo lê manifesto.json, associa o ID LEAL exato às imagens listadas em recortes e preserva a ordem das partes. O arquivo é processado localmente; nenhum conteúdo sai do aparelho. Aceita até 100 MB por ZIP, PNG/JPEG, sem criptografia, máximo de 5 MB por recorte. Não consulta automaticamente o Drive. 
3. No painel Recuperação do acervo, marque “Somente recortes disponíveis” para ver as imagens originais. O botão de recorte vinculado e o botão do caderno completo são separados quando há URLs diferentes. A questão continua no painel de recuperação; imagem não equivale a enunciado editável.
4. Para montar um caderno com as questões em imagem, marque “Mostrar questões disponíveis em recorte integral na seleção”. Se não houver gabarito cadastrado, desmarque “Exigir gabarito preenchido”. Filtre por concurso, tema ou ID. Revise o recorte integral, selecione e exporte como nos demais modelos. A Fábrica conserva a imagem (inclusive fórmulas, alternativas e diagramas) sem inventar conteúdo, com numeração editorial/credito separado. O gabarito fica pendente quando não é verificável. 
5. Na v0.5 imagens eram mantidas apenas na sessão; na v0.6, salve o projeto completo para reabrir. Se confirmar e salvar uma recuperação textual, ela tem prioridade sobre o recorte integral. Nenhuma alteração de dados ou publicação.
Teste efetivo: CSV integral + pacote FME_Vol_2_Logaritmos_194_Registros.zip. 194 IDs associados a 205 recortes; nenhum ignorado; reimportação não duplica. Q136 e Q259 (duas partes) exportadas e conferidas por igualdade byte a byte com imagens originais em Word. test-v05.cjs recebe os caminhos do CSV e do ZIP autorizados, não distribuídos com código. Teste simulado do navegador; falta conferir no Edge.

## Novo na v0.6: projeto completo e seleção editorial
- Importe vários ZIPs de recortes de uma só vez pelo seletor de arquivos.
- Alterar filtros não apaga a escolha. "Selecionar quantidade" e "Sortear" substituem a seleção; "Acrescentar quantidade" e "Acrescentar sorteio" somam, sem repetir IDs. A seção "Minha seleção" mostra ordem, disciplinas, chaves oficiais, pendências e alertas. Use setas para mover, Remover, ou ordene por disciplina/tema ou dificuldade cadastrada.
- "Salvar projeto completo" gera um ZIP privado com todos os registros importados, apoios, recortes, figuras manuais, recuperações, seleção em ordem, filtros e configuração editorial. Para reabrir, basta escolher o ZIP em "Reabrir projeto completo"; não precisa importar os CSVs novamente. Até 250 MB de dados por projeto. Para projetos grandes, aguarde o navegador; guarde o ZIP no Drive privado, nunca em repositório público.
- "Salvar somente seleção" gera JSON leve contendo IDs e assinatura do registro. Com o mesmo acervo e recortes abertos, reimporte-o para restaurar a ordem. Registros diferentes ou indisponíveis são ignorados e contabilizados. Não altera Banco Central, Supabase ou bots.
- Testes Node com simulador DOM: 20.165 registros reais e 906 recortes (809 FME, 41 MU, 56 MUV), projeto de 77.017.122 bytes salvo e restaurado; ordenação, filtros, modelo e seleção preservados; ZIP corrompido recusado; DOCX gerado. Testes de versões anteriores passaram. Script de teste Chromium incluído, mas o binário Chromium não está instalado no computador de testes. Validação visual no Edge do professor ainda necessária.

## Novo na v0.7: matriz de simulado e versões editoriais
- Escolha os filtros e quantidade de um bloco e clique "Adicionar bloco dos filtros". Repita para cada área, assunto, dificuldade ou concurso. O bloco preserva as regras de gabarito, apoio, recortes e revisão. "Montar pela matriz" sorteia em ordem de bloco, sem repetir ID, e mostra o número selecionado e os déficits por bloco; não substitui silenciosamente uma disciplina por outra. Salva a matriz dentro do projeto.
- A escolha de disciplina reúne os rótulos equivalentes Português/Língua Portuguesa e Inglês/Língua Inglesa, mantendo os registros originais e as demais disciplinas intactos.
- Produza Word do aluno sem as seções de respostas e Word do professor com gabarito e resoluções em um clique. O relatório editorial CSV registra IDs, fonte, gabarito, apoios e alertas para conferência. Marque/desmarque as opções conforme necessário para a exportação normal. As imagens longas ganham mais área vertical: confira tamanho e quebras na prévia.
- Validação: projeto v0.6 restaurado com 20.165 registros, 787 apoios e 1.100 recortes; dois ZIPs complementares elevaram a 1.331. Matriz 15 Matemática / 10 Português / 5 Física + 2 de filtro inexistente: 30 IDs distintos e déficit explícito. Exportou DOCX do aluno sem respostas, professor com respostas, CSV com 30 linhas e restaurou a seleção/matriz. O teste técnico não substitui a validação do Edge nem a revisão dos alertas de dependência.

## v1.0 RC — Estúdio editorial LEAL (versão candidata local)

### Primeiro uso
1. Extraia o ZIP da aplicação e abra index.html no Edge/Chrome atualizado. O programa não precisa de instalação.
2. Baixe separadamente LEAL_Projeto_Base_Completo_20165_1331_Recortes.zip, arquivo privado de cerca de 105 MB. **Não extraia esse segundo ZIP.** Selecione-o em "Reabrir projeto completo". Aguarde a mensagem de restauração.
3. Você terá 20.165 registros, 787 apoios e 1.331 conjuntos de recortes, sem reimportar os CSVs: FME 1.003 e Fundamentos da Física 328. Os registros sem enunciado editável seguem em imagem. Não são novos cadastros; são vínculos documentais. Nos 1.331 registros, o campo Gabarito original não estava preenchido; as referências de respostas editoriais são preservadas e não se inventam chaves.
4. Quem já possui projeto próprio v0.6/v0.7 pode reabri-lo normalmente. Use os ZIPs de recortes adicionais se ainda não os importou, para não perder suas escolhas. Salve uma cópia nova do projeto.

### Revisão e atualização
- Minha seleção mostra alertas, quantidade com apoio ausente e conferências feitas pelo professor. Abra a fonte e confira enunciado, alternativas, imagens e apoio antes de clicar "Marcar conferida". A marca é local, invalida se o conteúdo ou mídia vinculada mudar e não certifica o gabarito.
- O Word/PDF do aluno remove gabaritos e resoluções. Se houver pendências, a exportação pede confirmação e inclui "RASCUNHO" no título; mantém alertas de texto editável. Quando não houver pendências, suprime somente alertas locais já conferidos. A versão do professor mantém respostas disponíveis; pendências continuam explícitas.
- "Atualizar acervo" lê um CSV/JSON novo sem tocar o original. Preserva recortes, figuras e seleção apenas quando ID único e assinatura do registro coincidem; mudanças divergentes são contabilizadas. Mantém os apoios antigos para não quebrar associações; se houver atualização nessa aba, reimporte-a. Recupere os recortes removidos a partir dos pacotes originais após conferir as fontes. Salve antes o projeto anterior.
- Avisa se houver alterações na sessão ao fechar, e oferece relatório CSV separado para auditoria. Guarde os projetos no Drive privado. Não suba o banco, os recortes ou os projetos ao GitHub.

### Homologação
Teste automatizado local (Node, DOM simulado): restaurou projeto v0.6 e os dois pacotes complementares, 20.165 registros, 787 apoios e 1.331 conjuntos de recortes; seleção ordenada contendo FME Q136, recorte multipartes MU-T046, questão textual de chave definitiva e Português com apoio. Conferência local simulada salva/restaurada; atualizar CSV idêntico preservou os 1.331 recortes e as quatro escolhas; simular mudança em um ID removeu somente seu recorte e uma escolha. A base entregue **não contém conferências inventadas nem seleção de teste**. DOCX reaberto por python-docx/XML: três imagens, dimensões 16 × 23 cm; versão aluno sem seção de respostas, professor com respostas. Testes de matriz e versões anteriores também passaram. 
A validação visual real no Edge/Word e do PDF impresso ainda depende do notebook (ambiente de testes não dispõe de Chromium executável; navegador gerenciado não abre arquivos locais). Por isso "RC", não versão 1.0 homologada. Integração ao Drive/Supabase nesta edição é por arquivo exportado/importado, **não** sincronização direta ou edição de banco.

### Roteiro de aceitação (5 minutos)
1. Abra a base completa e confirme 20.165 registros / 1.331 recortes e os 787 apoios.
2. Teste busca FME-V02-10ED-LOG-Q136 (desmarque "Exigir gabarito preenchido"), veja a questão exibida e marque-a. Depois busque FF-V01-09ED-MU-T046, selecione também, e confira a ordem e as duas partes da questão.
3. Gere uma matriz de duas disciplinas ou acrescente uma questão textual; exporte Word do aluno e do professor. Abra ambos: confira imagens, ordenação, legibilidade, quebra e margens, e gabarito somente na versão do professor.
4. Salve um projeto com título personalizado, feche e reabra; confirme seleção, imagens, apoios, revisão e modelo. Salve um PDF em A4 e confira no leitor.
5. Se algum teste falhar, mantenha o ZIP original intacto e informe o passo. Caso todos passem, a versão local poderá ser homologada como 1.0.

## v1.1 — Fórmulas (teste local)

Abra o projeto da v1.0 RC nesta versão; não é necessário baixar o acervo outra vez.
Em uma questão textual, clique **Editar fórmulas** (no catálogo ou na seleção). Os botões de modelo inserem exemplos no campo focado. Substitua somente a notação, confira a fonte e a prévia ao vivo, confirme e salve a edição local. O gabarito, ID e banco original não são modificados. A edição invalida a conferência anterior; salve o projeto para mantê-la.

Use delimitadores explícitos `\(...\)` (na linha) ou `\[...\]` (destacada):
- Fração: `\(\frac{2}{3}\)`;
- Raiz: `\(\sqrt{5}\)`; raiz de índice n: `\(\sqrt[3]{8}\)`;
- Potência: `\(x^{2}\)`; índice: `\(a_{1}\)`;
- Expressões compostas: `\(\frac{\sqrt{x^{2}+1}}{3}\)`;
- Símbolos usuais: `\times`, `\cdot`, `\pm`, `\leq`, `\geq`, `\pi`, `\theta`, `\sin`, `\cos`.

A prévia e o PDF do Edge usam MathML nativo; Word recebe equações OMML editáveis, não imagens. A aplicação funciona offline e não envia enunciados a serviços externos. É um subconjunto de LaTeX, não um compilador completo; comandos ausentes (como matrizes) ficam explícitos e exigem revisão. Não usamos cifrões como delimitadores para não confundir valores em reais. Não convertemos automaticamente texto OCR, frações com barras ou radicais antigos: sem a fonte, agrupamentos podem ser ambíguos. Questões em recorte integral mantêm a imagem e podem ser recuperadas pelo fluxo anterior.

**Homologação:** abra o projeto anterior, filtre uma questão, clique Editar fórmulas e teste os exemplos acima numa cópia; confira o Word do aluno e a prévia de impressão. Salve e reabra o ZIP. Testes automatizados conferiram XML MathML/OMML e preservação local; a confirmação visual no Edge/Word ainda depende do notebook.

## v1.2 — Acervo ampliado e diagnóstico de filtros (28/12/2026)

A contagem principal agora distingue os registros importados das objetivas disponíveis. Em vez de apresentar um assunto como vazio, a Fábrica informa os registros nos filtros de conteúdo, objetivas textuais, discursivas transcritas, recortes disponíveis e questões sem gabarito válido. O botão **Explorar todos os formatos, inclusive sem gabarito** relaxa as restrições mantendo disciplina, concurso, assunto e busca. **Restaurar filtros conservadores** volta ao modo seguro.

O filtro de assuntos pode incluir subtemas e temas secundários. Em Radiciação, inclui também metadados de radicais e racionalização; não interpreta nem reclassifica enunciados automaticamente.
Questões explicitamente discursivas, com enunciado transcrito, ID estável e sem alternativas, podem ser selecionadas sem passarem individualmente pela recuperação. Duplicatas e placeholders ficam de fora. São sinalizadas para conferência e imprimem espaço de resposta. Os gabaritos ausentes permanecem ausentes. Questões só com recorte continuam exigindo o arquivo de recorte. Se já havia um recorte disponível, a versão documental continua prioritária para preservar projetos anteriores.
    
Para usar com uma sessão anterior: salve a sessão; abra o index.html da v1.2 e reabra seu ZIP. Se desejar incorporar as novas questões, use **Atualizar acervo** com o CSV oficial de 20.263 e importe o ZIP dos 98 recortes. A aplicação preserva recortes, seleções e correções cujo registro não mudou. Não substitua o projeto original. A base completa nova é opcional, para começar uma sessão limpa. As novas questões EsPCEx/ESA têm fontes e recortes; não estão homologadas individualmente para avaliação ou bot.

Teste real do CSV anterior: 50 registros com tema Radiciação; 47 textuais disponíveis em exploração (40 abertas + 7 objetivas). A opção de incluir assuntos relacionados amplia o total, sem alterar os registros originais. Os filtros estritos iniciais retornavam zero. Todos os recursos da v1.1 de fórmulas seguem disponíveis.


## v1.3 — Assuntos organizados (29/12/2026)

- Por padrão, o menu Assunto usa categorias amplas e apenas os assuntos da disciplina escolhida. Por exemplo, Área de polígonos, Área com radicais e Áreas de figuras planas aparecem em Áreas.
- Para voltar a um rótulo específico, selecione **Etiquetas originais (detalhadas)** em Organização dos assuntos. A pesquisa textual continua incluindo o tema, subtema e temas secundários informados no cadastro.
- A taxonomia é uma camada editorial de exibição. Nenhum enunciado, gabarito, ID, figura, fonte, disciplina ou tema original é modificado. Grupos Outros assuntos e Não classificado preservam registros sem correspondência segura.
- Relatórios editoriais incluem tanto assunto principal quanto tema original. Matrizes novas memorizam a organização dos assuntos; filtros de matrizes antigas sem essa opção mantêm o comportamento detalhado.
- Em testes automatizados com os 20.538 registros do Banco Central, as etiquetas de Matemática foram reduzidas de 510 para 41 grupos; Português de 175 para 21; Física de 48 para 16; História de 84 para 14; Geografia de 115 para 16. Áreas reúne 276 registros no tema principal, antes dos filtros de disponibilidade, revisão e gabarito. Os dados brutos e a seleção persistida foram conferidos sem alterações.
- Extraia o ZIP da aplicação em uma pasta nova, abra index.html e reabra seu projeto salvo anteriormente. Não é necessário baixar o acervo inteiro de novo. Use Atualizar acervo somente com o CSV mais recente quando desejar incorporar novos registros.
- A verificação de Catálogo, seleção, estado de filtros e restauração do projeto foi feita pelo motor JavaScript e DOM simulado. Ainda falta conferir a versão no Edge/Word do professor.


### v1.3.1 — Recortes com gabarito oficial (29/12)
O filtro de gabarito reconhece a letra oficial cadastrada para recortes integrais mesmo quando as alternativas só existem como imagem. A conferência editorial continua obrigatória; apoios ausentes mantêm a pendência também em questões com recorte. Questões anuladas não passam pelo filtro de gabarito válido.

## v1.4 — Acervo visual integrado (29/12/2026)

- Importe os ZIPs LEAL pelo campo **Importar pacote de questões e apoios**. O app confere IDs únicos, valida PNG/JPEG e liga automaticamente recortes integrais às questões e aos textos de apoio. Também aceita manifestos antigos com a lista `questions` e nomes de arquivos derivados do ID.
- Os pacotes incluem fichas de apoio relevantes (CSV) e podem ser importados em qualquer ordem. Fichas e imagens existentes não são sobrescritas silenciosamente. O mesmo pacote pode ser importado novamente sem duplicação.
- A questão textual continua pesquisável; quando houver recorte, abra “Ver recorte integral da questão”. A opção **Usar recorte integral nas exportações quando disponível** evita reproduzir a questão em texto e imagem duas vezes. Edições de fórmulas e recuperações locais explícitas são preservadas.
- Os apoios visuais, inclusive de várias partes, aparecem no catálogo, na prévia e no Word, uma vez por ID de apoio. Se faltar apoio necessário, a conferência continua pendente.
- Novos recortes de questões e apoios sobrevivem ao salvamento/reabertura do projeto. Projetos antigos sem apoios visuais continuam aceitos. Gabaritos ausentes/anulados não são convertidos em gabaritos válidos, e os recortes requerem revisão pedagógica antes de distribuir.
- Para não sobrecarregar um notebook de 4 GB, **importe somente os pacotes do concurso que vai utilizar**. Se acumular muitos recortes, mantenha o projeto-base e os ZIPs em separado; o limite do projeto é 250 MB. Não importa nada automaticamente do Drive sem arquivos escolhidos pelo professor.
- Validação automatizada em corpus de 20.538 IDs: importação por ID, ausência de duplicação, prévia e Word com recortes e apoios, preservação de texto/seleção original, restauração do projeto e compatibilidade com pacote legado. Ainda falta homologação visual no Edge/Word do professor.

## v1.5 — Inteligência pedagógica (prioridade 2)

- **Nível pedagógico:** escolha Fácil, Média, Difícil ou Não estimável. A etiqueta indica se o nível veio do Banco, do Professor ou de uma Estimativa textual; o motivo aparece ao passar o mouse. O filtro de dificuldade original continua disponível. O cálculo local considera comandos, conceitos, relações, quantidade de dados e indícios de etapas na resolução existente. Não é uma medida calibrada pela taxa de acerto de alunos. Recortes, apoios visuais/textuais e ausência de evidência suficiente ficam pendentes. Não atribui nível apenas pelo nome do concurso.
- É possível escolher o **Nível local** no catálogo ou na lista selecionada; volte para Automático para remover a alteração. O nível editado é salvo no projeto completo e no JSON de seleção, com vínculo à versão do item. O Banco Central continua intacto; a auditoria CSV inclui nível original, nível pedagógico, origem e motivo.
- **Buscar semelhantes:** compara palavras relevantes do enunciado, com normalização de números. Mostra candidatos, percentual lexical e motivo, não identidade semântica ou equivalência de solução. Por padrão, respeita filtros de disponibilidade e chave, mas procura em outros concursos; marque Restringir aos filtros atuais de conteúdo para restringir. Questões em recorte sem transcrição não são interpretadas automaticamente. Selecione os candidatos que realmente façam sentido. Nenhuma questão é excluída do Banco.
- **Perfil do concurso:** escolha concurso, ano e disciplina (opcionais), quantidade e distribuição por assunto ou disciplina. Clique Analisar perfil; o motor calcula a frequência na amostra catalogada, sem anuladas, reduz coincidências textuais por edição e aplica maiores restos para totalizar a quantidade pedida. Não é o edital oficial, uma previsão estatística ou garantia de representatividade. Confira a amostra antes de usar.
- **Converter em matriz** prepara blocos editáveis com suas quantidades e nível pedagógico; depois clique Montar pela matriz. Se faltarem questões compatíveis ou apoios, o déficit aparece; não há substituição silenciosa por outro assunto. A opção de evitar enunciados idênticos após normalizar números é conservadora: pode evitar algumas variantes e não identifica toda duplicidade semântica. A seleção anterior só é substituída ao montar, mediante confirmação.
- A v1.5 preserva fórmulas, recortes e apoios da v1.4, escolha e revisão, layouts, Word/PDF. Tudo local, sem serviço externo, sem API paga e sem modificação no site, Supabase, bots ou Banco Central.
- Teste automatizado de 20.538 registros: 20 níveis originalmente informados, 6.397 estimativas, 14.121 sem evidência suficiente. Em um perfil de Matemática ESA de 242 registros distintos, alvo 30, foram selecionadas 25 com os critérios de disponibilidade escolhidos no teste; cinco lacunas foram explicitadas. Verificações de unicidade, casos com o mesmo texto e números diferentes, filtro por nível, restauração do nível manual, conteúdo original intacto, Word com fórmulas e recortes da v1.4 realizadas. Não substitui teste visual no Edge/Word e revisão pedagógica.
- Para usar: extraia esta versão em nova pasta; abra index.html; reabra seu projeto existente. Rode `node test-pedagogy.cjs caminho-do-csv` para o teste de regressão (Node 20+); a execução normal não requer Node.

## v1.6 — Estúdio editorial (prioridade 3)

Três modelos com a mesma seleção, sem reimportar nem alterar o Banco Central:

- **A4 escolar:** diagramação intermediária.
- **Doses Homeopáticas (A4 digital):** 12 pt no Word, margens de 20 mm, mais espaço entre questões e alternativas e linhas extras nas respostas abertas.
- **UICLAP:** miolo de 16 × 23 cm, margens espelhadas (25 mm internas e 18 mm externas), tipografia compacta e tons neutros. As imagens das questões permanecem como no original. O modo não gera a capa externa com lombada nem certifica o arquivo para publicação. Confira as especificações de impressão e as dimensões do PDF final.

Personalize título, subtítulo, coleção, autor e edição. Marque a folha de rosto separada e selecione `LEAL_Logotipo_Oficial.jpg` no campo Logotipo da capa (o original está no pacote privado). O logotipo é opcional, permanece no projeto completo e não é publicado no repositório. Sem imagem, a folha usa a marca textual LEAL CONCURSOS. Para o miolo compacto, a folha de rosto pode ser desativada.

- Organize os capítulos por disciplina ou por disciplina e assunto. O motor **respeita a ordem atual da seleção**; use Ordenar por disciplina e tema se quiser reunir assuntos dispersos.
- Sumário automático com capítulos, intervalos de questões e links internos. No Word, marque também as referências de página, que usam campos PAGEREF; use Ctrl+A e F9 para atualizá-las depois de editar a diagramação.
- Numeração de páginas via campo PAGE no Word, oculta na folha de rosto quando marcada. Na impressão pelo navegador, o suporte a caixas de margem depende da versão do navegador; para máxima previsibilidade, exporte o DOCX como PDF no Word. Desative cabeçalhos e rodapés automáticos do navegador.
- Gabarito opcional em tabela com cabeçalho repetido e situação/fonte informada no banco; resolução opcional ao final, com intervalos explícitos quando várias resoluções seguidas não estão cadastradas. As respostas e resoluções não são incluídas na versão do aluno. Recortes documentais podem conter conteúdo editorial; revise antes de entregar.
- Apresentação e link HTTPS opcional para uma aula ou playlist. O link só é acessado se clicado; não use um link privado em material que pretende divulgar livremente.
- As opções editoriais são guardadas no projeto e na seleção. O logo é incluído apenas no projeto completo, não no JSON simples. Projetos das versões anteriores continuam importáveis; conserve uma cópia antiga antes de salvá-los na versão nova.
- Testes automatizados: 20.538 registros reais; oito questões selecionadas, sumário/capítulos/ordem conservados, logo salvo e preservado ao atualizar o banco; Word com gabarito em tabela, aluno sem chave/resoluções, campos de página, dimensões 16 × 23, preservação das fórmulas e recortes. Os exemplos autorais foram renderizados em PDF via LibreOffice. Faça a homologação visual no Edge/Word do seu notebook.

## v1.7 — Biblioteca de Apostilas (prioridade 4)

A seção **Biblioteca de apostilas • versões** é um catálogo de trabalho privado. Não é a Biblioteca do ChatGPT nem um armazenamento remoto: não há sincronização automática com Google Drive ou Supabase.

1. Importe/reabra o acervo ou projeto anterior, escolha questões e configure a apostila. Em Biblioteca, indique turma/coleção/etiquetas, uma nota de edição e, se desejar, links HTTPS de referência para o PDF/Word já salvo no Drive. Clique **Salvar como novo material**. Toda edição registra os IDs, ordem, conteúdo de referência, configurações de capa/sumário/layout, fórmulas editadas, níveis pedagógicos, revisões e referências dos apoios e recortes.
2. Para editar, clique **Reabrir edição**. Depois de mudar conteúdo, ordem ou diagramação, clique **Salvar nova edição do atual**. As edições anteriores permanecem intactas; salvar novamente sem mudança não gera duplicata. Para criar uma versão independente destinada a outra turma, use **Duplicar como novo** e abra a cópia. Os links de PDF/Word da edição anterior não são associados automaticamente à cópia.
3. **Reaproveitar questões** acrescenta somente IDs e recursos compatíveis à seleção atual, pulando repetidos; não troca o título ou a diagramação atual. **Reabrir edição** é mais rigoroso: se algum registro, recorte, apoio ou logotipo não corresponder ao estado salvo, bloqueia a reabertura exata em vez de silenciosamente substituir conteúdo.
4. **Arquivo completo ZIP** gera um projeto autónomo da edição selecionada, com apenas os registros originais necessários, textos/apoios, recortes, imagens, logotipo, recuperações e ajustes daquela versão. Não inclui o acervo inteiro. Para reabri-lo, use **Meu estúdio > Reabrir projeto completo** (salve antes o trabalho atual, pois esta ação substitui a sessão). O ZIP inclui a ficha da edição e a reincorpora ao catálogo, sem apagar outras edições.
5. **Exportar biblioteca JSON** guarda todas as fichas e versões. O JSON é leve porque não copia os bytes das imagens; para preservação integral, guarde o ZIP de cada edição final também. **Mesclar biblioteca salva** agrega novas edições, ignora cópias iguais e conserva conflitos de ID como versões separadas. **Arquivar da lista ativa** apenas oculta um material, não o apaga.
6. A Fábrica tenta manter o catálogo em IndexedDB neste navegador. Se a abertura de arquivos locais não permitir armazenamento persistente ou se você abrir a Fábrica em outra pasta/aparelho, a biblioteca pode não acompanhar. Por isso **exporte o JSON e os ZIPs das edições para a pasta privada no Drive**. A gravação local mescla edições antes de atualizar o catálogo para reduzir risco de perda entre abas; o backup externo continua indispensável. Limite do catálogo: 500 edições ou 40 MB.

O pacote contém dois exemplos autorais: `Biblioteca_Demonstrativa_LEAL.json` (duas edições de um material) e `Arquivo_Demonstrativo_Edicao_02.zip` (seis questões, com logo e parâmetros). Reabra primeiro o ZIP do exemplo para testar sem alterar o acervo principal e, se quiser examinar ambas as versões, mescle o JSON e carregue o acervo demonstrativo e o logotipo.

Testes automatizados no acervo real de 20.538 IDs, incluindo pacote Naval de 135 recortes e 17 apoios: duas edições distintas preservadas, reabertura antiga com fórmulas, duplicação independente, reaproveitamento de uma questão sem duplicar duas existentes, importação repetida sem duplicar, conflito preservado e reimportação idempotente, edição incompatível bloqueada sem modificar seleção, ZIP individual com duas questões, recorte, apoio e logo restituído e DOCX regenerado com XML idêntico; banco original intacto. Contrato assíncrono IndexedDB testado com mock de duas abas e nova sessão. Teste real de persistência no Edge/Word do professor permanece necessário; o caminho portátil JSON/ZIP não depende do IndexedDB. Não há nenhuma importação/publicação automática no Supabase ou nos bots.

## v1.8 — Sincronização segura com o Banco Central

A fonte continua sendo a planilha privada LEAL QUESTÕES no Google Drive, que reúne o acervo amplo. A Fábrica não precisa de chaves Supabase, não grava no banco, não usa uma planilha publicada e não disponibiliza o acervo em um repositório público. O conector preparado para a publicação de atualizações é somente uma ponte de arquivos privados.

### Configuração inicial no Windows

1. Instale/abra o Google Drive para computador, com sua conta do LEAL. Pelo Explorador de Arquivos encontre **LEAL Fábrica de Apostilas** (pasta pai que contém `LEAL_SINCRONIZACAO.json`, a subpasta `LEAL_Atualizacoes_Banco_Central` e os pacotes visuais). Use a modalidade de streaming se o disco for limitado. O aplicativo do Drive mantém os arquivos acessíveis no computador.
2. Abra a Fábrica v1.8 em Edge/Chrome. Se tiver um projeto já montado, reabra primeiro seu ZIP completo. Em Banco Central > Sincronização privada, clique **Vincular pasta do Drive (leitura)** e selecione apenas a pasta oficial mencionada, nunca a raiz de todo o Drive. O navegador pedirá permissão de leitura. Aponte para a pasta local, não para um link de navegador.
3. Clique Verificar versão e Aplicar atualização. Marque **Aplicar automaticamente atualizações seguras** se desejar novas versões compatíveis automaticamente. Enquanto a página estiver aberta, o manifesto é conferido a cada 90 segundos. Quando possível, a pasta é lembrada pelo navegador; ao reabrir, talvez seja necessário Reconectar/autorizar de novo.
4. Escolha um grupo de pacotes visuais e clique **Carregar grupo selecionado**. Não precisa mais abrir cada ZIP individual. Opcionalmente ative a importação futura automática desse grupo nesta sessão. O limite de 180 MB de recortes e apoios evita carregar toda a coleção no notebook; importação automática de pacote é adiada se introduzir imagem em questão selecionada ou conferida. Salve seu projeto antes de carregar manualmente nesses casos.
5. Se a política/versão do navegador bloquear as APIs de pasta, use Selecionar pasta local (leitura pontual). O aplicativo lê somente os arquivos enumerados que o manifesto aponta; não monitora essa seleção estática. Alternativamente, a importação anterior CSV/ZIP continua disponível.

### Preservação

- A publicação disponibiliza versões imutáveis de CSV de questões e apoios, com SHA-256, contagens e manifesto. A Fábrica verifica ambos os arquivos e IDs únicos antes de aplicar. Arquivos incompletos/alterados durante o sync são rejeitados; aguarde o Drive terminar.
- Atualização automática somente se os registros originais já importados formarem prefixo idêntico de novo acervo e apoios antigos permanecerem iguais, exceto a primeira importação sobre o demo não utilizado. Uma revisão, remoção, alteração de ordem, mudança de apoio que afete material de trabalho ou edição arquivada exige ação do professor. Para aplicar deliberadamente atualização incompatível, prepara um backup do projeto atual e só prossegue após confirmação do download. A versão anterior fica na biblioteca se tiver sido guardada; ZIP individual preserva uma edição completa.
- A pasta é concedida somente para leitura. A Fábrica não acessa a rede diretamente, não modifica os arquivos sincronizados, não pede chave API e não publica nada.
- A biblioteca continua local e exportável. Salve os projetos e seus backups no Drive. Ao reabrir um arquivo de edição autônomo, a atualização automática é bloqueada até que o professor decida expandir o acervo.

### Publicação pelo Dot ou operador autorizado

`build_sync_release.py` é um utilitário local, sem credenciais. Recebe exportação CSV completa de Questões, leituras de IDs ao vivo das duas abas, JSON de valores da aba Textos de Apoio, catálogo de pacotes validados e carimbo de modificação da planilha. Escreve CSVs versionados e manifesto candidato. O operador deve obter esses dados pela conexão autorizada, validar o carimbo antes/depois, subir os dois CSVs em pasta privada com nomes inalteráveis, conferir hashes e permissões, manter pacotes originais, e **somente por último** atualizar o ponteiro JSON privado, preservando seu ID. Não é necessário modificar a planilha, Supabase, site ou bots. O manifesto aponta apenas arquivos de atualização validados (27 pacotes visuais inicial).

Teste real dos dados (20.538 IDs, 797 apoios): versão anterior simulada com 20.443 IDs ganhou 95 questões e nove apoios, recortes e seleção de duas questões preservados, edição da biblioteca e fórmulas mantidas, DOCX com XML idêntico; hash incorreto, contagem errada, caminho inválido e ID duplicado rejeitados; alteração de enunciado bloqueada automaticamente; arquivo autônomo não expandido; grupo Naval testado com 135 recortes e 17 apoios, reimportação ignorada. O acesso contínuo aos arquivos via Drive para computador / Edge deve ser homologado no notebook. O recurso usa o seletor de diretórios do navegador, quando permitido; não expõe o conteúdo em URL pública.

## v1.9 — OCR assistido: transcrição de questões em imagem

O aplicativo continua leve, offline, e usa as propostas geradas previamente em lotes pelo OCR no computador de trabalho, sem enviar as imagens a serviços externos. Não há OCR no navegador nem alteração no Banco Central. O piloto está incluído no ZIP privado como `LEAL_OCR_Piloto_Naval_2024.json`: 20 recortes da prova amarela do Colégio Naval 2024 (Dia 1); 14 propostas editáveis revisadas visualmente e 6 dependentes de figuras/tabelas, preservadas como recorte.

1. Abra a v1.9, reabra o projeto ou vincule a pasta do Drive; carregue o grupo Colégio Naval.
2. Na seção **4. Recuperação do acervo**, importe o arquivo `LEAL_OCR_Piloto_Naval_2024.json` em **Importar propostas OCR** e marque **Somente questões com proposta OCR**. Remova filtros que limitem a outro concurso.
3. Selecione **Conferir / recuperar**. O original permanece visível, junto do OCR bruto e do status. Clique **Preencher como rascunho editável**. Cada imagem é comparada com o SHA-256 da proposta. Se não houver correspondência, a transcrição não é preenchida.
4. Confira a prévia e a ordem das alternativas; assinale as duas confirmações de revisão e preservação de figuras, e só então **Recuperar na sessão**. O gabarito cadastrado permanece intacto. Para as seis figuras/tabelas necessárias, o preenchimento em texto isolado está bloqueado.
5. A questão recuperada entra no catálogo como texto normal e as fórmulas saem como equações editáveis do Word. Salve o projeto completo ou as recuperações JSON. Propostas não confirmadas são externas ao projeto e podem ser reimportadas. O recorte original permanece acessível no catálogo e no projeto.

A prévia de recuperação é atualizada enquanto você digita. Frações, radicais, expoentes, índices e barras de segmento (`\overline{AB}`) são renderizados em MathML e OMML. Nenhuma fórmula não suportada é aceita silenciosamente ao confirmar.

Para produzir novos lotes no computador de trabalho, execute `python gerar_propostas_ocr.py --zip PACOTE.zip --banco QUESTOES.csv --out PROPOSTAS.json --prefix ID- --limit 100 --lang por` (Pillow e Tesseract com idioma correspondente). O piloto executou Tesseract eng porque o idioma por não estava instalado neste ambiente. OCR bruto não equivale a OCR matemático exato: a revisão visual corrigiu símbolos e acentos. O script segmenta somente alternativas explícitas ordenadas A–D ou A–E, conserva o texto OCR bruto e separa termos indicativos de recursos visuais; essa triagem não substitui conferência. Nenhum texto ou transcrição real vai ao GitHub.

Teste: 20 propostas importadas, 14 recuperações apenas depois da confirmação simulada, 6 bloqueadas por dependência visual, SHA divergente rejeitado, duplicatas ignoradas, gabaritos preservados. DOCX com 58 expressões OMML, 34 frações, 9 radicais (incluindo raízes de índice 11), 28 sobrescritos, 8 subscritos e 4 barras; nenhum desenho substituiu as equações. Projeto foi salvo/reaberto com os 20.538 registros originais e as 14 recuperações. Ainda requer confirmação visual no Word do professor.

