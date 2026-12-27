const BOLUM = {
  kisiler: { ad: "Kişiler", tek: "Kişi", renk: "#96283a", ac: "Büyücüler, krallar, kaçaklar ve sevilen kötüler.", f2: ["Irk", m => (m.alan["Irk"] || "").replace(/\s*\(.*/, "")] },
  tanrilar: { ad: "Tanrılar", tek: "Tanrı", renk: "#9a6a12", ac: "Dualara yanıt verenler, ölenler ve geri dönenler.", f2: ["Yönelim", m => (m.alan["Yönelim"] || "").replace(/\s*\(.*/, "")] },
  irklar: { ad: "Halklar", tek: "Halk", renk: "#2f6f56", ac: "Elflerden githyankilere, Faerûn'da yaşayanlar." },
  siniflar: { ad: "Sınıflar", tek: "Sınıf", renk: "#8a3a6b", ac: "Barbardan mucide on üç sınıf, özellikleri ve alt sınıfları." },
  yerler: { ad: "Yerler", tek: "Yer", renk: "#234a80", ac: "Kentler, ülkeler, yıkıntılar ve yerin altı.", f2: ["Bölge", m => m.alan["Bölge"]] },
  orgutler: { ad: "Örgütler", tek: "Örgüt", renk: "#5b3f8c", ac: "Gizli ağlar, şövalyeler, loncalar ve tarikatlar." },
  olaylar: { ad: "Olaylar", tek: "Olay", renk: "#a34a16", ac: "Dünyayı değiştiren savaşlar ve felaketler, sırasıyla." },
  eserler: { ad: "Eserler", tek: "Eser", renk: "#12707a", ac: "Adı olan silahlar, taçlar ve uğursuz kitaplar." },
  yaratiklar: { ad: "Yaratıklar", tek: "Yaratık", renk: "#6b6a1c", ac: "Ejderhalar, zihin yarıcılar ve karanlıkta bekleyenler." },
  kavramlar: { ad: "Kavramlar", tek: "Kavram", renk: "#4a5a70", ac: "Dokuma, düzlemler, takvim ve gündelik yaşam." },
  kurallar: { ad: "Kurallar", tek: "Kural", renk: "#2b6a8f", ac: "Yetenek puanı, AC, kurtarma atışı, büyü yuvası: oyunun dili." }
};
const ARAC = { harita: "Harita", soylar: "Soy ağaçları", hukumdarlar: "Hükümdarlar", takvim: "Takvim" };
const YOLLAR = [
  ["D&D'ye yeni başlıyorum", "Kuralların temelinden ilk karakterinize kadar.", ["dnd-nedir", "d20-testi", "yetenekler", "zirh-sinifi", "sinif-secimi", "karakter-yaratma"]],
  ["Baldur's Gate 3'ten geliyorum", "Oyunda duyduğunuz adların arkasındaki yüzyılları öğrenin.", ["mutlak-krizi", "bhaal", "karsusun-deliligi", "shar", "baldurs-gate", "withers"]],
  ["Drizzt kitaplarını okuyorum", "Buzyeli Vadisi'nden Menzoberranzan'a uzanan dostluk.", ["drizzt", "menzoberranzan", "zaknafein", "companions", "mithral-hall", "obould"]],
  ["Dünyanın tarihini merak ediyorum", "Büyünün neden defalarca çöktüğünü adım adım izleyin.", ["dokuma", "netheril", "sikintilar-cagi", "buyu-vebasi", "ikinci-yarilma", "vadi-hesabi"]],
  ["Masada oyun yöneteceğim", "Bir kent, birkaç örgüt ve oyuncuları içine çekecek bir zindan.", ["waterdeep", "undermountain", "harpers", "zhentarim", "maceracilar", "gecitler"]]
];
const CAGLAR = [[-1e9, "Kadim çağlar", "Yaratıcı Irklar, ejderhalar ve elf krallıkları"], [-4000, "Yitik imparatorluklar", "Netheril, Imaskar ve tanrı krallar"], [1, "Yükseliş", "Vadi Hesabı başlar; krallıklar ve kentler kurulur"], [1300, "On dördüncü yüzyıl", "Tanrıların yeryüzünde yürüdüğü yüzyıl"], [1385, "Büyü Vebası ve sonrası", "Yaralı dünya, iki yarılma arasında"], [1487.5, "Bugüne doğru", "Son büyük maceraların yılları"]];
const TAKMA = { "Buzyeli Vadisi": "icewind-dale", "On-Kasaba": "ten-towns", "Karanlıkaltı": "underdark", "Dünyanın Omurgası": "spine", "Zihin Yarıcı": "illitid", "Zihin Yarıcılar": "illitid", "Zihin Yarıcıların": "illitid", "Kızıl Büyücüler": "red-wizards", "Yedi Kız Kardeş": "seven-sisters", "Salon Yoldaşları": "companions", "Savaş Büyücüleri": "war-wizards", "Gölge Hırsızları": "shadow-thieves", "Ejderha Tarikatı": "cult-of-the-dragon", "Demir Taht": "iron-throne", "Maskeli Lordlar": "masked-lords", "Mor Ejderhalar": "purple-dragons", "Lordlar İttifakı": "lordlar-ittifaki", "Azoun IV": "azoun-iv", "Yüksek Orman": "high-forest", "Vadiler": "dalelands", "Midnight": "mystra", "Bhaalspawn": "bhaalspawn", "Seçilmişler": "secilmisler", "Düşen Yıldızlar Denizi": "sea-of-fallen-stars", "Matron Malice": "malice", "Zümrüt Koru": "emerald-enclave", "Moonshae Adaları": "moonshaes", "Moonshae": "moonshaes", "Abdel": "abdel", "Karsus'un Tacı": "karsusun-taci", "Mutlak": "cult-of-the-absolute", "Withers": "jergal", "Kader Levhaları": "kader-levhalari", "Yaratıcı Irklar": "yaratici-irklar", "Taç Savaşları": "tac-savaslari", "Örümcek Kraliçe": "lolth", "Feywild": "duzlemler", "Dragonborn": "ejderdoganlar", "Gölge Düzlemi": "duzlemler", "Ay Denizi": "moonsea", "Kent Muhafızları": null, "Helm Stoneblade": null, "Helm Dibi": null, "Catti-brie": "catti-brie", "Matron Yvonnel Baenre": "yvonnel", "Büyük Yarık": null, "duergarlar": "duergarlar", "duergarların": "duergarlar", "tiefling": "tieflingler", "ejderdoğan": "ejderdoganlar", "ejderdoğanların": "ejderdoganlar", "drakoliç": "drakolic", "drakoliçe": "drakolic", "yochlol": "yochlol", "balor": "balor", "baelnorn": "lic", "gözcüdür": "gozcu", "genasi": "genasiler", "kobold": "kobold", "liç": "lic", "liçe": "lic", "liçle": "lic", "mital": "mital", "mitali": "mital", "Mitali": "mital", "phaerimmler": "phaerimm", "phaerimmlerin": "phaerimm", "Phaerimm": "phaerimm", "Phaerimmler": "phaerimm", "Ay kılıcı": "ay-kiliclari", "ay kılıcını": "ay-kiliclari", "gümüş ateşi": "gumus-ates", "İlk Yarılma": "ilk-yarilma", "Gök Gürültüsü Kutsaması": "gok-gurultusu", "Sihir Kulesi": null };
// Kısa adıyla da bağlanacak kişiler
const KISA = "elminster drizzt bruenor wulfgar entreri jarlaxle zaknafein gromph quenthel triel obould alustriel laeral khelben vajra halaster telamont manshoon fzoul alusair piergeiron dagult volo sarevok irenicus viconia wyll karlach minthara gortash orin ketheric danilo arilyn liriel erevis-cale cadderly danica astarion gale dahlia lolth corellon".split(" ");
const AYIN = new Set(["wave", "devler", "kobold", "troller", "lic", "gozcu", "ejderhalar", "metalikler", "para", "duzlemler", "gecitler", "insanlar", "storm", "blackstaff"]);

const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const duz = s => String(s ?? "").toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i").replace(/[’']/g, "").replace(/\s+/g, " ").trim();
const link = m => `#/${m._t}/${m.id}`;
const kir = (s, n) => s.length > n ? s.slice(0, n).replace(/\s+\S*$/, "").replace(/[.,;:]+$/, "") + "…" : s;
const oz = (m, n = 150) => kir(sade(m), n);
const sade = m => m.metin.replace(/^(?:##|\|).*$/gm, "").replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
const kisaYil = o => o.alan["Tarih"].split(/[,;]/)[0].replace(/ ile .*| arası.*/, "").replace(/ dolayları/, "").replace(/^VH −/, "VH −");
let D = {}; const BY = {}, BUL = {}; let RE, ADLAR = new Map();
const durum = {};

// Kişilerin "Sınıf" alanında geçen sözcükler hangi sınıfa bağlanır
const SINIF = { barbar: "barbar", ozan: "ozan", rahip: "rahip", rahibe: "rahip", rahibesi: "rahip", rahibi: "rahip", druid: "druid", "savaşçı": "savasci", "dövüşçü": "savasci", "keşiş": "kesis", paladin: "paladin", paladini: "paladin", korucu: "korucu", "düzenbaz": "duzenbaz", "hırsız": "duzenbaz", "suikastçı": "duzenbaz", warlock: "sozlesmeli", "büyücü": "buyucu" };
const SRE = new RegExp(`(?<!\\p{L})(?:${Object.keys(SINIF).join("|")})(?!\\p{L})`, "giu");
const sinifBagla = s => esc(s).replace(SRE, x => `<a href="#/siniflar/${SINIF[x.toLocaleLowerCase("tr")]}">${x}</a>`);
const sinifKisileri = m => D.kisiler.filter(k => [...(k.alan["Sınıf"] || "").matchAll(SRE)].some(x => SINIF[x[0].toLocaleLowerCase("tr")] === m.id));
// Oyun terimleri yalnızca oyun sayfalarında bağlanır, evren maddelerinde değil
const OYUN = new Set(["siniflar", "kurallar"]);
const KURAL = { "Zırh Sınıfı": "zirh-sinifi", "AC": "zirh-sinifi", "DC": "zorluk-derecesi", "yetkinlik bonusu": "yetkinlik", "yetkinlik bonusunu": "yetkinlik", "yetkinlik bonusunuzu": "yetkinlik", "avantaj": "avantaj", "dezavantaj": "avantaj", "konsantrasyon": "konsantrasyon", "Konsantrasyon": "konsantrasyon", "kurtarma atışı": "kurtarma", "Kurtarma atışı": "kurtarma", "büyü yuvası": "buyu-yuvalari", "Yaban Biçimi": "druid", "uzun dinlenmede": "dinlenme", "kısa dinlenmede": "dinlenme", "kısa dinlenme": "dinlenme", "fırsat saldırısı": "tur", "bonus aksiyon": "tur", "bonus aksiyonla": "tur", "Bonus aksiyonla": "tur", "feat": "featler", "inisiyatif": "inisiyatif", "İnisiyatifte": "inisiyatif", "Beceriler": "beceriler", "beceri": "beceriler", "kritik vuruşa": "saldiri", "direnç": "saldiri", "DM": "dm", "d20": "zarlar", "silah ustalığı": "silah-ustaligi", "Silah Ustalığı": "silah-ustaligi", "Tanrılar": null, "Karakter": null };
const uygun = (h, m) => h && h !== m && (!OYUN.has(h._t) || (m && OYUN.has(m._t)));

// Her madde için kimliğinden türetilen, değişmeyen bir yıldız mührü
function muhur(m, buyuk) {
  if (m.gorsel && !buyuk) return `<img class="muhur" src="${m.gorsel.src}" alt="" loading="lazy">`;
  let h = 2166136261; for (const c of m.id + m._t) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  const n = 5 + h % 7, ad = Math.max(2, Math.min(Math.floor((n - 1) / 2), 2 + (h >>> 5) % 4)), don = (h >>> 9) % 60;
  const p = (r, i) => { const a = (don + i * 360 / n) * Math.PI / 180; return `${(24 + r * Math.cos(a)).toFixed(1)} ${(24 + r * Math.sin(a)).toFixed(1)}`; };
  let y = ""; for (let i = 0; i < n; i++) y += `M${p(16, i)}L${p(16, i + ad)}`;
  const nk = Array.from({ length: n }, (_, i) => { const [x, Y] = p(20.5, i + ((h >>> 14) % 2) / 2).split(" "); return `<circle cx="${x}" cy="${Y}" r="1.5" fill="currentColor" stroke="none"/>`; }).join("");
  return `<svg class="muhur${buyuk ? " buyuk" : ""}" style="--r:${BOLUM[m._t].renk}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><circle cx="24" cy="24" r="${16 + (h >>> 18) % 2 * 7}"/><path d="${y}"/>${nk}</svg>`;
}

// Madde başındaki görsel; yoksa mühür
function portre(m) {
  const g = m.gorsel; if (!g) return muhur(m, true);
  const c = g.cizer ? `Çizen: ${g.kaynak ? `<a href="${esc(g.kaynak)}">${esc(g.cizer)}</a>` : esc(g.cizer)}` : g.kaynak ? `<a href="${esc(g.kaynak)}">Görselin kaynağı</a>` : "";
  return `<figure class="portre"><img src="${g.src}" alt="${esc(m.ad)}">${c ? `<figcaption>${c}</figcaption>` : ""}</figure>`;
}
async function yukle() {
  if (window.FR_VERI) return window.FR_VERI;
  const al = async p => { const r = await fetch(p); if (!r.ok) throw Error(p); return r.json(); };
  const [v, soylar, hukumdarlar, bilgiler] = await Promise.all(["veri", "soylar", "hukumdarlar", "bilgiler"].map(k => al(`data/${k}.json`)));
  return { ...v, soylar, hukumdarlar, bilgiler };
}
function hazirla() {
  for (const t in BOLUM) { BY[t] = {}; D[t].forEach(m => { m._t = t; BY[t][m.id] = BUL[m.id] = m; m._ara = duz(m.ad + " " + m.diger); m._met = duz(m.metin + " " + Object.values(m.alan).join(" ")); }); }
  BUL.withers = BUL.jergal; BUL.zaknafein = BY.kisiler.zaknafein;
  for (const t in BOLUM) D[t].forEach(m => { if (t !== "siniflar" && !AYIN.has(m.id) && !ADLAR.has(m.ad)) ADLAR.set(m.ad, m); });
  KISA.forEach(i => { const m = BUL[i], k = m.ad.split(" ")[0]; if (!ADLAR.has(k)) ADLAR.set(k, m); });
  for (const k in TAKMA) ADLAR.set(k, TAKMA[k] ? BUL[TAKMA[k]] : null);
  for (const k in KURAL) if (!ADLAR.has(k)) ADLAR.set(k, KURAL[k] ? BUL[KURAL[k]] : null);
  const a = [...ADLAR.keys()].sort((x, y) => y.length - x.length).map(s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  RE = new RegExp(`(?<![\\p{L}\\p{N}])(?:${a.join("|")})(?![\\p{L}\\p{N}])`, "gu");
  // geri bağlantılar
  for (const t in BOLUM) D[t].forEach(m => { m._gelen = m._gelen || new Set(); (m.metin + "\n" + Object.values(m.alan).join("\n")).replace(RE, s => { const h = ADLAR.get(s); if (uygun(h, m)) (h._gelen = h._gelen || new Set()).add(m); return s; }); });
}
// Metindeki adları ilk geçtikleri yerde maddeye bağlar
function bagla(s, m, gorulen) {
  let son = 0, o = "";
  for (const e of s.matchAll(RE)) {
    const h = ADLAR.get(e[0]); if (!uygun(h, m) || gorulen.has(h)) continue;
    gorulen.add(h); o += esc(s.slice(son, e.index)) + `<a href="${link(h)}">${esc(e[0])}</a>`; son = e.index + e[0].length;
  }
  return o + esc(s.slice(son));
}

function gez(etkin) {
  const a = (k, ad) => `<a href="#/${k}" ${k === etkin ? 'aria-current="page"' : ""}>${ad}</a>`;
  $("#nav").innerHTML = Object.entries(BOLUM).map(([k, v]) => a(k, v.ad)).join("") + '<span class="bol"></span>' + Object.entries(ARAC).map(([k, v]) => a(k, v)).join("");
  $("#nav").classList.remove("acik"); $("#menuac").setAttribute("aria-expanded", "false");
}
const baslik = s => { document.title = (s ? s + " | " : "") + "Unutulmuş Diyarlar Ansiklopedisi"; };

function ara(q, n = 9) {
  const k = duz(q); if (k.length < 2) return [];
  const r = [];
  for (const t in BOLUM) D[t].forEach(m => {
    const a = duz(m.ad); let s = a === k ? 100 : a.startsWith(k) ? 80 : a.includes(" " + k) ? 65 : a.includes(k) ? 50 : m._ara.includes(k) ? 40 : 0;
    if (!s && k.length > 2) { const c = m._met.split(k).length - 1; if (c) s = Math.min(25, 5 + c * 4); }
    if (s) r.push([s + Math.min(4, m.metin.length / 500), m]);
  });
  return r.sort((a, b) => b[0] - a[0]).slice(0, n).map(x => x[1]);
}
function aramaKur() {
  const q = $("#gq"), g = $("#gres"); let i = -1;
  const kapat = () => { g.hidden = true; i = -1; };
  const ciz = () => {
    if (duz(q.value).length < 2) return kapat();
    const r = ara(q.value); i = -1;
    g.innerHTML = r.length ? r.map(m => `<a href="${link(m)}">${muhur(m)}<span>${esc(m.ad)}</span><small>${BOLUM[m._t].tek}</small></a>`).join("") + `<a href="#/ara/${encodeURIComponent(q.value)}">Bütün sonuçları göster</a>` : `<p>"${esc(q.value)}" için madde yok. Özgün İngilizce adı ya da daha kısa bir sözcük deneyin.</p>`;
    g.hidden = false;
  };
  q.oninput = q.onfocus = ciz;
  q.onkeydown = e => {
    const l = [...g.querySelectorAll("a")];
    if (e.key === "Escape") kapat();
    else if ((e.key === "ArrowDown" || e.key === "ArrowUp") && l.length) { e.preventDefault(); i = (i + (e.key === "ArrowDown" ? 1 : -1) + l.length) % l.length; l.forEach((a, j) => a.classList.toggle("sec", j === i)); l[i].scrollIntoView({ block: "nearest" }); }
    else if (e.key === "Enter" && q.value.trim()) { location.hash = i >= 0 ? l[i].getAttribute("href") : "#/ara/" + encodeURIComponent(q.value.trim()); kapat(); q.blur(); }
  };
  document.addEventListener("click", e => { if (!e.target.closest(".arakap") || e.target.closest(".gres a")) kapat(); });
  $("#menuac").onclick = () => { const a = $("#nav").classList.toggle("acik"); $("#menuac").setAttribute("aria-expanded", a); };
  $("#tema").onclick = () => { const R = document.documentElement, koyu = R.dataset.tema ? R.dataset.tema === "koyu" : matchMedia("(prefers-color-scheme:dark)").matches; R.dataset.tema = koyu ? "acik" : "koyu"; try { localStorage.setItem("fr-tema", R.dataset.tema); } catch {} };
}

function anaSayfa() {
  const buyuk = ["waterdeep", "baldurs-gate", "neverwinter", "cormyr", "icewind-dale", "thay", "calimport", "myth-drannor", "candlekeep", "silverymoon", "chult", "rashemen", "athkatla", "mulhorand", "halruaa", "anauroch"].map(i => BUL[i]);
  const b = harptos(new Date()), top = Object.keys(BOLUM).reduce((s, t) => s + D[t].length, 0);
  $("#app").innerHTML = `<section class="kapak"><svg class="hrt" id="kh" role="group" aria-label="Faerûn haritası">${HRT.cizim(true)}${buyuk.map(y => HRT.yer(y)).join("")}</svg>
    <div class="ic sar"><h1>Unutulmuş Diyarlar</h1><p>Faerûn kıtasının kişileri, tanrıları, kentleri ve yıkımları. Birbirine bağlı ${top} Türkçe madde. Haritadan bir yere dokunun ya da aradığınızı yazın.</p>
    <form id="kf"><label class="sr" for="kq">Ansiklopedide ara</label><input id="kq" type="search" placeholder="Bir ad, kent ya da olay"><button>Ara</button></form></div></section>
  <div class="sar">
    <section class="bolum"><h2>Nereden başlamalı?</h2><div class="yollar">${YOLLAR.map(([a, p, l]) => `<div class="yol"><h3>${esc(a)}</h3><p>${esc(p)}</p><ol>${l.map(i => `<li><a href="${link(BUL[i])}">${esc(BUL[i].ad)}</a></li>`).join("")}</ol></div>`).join("")}</div></section>
    <section class="bolum"><h2>Bölümler</h2><div class="dizin">${Object.entries(BOLUM).map(([k, v]) => `<a href="#/${k}"><span class="sayi">${D[k].length}</span><b>${v.ad}</b><span>${v.ac}</span></a>`).join("")}</div></section>
    <section class="bolum"><div class="bugun"><div><h2>Bugün Faerûn'da</h2><p class="buyukyazi">${b.yazi}</p><p>${b.ay ? `Halk bu aya "${b.alt}" der. ${AYLAR[b.ay - 1][2]}` : b.bay === "k" ? KALKAN[2] : BAYRAM[b.bay][2]}</p><p style="margin-top:18px"><a class="dug" href="#/takvim">Takvimi aç</a></p></div>
      <div><h2>Biliyor muydunuz?</h2><p class="bilgi" id="blg"></p><button class="dug" id="blgd">Başka bir bilgi</button></div></div></section>
    <section class="bolum"><div class="bas"><h2>Rastgele maddeler</h2><button class="dug" id="rd">Yenile</button></div><div class="satirlar" id="rs" style="margin-top:18px"></div></section>
  </div>`;
  const svg = $("#kh");
  const ayar = () => { if (!svg.isConnected) return removeEventListener("resize", ayar); const r = svg.getBoundingClientRect(), dar = innerWidth <= 820; const k = dar ? Math.max(r.width / 560, .62) : Math.max(r.width / 1660, r.height / 860); const X = dar ? 165 : 1130 - r.width / k, Y = dar ? 180 : 500 - r.height / k / 2; svg.setAttribute("viewBox", `${X} ${Y} ${r.width / k} ${r.height / k}`); HRT.yerlestir(svg, buyuk, k); };
  ayar(); addEventListener("resize", ayar);
  const ac = e => { const y = e.target.closest(".yer"); if (y) location.hash = "#/harita/" + y.dataset.id; };
  svg.onclick = ac; svg.onkeydown = e => { if (e.key === "Enter") ac(e); };
  $("#kf").onsubmit = e => { e.preventDefault(); const v = $("#kq").value.trim(); if (v) location.hash = "#/ara/" + encodeURIComponent(v); };
  let son; const blg = () => { let i; do i = Math.floor(Math.random() * D.bilgiler.length); while (i === son); son = i; $("#blg").innerHTML = bagla(D.bilgiler[i], null, new Set()); }; blg(); $("#blgd").onclick = blg;
  const rs = () => { const h = Object.keys(BOLUM).flatMap(t => D[t]), s = new Set(); while (s.size < 4) s.add(h[Math.floor(Math.random() * h.length)]); $("#rs").innerHTML = [...s].map(m => satir(m)).join(""); }; rs(); $("#rd").onclick = rs;
}

function satir(m, k) {
  const ku = m._t === "kisiler" ? [m.alan["Irk"], m.alan["Sınıf"]].filter(Boolean).join(", ") : m._t === "tanrilar" ? m.alan["Alanı"] : m._t === "olaylar" ? m.alan["Tarih"] : m._t === "siniflar" ? `${m.alan["Ana yetenek"]}, can zarı ${m.alan["Can zarı"]}` : m.grup;
  let o = oz(m, 160);
  if (k) { const s = sade(m), c = s.split(/(?<=[.!?]) /).find(x => duz(x).includes(k)); if (c) o = kir(c, 190); }
  return `<a class="satir" href="${link(m)}">${muhur(m)}<div><h3>${esc(m.ad)}</h3><p class="kunye">${k ? BOLUM[m._t].tek + ", " : ""}${esc(ku)}</p><p class="oz">${esc(o)}</p></div></a>`;
}
function zaman(l) {
  const R = { "Savaşlar": "#96283a", "Kozmik olaylar": "#5b3f8c", "Kuruluşlar": "#2f6f56" };
  l = l.slice().sort((a, b) => a.yil - b.yil);
  return `<p class="lej">${Object.entries(R).map(([a, r]) => `<span><i style="background:${r}"></i>${a}</span>`).join("")}</p>` + CAGLAR.map(([b, a, ac], i) => { const c = l.filter(o => o.yil >= b && o.yil < (CAGLAR[i + 1]?.[0] ?? 1e9)); return c.length ? `<section class="cag"><h2>${a}</h2><p>${ac}</p><ol>${c.map(o => `<li><a href="${link(o)}"><time>${esc(kisaYil(o))}</time><i style="--renk:${R[o.grup]}"></i><div><h3>${esc(o.ad)}</h3><p>${esc(oz(o, 150))}</p></div></a></li>`).join("")}</ol></section>` : ""; }).join("");
}
function liste(t) {
  const B = BOLUM[t], S = durum[t] || (durum[t] = { q: "", g: new Set(), h: new Set(), s: OYUN.has(t) ? "sira" : "az", z: t === "olaylar" });
  const say = f => { const c = {}; D[t].forEach(m => { const v = f(m); if (v) c[v] = (c[v] || 0) + 1; }); return Object.entries(c).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "tr")); };
  const kume = (ad, l, set, k) => `<fieldset><legend class="sr">${ad}</legend><h2>${ad}</h2><div class="kume">${l.map(([v, n]) => `<button class="sec-l" data-${k}="${esc(v)}" aria-pressed="${set.has(v)}">${esc(v)}<span>${n}</span></button>`).join("")}</div></fieldset>`;
  $("#app").innerHTML = `<section class="sbas"><div class="sar"><h1>${B.ad}</h1><p>${B.ac}</p></div></section><div class="sar izgara">
    <aside class="suz"><label class="et" for="lq">Bu bölümde ara</label><input type="search" id="lq" value="${esc(S.q)}">
    <label class="et" for="ls">Sıralama</label><select id="ls">${OYUN.has(t) ? `<option value="sira">Önerilen sıra</option>` : ""}<option value="az">A'dan Z'ye</option><option value="za">Z'den A'ya</option><option value="uz">En ayrıntılı önce</option><option value="bag">En çok anılan önce</option></select>
    ${kume("Grup", say(m => m.grup), S.g, "g")}${B.f2 ? kume(B.f2[0], say(B.f2[1]).slice(0, 12), S.h, "h") : ""}</aside>
    <div><div class="sonuc"><span id="ln" role="status"></span>${t === "olaylar" ? `<div class="gor" role="group" aria-label="Görünüm"><button data-z="1" aria-pressed="${S.z}">Zaman çizgisi</button><button data-z="" aria-pressed="${!S.z}">Liste</button></div>` : ""}</div><div id="lc"></div></div></div>`;
  $("#ls").value = S.s;
  const ciz = () => {
    const k = duz(S.q), l = D[t].filter(m => (!k || m._ara.includes(k) || m._met.includes(k)) && (!S.g.size || S.g.has(m.grup)) && (!S.h.size || S.h.has(B.f2[1](m))));
    const az = (a, b) => a.ad.replace(/^The /, "").localeCompare(b.ad.replace(/^The /, ""), "tr");
    if (S.s !== "sira") l.sort({ az, za: (a, b) => az(b, a), uz: (a, b) => b.metin.length - a.metin.length, bag: (a, b) => b._gelen.size - a._gelen.size }[S.s]);
    $("#ln").textContent = `${l.length} madde`;
    $("#lc").innerHTML = !l.length ? `<div class="bos"><p>Bu seçimlere uyan madde yok.</p><p style="margin-top:12px"><button class="dug" id="tem">Seçimleri temizle</button></p></div>` : S.z ? zaman(l) : `<div class="satirlar">${l.map(m => satir(m)).join("")}</div>`;
    const c = $("#tem"); if (c) c.onclick = () => { S.q = ""; S.g.clear(); S.h.clear(); liste(t); };
  };
  $("#lq").oninput = e => { S.q = e.target.value; ciz(); }; $("#ls").onchange = e => { S.s = e.target.value; if (S.z) { S.z = false; document.querySelectorAll("[data-z]").forEach(b => b.setAttribute("aria-pressed", !b.dataset.z)); } ciz(); };
  $(".izgara").onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    if ("z" in b.dataset) { S.z = !!b.dataset.z; b.parentNode.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); ciz(); }
    const k = "g" in b.dataset ? "g" : "h" in b.dataset ? "h" : 0; if (k) { const v = b.dataset[k]; S[k].has(v) ? S[k].delete(v) : S[k].add(v); b.setAttribute("aria-pressed", S[k].has(v)); ciz(); }
  };
  ciz();
}

// Paragraf ya da | ile yazılmış tablo
function govde(r, m, g) {
  const kalin = s => bagla(s, m, g).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  if (!r[0].startsWith("|")) return `<p>${kalin(r.join(" "))}</p>`;
  const h = r.map(x => x.trim().replace(/^\||\|$/g, "").split("|").map(c => c.trim())), en = h[0].length;
  return `<div class="tab" tabindex="0" role="region" aria-label="Tablo"><table${en > 6 ? ' class="dar"' : ""}><thead><tr>${h[0].map(c => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead><tbody>${h.slice(1).map(s => `<tr>${s.map((c, i) => i ? `<td>${kalin(c)}</td>` : `<th scope="row">${esc(c)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}
function madde(m) {
  const g = new Set(), l = D[m._t], sirali = m._t === "olaylar" ? l.slice().sort((a, b) => a.yil - b.yil) : l.filter(x => x.grup === m.grup), i = sirali.indexOf(m);
  const metin = m.metin.split(/\n\s*\n|\n(?=## )/).map(p => { p = p.trim(); if (!p.startsWith("## ")) return govde(p.split("\n"), m, g); const [h, ...r] = p.slice(3).split("\n"); return `<h2>${esc(h)}</h2>` + (r.length ? govde(r, m, g) : ""); }).join("");
  const gelen = [...m._gelen].filter(x => !g.has(x)).sort((a, b) => a.ad.localeCompare(b.ad, "tr"));
  const olay = D.olaylar.filter(o => o !== m && (o._gelen.has(m) || m._gelen.has(o))).sort((a, b) => a.yil - b.yil);
  const unlu = m._t === "siniflar" ? sinifKisileri(m) : [];
  const agac = D.soylar.agaclar.filter(a => a.kisi.some(k => k.startsWith(m.id + "|")));
  const yer = m.harita ? m : m._t === "olaylar" ? D.yerler.find(y => y.harita && y.ad === m.alan["Yer"]) : null;
  const alan = Object.entries(m.alan);
  $("#app").innerHTML = `<article><header class="mbas"><div class="sar">${portre(m)}<div><p class="iz"><a href="#/${m._t}">${BOLUM[m._t].ad}</a> / ${esc(m.grup)}</p><h1>${esc(m.ad)}</h1><p class="dig">${esc(m.diger)}</p></div></div></header>
  <div class="sar mgov"><div><div class="yazi">${metin}</div>
    <nav class="onson" aria-label="Komşu maddeler">${sirali[i - 1] ? `<a href="${link(sirali[i - 1])}"><span>Önceki</span>${esc(sirali[i - 1].ad)}</a>` : "<i></i>"}${sirali[i + 1] ? `<a href="${link(sirali[i + 1])}"><span>Sonraki</span>${esc(sirali[i + 1].ad)}</a>` : "<i></i>"}</nav></div>
  <aside class="yan">${alan.length ? `<section><h2>Künye</h2><dl>${alan.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${m._t === "kisiler" && k === "Sınıf" ? sinifBagla(v) : bagla(v, m, new Set())}</dd>`).join("")}</dl></section>` : ""}
    ${yer ? `<section><h2>Haritada</h2><svg class="hrt" viewBox="${yer.harita[0] - 160} ${yer.harita[1] - 105} 320 210" role="img" aria-label="${esc(yer.ad)} haritada">${HRT.cizim()}${HRT.yer(yer).replace("yer sabit", "yer secili").replace('tabindex="0" role="link"', "")}</svg><a href="#/harita/${yer.id}">Büyük haritada göster</a></section>` : ""}
    ${agac.length ? `<section><h2>Soy ağacı</h2><ul class="tek">${agac.map(a => `<li><a href="#/soylar/${a.id}">${esc(a.ad)}</a></li>`).join("")}</ul></section>` : ""}
    ${olay.length ? `<section><h2>İlgili olaylar</h2><ul class="tek">${olay.slice(0, 10).map(o => `<li><a href="${link(o)}">${esc(o.ad)}</a> <span class="yil">${esc(kisaYil(o))}</span></li>`).join("")}</ul></section>` : ""}
    ${unlu.length ? `<section><h2>Bu sınıftan ünlüler</h2><ul>${unlu.map(x => `<li><a href="${link(x)}">${esc(x.ad)}</a></li>`).join("")}</ul></section>` : ""}
    ${gelen.length ? `<section><h2>Bu maddeyi ananlar</h2><ul>${gelen.slice(0, 30).map(x => `<li><a href="${link(x)}">${esc(x.ad)}</a></li>`).join("")}</ul></section>` : ""}</aside></div></article>`;
}
function aramaSayfa(q) {
  const r = ara(q, 200), k = duz(q);
  $("#app").innerHTML = `<section class="sbas"><div class="sar"><h1>"${esc(q)}"</h1><p role="status">${r.length ? `${r.length} maddede bulundu.` : "Hiçbir maddede bulunamadı. Özgün İngilizce adı ya da sözcüğün daha kısa bir bölümünü deneyin."}</p></div></section><div class="sar"><div class="satirlar">${r.map(m => satir(m, k)).join("")}</div></div>`;
}

let ilkAcilis = true;
function yon() {
  const [, a, ...b] = decodeURIComponent(location.hash.slice(1) || "/").split("/"), id = b.join("/");
  document.querySelector(".alt").classList.remove("yok"); gez(a);
  if (!a) { baslik(); anaSayfa(); }
  else if (a === "ara") { baslik(`"${id}" araması`); aramaSayfa(id); }
  else if (a === "harita") { baslik("Harita"); sayfaHarita(id); }
  else if (a === "soylar") { baslik("Soy ağaçları"); sayfaSoy(id); }
  else if (a === "hukumdarlar") { baslik("Hükümdarlar"); sayfaHukumdar(); }
  else if (a === "takvim") { baslik("Harptos takvimi"); sayfaTakvim(); }
  else if (BOLUM[a] && !id) { baslik(BOLUM[a].ad); liste(a); }
  else if (BY[a]?.[id]) { baslik(BY[a][id].ad); madde(BY[a][id]); }
  else { baslik("Sayfa bulunamadı"); $("#app").innerHTML = `<section class="sbas"><div class="sar"><h1>Böyle bir sayfa yok</h1><p>Adres değişmiş ya da yanlış yazılmış olabilir. Yukarıdaki arama kutusunu kullanın ya da <a href="#/">ana sayfaya dönün</a>.</p></div></section>`; }
  scrollTo(0, 0); if (!ilkAcilis) $("#app").focus({ preventScroll: true }); ilkAcilis = false;
}
(async () => {
  try { const t = localStorage.getItem("fr-tema"); if (t) document.documentElement.dataset.tema = t; } catch {}
  try { D = await yukle(); }
  catch { $("#app").innerHTML = `<p class="yukle">Veriler yüklenemedi. Sayfayı dosyadan açtıysanız klasörde <code>python3 -m http.server</code> çalıştırıp <code>localhost:8000</code> adresine gidin.</p>`; return; }
  hazirla(); aramaKur(); addEventListener("hashchange", yon); yon();
})();
