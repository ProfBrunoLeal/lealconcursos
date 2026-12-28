from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,zipfile,json,tempfile
base=Path(__file__).parent.resolve()
csv=Path(sys.argv[1]).resolve()
packs=[str(Path(p).resolve()) for p in sys.argv[2:]]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 page=b.new_page(accept_downloads=True,viewport={'width':1280,'height':1000})
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('dialog',lambda d:d.accept())
 page.goto((base/'index.html').as_uri())
 page.locator('#file').set_input_files(str(csv))
 page.wait_for_function("document.getElementById('total').textContent==='11292'")
 page.locator('#cropZIP').set_input_files(packs)
 page.wait_for_function("document.getElementById('cropStats').textContent.includes('Total da sessão: 906')",timeout=180000)
 page.locator('#allowFacsimile').check();page.locator('#keyOnly').uncheck();page.locator('#needsReview').uncheck()
 page.locator('#search').fill('FF-V01-09ED-MUV-P064')
 page.locator('#qty').fill('1');page.locator('#pick').click()
 assert page.locator('#chosen').inner_text()=='1'
 page.locator('#search').fill('FF-V01-09ED-MU-T046')
 assert page.locator('#chosen').inner_text()=='1'
 page.locator('#addPick').click()
 assert page.locator('#chosen').inner_text()=='2'
 page.locator('#selectionList button[data-move="-1"]').nth(1).click()
 assert 'T046' in page.locator('#selectionList .q').first.inner_text()
 page.locator('#title').fill('Física - lista piloto');page.locator('#layout').select_option('book')
 page.locator('#previewButton').click()
 assert page.locator('#paper .paper-crop').count()==3
 with page.expect_download(timeout=180000) as d:page.locator('#saveProject').click()
 tmp=Path(tempfile.mkdtemp())/'projeto.zip';d.value.save_as(tmp)
 with zipfile.ZipFile(tmp) as z:
  meta=json.loads(z.read('projeto.json')); assert len(meta['crops'])==906 and meta['records']==20165 and z.testzip() is None
 page.reload()
 page.locator('#loadProject').set_input_files(str(tmp))
 page.wait_for_function("document.getElementById('projectStatus').textContent.includes('Projeto restaurado:')",timeout=180000)
 assert page.locator('#chosen').inner_text()=='2'
 assert page.locator('#title').input_value()=='Física - lista piloto'
 assert page.locator('#layout').input_value()=='book'
 assert 'T046' in page.locator('#selectionList .q').first.inner_text()
 page.locator('#previewButton').click(); assert page.locator('#paper .paper-crop').count()==3
 with page.expect_download(timeout=30000) as d:page.locator('#word').click()
 doc=tmp.with_suffix('.docx');d.value.save_as(doc)
 with zipfile.ZipFile(doc) as z:
  assert z.testzip() is None and len([x for x in z.namelist() if x.startswith('word/media/')])==3
 with page.expect_download(timeout=30000) as d:page.locator('#saveList').click()
 j=tmp.with_suffix('.json');d.value.save_as(j)
 page.locator('#clear').click(); assert page.locator('#chosen').inner_text()=='0'
 page.locator('#loadList').set_input_files(str(j));page.wait_for_function("document.getElementById('chosen').textContent==='2'")
 assert not errors, errors
 page.screenshot(path='/tmp/fabrica-v06.png',full_page=False)
 print('OK: navegador Chromium, 20.165 registros e 906 recortes restaurados; seleção, ordem, filtros, modelo, 3 imagens DOCX e JSON de seleção. Projeto',tmp.stat().st_size,'bytes.')
 b.close()
