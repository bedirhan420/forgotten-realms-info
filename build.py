"""icerik/*.md dosyalarından data/veri.json üretir; ayrıca tek dosyalık dist/unutulmus-diyarlar.html sürümünü yazar."""
import base64, json, os, re, sys

KOK = os.path.dirname(os.path.abspath(__file__))
TUR = ["kisiler", "tanrilar", "irklar", "siniflar", "yerler", "orgutler", "olaylar", "eserler", "yaratiklar", "kavramlar", "kurallar"]
oku = lambda *p: open(os.path.join(KOK, *p), encoding="utf-8").read()


def coz(tur):
    """Biçim:  @ kimlik | Ad | diğer adlar | grup   +   'Alan: değer' satırları   +   metin"""
    out = []
    for blok in re.split(r"(?m)^@ ", oku("icerik", tur + ".md"))[1:]:
        satirlar = blok.strip().split("\n")
        parca = [x.strip() for x in satirlar[0].split("|")]
        if len(parca) != 4:
            sys.exit(f"{tur}: başlıkta 4 bölüm olmalı → {satirlar[0]}")
        m = {"id": parca[0], "ad": parca[1], "diger": parca[2], "grup": parca[3], "alan": {}}
        i = 1
        while i < len(satirlar) and re.match(r"^[A-ZÇĞİÖŞÜ][\wçğıöşü ]{1,16}: \S", satirlar[i]):
            k, v = satirlar[i].split(": ", 1)
            if k == "Harita":
                x, y, tip = v.split(",")
                m["harita"] = [int(x), int(y), tip]
            elif k == "Yıl":
                m["yil"] = float(v)
            else:
                m["alan"][k] = v
            i += 1
        m["metin"] = "\n".join(satirlar[i:]).strip()
        out.append(m)
    return out


veri = {t: coz(t) for t in TUR}
tum = [(t, m["id"]) for t in TUR for m in veri[t]]
idler = [i for _, i in tum]
tekrar = {i for i in idler if idler.count(i) > 1}
if tekrar:
    sys.exit(f"Yinelenen kimlik: {tekrar}")
for k in ("soylar", "hukumdarlar", "bilgiler"):
    veri[k] = json.loads(oku("data", k + ".json"))
for h in veri["hukumdarlar"]:
    for r in h["satir"] + [["", h["yer"]]]:
        if r[1] and r[1] not in idler:
            sys.exit(f"hukumdarlar.json: bilinmeyen kimlik {r[1]}")

# --- görseller: gorseller/<kimlik>.jpg|png|webp ; çizer ve kaynak gorseller/kaynaklar.json içinde ---
kaynak = json.loads(oku("gorseller", "kaynaklar.json"))
maddeler = {m["id"]: m for t in TUR for m in veri[t]}
for dosya in sorted(os.listdir(os.path.join(KOK, "gorseller"))):
    kimlik, uz = os.path.splitext(dosya)
    if uz.lower() not in (".jpg", ".jpeg", ".png", ".webp"):
        continue
    if kimlik not in maddeler:
        print(f"UYARI: gorseller/{dosya} hiçbir maddeyle eşleşmiyor")
        continue
    k = kaynak.get(kimlik, {})
    if not k:
        print(f"UYARI: {dosya} için kaynaklar.json içinde çizer/kaynak yok")
    maddeler[kimlik]["gorsel"] = {"src": "gorseller/" + dosya, **k}

js = json.dumps({t: veri[t] for t in TUR}, ensure_ascii=False, separators=(",", ":"))
open(os.path.join(KOK, "data", "veri.json"), "w", encoding="utf-8").write(js)

# --- tek dosyalık sürüm ---
css = re.sub(r"url\((fonts/[^)]+)\)", lambda m: "url(data:font/woff2;base64," + base64.b64encode(
    open(os.path.join(KOK, m[1]), "rb").read()).decode() + ")", oku("style.css"))
html = oku("index.html").replace('<link rel="stylesheet" href="style.css">', "<style>\n" + css + "\n</style>")
for m in maddeler.values():
    if "gorsel" in m:
        yol = m["gorsel"]["src"]
        tip = {"jpg": "jpeg"}.get(yol.rsplit(".", 1)[1].lower(), yol.rsplit(".", 1)[1].lower())
        m["gorsel"]["src"] = f"data:image/{tip};base64," + base64.b64encode(open(os.path.join(KOK, yol), "rb").read()).decode()
gom = json.dumps(veri, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
html = html.replace('<script src="vendor-dagre.min.js"></script>', f"<script>window.FR_VERI={gom};</script>\n" + '<script src="vendor-dagre.min.js"></script>')
html = re.sub(r'<script src="([^"]+)"></script>', lambda m: "<script>\n" + oku(m[1]).replace("</script", "<\\/script") + "\n</script>", html)
os.makedirs(os.path.join(KOK, "dist"), exist_ok=True)
open(os.path.join(KOK, "dist", "unutulmus-diyarlar.html"), "w", encoding="utf-8").write(html)
print({t: len(veri[t]) for t in TUR}, "toplam", len(tum), "| tek dosya", len(html) // 1024, "KB")
