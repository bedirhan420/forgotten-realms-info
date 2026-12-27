// Madde simgeleri: çerçevenin şekli bölümü, içindeki çizim maddenin türünü gösterir.
// Çizimler 24x24 alanda çizgiyle yapılmıştır ve bu siteye özgüdür; resmî amblemlerin kopyası değildir.
const CIZIM = {
  asa: ["Asa", "M7 21L15.5 8.5M17 3.5a3.2 3.2 0 1 0 .1 0M10 5l1 1M21 11l-1-1M12 2l.5 1.5"],
  kiliclar: ["Çapraz kılıçlar", "M4 3l13 14M20 3L7 17M14.5 19.5l5-5M9.5 19.5l-5-5M17.5 17.5l3 3M6.5 17.5l-3 3"],
  kilic: ["Kılıç", "M19.5 3.5L8.5 15M19.5 3.5l-1 4L10 16.5M19.5 3.5l-4 1L7 13.5M5 12l7 7M7.5 16.5L3.5 20.5"],
  hancer: ["Hançer", "M12 2l2.6 5v7H9.4V7zM6.5 14h11M12 14v6M10.5 21.5h3M12 6v5"],
  balta: ["Balta", "M12 2v20M12 5.5C9 5.5 7 4.5 5 2.5c-2 4-2 8 0 11.5 2-1.5 4-2.5 7-2.5 3 0 5 1 7 2.5 2-3.5 2-7.5 0-11.5-2 2-4 3-7 3"],
  cekic: ["Çekiç", "M4 3h16v7H4zM10.5 10h3v11.5h-3zM7 3v7M17 3v7"],
  gurz: ["Gürz", "M5 21l7.5-8.500M16 4.500a4.5 4.5 0 1 0 .1 0M16 1.500v3M20.5 9h2.500M9 9h2.500M19.2 5.800l1.8-1.800M12.8 5.800L11 4M19.2 12.200l1.8 1.8"],
  yay: ["Yay", "M7 2.5c11 2 11 17 0 19M7 2.5v19M2 12h20M18.5 8.5L22 12l-3.5 3.5M4 10l-2 2 2 2"],
  ucdis: ["Üç dişli mızrak", "M12 22V3M6 4v5c0 3 2.5 4 6 4s6-1 6-4V4M4.5 6L6 3.5 7.5 6M10.5 5L12 2.5 13.5 5M16.5 6L18 3.5 19.5 6"],
  kalkan: ["Kalkan", "M12 2.500c3 2 5.5 2.5 8 2.5 0 8-2 13-8 16.500C6 18 4 13 4 5c2.5 0 5-.5 8-2.500zM12 2.500v19M4.3 10.500h15.4"],
  lir: ["Lir", "M6 3c-2 3 2 6 1 10-.5 3 2 5 5 5s5.5-2 5-5c-1-4 3-7 1-10M6.5 6.500h11M10 6.500V17M12 6.500V18M14 6.500V17M12 18v3M9 21.500h6"],
  yaprak: ["Yaprak", "M4 20C4 10 9 4 20 4c0 11-5 16-13 15M4 20c3-6 7-9 11-11M9 14.500L8 10M12.5 11.500L17 13"],
  yumruk: ["Açık el", "M7 12V6.500a1.5 1.5 0 0 1 3 0V11M10 11V4a1.5 1.5 0 0 1 3 0v7M13 11V5a1.5 1.5 0 0 1 3 0v7M16 12V8a1.5 1.5 0 0 1 3 0v6c0 4.5-2.5 7.5-6.5 7.5-3.5 0-5-1.5-6.5-4.500l-2.5-4.500c-.6-1.5 1.2-2.5 2.2-1.200L7 13.5"],
  alev: ["Alev", "M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 1.5-4.5 2.5-6 .5 2 1.5 2.5 2 2.500C11 8 11 5 12 2zM12 20c-2 0-3-1.5-3-3s1.5-2.5 3-4.500c1.5 2 3 3 3 4.500s-1 3-3 3z"],
  goz: ["Göz", "M2 12c3-5 6.5-7 10-7s7 2 10 7c-3 5-6.5 7-10 7s-7-2-10-7zM12 8a4 4 0 1 0 .1 0M12 11.200a.8.8 0 1 0 .1 0"],
  carkli: ["Çark", "M12 8a4 4 0 1 0 .1 0M10.5 2.500h3l.5 3 2 .9 2.5-1.8 2.1 2.100L18.8 9.200l.9 2 3 .5v2.600l-3 .5-.9 2 1.8 2.5-2.1 2.1-2.5-1.8-2 .9-.5 2h-3l-.5-2-2-.9-2.5 1.8-2.1-2.1 1.8-2.5-.9-2-3-.5v-2.600l3-.5.9-2L3.4 6.700l2.1-2.100L8 6.400l2-.9z"],
  tac: ["Taç", "M3 7l4.5 5L12 4l4.5 8L21 7l-2 11H5zM5.5 21h13M12 14.500a.7.7 0 1 0 .1 0"],
  kisi: ["Kişi", "M12 3a4.2 4.2 0 1 0 .1 0M4 21c0-5 3.5-8 8-8s8 3 8 8z"],
  boynuz: ["Boynuzlar", "M8 10C4 10 2.5 6.5 4 2.5 5 6 7 6.5 9.5 7h5C17 6.5 19 6 20 2.500c1.5 4 0 7.5-4 7.500M8 9.500c-.5 6 1.5 9.5 4 12 2.5-2.5 4.5-6 4-12M9.8 13l1.4.8M14.2 13l-1.4.8"],
  ejderha: ["Ejderha", "M3 14c3-1 4-3 5-5 1-3 4-5 8-5l-1.5 2.500L21 8l1 3-4 1.5-4-.5c0 3 3 4 3 9H7c0-3-.5-5-4-7zM15.5 8.800a.5.5 0 1 0 .1 0M8 9L4.5 6.500M6.5 11.500L3 10.5"],
  pati: ["Pati", "M12 12c-3 0-5.5 3-5.5 5.500S8.5 21 12 20c3.5 1 5.5 0 5.5-2.500S15 12 12 12zM5 9.500a1.7 2.3 0 1 0 .1 0M9.3 4.500a1.7 2.5 0 1 0 .1 0M14.7 4.500a1.7 2.5 0 1 0 .1 0M19 9.500a1.7 2.3 0 1 0 .1 0"],
  orumcek: ["Örümcek", "M12 11a3.6 4.2 0 1 0 .1 0M12 7a2 2 0 1 0 .1 0M9 13L5 11 3 6M9 15H4l-2 3M9.5 18L6 19l-1 3M15 13l4-2 2-5M15 15h5l2 3M14.5 18l3.5 1 1 3M10.5 8L8 6.5 8 3M13.5 8L16 6.5 16 3"],
  yildiz: ["Yıldız", "M12 2l2.2 7.800L22 12l-7.8 2.200L12 22l-2.2-7.800L2 12l7.8-2.200zM5 5l2 2M19 5l-2 2M5 19l2-2M19 19l-2-2"],
  ay: ["Ay", "M15 3a9.5 9.5 0 1 0 6 13A8.5 8.5 0 0 1 15 3zM19 5v3M17.5 6.500h3"],
  gunes: ["Güneş", "M12 7a5 5 0 1 0 .1 0M12 1.500V4M12 20v2.500M1.5 12H4M20 12h2.500M4.6 4.600l1.8 1.800M17.6 17.600l1.8 1.800M4.6 19.400l1.8-1.800M17.6 6.400l1.8-1.8"],
  tutulma: ["Tutulma", "M12 3a9 9 0 1 0 .1 0M10 5.500a7 7 0 1 0 .1 0"],
  kurukafa: ["Kurukafa", "M12 2.500c-5 0-8.5 3.5-8.5 8 0 3 1.5 5 3.5 6v4h10v-4c2-1 3.5-3 3.5-6 0-4.5-3.5-8-8.5-8zM8.5 9.500a2 2 0 1 0 .1 0M15.5 9.500a2 2 0 1 0 .1 0M12 14.500v1.500M10.3 18v2.500M13.7 18v2.5"],
  terazi: ["Terazi", "M12 3v17M7 21h10M4 7l8-2 8 2M4 7l-2.5 7h5zM20 7l-2.5 7h5zM1.5 14a2.5 2 0 0 0 5 0M17.5 14a2.5 2 0 0 0 5 0"],
  maske: ["Maske", "M3 6c6 2 12 2 18 0 1 9-3 15-9 16C6 21 2 15 3 6zM6.5 11c1.5-1.2 3-1.2 4 .3-1.5 1-3 1-4-.3zM17.5 11c-1.5-1.2-3-1.2-4 .3 1.5 1 3 1 4-.3zM9.5 17c1.5 1 3.5 1 5 0"],
  dalga: ["Dalga", "M2 9c3-5 7-5 9-1s-1 5-2 3M11 8c3 5 7 5 11 1M2 14.500c3-2.5 5-2.5 7 0s4.5 2.5 6.5 0 4-2 6.5 0M2 19.500c3-2.5 5-2.5 7 0s4.5 2.5 6.5 0 4-2 6.5 0"],
  kar: ["Kar tanesi", "M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17M9.5 3.500L12 6l2.5-2.500M9.5 20.500L12 18l2.5 2.500M3 10.200l3.5-.8-1-3.500M21 13.800l-3.5.8 1 3.500M21 10.200l-3.5-.8 1-3.500M3 13.800l3.5.8-1 3.5"],
  simsek: ["Şimşek", "M14 2L5 13.500h6L9.5 22 19 10h-6z"],
  basak: ["Başak", "M12 22V8M12 8c-2-2-2-4 0-6 2 2 2 4 0 6zM12 13c-3 0-4.5-1.5-4.5-4.5 3 0 4.5 1.5 4.5 4.500zM12 13c3 0 4.5-1.5 4.5-4.5-3 0-4.5 1.5-4.5 4.500zM12 18c-3 0-4.5-1.5-4.5-4.5 3 0 4.5 1.5 4.5 4.500zM12 18c3 0 4.5-1.5 4.5-4.5-3 0-4.5 1.5-4.5 4.500z"],
  sikke: ["Sikke", "M12 3a9 9 0 1 0 .1 0M12 6a6 6 0 1 0 .1 0M12 9l1 2 2 1-2 1-1 2-1-2-2-1 2-1z"],
  kitap: ["Kitap", "M12 6c-2.5-2-6-2.5-10-2v14.500c4-.5 7.5 0 10 2 2.5-2 6-2.5 10-2V4c-4-.5-7.5 0-10 2zM12 6v14.500M5 8.500c1.5 0 3 .2 4 .8M5 12c1.5 0 3 .2 4 .8M19 8.500c-1.5 0-3 .2-4 .8M19 12c-1.5 0-3 .2-4 .8"],
  tomar: ["Tomar", "M6 3h13v14M6 3a2.5 2.5 0 0 0-2.5 2.500V7H6M6 3v15.500A2.5 2.5 0 0 0 8.5 21H19a2.5 2.5 0 0 0 2.5-2.500V17H11v1.500A2.5 2.5 0 0 1 8.5 21M9.5 7.500h6M9.5 11h6"],
  kalp: ["Kalp", "M12 21C5 16 2.5 12 2.5 8.500a4.8 4.8 0 0 1 9.5-1.7 4.8 4.8 0 0 1 9.5 1.700C21.5 12 19 16 12 21z"],
  damla: ["Damla", "M12 2.500c4 5 6.5 8.5 6.5 12a6.5 6.5 0 0 1-13 0c0-3.5 2.5-7 6.5-12zM9 15a3 3 0 0 0 3 3"],
  zincir: ["Zincir", "M9.5 14.500l5-5M8 11l-3.5 3.500a3.8 3.8 0 0 0 5.3 5.300L13 16.500M16 13l3.5-3.500a3.8 3.8 0 0 0-5.3-5.300L11 7.5"],
  agac: ["Ağaç", "M12 22v-8M8.5 22h7M12 2.500c-3 0-4.5 2-4.3 4C5 7 4 9 4.5 11c.6 2.3 2.8 3.2 5 3h5c2.2.2 4.4-.7 5-3 .5-2-.5-4-3.2-4.5.2-2-1.3-4-4.3-4zM12 17l3-3.500M12 15.500L9.5 13"],
  dag: ["Dağ", "M1.5 20L9 6l4 7 2.5-4 7 11zM6.5 11l2.3 1.500L11 10M12 18l2-3"],
  yanardag: ["Yanardağ", "M2 21L9 9h6l7 12zM9 9l2 3 1.5-1.500L15 9M12 6V2M8.5 6L6.5 3.500M15.5 6l2-2.5"],
  kum: ["Çöl", "M2 17c4-5 7-5 10-1 3-3 6-3 10 1M2 21c5-2 9-2 20 0M17 4a3 3 0 1 0 .1 0"],
  kent: ["Kent", "M3 21V11h4v10M7 21V6l3-3 3 3v15M13 21v-9h4v9M17 21V8l2-2.500L21 8v13M2 21h20M10 9v2M10 14v2"],
  ev: ["Ev", "M3 11.500L12 4l9 7.500M5.5 10v11h13V10M10 21v-6h4v6M16 6.500V3.500h2V8"],
  kale: ["Kale", "M4 21V8h2.500v2H9V8h2v2h2V8h2v2h2.500V8H20v13zM10 21v-4a2 2 0 0 1 4 0v4M12 8V2.500l4 1.5-4 1.500M7 13.500v2M17 13.500v2"],
  yikinti: ["Yıkıntı", "M3 21h18M5 21V8M9 21V6.500M4 8h6L8.5 5.5 6.5 6 5 4.500zM15 21v-8M19 21v-5M14 13l2-1.5 1.5 2.5 2.5 2M6.9 9v11M12 21l1-2"],
  magara: ["Mağara", "M2 21C2 9 6 3 12 3s10 6 10 18zM6 8l1.5 5L9 5M12 3l1 7 2-6M7 21l1.5-4L10 21M14 21l1.5-6 2 6"],
  ulke: ["Sancak", "M5 22V2.500M5 4c5-2 8 2 14 0v10c-6 2-9-2-14 0M12 7l1 2 2 .3-1.5 1.4"],
  anahtar: ["Anahtar", "M7.5 3.500a4.5 4.5 0 1 0 .1 0M10.7 11.200L20 20.500M17 17.500l2.5-2.500M14 14.500l2-2M7.5 6.800a1.2 1.2 0 1 0 .1 0"],
  ates: ["Kamp ateşi", "M12 3c.5 3 4.5 4.5 4.5 9a4.5 4.5 0 0 1-9 0c0-2.5 1.5-3.5 2-5 1 .5 1.5 1.5 1.5 2.500C12 7.5 12.5 5 12 3zM3.5 21.500l17-4M3.5 17.500l17 4"],
  kuyruklu: ["Kuyruklu yıldız", "M16 12.500a4.5 4.5 0 1 0 .1 0M12.5 13.500L2.5 3M15 12L9 3.500M11.5 17L3 11M19 5v2.500M17.8 6.300h2.5"],
  mucevher: ["Mücevher", "M7 3.500h10l5 6L12 21.5 2 9.500zM2 9.500h20M7 3.500l2 6 3 12 3-12 2-6M9 9.500l3-6 3 6"],
  kristal: ["Kristal", "M9 21L6.5 9 10 2.5 13.5 9 12 21zM10 2.500V21M12.8 15l3-6.500L19 13l-2 8h-5M6.9 11L3.5 14 5 21h4"],
  kanat: ["Kanat", "M3 4c3 0 13 0 18 8-3 0-4 0-5 .5 1 .5 2 1.5 2.5 3-2 0-3.5 0-4.5-.5.5 1 1 2 1 3.500C9 18 3 13 3 4zM6 7c2 4 5 7 8 8M9 6.500c3 1.5 5.5 3.5 7 6"],
  tuy: ["Tüy", "M3 21L16 8M6 18c-1-7 5-14 15-15 0 9-6 16-13 15zM9 15h5M12 12h5M12 12V7.5"],
  pence: ["Pençe izi", "M7 2.500C5 9 5 15 3 21.5 7 16 9 9 7 2.500zM13 2.500C11 9 11 15 9 21.500c4-5.5 6-12.5 4-19zM19 2.500C17 9 17 15 15 21.500c4-5.5 6-12.5 4-19z"],
  dis: ["Azı dişleri", "M3 9c0 7 4 12.5 9 12.5s9-5.5 9-12.5c-5 4-13 4-18 0zM6 10.8C4.5 8 4.5 5 6 2.5 8.5 5 9.5 8 9.5 12M18 10.8c1.5-2.8 1.5-5.8 0-8.3-2.5 2.5-3.5 5.5-3.5 9.5M9.5 17h5"],
  kulak: ["Sivri kulaklı yüz", "M7 9L1.5 6l4.5 8M17 9l5.5-3-4.5 8M7 9c0-3 2-5 5-5s5 2 5 5c0 6-1.5 9.5-5 12-3.5-2.5-5-6-5-12zM9 11.500l2 1M15 11.500l-2 1M10 17l2-1 2 1"],
  yilan: ["Yılan", "M20 21H8a4 4 0 0 1 0-8h7a3.5 3.5 0 0 0 0-7H9a3.5 2.5 0 1 1 0-4c4 0 5 1 5 4M7 4.200a.4.4 0 1 0 .1 0M4 5.500l-2 1M4 5.500L2.5 4"],
  dokunac: ["Dokunaçlı baş", "M6 11c-1-5 2-8.5 6-8.500s7 3.5 6 8.500c0 2-1 3-2 3.500M6 11c0 2 1 3 2 3.500M8 14.500c1 3-1 4-2 7M10.7 15c0 3 .3 4-1 7M13.3 15c0 3-.3 4 1 7M16 14.500c-1 3 1 4 2 7M8.5 9l2.5 1.500M15.5 9L13 10.5"],
  beyin: ["Beyin", "M12 4c-2-2-5-1-5.5 1C4 5 2.5 7.5 3.5 9.5 1.5 11 2 14.5 4 15.500c0 3 3 4.5 5 3.5 1 1.5 3 1 3-.5V4zM12 4c2-2 5-1 5.5 1C20 5 21.5 7.5 20.5 9.500c2 1.5 1.5 5-.5 6 0 3-3 4.5-5 3.5-1 1.5-3 1-3-.5M6.5 5C6.5 7 8 8 9 8M4 15.500c1-1.5 2.5-1.5 4-.5M17.5 5c0 2-1.5 3-2.5 3M20 15.500c-1-1.5-2.5-1.5-4-.5"],
  pelerin: ["Pelerin", "M12 3C8 3 7 5 7 8c-3 3-5 7-5 12 2-1.5 3-1.5 4.5 0 1.5-1.5 4-1.5 5.5 0 1.5-1.5 4-1.5 5.5 0 1.5-1.5 2.5-1.5 4.5 0 0-5-2-9-5-12 0-3-1-5-5-5zM10 8h.5M13.5 8h.5"],
  ucgen: ["Üçlü", "M12 2.500a3.5 3.5 0 1 0 .1 0M6 13.500a3.5 3.5 0 1 0 .1 0M18 13.500a3.5 3.5 0 1 0 .1 0M10.3 9L7.7 13.700M13.7 9l2.6 4.700M9.5 17h5"],
  dugum: ["Örgü", "M6 2v8M6 14v8M18 2v8M18 14v8M12 2v2M12 8v8M12 20v2M2 6h2M8 6h8M20 6h2M2 12h8M14 12h8M2 18h2M8 18h8M20 18h2"],
  kubbe: ["Kubbe", "M2 19a10 10 0 0 1 20 0zM12 9v10M7 19c0-5 2-9 5-10 3 1 5 5 5 10M12 6V3M10.8 4.500h2.400M4 14h16"],
  kure: ["Dünya", "M12 2.500a9.5 9.5 0 1 0 .1 0M2.5 12h19M12 2.500c-6 5-6 14 0 19 6-5 6-14 0-19"],
  harita: ["Harita", "M2.5 6L9 3.500l6 2.5 6.5-2.500V18L15 20.5 9 18l-6.5 2.500zM9 3.500V18M15 6v14.500M5 12l1.5-1.500M17 13l2-2M17 11l2 2"],
  halkalar: ["Halkalar", "M9 5.500a6.5 6.5 0 1 0 .1 0M15 5.500a6.5 6.5 0 1 0 .1 0"],
  sarmal: ["Sarmal", "M12 12c0-1.5 2.5-1.5 2.5.5S12 16 10 15s-2.5-4.5-.5-6.5 6-1.5 8 1.5.5 7.5-3 9.5-9 .5-11-3.500S3 6 7.5 3.5"],
  kumsaati: ["Kum saati", "M5 2.500h14M5 21.500h14M7 2.500c0 5 1.5 7 5 9.5 3.5-2.5 5-4.5 5-9.500M7 21.500c0-5 1.5-7 5-9.5 3.5 2.5 5 4.5 5 9.500M9.5 19.500L12 17l2.5 2.500M12 12v3"],
  takvim: ["Takvim", "M3 5h18v16H3zM3 9.500h18M8 2.500V7M16 2.500V7M7 13h2M11 13h2M15 13h2M7 17h2M11 17h2"],
  soz: ["Konuşma", "M3 4h18v12H11l-5 5v-5H3zM7 8.500h10M7 12h6"],
  duvar: ["Duvar", "M2.5 5h19v15h-19zM2.5 10h19M2.5 15h19M9 5v5M16 5v5M6 10v5M12.5 10v5M18.5 10v5M9 15v5M16 15v5"],
  gemi: ["Gemi", "M3 16h18l-3 5H6zM12 16V2.500M12 4c4 2 6 5 6.5 9H12M10 6c-3 2-4.5 4.5-5 7h5"],
  gecit: ["Geçit", "M4 21.500V11a8 8 0 0 1 16 0v10.500M8 21.500V11a4 4 0 0 1 8 0v10.500M2.5 21.500h19M12 13v2M12 18v1M4 11h4M16 11h4M12 3v4"],
  pusula: ["Pusula", "M12 2.500a9.5 9.5 0 1 0 .1 0M16 8l-2.5 5.500L8 16l2.5-5.500zM12 2.500V5M12 19v2.500M2.5 12H5M19 12h2.5"],
  d20: ["Yirmi yüzlü zar", "M12 1.800l9 5.100v10.200l-9 5.1-9-5.100V6.900zM12 7l5.5 9.500h-11zM12 1.800V7M21 6.900L12 7M3 6.900L12 7M21 6.900l-3.5 9.600M3 6.900l3.5 9.600M21 17.100l-3.5-.6M3 17.100l3.5-.6M12 22.200l5.5-5.700M12 22.200l-5.5-5.7"],
  zar: ["Zar", "M12 2.500l8.5 4.700v9.600L12 21.500l-8.5-4.700V7.200zM3.5 7.200L12 12l8.5-4.800M12 12v9.500M12 6.500v1M7 12v1.500M16 16l1-3"],
  cubuklar: ["Puanlar", "M3 21.500h18M5 21.500V13M8 21.500V8M11 21.500V15M14 21.500V4M17 21.500v-9M20 21.500V9"],
  hedef: ["Hedef", "M12 2.500a9.5 9.5 0 1 0 .1 0M12 6.500a5.5 5.5 0 1 0 .1 0M12 10.500a1.5 1.5 0 1 0 .1 0M12 1v4M12 19v4M1 12h4M19 12h4"],
  basamak: ["Basamaklar", "M2.5 21.500V17H8v-4.500h5.500V8H19V3.500h2.500v18zM5 11l6-7M11 4H7.500M11 4v3.5"],
  yuzuk: ["Yüzük", "M12 8.500a6.5 6.5 0 1 0 .1 0M12 11a4 4 0 1 0 .1 0M9 5l1.5-2.500h3L15 5l-3 3.500z"],
  yumurta: ["Yumurta", "M12 2.500c4 0 7 6 7 11a7 7.5 0 0 1-14 0c0-5 3-11 7-11zM5.5 12l3-2 2.5 3 3-3 2 2.5 2.5-1.5"],
  dev: ["Dev ayak izi", "M10 8.5c4-1 7 1 7 4.2 0 2.5-1.5 3.3-1.5 5.3S14 22 12 22s-3-1.5-3-4-2.2-3.5-2.2-6c0-2 1.2-3.1 3.2-3.5zM5.8 5.2a2 2.3 0 1 0 .1 0M10.3 2.5a1.4 1.7 0 1 0 .1 0M13.7 2.8a1.2 1.5 0 1 0 .1 0M16.6 4.2a1.1 1.3 0 1 0 .1 0M18.8 6.3a.9 1.1 0 1 0 .1 0"],
  solucan: ["Solucan", "M5 5.5a7 3 0 1 0 14 0 7 3 0 1 0-14 0M5 5.5c0 6 4 8.5 5.2 12.5.6 2 1.8 3.5 4.3 4M19 5.5c0 6.5-4.5 9-5 14M8.5 5.5l1 1 1-1 1.5 1 1.5-1 1 1 1-1M7.5 12.5L3 14M16.5 12.5L21 14"],
  kazma: ["Kazma", "M4 21.500L15.5 9M5 6c6-4 12-2.5 16 5M5 6l6 1.500M21 11l-3.5-1M12.5 6.500l5 4"],
};
CIZIM.kulce = ["Örs", "M3 7h18c-1 4-4 5-7 5v4h3v4H7v-4h3v-4C6 12 4 10 3 7z"];

