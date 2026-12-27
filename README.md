# Unutulmuş Diyarlar Ansiklopedisi

Dungeons & Dragons'ın Forgotten Realms (Unutulmuş Diyarlar) evreni ve Faerûn kıtası için tamamen Türkçe, etkileşimli bir ansiklopedi. [middle-earth-info](https://github.com/bedirhan420/middle-earth-info) projesinin kardeşidir.

- **335 madde:** kişiler, tanrılar, halklar, yerler, örgütler, olaylar, eserler, yaratıklar ve kavramlar. Metinlerdeki adlar kendiliğinden ilgili maddeye bağlanır; her maddede onu anan öteki maddeler listelenir.
- **Harita:** yakınlaştırılabilen şematik Faerûn çizimi, 70 yer ve üzerinde geçen olaylar.
- **Soy ağaçları:** tanrı aileleri, Do'Urden ve Baenre haneleri, Yedi Kız Kardeş, Obarskyr, Battlehammer, Bhaal'ın çocukları, Tanthul.
- **Hükümdarlar:** Cormyr, Waterdeep, Mithral Hall, Thay ve başka makamların listeleri.
- **Takvim:** Harptos takvimi ve bugünün tarihini Faerûn takvimine çeviren araç.
- Arama Türkçe harflere duyarsızdır ("Selune" ve "Selûne" aynı sonucu verir). Açık ve koyu görünüm vardır.

## Çalıştırma

Statik bir site; çalışması için derleme gerekmez.

```bash
python3 -m http.server
# http://localhost:8000
```

`index.html` dosyasına çift tıklamak işe yaramaz, çünkü tarayıcılar `file://` üzerinden JSON yüklemez. Tek dosyalık, çift tıklanabilir sürüm için `python3 build.py` çalıştırın: `dist/unutulmus-diyarlar.html` oluşur.

## Yayımlama

**Vercel:** Framework Preset: Other. Build Command ve Output Directory boş. **GitHub Pages:** Settings, Pages, `main` dalı, kök klasör.

## İçeriği düzenleme

Maddeler `icerik/*.md` dosyalarındadır. Değişiklikten sonra `python3 build.py` çalıştırın; bu komut `data/veri.json` dosyasını yeniler.

```
@ kimlik | Ad | Diğer adlar | Grup
Irk: İnsan
Yurt: Waterdeep
Giriş paragrafı.

## Alt başlık
Metin.
```

İki özel alan vardır: yerlerde `Harita: x,y,tür` (tür: kent, kasaba, kale, harabe, yeralti, bolge, doga), olaylarda sıralama için `Yıl: 1358`.

| Dosya | İçerik |
| --- | --- |
| `app.js` | yönlendirme, arama, listeler, madde sayfaları, otomatik bağlantılar |
| `harita.js` | Faerûn çizimi |
| `araclar.js` | harita, soy ağacı, hükümdarlar ve takvim sayfaları |
| `data/soylar.json`, `data/hukumdarlar.json`, `data/bilgiler.json` | elle düzenlenen veriler |
| `vendor-dagre.min.js` | ağaç yerleşimi, [dagre](https://github.com/dagrejs/dagre) (MIT) |
| `fonts/` | Grenze Gotisch, Literata, Commissioner (SIL OFL) |

## Görsel ekleme

1. Görseli `gorseller/` klasörüne maddenin kimliğiyle koyun: `gorseller/elminster.jpg`. Kimlik, madde adresinin son bölümüdür (`#/kisiler/elminster`). JPG, PNG ve WebP olur; 600-800 piksel genişlik yeterlidir.
2. Çizeri ve kaynağı `gorseller/kaynaklar.json` dosyasına yazın:

```json
{ "elminster": { "cizer": "Çizerin adı", "kaynak": "https://..." } }
```

3. `python3 build.py` çalıştırın. Görsel madde sayfasında, listelerde ve aramada görünür; görseli olmayan madde mührünü korur.

Hayran çizimleri için çizerden izin alın.

## Yazım tercihleri

- Yıllar **VH** (Vadi Hesabı, İngilizce kaynaklarda DR) ile yazılır; eksi yıllar takvimin başlangıcından öncedir. `~` yaklaşık demektir.
- Kent, kişi ve örgüt adlarında özgün yazım korunur, Türkçe karşılığı "diğer adlar" bölümünde verilir. Türkçede yerleşmiş ya da anlamı önemli olanlar (Buzyeli Vadisi, Karanlıkaltı, Dokuma) metinde Türkçe geçer.
- Farklı baskı ve romanlar birbiriyle çelişebilir. Baldur's Gate oyunlarında sonucu oyuncu belirlediğinden bu olaylar genel çizgileriyle anlatılır.

## Yasal not

Unutulmuş Diyarlar Ansiklopedisi is unofficial Fan Content permitted under the [Fan Content Policy](https://company.wizards.com/en/legal/fancontentpolicy). Not approved/endorsed by Wizards. Portions of the materials used are property of Wizards of the Coast. ©Wizards of the Coast LLC.

Resmî olmayan, kâr amacı gütmeyen bir hayran projesidir. Metinler özgün Türkçe özetlerdir; harita, simgeler ve çizimler bu site için yapılmıştır.
