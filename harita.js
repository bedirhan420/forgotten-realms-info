// Faerûn'un şematik çizimi. Kıyılar elle konmuş kaba noktalardan, tekrarlanabilir bir gürültüyle pürüzlendirilir.
// Koordinatlar yaklaşık yön ve uzaklıkları gösterir; ölçekli bir harita değildir.
const HRT = (() => {
  const KARA = [[230, -200], [218, 40], [222, 95], [208, 140], [214, 196], [219, 226], [226, 268], [234, 300], [243, 330], [252, 356], [262, 380], [276, 412], [283, 446], [285, 476], [270, 494], [254, 502], [270, 514], [286, 534], [288, 562], [283, 588], [270, 616], [258, 648], [268, 676], [272, 716], [284, 752], [300, 786], [326, 806], [352, 808], [400, 813], [444, 824], [472, 838], [448, 854], [402, 866], [356, 888], [326, 900], [284, 902], [250, 928], [248, 968], [292, 996], [356, 990], [412, 964], [468, 948], [520, 950], [578, 958], [640, 966], [716, 944], [800, 956], [900, 934], [1000, 946], [1100, 924], [1500, 940], [1500, -200]];
  const ICDENIZ = [[528, 470], [546, 455], [578, 460], [606, 464], [640, 478], [668, 476], [692, 462], [710, 436], [742, 420], [780, 414], [815, 405], [850, 409], [884, 418], [916, 424], [905, 438], [870, 450], [838, 462], [826, 476], [848, 494], [890, 500], [942, 506], [976, 520], [986, 556], [962, 598], [936, 600], [906, 574], [870, 582], [838, 592], [800, 602], [770, 592], [742, 612], [722, 640], [692, 652], [664, 662], [682, 632], [712, 610], [728, 588], [714, 560], [690, 547], [650, 542], [612, 530], [572, 508], [540, 489]];
  const SULAR = [[[666, 296], [688, 284], [716, 279], [748, 282], [778, 290], [786, 300], [762, 308], [728, 306], [694, 308]], [[974, 338], [988, 344], [990, 392], [978, 410], [970, 384]], [[452, 772], [486, 764], [508, 778], [492, 796], [458, 794]]];
  const ADALAR = [[[4, 300], [38, 290], [58, 318], [50, 356], [22, 372], [0, 344]], [[92, 436], [118, 428], [132, 446], [112, 460], [94, 454]], [[128, 462], [158, 456], [172, 478], [150, 494], [130, 484]], [[84, 476], [106, 472], [114, 492], [94, 502]], [[138, 414], [156, 410], [160, 424], [144, 430]], [[90, 724], [116, 718], [128, 744], [106, 764], [88, 750]], [[96, 236], [122, 232], [126, 252], [104, 260]], [[166, 370], [182, 368], [182, 382], [168, 384]], [[180, 900], [204, 896], [206, 922], [184, 928]], [[194, 612], [204, 608], [208, 618], [198, 622]], [[212, 628], [222, 626], [222, 636], [213, 638]], [[196, 638], [205, 636], [206, 645], [198, 648]], [[772, 470], [790, 464], [798, 478], [782, 488]], [[742, 492], [754, 490], [754, 502], [744, 504]], [[748, 540], [764, 536], [768, 550], [752, 554]], [[812, 540], [824, 538], [826, 550], [814, 552]]];
  const ORMAN = [[372, 312, 46, 38], [706, 378, 56, 42], [276, 256, 20, 12], [580, 430, 26, 9], [316, 655, 36, 15], [300, 950, 48, 30], [318, 372, 20, 9], [888, 480, 24, 9], [968, 420, 22, 14], [700, 690, 48, 15], [884, 350, 26, 11], [420, 520, 30, 12], [380, 178, 22, 7]];
  const DAG = [[[226, 184], [290, 172], [360, 180], [442, 164]], [[408, 232], [452, 208]], [[436, 300], [456, 342]], [[262, 290], [268, 314]], [[506, 432], [520, 396], [548, 372]], [[608, 372], [616, 440]], [[300, 552], [352, 562]], [[372, 584], [410, 602]], [[452, 566], [488, 592]], [[640, 256], [700, 234]], [[800, 312], [792, 374]], [[812, 222], [870, 232]], [[1062, 372], [1074, 520]], [[1022, 448], [1042, 462]], [[520, 878], [540, 932]], [[622, 874], [628, 934]], [[636, 584], [672, 602]], [[350, 742], [408, 738]], [[900, 660], [930, 652]], [[1040, 220], [1140, 240]], [[1090, 690], [1180, 760]]];
  const IRMAK = [[[404, 206], [340, 214], [280, 214], [222, 226]], [[322, 226], [296, 278], [264, 324], [250, 354]], [[438, 214], [396, 226], [352, 230], [322, 242]], [[404, 288], [346, 342], [270, 358]], [[446, 452], [382, 440], [350, 450], [304, 471], [286, 476]], [[640, 316], [668, 298]], [[744, 306], [748, 360], [744, 418]], [[630, 342], [652, 396], [700, 446]], [[1030, 740], [1000, 660], [968, 600]], [[990, 410], [984, 460], [960, 504]]];
  const COL = [[[486, 150], [560, 136], [612, 176], [606, 262], [570, 332], [516, 334], [478, 290], [468, 214]], [[364, 756], [420, 752], [430, 790], [376, 798]], [[1080, 640], [1180, 640], [1190, 740], [1096, 726]]];
  const BUZ = [[[496, 74], [600, 60], [620, 116], [560, 138], [498, 134]], [[776, 30], [930, 10], [962, 110], [890, 176], [812, 160], [772, 100]], [[230, -60], [420, -60], [400, 60], [300, 84], [228, 60]]];
  const BOLGE = [[320, 280, "Kuzey"], [400, 480, "Batı Toprakları"], [540, 205, "Anauroch"], [645, 425, "Vadiler"], [800, 340, "Vast"], [900, 262, "Narfell"], [700, 790, "Shaar"], [860, 860, "Güney Ülkeleri"], [1130, 440, "Sonsuz Bozkır"]];
  const DENIZ = [[120, 560, "İzsiz Deniz"], [232, 430, "Kılıç Denizi", 15], [240, 850, "Parlak Deniz", 15], [740, 524, "Düşen Yıldızlar Denizi", 15]];

  function rast(t) { return () => { t |= 0; t = t + 0x6D2B79F5 | 0; let r = Math.imul(t ^ t >>> 15, 1 | t); r = r + Math.imul(r ^ r >>> 7, 61 | r) ^ r; return ((r ^ r >>> 14) >>> 0) / 4294967296; }; }
  function kiyi(nok, tohum, guc = .16) {
    const r = rast(tohum); let a = nok;
    for (let k = 0; k < 3; k++) {
      const b = [];
      a.forEach((p, i) => {
        const q = a[(i + 1) % a.length], dx = q[0] - p[0], dy = q[1] - p[1], u = Math.hypot(dx, dy);
        b.push(p); if (u < 5) return;
        const s = (r() - .5) * 2 * guc * Math.min(u, 60);
        b.push([(p[0] + q[0]) / 2 - dy / u * s, (p[1] + q[1]) / 2 + dx / u * s]);
      });
      a = b;
    }
    return "M" + a.map(p => p[0].toFixed(1) + " " + p[1].toFixed(1)).join("L") + "Z";
  }
  const yumusak = p => { let d = `M${p[0]}`; for (let i = 1; i < p.length - 1; i++) d += `Q${p[i]} ${(p[i][0] + p[i + 1][0]) / 2} ${(p[i][1] + p[i + 1][1]) / 2}`; return d + `L${p[p.length - 1]}`; };
  // kapak: başlığın arkasına düşen adaları çizme
  function zemin(kapak) {
    const r = rast(7), kara = kiyi(KARA, 11), ic = kiyi(ICDENIZ, 5), ada = ADALAR.map((a, i) => kiyi(a, 40 + i, .2)).filter((a, i) => !kapak || ![0, 5, 6].includes(i));
    let h = [16, 9, 4].map(w => `<path class="golge" stroke-width="${w * 2}" d="${kara}${ada.join("")}"/>`).join("");
    h += `<path class="kara" d="${kara}"/>`;
    h += BUZ.map((a, i) => `<path class="buz" d="${kiyi(a, 80 + i)}"/>`).join("") + COL.map((a, i) => `<path class="col" d="${kiyi(a, 90 + i)}"/>`).join("");
    h += IRMAK.map(a => `<path class="irmak" d="${yumusak(a)}"/>`).join("");
    h += `<path class="su" d="${ic}"/>` + SULAR.map((a, i) => `<path class="su" d="${kiyi(a, 60 + i)}"/>`).join("");
    h += ada.map(a => `<path class="kara" d="${a}"/>`).join("");
    let o = "";
    ORMAN.forEach(([x, y, rx, ry]) => { const n = Math.round(rx * ry / 15); for (let i = 0; i < n; i++) { const a = r() * 6.283, d = Math.sqrt(r()), s = 3.2 + r() * 2.2, X = x + Math.cos(a) * d * rx, Y = y + Math.sin(a) * d * ry; o += `M${(X - s).toFixed(1)} ${Y.toFixed(1)}a${s.toFixed(1)} ${s.toFixed(1)} 0 1 0 ${(2 * s).toFixed(1)} 0a${s.toFixed(1)} ${s.toFixed(1)} 0 1 0 ${(-2 * s).toFixed(1)} 0`; } });
    h += `<path class="orman" d="${o}"/>`;
    let d = "";
    DAG.forEach(p => p.slice(1).forEach((q, i) => { const a = p[i], n = Math.max(2, Math.round(Math.hypot(q[0] - a[0], q[1] - a[1]) / 9)); for (let j = 0; j < n; j++) { const t = j / n, X = a[0] + (q[0] - a[0]) * t + (r() - .5) * 6, Y = a[1] + (q[1] - a[1]) * t + (r() - .5) * 6, s = 5 + r() * 4; d += `M${(X - s).toFixed(1)} ${(Y + s * .7).toFixed(1)}L${X.toFixed(1)} ${(Y - s).toFixed(1)}L${(X + s).toFixed(1)} ${(Y + s * .7).toFixed(1)}M${X.toFixed(1)} ${(Y - s).toFixed(1)}l${(s * .15).toFixed(1)} ${(s * .8).toFixed(1)}`; } }));
    h += `<path class="dag" d="${d}"/>`;
    return h;
  }
  const onbellek = {};
  const cizim = (kapak = false) => onbellek[kapak] || (onbellek[kapak] = zemin(kapak));
  const adlar = k => DENIZ.map(([x, y, t, s]) => `<g class="sabit" transform="translate(${x} ${y})"><text class="denizad" ${s ? `style="font-size:${s}px"` : ""}>${t}</text></g>`).join("") + (k ? BOLGE.map(([x, y, t]) => `<g class="sabit" transform="translate(${x} ${y})"><text class="bolge">${t}</text></g>`).join("") : "");
  const im = { kent: '<circle class="im" r="5"/>', kasaba: '<circle class="im" r="3.6"/>', kale: '<path class="im" d="M-5 5V-4h3v2h4v-2h3v9z"/>', harabe: '<circle class="im" r="4"/>', yeralti: '<path class="im" d="M0-6L6 0 0 6-6 0z"/>', doga: '<path class="im" d="M0-6L5 4H-5z"/>', bolge: '<rect class="im" x="-4" y="-4" width="8" height="8"/>' };
  // öncelik: hangi ad önce yazılır
  const ONCE = ["waterdeep", "baldurs-gate", "neverwinter", "cormyr", "icewind-dale", "thay", "calimport", "myth-drannor", "menzoberranzan", "candlekeep", "silverymoon", "evermeet", "chult", "rashemen", "athkatla", "luskan", "mulhorand", "halruaa", "shadowdale", "zhentil-keep", "moonshaes", "mithral-hall", "tymanther", "calimshan", "sembia"];
  const sira = y => { const i = ONCE.indexOf(y.id); return i < 0 ? 100 : i; };
  function yer(y, etiket = true) {
    const [x, Y, t] = y.harita;
    return `<g class="yer sabit ${t === "bolge" ? "bolge_" : t}" data-id="${y.id}" transform="translate(${x} ${Y})" tabindex="0" role="link" aria-label="${y.ad}"><circle class="hale" r="13"/>${im[t]}${etiket ? `<text x="9" y="4.5">${y.ad}</text>` : ""}</g>`;
  }
  // Çakışan adları gizle; k = ekran pikseli / harita birimi
  function yerlestir(svg, yerler, k) {
    svg.querySelectorAll(".sabit").forEach(g => { const m = g.getAttribute("transform").match(/translate\(([^)]+)\)/)[1]; g.setAttribute("transform", `translate(${m}) scale(${1 / k})`); });
    const dolu = [];
    yerler.slice().sort((a, b) => sira(a) - sira(b)).forEach(y => {
      const g = svg.querySelector(`.yer[data-id="${y.id}"]`), tx = g && g.querySelector("text"); if (!tx || g.style.display === "none") return;
      const X = y.harita[0] * k, Y = y.harita[1] * k, en = y.ad.length * 7.6 + 6;
      const uy = [[9, "start"], [-9, "end"]].map(([d, a]) => ({ d, a, k: a === "start" ? [X - 6, Y - 8, X + 9 + en, Y + 9] : [X - 9 - en, Y - 8, X + 6, Y + 9] }))
        .find(u => !dolu.some(b => u.k[0] < b[2] && u.k[2] > b[0] && u.k[1] < b[3] && u.k[3] > b[1]));
      if (uy) { tx.setAttribute("x", uy.d); tx.setAttribute("text-anchor", uy.a); tx.style.display = ""; dolu.push(uy.k); }
      else { tx.setAttribute("x", 9); tx.setAttribute("text-anchor", "start"); tx.style.display = "none"; dolu.push([X - 5, Y - 5, X + 5, Y + 5]); }
    });
    svg.querySelectorAll(".sabit:not(.yer)").forEach(g => {
      const [x, y] = g.getAttribute("transform").match(/-?[\d.]+/g).map(Number), w = g.textContent.length * 4.2, u = [x * k - w, y * k - 14, x * k + w, y * k + 5];
      g.style.display = dolu.some(b => u[0] < b[2] && u[2] > b[0] && u[1] < b[3] && u[3] > b[1]) ? "none" : "";
    });
  }
  return { cizim, adlar, yer, yerlestir };
})();
