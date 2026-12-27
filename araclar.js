// Harita, soy ağaçları, hükümdarlar ve takvim sayfaları. app.js'teki yardımcıları (esc, BY, D, oz, link) kullanır.
const KATLAR = [["kent", "Kentler", "#96283a"], ["kasaba", "Köyler", "#96283a"], ["kale", "Kaleler", "#96283a"], ["harabe", "Yıkıntılar", "#d48a95"], ["yeralti", "Yeraltı", "#5b3f8c"], ["bolge", "Ülkeler", "#234a80"], ["doga", "Doğa", "#2f6f56"]];
const kapaliKat = new Set();

function sayfaHarita(id) {
  const yerler = D.yerler.filter(y => y.harita);
  document.querySelector(".alt").classList.add("yok");
  $("#app").innerHTML = `<div class="hsayfa"><div class="hkutu"><svg class="hrt" id="hb" role="group" aria-label="Faerûn haritası"><g id="hg">${HRT.cizim()}${HRT.adlar(true)}${yerler.map(y => HRT.yer(y)).join("")}</g></svg>
    <div class="hdug"><button id="hya" aria-label="Yakınlaştır">+</button><button id="huz" aria-label="Uzaklaştır">−</button><button id="hsig" aria-label="Haritanın tamamını göster"><svg viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg></button></div></div>
    <aside class="hpanel" id="hp" aria-live="polite"></aside></div>`;
  const svg = $("#hb"), g = $("#hg"), P = $("#hp"), S = { x: 0, y: 0, k: 1 };
  const olcu = () => svg.getBoundingClientRect();
  let bekle = 0;
  const uygula = etiketle => {
    g.setAttribute("transform", `translate(${S.x} ${S.y}) scale(${S.k})`);
    if (etiketle && !bekle) bekle = requestAnimationFrame(() => { bekle = 0; if (svg.isConnected) HRT.yerlestir(svg, yerler, S.k); });
  };
  const sigdir = () => { const r = olcu(); S.k = Math.min(r.width / 1180, r.height / 900); S.x = (r.width - 1200 * S.k) / 2; S.y = (r.height - 1000 * S.k) / 2 - 10 * S.k; if (r.width < 700) { S.k *= 1.7; S.x = -130 * S.k; S.y = -130 * S.k; } uygula(true); };
  const yak = (cx, cy, f) => { const r = olcu(), x = cx - r.left, y = cy - r.top, k = Math.max(.3, Math.min(7, S.k * f)); S.x = x - (x - S.x) * k / S.k; S.y = y - (y - S.y) * k / S.k; S.k = k; uygula(true); };
  const git = (y, k = 2.6) => { const r = olcu(); S.k = Math.max(S.k, k); S.x = r.width / 2 - y.harita[0] * S.k; S.y = r.height / 2 - y.harita[1] * S.k; uygula(true); };
  const suz = () => { yerler.forEach(y => { g.querySelector(`[data-id="${y.id}"]`).style.display = kapaliKat.has(y.harita[2]) ? "none" : ""; }); HRT.yerlestir(svg, yerler, S.k); };
  const isaretle = i => g.querySelectorAll(".yer").forEach(e => e.classList.toggle("secili", e.dataset.id === i));
  function genel() {
    isaretle(null);
    P.innerHTML = `<h1>Faerûn haritası</h1><p>Sürükleyerek gezin, tekerlekle ya da iki parmakla yakınlaşın. Yaklaştıkça daha çok yer adı görünür. Çizim şematiktir; yön ve uzaklıklar yaklaşıktır.</p>
      <div class="kat">${KATLAR.map(([k, a, r]) => `<button data-k="${k}" aria-pressed="${!kapaliKat.has(k)}"><i style="background:${r}"></i>${a}</button>`).join("")}</div>
      <h2>Haritada olaylar</h2><ul class="olist">${olayli().map(o => `<li><button data-o="${o.id}"><b>${esc(kisaYil(o))}</b>${esc(o.ad)}</button></li>`).join("")}</ul>`;
  }
  const yerBul = o => D.yerler.find(y => y.harita && y.ad === o.alan["Yer"]);
  const olayli = () => D.olaylar.filter(yerBul).sort((a, b) => a.yil - b.yil);
  function sec(i, odak) {
    const y = BY.yerler[i]; if (!y || !y.harita) return genel();
    if (kapaliKat.delete(y.harita[2])) suz();
    isaretle(i); if (odak) git(y);
    const ol = olayli().filter(o => yerBul(o) === y), ki = D.kisiler.filter(k => (k.alan["Yurt"] || "").includes(y.ad));
    P.innerHTML = `<button class="dug" id="hgeri">Bütün harita</button><h1 style="margin-top:18px">${esc(y.ad)}</h1><p style="color:var(--soluk)">${esc(y.diger)}</p><p class="oz">${esc(oz(y, 330))}</p><p><a class="dug" href="${link(y)}">Maddenin tamamını oku</a></p>
      ${ol.length ? `<h2>Burada olanlar</h2><ul class="olist">${ol.map(o => `<li><a href="${link(o)}"><b>${esc(kisaYil(o))}</b>${esc(o.ad)}</a></li>`).join("")}</ul>` : ""}
      ${ki.length ? `<h2>Yurdu burası olanlar</h2><p>${ki.map(k => `<a href="${link(k)}">${esc(k.ad)}</a>`).join(", ")}</p>` : ""}`;
    P.scrollTop = 0; $("#hgeri").onclick = () => { genel(); sigdir(); history.replaceState(null, "", "#/harita"); };
  }
  P.addEventListener("click", e => {
    const b = e.target.closest("[data-k]"), o = e.target.closest("[data-o]");
    if (b) { const k = b.dataset.k; kapaliKat.has(k) ? kapaliKat.delete(k) : kapaliKat.add(k); b.setAttribute("aria-pressed", !kapaliKat.has(k)); suz(); }
    if (o) sec(yerBul(BY.olaylar[o.dataset.o]).id, true);
  });
  const secim = i => { sec(i, false); history.replaceState(null, "", "#/harita/" + i); };
  g.addEventListener("keydown", e => { const y = e.target.closest(".yer"); if (y && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); secim(y.dataset.id); } });
  const pt = new Map(); let ilk = null, ara = 0, oynadi = false;
  svg.addEventListener("pointerdown", e => { pt.set(e.pointerId, [e.clientX, e.clientY]); oynadi = pt.size > 1; ilk = [e.clientX - S.x, e.clientY - S.y, e.clientX, e.clientY]; ara = 0; });
  svg.addEventListener("pointermove", e => {
    if (!pt.has(e.pointerId)) return; pt.set(e.pointerId, [e.clientX, e.clientY]);
    if (pt.size === 1) { if (!oynadi && Math.hypot(e.clientX - ilk[2], e.clientY - ilk[3]) < 5) return; if (!oynadi) { oynadi = true; svg.setPointerCapture(e.pointerId); svg.classList.add("tut"); } S.x = e.clientX - ilk[0]; S.y = e.clientY - ilk[1]; uygula(); }
    else { const [a, b] = [...pt.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (ara) yak((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, d / ara); ara = d; }
  });
  const bitir = e => { pt.delete(e.pointerId); svg.classList.remove("tut"); ara = 0; const k = [...pt.values()][0]; if (k) ilk = [k[0] - S.x, k[1] - S.y, k[0], k[1]]; };
  ["pointerup", "pointercancel", "pointerleave"].forEach(t => svg.addEventListener(t, bitir));
  svg.addEventListener("click", e => { if (oynadi) { oynadi = false; return; } const y = e.target.closest(".yer"); if (y) secim(y.dataset.id); });
  svg.addEventListener("wheel", e => { e.preventDefault(); yak(e.clientX, e.clientY, Math.exp(-e.deltaY * .0016)); }, { passive: false });
  const orta = f => { const r = olcu(); yak(r.left + r.width / 2, r.top + r.height / 2, f); };
  $("#hya").onclick = () => orta(1.5); $("#huz").onclick = () => orta(1 / 1.5); $("#hsig").onclick = sigdir;
  sigdir(); suz(); genel(); if (id) sec(id, true);
}

function sayfaSoy(id) {
  const A = D.soylar.agaclar, a = A.find(x => x.id === id) || A[0];
  const K = {}; a.kisi.forEach(s => { const [i, ad, not] = s.split("|"); K[i] = { i, ad, not, m: BUL[i] }; });
  const G = new dagre.graphlib.Graph(); G.setGraph({ rankdir: "TB", nodesep: 22, ranksep: 34, marginx: 8, marginy: 8 }); G.setDefaultEdgeLabel(() => ({}));
  const en = k => Math.max(120, Math.min(250, Math.max(k.ad.length * 9.2, (k.not || "").length * 6.6) + 26));
  Object.values(K).forEach(k => G.setNode(k.i, { width: en(k), height: 52 }));
  a.bag.forEach((b, n) => { let [u, c] = b.split(">"); const uz = u.endsWith("~"); u = u.replace("~", ""); G.setNode("u" + n, { width: 8, height: 8 }); u.split("+").forEach(p => G.setEdge(p, "u" + n, { uz: false })); c.split(",").filter(Boolean).forEach(x => G.setEdge("u" + n, x, { uz })); });
  dagre.layout(G);
  const w = G.graph().width, h = G.graph().height;
  let s = "";
  G.edges().forEach(e => { const E = G.edge(e), p = E.points; let d = `M${p[0].x} ${p[0].y}`; for (let i = 1; i < p.length - 1; i++) d += `Q${p[i].x} ${p[i].y} ${(p[i].x + p[i + 1].x) / 2} ${(p[i].y + p[i + 1].y) / 2}`; const l = p[p.length - 1]; s += `<path class="bagc${E.uz ? " uz" : ""}" d="${d}L${l.x} ${l.y}"/>`; });
  a.bag.forEach((b, n) => { const u = G.node("u" + n); if (b.split(">")[0].includes("+")) s += `<circle class="dug_" cx="${u.x}" cy="${u.y}" r="4.5"/>`; });
  Object.values(K).forEach(k => { const n = G.node(k.i), W = n.width; const ic = `<rect x="${n.x - W / 2}" y="${n.y - 26}" width="${W}" height="52" rx="3"/><text class="n" x="${n.x - W / 2 + 13}" y="${n.y - 3}">${esc(k.ad)}</text><text class="s" x="${n.x - W / 2 + 13}" y="${n.y + 15}">${esc(k.not || "")}</text>`; s += k.m ? `<a href="${link(k.m)}">${ic}</a>` : `<g>${ic}</g>`; });
  $("#app").innerHTML = `<section class="sbas"><div class="sar"><h1>Soy ağaçları</h1><p>Tanrı aileleri, drow haneleri ve kral soyları. Mavi çerçeveli kutular ansiklopedideki maddeyi açar.</p></div></section>
    <div class="sar"><nav class="agsec" aria-label="Ağaçlar">${A.map(x => `<a href="#/soylar/${x.id}" ${x === a ? 'aria-current="page"' : ""}>${esc(x.ad)}</a>`).join("")}</nav>
    <div class="agkutu" tabindex="0" role="region" aria-label="${esc(a.ad)}"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${s}</svg></div>
    <p class="agnot">${esc(a.not)} Kırmızı nokta birlikteliği, kesik çizgi evlatlığı ya da atlanan kuşakları gösterir.</p></div>`;
  const k = $(".agkutu"); k.scrollLeft = (k.scrollWidth - k.clientWidth) / 2;
}

function sayfaHukumdar() {
  $("#app").innerHTML = `<section class="sbas"><div class="sar"><h1>Hükümdarlar</h1><p>Tahtlar, makamlar ve tanrılık görevleri kimden kime geçti? Yıllar Vadi Hesabı'na göredir; kaynaklarda belirsiz olanlar açıkça yaklaşık yazılmıştır.</p></div></section>
  <div class="sar huk">${D.hukumdarlar.map(h => `<section><h2><a href="${link(BUL[h.yer])}">${esc(h.ad)}</a></h2>${h.not ? `<p>${esc(h.not)}</p>` : ""}<table><thead><tr><th scope="col">Ad</th><th scope="col">Yıllar</th><th scope="col">Not</th></tr></thead><tbody>${h.satir.map(([a, i, y, n]) => `<tr><td>${i ? `<a href="${link(BUL[i])}">${esc(a)}</a>` : esc(a)}</td><td>${esc(y) || "Bilinmiyor"}</td><td>${esc(n)}</td></tr>`).join("")}</tbody></table></section>`).join("")}</div>`;
}

const AYLAR = [
  ["Hammer", "Derin Kış", "Yılın en sert ayı. Yollar kapanır, hanlar haftalarca aynı konukları ağırlar.", "#b9cbe3"],
  ["Alturiak", "Kışın Pençesi", "Kar henüz çekilmemiştir. Kilerler sayılır, kurtlar köylere yaklaşır.", "#aebfe0"],
  ["Ches", "Günbatımlarının Pençesi", "Akşamlar uzar. İlkbahar ekinoksu bu aydadır ve ilk kervanlar hazırlanır.", "#c3d3cf"],
  ["Tarsakh", "Fırtınaların Pençesi", "Yağmur, sel ve çamur ayı. Büyü Vebası VH 1385'te bu ayın 29'unda patlamıştı.", "#b2d2b9"],
  ["Mirtul", "Eriyiş", "Tarlalar sürülür, dağ geçitleri açılır; maceracıların işi başlar.", "#a5d0a0"],
  ["Kythorn", "Çiçek Zamanı", "Yaz gündönümünün ayı. Limanlar en kalabalık günlerini yaşar.", "#c4d98f"],
  ["Flamerule", "Yaz Doruğu", "Sıcak ve uzun günler. Ağlayan Savaş'ın sonunda Myth Drannor bu ayda düştü.", "#ecd982"],
  ["Eleasis", "Yüksek Güneş", "Hasat başlar, ordular sefere en çok bu ayda çıkar.", "#f0c678"],
  ["Eleint", "Solgunluk", "Yaz söner. Sonbahar ekinoksu bu aydadır.", "#ecb17b"],
  ["Marpenoth", "Yaprak Dökümü", "Son kervanlar eve döner, ambarlar mühürlenir.", "#dfa08a"],
  ["Uktar", "Çürüyüş", "Toprak kararır, sis yerleşir. Ay sonunda ölüler anılır.", "#c8a4ae"],
  ["Nightal", "Çekiliş", "Yılın en kısa günü ve en uzun gecesi. Ateş başında hikâye anlatma mevsimi.", "#bdb3d6"]];
const BAYRAM = { 1: ["Kış Ortası", "Midwinter", "Lordların ittifaklarını yenilediği şölen. Halk arasında \"Ölü Kış Günü\" diye anılır; soğuğun yarısı geride kalmıştır."], 4: ["Yeşil Çayır", "Greengrass", "Baharın resmî başlangıcı. Ambarlarda saklanan çiçekler karın üzerine serpilir."], 7: ["Yaz Ortası", "Midsummer", "Müzik, aşk ve nişan gecesi. Kötü havaya denk gelmesi uğursuzluk sayılır."], 9: ["Yüksek Hasat", "Highharvestide", "Hasat bayramı. Kış gelmeden yola çıkacak olanlar ertesi sabah vedalaşır."], 11: ["Ay Şöleni", "Feast of the Moon", "Ataların ve ölülerin anıldığı gün. Mezarlar ziyaret edilir, eski öyküler anlatılır."] };
const KALKAN = ["Kalkan Buluşması", "Shieldmeet", "Dört yılda bir, Yaz Ortası'nın ertesi günü. Yöneticiler halkın karşısına çıkar; anlaşmalar yenilenir, turnuvalar düzenlenir."];
function harptos(t) {
  const y = t.getFullYear(), artik = y % 4 === 0 && (y % 100 || y % 400 === 0);
  let g = Math.round((Date.UTC(y, t.getMonth(), t.getDate()) - Date.UTC(y, 0, 1)) / 864e5) + 1;
  for (let a = 1; a <= 12; a++) {
    if (g <= 30) return { gun: g, ay: a, yazi: `${g} ${AYLAR[a - 1][0]}`, alt: AYLAR[a - 1][1] };
    g -= 30;
    if (BAYRAM[a]) { if (g === 1) return { bay: a, yazi: BAYRAM[a][0], alt: BAYRAM[a][1] }; g--; }
    if (a === 7 && artik) { if (g === 1) return { bay: "k", yazi: KALKAN[0], alt: KALKAN[1] }; g--; }
  }
}
function sayfaTakvim() {
  const b = harptos(new Date()), C = 300, pol = (r, d) => { const a = (d - 90) * Math.PI / 180; return [(C + r * Math.cos(a)).toFixed(1), (C + r * Math.sin(a)).toFixed(1)]; };
  let s = "";
  AYLAR.forEach((m, i) => {
    const d0 = i * 30, d1 = d0 + 30, p = pol(270, d0), q = pol(270, d1), u = pol(150, d1), v = pol(150, d0), o = pol(212, d0 + 15), don = d0 + 15 > 90 && d0 + 15 < 270 ? d0 + 195 : d0 + 15;
    s += `<path class="ay" tabindex="0" role="button" aria-label="${m[0]}, ${m[1]}" data-a="${i + 1}" fill="${m[3]}" d="M${p}A270 270 0 0 1 ${q}L${u}A150 150 0 0 0 ${v}Z"/><text class="ayad" transform="translate(${o}) rotate(${don})">${m[0]}</text>`;
  });
  Object.keys(BAYRAM).forEach(k => { const [x, y] = pol(270, k * 30); s += `<circle class="bay" tabindex="0" role="button" aria-label="${BAYRAM[k][0]}" data-b="${k}" cx="${x}" cy="${y}" r="11"/>`; });
  { const [x, y] = pol(270, 216); s += `<circle class="bay" tabindex="0" role="button" aria-label="${KALKAN[0]}" data-b="k" cx="${x}" cy="${y}" r="7"/>`; }
  const aci = b.ay ? (b.ay - 1) * 30 + b.gun - .5 : b.bay === "k" ? 216 : b.bay * 30, [ax, ay] = pol(146, aci), [bx, by] = pol(122, aci - 5), [cx, cy] = pol(122, aci + 5);
  s += `<path d="M${ax} ${ay}L${bx} ${by}L${cx} ${cy}Z" fill="var(--kok)"/><text class="orta" x="300" y="284" style="font:400 17px var(--a);fill:var(--soluk)">Bugün</text><text class="orta" x="300" y="322" style="font:500 ${b.yazi.length > 11 ? 26 : 36}px var(--d)">${b.yazi}</text>`;
  $("#app").innerHTML = `<section class="sbas"><div class="sar"><h1>Harptos takvimi</h1><p>Faerûn'un yılı: otuz günlük on iki ay ve ayların arasına giren beş bayram. Bir ayı ya da kırmızı bayram noktalarından birini seçin.</p></div></section>
  <div class="sar tak"><svg viewBox="10 10 580 580" role="group" aria-label="Yıl çemberi">${s}</svg><div><div id="tkb" aria-live="polite"></div>
  <div class="cev"><h3>Bir günü çevir</h3><label for="tg">Bizim takvimimizdeki tarih</label><br><input type="date" id="tg"><output id="tc" for="tg"></output><p style="color:var(--soluk);margin-top:8px;font-size:15px">Çeviri yılın kaçıncı günü olduğuna göredir. 1 Ocak, 1 Hammer sayılır.</p></div>
  <p style="margin-top:20px"><a href="#/kavramlar/harptos">Takvim maddesini oku</a></p></div></div>`;
  const goster = (a, k) => {
    const x = a ? [AYLAR[a - 1][0], AYLAR[a - 1][1], AYLAR[a - 1][2]] : k === "k" ? KALKAN : BAYRAM[k];
    const yer = a ? `Yılın ${a}. ayı, "${x[1]}"` : k === "k" ? `${x[1]}, Yaz Ortası'ndan sonra` : `${x[1]}, ${AYLAR[k - 1][0]} ile ${AYLAR[k][0]} arasında`;
    $("#tkb").innerHTML = `<h2>${x[0]}</h2><p class="alt_">${yer}</p><p class="met">${x[2]}</p>`;
    document.querySelectorAll(".tak .secili").forEach(e => e.classList.remove("secili"));
    document.querySelector(a ? `[data-a="${a}"]` : `[data-b="${k}"]`).classList.add("secili");
  };
  const tik = e => { const t = e.target.closest("[data-a],[data-b]"); if (t) goster(+t.dataset.a || 0, t.dataset.b); };
  const sv = $(".tak svg"); sv.onclick = tik; sv.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tik(e); } };
  goster(b.ay || 0, b.bay);
  const z = new Date(), tg = $("#tg"); tg.value = `${z.getFullYear()}-${String(z.getMonth() + 1).padStart(2, "0")}-${String(z.getDate()).padStart(2, "0")}`;
  const cev = () => { if (!tg.value) { $("#tc").textContent = "Bir tarih seçin"; return; } const [y, m, g] = tg.value.split("-").map(Number); const h = harptos(new Date(y, m - 1, g)); $("#tc").textContent = `${h.yazi} (${h.alt})`; };
  tg.oninput = cev; cev();
}
