#!/usr/bin/env python3
"""Build immutable LEAL sync snapshot files from authorized connector results.
No credentials, network calls, database writes, or public sharing.
Inputs: native CSV from Questões, JSON of get_spreadsheet_ranges for full ID
columns, JSON for Textos de Apoio full range, JSON list of already-verified assets.
Publisher must check source metadata again and verify bytes/permissions before
updating LEAL_SINCRONIZACAO.json in the private Drive folder.
"""
import argparse,csv,datetime as dt,hashlib,json,re,shutil
from pathlib import Path

def sha(p): return hashlib.sha256(p.read_bytes()).hexdigest()
def json_read(p): return json.loads(Path(p).read_text(encoding="utf-8-sig"))
def unwrap(obj):
    return obj.get("structuredContent",obj) if isinstance(obj,dict) else obj
def rows(obj,index,tab):
    d=unwrap(obj); x=d["valueRanges"][index]
    assert tab in x["range"],f"unexpected tab: {x['range']}"
    return d,x["values"]
def ids(vals,header):
    assert vals[0][0]==header
    a=[str(x[0]) for x in vals[1:] if x and str(x[0]).strip()]
    assert a and len(set(a))==len(a), "empty/duplicate IDs"
    return a
def spec(path,records):
    return {"path":"LEAL_Atualizacoes_Banco_Central/"+path.name,"bytes":path.stat().st_size,"sha256":sha(path),"records":records}
def main():
    p=argparse.ArgumentParser()
    for k in ("bank","ids","supports","assets","out"): p.add_argument("--"+k,required=True)
    p.add_argument("--source-modified",required=True)
    a=p.parse_args()
    bank=Path(a.bank); out=Path(a.out);out.mkdir(parents=True,exist_ok=True)
    di,qi=rows(json_read(a.ids),0,"Questões");_,ai=rows(json_read(a.ids),1,"Textos de Apoio");da,ap=rows(json_read(a.supports),0,"Textos de Apoio")
    assert di["modified_time"]==da["modified_time"]==a.source_modified,"sheet changed during export"
    qids=ids(qi,"ID Único");aids=ids(ai,"ID Texto Apoio")
    assert ids(ap,"ID Texto Apoio")==aids,"support ID mismatch"
    with bank.open(encoding="utf-8-sig",newline="") as f:
        rd=csv.DictReader(f);assert "ID Único" in rd.fieldnames and "Enunciado Integral" in rd.fieldnames
        b=[x["ID Único"] for x in rd];assert b==qids,"CSV and live question IDs differ"
    headers=ap[0];assert "Texto Integral" in headers
    stamp=dt.datetime.fromisoformat(a.source_modified.replace("Z","+00:00")).strftime("%Y%m%d_%H%M%S")
    bpath=out/f"LEAL_Questoes_{stamp}_{sha(bank)[:12]}.csv";shutil.copyfile(bank,bpath)
    atmp=out/"_apoios.tmp"
    with atmp.open("w",encoding="utf-8-sig",newline="") as f:
        w=csv.writer(f,lineterminator="\n");w.writerow(headers)
        for x in ap[1:]:
            if x and x[0]: w.writerow([str(v) if v is not None else "" for v in x]+[""]*max(0,len(headers)-len(x)))
    apath=out/f"LEAL_Apoios_{stamp}_{sha(atmp)[:12]}.csv";atmp.replace(apath)
    assets=json_read(a.assets);assets=assets["assets"] if isinstance(assets,dict) else assets
    paths=set()
    for item in assets:
        assert item["path"] not in paths and all(s not in ("",".","..") for s in item["path"].split("/")) and re.fullmatch(r"[a-f0-9]{64}",item["sha256"]) and 0<item["bytes"]<=104857600
        paths.add(item["path"])
    assets=sorted(assets,key=lambda x:(x["group"],x["path"]))
    ah=hashlib.sha256(json.dumps(assets,sort_keys=True,ensure_ascii=False,separators=(",",":")).encode()).hexdigest()[:10]
    m={"schema":"LEAL-fabrica-sync-v1","source":"Banco Central LEAL QUESTÕES","source_modified":a.source_modified,"generated_at":dt.datetime.now(dt.timezone.utc).isoformat(),"revision":f"{stamp}-{sha(bpath)[:12]}-{sha(apath)[:12]}-{ah}","bank":spec(bpath,len(qids)),"supports":spec(apath,len(aids)),"assets":assets}
    (out/"LEAL_SINCRONIZACAO.json").write_text(json.dumps(m,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print(json.dumps({"questions":len(qids),"supports":len(aids),"revision":m["revision"],"bank":m["bank"],"apoios":m["supports"],"assets":len(assets)},ensure_ascii=False))
if __name__=="__main__":main()
