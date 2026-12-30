// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.67"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-DZLVdEj7.js",
  "assets/CjenovniciVP-De70BMKw.js",
  "assets/Devizno-CeKah4xJ.js",
  "assets/Dobavljac-DZZ2MQDu.js",
  "assets/EuPromet-Db8eJ8Ra.js",
  "assets/GkKontrole-Ondfp8UX.js",
  "assets/GkMasovno-DlsknSpa.js",
  "assets/GkPartneri-CiBSsd_V.js",
  "assets/IzgledIspisa-BAgAalco.js",
  "assets/Izgradnja-DNmjcyqI.js",
  "assets/IzvozPosebnihEvidencija-BJzy2HxP.js",
  "assets/KasaRacuni-Bj6aWHQu.js",
  "assets/KaseNalozi-DE_QTbiJ.js",
  "assets/Komision-B11wVL5m.js",
  "assets/Kompenzacije-DO_nLmlG.js",
  "assets/KontniPlanovi-DcKUoRo7.js",
  "assets/Korisnici-C1vqW2wp.js",
  "assets/KreditiLizing-Cfnv0__d.js",
  "assets/KupciVP-Clo-9R8g.js",
  "assets/LjudiMenadzer-BX-W51XF.js",
  "assets/Materijal-Dpt8Lrh-.js",
  "assets/Maticni-CVzZ2E7u.js",
  "assets/MenadzerRoba-DHU08rHW.js",
  "assets/MjestaTroska-BZucYwBk.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-C-s9hibI.js",
  "assets/NabavkaDobavljaci-CfemKQq-.js",
  "assets/Najam-C8R7sH-m.js",
  "assets/NalogGlavnom-CAVv72Sz.js",
  "assets/NaloziMenadzera-BJkgWHvA.js",
  "assets/NaloziPlacanja-Bh5_j0Cf.js",
  "assets/NarudzbeKupaca-BWiAyHr2.js",
  "assets/Nekretnine-BSAhY6aq.js",
  "assets/Neproknjizeni-BM8AwVHs.js",
  "assets/Normativi-7Jdlzlbs.js",
  "assets/OsDodaci-CstYWQBN.js",
  "assets/PaketKnjigovodje-CuSn87sA.js",
  "assets/Pokazatelji-BxC_mP7q.js",
  "assets/PorezOdbitakForma-DqLcbWGc.js",
  "assets/PorezOdbitakPregled-D6ocXWc_.js",
  "assets/Povrati-DC_gTI6Y.js",
  "assets/PreglediPoslovanja-CD7gq_4V.js",
  "assets/Prigovori-XotKTvWl.js",
  "assets/PrilagodiMeni-BKBmUUPS.js",
  "assets/Pristigli-B_zUV3MG.js",
  "assets/Proizvodnja-DV9HfxYb.js",
  "assets/Projekti-CIZppvJO.js",
  "assets/PutniNalozi-DWXq3mCP.js",
  "assets/RadniNalozi-DpFffh_G.js",
  "assets/RazmjenaFirmi-CUnfs8V6.js",
  "assets/RedoviTroska-Blh24ZAD.js",
  "assets/RobneSeme-CN7GJGsk.js",
  "assets/RobniIzvjestaji-BiHWeA2_.js",
  "assets/RobnoVeze-C92yRD7j.js",
  "assets/SerijeArtikla-NK0DaCsR.js",
  "assets/ServisPodesavanja-Bs45BJjv.js",
  "assets/Teren-Dg6OZi3B.js",
  "assets/TragIzmjena-BYoGRcEE.js",
  "assets/Ugovori-B5VkQOLB.js",
  "assets/UlazRobe-ctmgsou8.js",
  "assets/UvozNabavka-CyyxuGv-.js",
  "assets/UvozNaloga-DYEsXm8J.js",
  "assets/Vaga-C9Vz7vJQ.js",
  "assets/ZaPregled-B7nea9El.js",
  "assets/ZastitaPodataka-DeoMV3pm.js",
  "assets/ZatvaranjeKoraci-Cj8Mgd6e.js",
  "assets/ZatvaranjePerioda-BbRCkvpX.js",
  "assets/Zspnft-Ci22Ket1.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-CDcWsy1H.js",
  "assets/agencijaIzvoz-BfbaGISw.js",
  "assets/agencijausluge-CHRSpbNP.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-DpxNnmw2.js",
  "assets/brzoknjizenje-DaeiOLRa.js",
  "assets/cijene-B2YxPjRM.js",
  "assets/devizno-DW_Vi40O.js",
  "assets/dobavljackrug-BWGgQU_Q.js",
  "assets/dobavljacpaket-CjF7tEDW.js",
  "assets/dobavljacprijem-DDLnfWj_.js",
  "assets/dobavljacteren-Ggmzcb6W.js",
  "assets/en-B3jmgfcN.js",
  "assets/firmauzor-kLLFCR43.js",
  "assets/gkmasovno-BMDwVO0i.js",
  "assets/gkneproknjizeno-C7po9yxf.js",
  "assets/googleDrive-DvXe03Kv.js",
  "assets/index-BGIu1eWa.js",
  "assets/index-BNuKJoSi.js",
  "assets/index-C9mbuuT1.js",
  "assets/index-CXlUfq_k.css",
  "assets/index-CjTmsC9M.js",
  "assets/index-D9MtWfwy.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-Dcfr6wC4.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-Cc_Gw_22.js",
  "assets/izlaz-docx-DedwEUM4.js",
  "assets/izlaz-html-BZ3FJfki.js",
  "assets/izlaz-odt-3goOJDT5.js",
  "assets/izlaz-rtf-Ct6Nxi9F.js",
  "assets/izlaz-xls-DKlLui52.js",
  "assets/izlaz-xlsx-WeS5lOKD.js",
  "assets/izlaz-xml-B2urCBD0.js",
  "assets/izvozposebnih-D6Fl4YdN.js",
  "assets/jezik-Cma4fYBW.js",
  "assets/jszip.min-CVkVMumX.js",
  "assets/kasirikasa-xVK1f4tb.js",
  "assets/kljucevi-DDDH6xw7.js",
  "assets/knjpregled-znol6VfA.js",
  "assets/komision-D57r-BIc.js",
  "assets/kompenzacije-C2Y8arrd.js",
  "assets/konsolidacija-Bd6GbnE3.js",
  "assets/kontniplanverzije-DqHG5liN.js",
  "assets/korisnickipregledi-BWbCqhiA.js",
  "assets/kupcivpexcel-OG14TBxW.js",
  "assets/menadzeranaliza-CgMJXNYc.js",
  "assets/menadzerljudi-BzGlX-0R.js",
  "assets/menadzernabavka-B685ERRO.js",
  "assets/menadzertok-CcuhY8sH.js",
  "assets/menadzervp-DeK5VJpo.js",
  "assets/mjestatroskaizvj-DW173XYw.js",
  "assets/mobilijar-ekrani-CZ19y978.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mrezalista-CKAl8B1M.js",
  "assets/mtdokumenti-DEN2eFgn.js",
  "assets/najam-DvSXYHbt.js",
  "assets/naljepnice-jLVDC1D3.js",
  "assets/naloziMenadzera-CFBfOKvd.js",
  "assets/naloziplacanja-D57XCzR9.js",
  "assets/nekretnine-BL0qKjDU.js",
  "assets/nlbizvod-Bn_291GR.js",
  "assets/obrascidodatni-B4pDBB77.js",
  "assets/obrascivaluta-CuXYaMkN.js",
  "assets/os2714-BINJZnt1.js",
  "assets/paketknj-0MZf1xdW.js",
  "assets/pdf-radnik-5Iub7XIG.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-BaXWVU03.js",
  "assets/pdfmaterijalno-CWw1SQ5D.js",
  "assets/pdfnekretnine-DPrvnqbn.js",
  "assets/pdfservis-CqdueOiB.js",
  "assets/pdfzspnft-QLqLssXI.js",
  "assets/pokazatelji-HcyH-fz6.js",
  "assets/pristigli-CW8MLqWw.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/rezerve-Bvh0Hl7u.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robno2714-DVXDoWDx.js",
  "assets/ru-nnUfcObm.js",
  "assets/salterizvod-D5VgH56n.js",
  "assets/semerobnih-CJmSLxfd.js",
  "assets/servisnalozi-B0rEzukB.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-DowoN8RI.js",
  "assets/tr-CsNzR515.js",
  "assets/uvoznaloga-C2oejUmY.js",
  "assets/uvozps-CIcd43-2.js",
  "assets/vaga-CV2N3Sfc.js",
  "assets/valutaizvjestaji-BrGupx8d.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-CeCFRj3y.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-Bkd1qoK_.js",
  "assets/ziptok-BLPXS0bw.js",
  "assets/zspnft-bAT34WJ7.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-BGIu1eWa.js","assets/index-CXlUfq_k.css"]

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const kes = await caches.open(KES)
    // cache: 'reload' = mimo HTTP keša pregledača. GitHub Pages šalje max-age=600, pa je običan zahtjev dvije objave
    // u 10 minuta punio NOVI keš STARIM index.html-om (bijeli ekran ili zaglavljena stara verzija).
    const uzmi = f => kes.add(new Request(f, { cache: 'reload' }))
    // index.html i njegovi fajlovi MORAJU ući, i to iz OVE verzije — inače instalacija pada, a stara verzija radi dalje
    await Promise.all(OBAVEZNI.map(uzmi))
    const html = await (await kes.match('index.html')).text()
    for (const m of html.matchAll(/(?:src|href)=["']\.?\/?(assets\/[^"'?#]+)["']/g)) {
      if (!FAJLOVI.includes(m[1])) throw new Error('index.html nije iz verzije ' + VERZIJA + ' (' + m[1] + ')')
    }
    // Ostalo pojedinačno, da jedan promašaj ne obori cijelu instalaciju (fetch ispod ga dopuni kad zatreba).
    await Promise.all(FAJLOVI.filter(f => !OBAVEZNI.includes(f)).map(f => uzmi(f).catch(() => {})))
    await self.skipWaiting()
  })())
})

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    // Jedan prethodni keš ostaje: stranica koja je bila otvorena kad je stigla nova verzija i dalje lijeno učitava
    // SVOJE dijelove (PIN dijalog, cijene, renumeracija…), a server ih poslije objave više nema. Stariji se brišu.
    const brojke = k => k.slice('knjigovodstvo-'.length).split('.').map(Number)
    const novijiPrvo = (a, b) => { const x = brojke(a); const y = brojke(b); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (y[i] || 0) - (x[i] || 0); return 0 }
    const prethodni = (await caches.keys()).filter(k => k !== KES && k.startsWith('knjigovodstvo-')).sort(novijiPrvo)
    for (const k of await caches.keys()) if (k !== KES && k !== prethodni[0]) await caches.delete(k)
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', e => {
  const zahtjev = e.request
  if (zahtjev.method !== 'GET') return
  const adresa = new URL(zahtjev.url)
  if (adresa.origin !== self.location.origin) return   // MAPR i ostalo ide direktno

  e.respondWith((async () => {
    const kes = await caches.open(KES)

    // Aplikacija je jedna stranica: svaka navigacija vodi na index.html.
    if (zahtjev.mode === 'navigate') {
      return (await kes.match('index.html')) || (await fetch(zahtjev))
    }

    // tekući keš, pa prethodni (dijelovi stare stranice koja je još otvorena)
    const izKesa = (await kes.match(zahtjev, { ignoreSearch: true })) || (await caches.match(zahtjev, { ignoreSearch: true }))
    if (izKesa) return izKesa

    try {
      const odgovor = await fetch(zahtjev)
      if (odgovor.ok && odgovor.type === 'basic') kes.put(zahtjev, odgovor.clone())
      return odgovor
    } catch (greska) {
      const rezerva = await kes.match('index.html')
      if (rezerva && zahtjev.destination === 'document') return rezerva
      throw greska
    }
  })())
})
