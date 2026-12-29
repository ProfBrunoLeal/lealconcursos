"""OCR offline de recortes LEAL. Produz propostas, nunca recuperações confirmadas."""
import argparse, csv, hashlib, io, json, re, shutil, subprocess, tempfile, zipfile
from pathlib import Path
from PIL import Image, ImageOps

def extract(raw):
    lines=raw.splitlines()
    lines=[x.strip() for x in lines if x.strip()]
    if lines and re.match(r'QUEST[AÃÁAO0]+\s*\d+',lines[0],re.I):lines.pop(0)
    marks=[]
    for j,line in enumerate(lines):
        m=re.match(r'^\s*\(([A-E])\)\s*(.*)$',line)
        if m:marks.append((j,m.group(1),m.group(2)))
    if [m[1] for m in marks] not in [list('ABCD'),list('ABCDE')]:return None
    stem='\n'.join(lines[:marks[0][0]]).strip()
    opts=[' '.join([m[2]]+lines[m[0]+1:(marks[i+1][0] if i+1<len(marks) else len(lines))]).strip() for i,m in enumerate(marks)]
    return {'enunciado':stem,'alternativas':opts} if len(stem)>10 and all(opts) else None

def main():
    p=argparse.ArgumentParser();p.add_argument('--zip',required=True);p.add_argument('--banco',required=True);p.add_argument('--out',required=True);p.add_argument('--prefix',default='');p.add_argument('--limit',type=int,default=100);p.add_argument('--lang',default='por');p.add_argument('--tessdata');a=p.parse_args()
    if not 1<=a.limit<=500:raise ValueError('Limite de 1 a 500 por lote.')
    langs=subprocess.check_output(['tesseract','--list-langs']+(['--tessdata-dir',a.tessdata] if a.tessdata else []),text=True,stderr=subprocess.STDOUT)
    if a.lang not in langs.splitlines():raise ValueError('Idioma não instalado: '+a.lang)
    with open(a.banco,encoding='utf-8-sig',newline='') as f:
        rows=list(csv.DictReader(f))
    counts={}; bank={}
    for r in rows:
        ident=r.get('ID Único','').strip(); counts[ident]=counts.get(ident,0)+1;bank[ident]=r
    items=[]
    with zipfile.ZipFile(a.zip) as z,tempfile.TemporaryDirectory() as d:
        m=json.loads(z.read('manifesto.json')); seen=set()
        for q in m.get('questoes',m.get('questions',[])):
            ident=q.get('id',''); r=bank.get(ident)
            if not r or counts[ident]!=1 or ident in seen or not ident.startswith(a.prefix):continue
            if len(items)>=a.limit:break
            # Só questões sem texto completo/alternativas; não substituir texto existente.
            if r.get('Alternativa A','').strip() and r.get('Alternativa B','').strip() and len(r.get('Enunciado Integral','').strip())>10:continue
            paths=q.get('recortes',[])
            if not paths or any(not n.startswith('questoes/') or not n.lower().endswith(('.png','.jpg','.jpeg')) or z.getinfo(n).file_size>5*1024*1024 for n in paths):continue
            hashes=[]; texts=[]
            for k,name in enumerate(paths):
                b=z.read(name);hashes.append(hashlib.sha256(b).hexdigest())
                im=Image.open(io.BytesIO(b));im=ImageOps.autocontrast(im.convert('L'))
                if im.width<1000: im=im.resize((im.width*2,im.height*2),Image.Resampling.LANCZOS)
                fp=Path(d)/'ocr.png';im.save(fp)
                cmd=['tesseract',str(fp),'stdout','-l',a.lang,'--psm','6']+(['--tessdata-dir',a.tessdata] if a.tessdata else [])
                texts.append(subprocess.check_output(cmd,text=True,stderr=subprocess.DEVNULL,timeout=60))
            raw='\n\n'.join(texts).strip();draft=extract(raw)
            visual=bool(re.search(r'\b(figura|gr[aá]fico|tabela|mapa|diagrama|imagem|ilustra[cç][aã]o)\b',raw,re.I))
            if visual:draft=None
            items.append({'id':ident,'source':q.get('fonte',''),'crop_sha256':hashes,'raw_ocr':raw,'draft':draft,'stage':'dependencia_visual' if visual else 'ocr_bruto','note':'Palavra indicativa de figura/tabela detectada pelo OCR; preservar até revisão.' if visual else 'OCR não conferido; símbolos, ordem e figuras exigem conferência visual.'})
            seen.add(ident)
            print(ident,'parse' if draft else 'bruto',flush=True)
    Path(a.out).write_text(json.dumps({'schema':'LEAL-ocr-propostas-v1','engine':'Tesseract '+a.lang,'items':items},ensure_ascii=False,indent=2),encoding='utf-8')
if __name__=='__main__':main()