const SINIF_CIZIM = { barbar: "balta", ozan: "lir", rahip: "gurz", druid: "yaprak", savasci: "kiliclar", kesis: "yumruk", paladin: "kalkan", korucu: "yay", duzenbaz: "hancer", sihirbaz: "alev", sozlesmeli: "goz", buyucu: "asa", mucit: "carkli" };
// Kimliğe özel seçimler
const OZEL = {};
const ata = s => s.trim().split("\n").forEach(r => { const [c, ids] = r.split(":"); ids.trim().split(/\s+/).forEach(i => { OZEL[i] = c.trim(); }); });
ata(`terazi: ao tyr amaunator kelemvor avantaj
yildiz: mystra secilmisler seven-sisters yetkinlik featler
asa: azuth buyu-yapma
ay: selune eilistraee dinlenme
tutulma: shar dark-moon
yumruk: bane
hancer: bhaal
kurukafa: myrkul drakolic lic olum fugue acererak ruhkapan
tomar: jergal oghma deneir nether-tomarlari kader-levhalari alaundo surum-farklari
maske: cyric orin mask vhaeraun ejderha-maskeleri dm
kalkan: torm helm yondalla zirh-sinifi kurtarma
zincir: ilmater loviatar
gunes: lathander
kiliclar: tempus kan-savasi silah-ustaligi
yaprak: silvanus mielikki emerald-enclave elfler yari-elfler
basak: chauntea
simsek: talos inisiyatif
dalga: umberlee aboleth sea-of-fallen-stars moonsea
kar: auril icewind-dale
pence: malar troller kancali-dehset tarrasque kertenkele-halki
sikke: tymora beshaba para
carkli: gond gnomlar lantan
kalp: sune can-puani
boynuz: asmodeus balor dokuz-cehennem tieflingler raphael zariel mephistopheles elturel-inisi
agac: corellon
orumcek: lolth drowlar drider yochlol lolthun-suskunlugu menzoberranzan
kulce: moradin
dis: gruumsh orklar yari-orklar obould-savasi orkkapisi
mucevher: garl svirfneblin astral-prizma
ejderha: tiamat bahamut ejderhalar metalikler ejderdoganlar cult-of-the-dragon ejderha-ofkesi ejderha-kralicesi ejderha-dev-savasi safak-cagi devil-dragon iymrith purple-dragons
alev: kossuth genasiler buyu-vebasi gumus-ates hasar-turleri
goz: savras gozcu xanathar durumlar
lir: milil harpers
damla: talona feryat-eden-olum
kisi: insanlar karakter-yaratma
cekic: cuceler aegis-fang gok-gurultusu
kazma: duergarlar kobold mirabar
ev: bucukluklar
kanat: aasimarlar
kilic: githyankiler saldiri
tuy: kenkular
pati: tabaxiler guenhwyvar guen-heykelcigi
kulak: goblinler
yumurta: yaratici-irklar
dag: spine
kum: anauroch
yanardag: hotenow
dev: devler firtina-kral
yay: taulmaril
ucdis: wave
gurz: lathanderin-kani
kilic: khazidhea hazirawn ay-kiliclari
tac: gortash boynuzlu-tac karsusun-taci cormyr-kurulus
kitap: cyrinishad candlekeep buyu-okullari
kristal: crenshinibon faerzress
dokunac: illitid mutlak-krizi cult-of-the-absolute
beyin: yasli-beyin
solucan: phaerimm
yilan: yuan-ti
pelerin: pelerinli
ucgen: sharn cok-siniflilik
dugum: dokuma
kubbe: mital mital-yukselisi son-mital
kure: toril ilk-yarilma ikinci-yarilma
harita: faerun
halkalar: duzlemler
sarmal: abis iblis-ofkesi
kumsaati: vadi-hesabi tur
takvim: harptos
soz: ortak-dil
duvar: inancsizlar-duvari siper
gemi: geri-cekilme evermeet
gecit: gecitler
pusula: maceracilar sinif-secimi yonelim
d20: dnd-nedir d20-testi
zar: zarlar
cubuklar: yetenekler
anahtar: beceriler
hedef: zorluk-derecesi konsantrasyon
mucevher: buyu-yuvalari
basamak: seviye
yuzuk: uyumlanma`);
// Kimliğe özel seçim yoksa gruba göre
const GRUP_CIZIM = {
  kent: "kent", kasaba: "ev", kale: "kale", harabe: "yikinti", yeralti: "magara", bolge: "ulke", doga: "agac",
  "Gizli örgütler": "anahtar", "Siyasi birlikler": "terazi", "Şövalye tarikatları": "kalkan", "Büyücü birlikleri": "asa", "Paralı askerler": "kiliclar", "Kötücül tarikatlar": "kurukafa", "Suç örgütleri": "hancer", "Maceracı toplulukları": "ates",
  "Savaşlar": "kiliclar", "Kozmik olaylar": "kuyruklu", "Kuruluşlar": "ulke",
  "Silahlar": "kilic", "Asalar": "asa", "Hükümdarlar": "tac"
};
const CERCEVE = {
  kisiler: ["daire", '<circle cx="24" cy="24" r="22"/>'], tanrilar: ["ışınlı daire", '<circle cx="24" cy="24" r="19.5"/><path d="M24 4.500V1M24 47v-3.500M4.5 24H1M47 24h-3.500M10.2 10.200L7.7 7.700M40.3 40.300l-2.5-2.500M10.2 37.800l-2.5 2.500M40.3 7.700l-2.5 2.5"/>'],
  irklar: ["yaprak", '<path d="M3 24C3 10 10 3 24 3h21v21c0 14-7 21-21 21H3z"/>'], siniflar: ["altıgen", '<path d="M24 1.500l19.5 11.250v22.500L24 46.5 4.5 35.250v-22.500z"/>'],
  yerler: ["kare", '<rect x="3.5" y="3.5" width="41" height="41" rx="2"/>'], orgutler: ["sancak", '<path d="M4.5 2.500h39v35L24 46.5 4.5 37.500z"/>'],
  olaylar: ["baklava", '<path d="M24 .8L47.2 24 24 47.2.8 24z"/>'], eserler: ["sekizgen", '<path d="M15 3h18l12 12v18L33 45H15L3 33V15z"/>'],
  yaratiklar: ["kalkan", '<path d="M24 2c7 3.5 13 4.5 20 4.500C44 26 39 38 24 46.5 9 38 4 26 4 6.5 11 6.5 17 5.5 24 2z"/>'], kavramlar: ["çift daire", '<circle cx="24" cy="24" r="22.5"/><circle cx="24" cy="24" r="19"/>'],
  kurallar: ["çentikli kare", '<path d="M9 3h30a6 6 0 0 0 6 6v30a6 6 0 0 0-6 6H9a6 6 0 0 0-6-6V9a6 6 0 0 0 6-6z"/>']
};
function cizimSec(m) {
  if (OZEL[m.id]) return OZEL[m.id];
  if (m._t === "siniflar") return SINIF_CIZIM[m.id];
  if (m._t === "kisiler") {
    const s = [...(m.alan["Sınıf"] || "").matchAll(SRE)][0];
    return s ? SINIF_CIZIM[SINIF[s[0].toLocaleLowerCase("tr")]] : GRUP_CIZIM[m.grup] || "kisi";
  }
  return (m.harita && GRUP_CIZIM[m.harita[2]]) || GRUP_CIZIM[m.grup] || "yildiz";
}
function simge(tur, c, buyuk, baslik) {
  // baklavanın içi dardır, simge küçültülür
  const k = tur === "olaylar" ? .98 : tur === "tanrilar" ? 1.12 : 1.2, o = 24 - 12 * k, y = tur === "yaratiklar" ? o - 1.5 : tur === "orgutler" ? o - 1.5 : o;
  return `<svg class="muhur${buyuk ? " buyuk" : ""}" style="--r:${BOLUM[tur].renk}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${baslik ? `<title>${esc(baslik)}</title>` : ""}<g class="cer" stroke-width="1.5">${CERCEVE[tur][1]}</g><path transform="translate(${o} ${y}) scale(${k})" stroke-width="${1.6 / k}" d="${CIZIM[c][1]}"/></svg>`;
}
function sayfaSimgeler() {
  const kul = {}; for (const t in BOLUM) D[t].forEach(m => { const c = cizimSec(m); ((kul[t] = kul[t] || {})[c] = kul[t][c] || []).push(m); });
  $("#app").innerHTML = `<section class="sbas"><div class="sar"><h1>Simgeler ne anlatıyor?</h1><p>Çerçevenin şekli ve rengi maddenin bölümünü, içindeki çizim türünü gösterir: kişilerde sınıfı, tanrılarda alanı, yerlerde yerin türünü. Hepsi bu site için çizildi; oyunun resmî amblemleri değildir.</p></div></section>
  <div class="sar">${Object.entries(BOLUM).map(([t, B]) => `<section class="simb"><h2>${B.ad}</h2><p>Çerçeve: ${CERCEVE[t][0]}</p><ul>${Object.entries(kul[t]).sort((a, b) => b[1].length - a[1].length).map(([c, l]) => `<li>${simge(t, c)}<div><b>${CIZIM[c][0]}</b><span>${l.slice(0, 3).map(m => `<a href="${link(m)}">${esc(m.ad)}</a>`).join(", ")}${l.length > 3 ? ` ve ${l.length - 3} madde daha` : ""}</span></div></li>`).join("")}</ul></section>`).join("")}</div>`;
}
