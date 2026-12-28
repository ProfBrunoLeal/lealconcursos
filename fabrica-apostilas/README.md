# LEAL Fábrica de Apostilas — v0.6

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
