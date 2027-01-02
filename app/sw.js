// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.70"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-CPwLEvuc.js",
  "assets/Atributi-DwX6WtOp.js",
  "assets/CjenovniciVP-Ds24etZ0.js",
  "assets/CjenovnikSlike-MnJ-qtHi.js",
  "assets/Devizno-Dyasw9Ql.js",
  "assets/Dobavljac-C1xHbknc.js",
  "assets/EuPromet-CO7QV-yI.js",
  "assets/GkKontrole-BoKjPuww.js",
  "assets/GkMasovno-BBCz13FW.js",
  "assets/GkPartneri-3cF0d60P.js",
  "assets/IzgledIspisa-DXMF92P6.js",
  "assets/Izgradnja-BxfRmMbN.js",
  "assets/IzvozPosebnihEvidencija-5_6w0kMY.js",
  "assets/KasaRacuni-2Lm2dQ2y.js",
  "assets/KaseNalozi-BUmLK6-g.js",
  "assets/Komision-gzjFayiV.js",
  "assets/Kompenzacije-Dsfjn16o.js",
  "assets/KontniPlanovi-0VphBT1t.js",
  "assets/Korisnici-DK_j-gzl.js",
  "assets/KreditiLizing-CsV8NPXk.js",
  "assets/KupciVP-r0kHIA5T.js",
  "assets/LjudiMenadzer-DxiyTYWL.js",
  "assets/Materijal-Bp5XcBoY.js",
  "assets/Maticni-CbjTEiLz.js",
  "assets/MenadzerRoba-CfK-eqUN.js",
  "assets/MjestaIsporuke-B4dGwklD.js",
  "assets/MjestaTroska-BKRJQ47x.js",
  "assets/MjestoForma-mRelWjFu.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-B34Yu0VH.js",
  "assets/NabavkaDobavljaci-CTB_ChB9.js",
  "assets/Najam-DqFq-zuv.js",
  "assets/NalogGlavnom-C45d8LEs.js",
  "assets/NaloziMenadzera-BU7B9ZzT.js",
  "assets/NaloziPlacanja-Cj2tQa8s.js",
  "assets/NarudzbeKupaca-BkjIfJ9S.js",
  "assets/Nekretnine-BRs8vSIC.js",
  "assets/Neproknjizeni-Drjrru2-.js",
  "assets/Normativi-CgKq-0St.js",
  "assets/OpstiSifarnici-Bb2UJkaW.js",
  "assets/OsDodaci-C9ny7YZB.js",
  "assets/PaketKnjigovodje-QNQpgsw6.js",
  "assets/PlanProdaje-D4FDOars.js",
  "assets/Pokazatelji-PvAWqMam.js",
  "assets/PonudaIzSifarnika-DOUmOkHY.js",
  "assets/PorezOdbitakForma-CPeYnOkx.js",
  "assets/PorezOdbitakPregled-D1AkHpcF.js",
  "assets/Povrati-BTwJOFQp.js",
  "assets/PreglediPoslovanja-BHljAI9r.js",
  "assets/Prigovori-DQXu_2P8.js",
  "assets/PrilagodiMeni-CsOGeXtQ.js",
  "assets/Pristigli-CSzijctu.js",
  "assets/Proizvodnja-CUP9EOsc.js",
  "assets/ProjMarze-DzhGhp42.js",
  "assets/Projekti-FOUlG1MS.js",
  "assets/ProzorArtikla-Bmxnbdhr.js",
  "assets/PutniNalozi-C6xU4vli.js",
  "assets/Putnici-Bg2QOOt6.js",
  "assets/RadniNalozi-3_XMtFB-.js",
  "assets/RazmjenaFirmi-BLf9PvPU.js",
  "assets/RedoviTroska-CWJJHUYh.js",
  "assets/RobneSeme-C4HUukdH.js",
  "assets/RobniIzvjestaji-CTaHp1aZ.js",
  "assets/RobnoVeze-BjNHdBP9.js",
  "assets/Rute-kq0t4Dmi.js",
  "assets/SerijeArtikla-BDEwvUK_.js",
  "assets/ServisPodesavanja-jjaxvL0x.js",
  "assets/Teren-M9jZwgDI.js",
  "assets/TragIzmjena-DlMXFJdk.js",
  "assets/Ugovori-C6FP8bQw.js",
  "assets/UlazRobe-Codk57iW.js",
  "assets/UvozNabavka-DWEvGmGT.js",
  "assets/UvozNaloga-BhbCD6lW.js",
  "assets/Vaga-x31cJnnS.js",
  "assets/ZaPregled-Czv5Vsv-.js",
  "assets/ZastitaPodataka-k-VW-9ri.js",
  "assets/ZatvaranjeKoraci-Do1rAdSy.js",
  "assets/ZatvaranjePerioda-Bok_CJzh.js",
  "assets/Zspnft-tR9RfBht.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-DfuwaIRE.js",
  "assets/agencijaIzvoz-HRltyIzq.js",
  "assets/agencijausluge-C6ymrZxs.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-DBy3zZJG.js",
  "assets/brzoknjizenje-CgC9kWK0.js",
  "assets/cijene--xkVSLjN.js",
  "assets/cijeneartikla-hIB1lU6t.js",
  "assets/cjenovnikdopune-CLYS2qaX.js",
  "assets/cjenovnikslike-WIdRAqqn.js",
  "assets/devizno-C-BXQ49F.js",
  "assets/dobavljackrug-D4dIrQ7V.js",
  "assets/dobavljacpaket-BbGCW3xX.js",
  "assets/dobavljacprijem-D4IiRDNI.js",
  "assets/dobavljacteren-D0OAQvnv.js",
  "assets/en-gtq6vJd5.js",
  "assets/firmauzor-b-uy_7gS.js",
  "assets/gkmasovno-CKfjElcT.js",
  "assets/gkneproknjizeno-Y9KLNqTi.js",
  "assets/googleDrive-FkbiIE5L.js",
  "assets/index-BNXZ3SeA.js",
  "assets/index-BnVT_Oyd.js",
  "assets/index-C7kQlCID.js",
  "assets/index-CXlUfq_k.css",
  "assets/index-Cy2M_BJs.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-LetD4xPW.js",
  "assets/index-M3aEgrPx.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-6Ajs3aTS.js",
  "assets/izlaz-docx-CBtBvYLR.js",
  "assets/izlaz-html-C3fRKv0k.js",
  "assets/izlaz-odt-CanUXNRx.js",
  "assets/izlaz-rtf-CRE9z0JX.js",
  "assets/izlaz-xls-DLO_InmJ.js",
  "assets/izlaz-xlsx-D30SNc9V.js",
  "assets/izlaz-xml-CrnQkfH9.js",
  "assets/izvozposebnih-Dx7thZUm.js",
  "assets/jediniceuvoz-BXpXvuDp.js",
  "assets/jezik-YAjrkia8.js",
  "assets/jszip.min-BhDzWNwV.js",
  "assets/kasirikasa-BSC1lO4b.js",
  "assets/kljucevi-CQReNF3W.js",
  "assets/knjpregled-Wsy00K9B.js",
  "assets/komision-BoP8x2CD.js",
  "assets/kompenzacije-N7CkxL4N.js",
  "assets/konsolidacija-BWHY_qwf.js",
  "assets/kontniplanverzije-DoIeL3CB.js",
  "assets/korisnickipregledi-9MwAheIG.js",
  "assets/kupcivpexcel-DEACIaMY.js",
  "assets/menadzeranaliza-B7_7kxl-.js",
  "assets/menadzerljudi-Jul5PEtG.js",
  "assets/menadzernabavka-DYwJr53R.js",
  "assets/menadzertok-CMazV_Sv.js",
  "assets/menadzervp-CWXFnw65.js",
  "assets/mjestatroskaizvj-CT6mwBiG.js",
  "assets/mjestauvoz-B9klSZ3a.js",
  "assets/mobilijar-ekrani-BWtNdRe_.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mrezalista-B5Rlwdff.js",
  "assets/mtdokumenti-CjtA-FDM.js",
  "assets/najam-BFlYvMXz.js",
  "assets/naljepnice-CvW4zNC2.js",
  "assets/naloziMenadzera-wdvc1zPM.js",
  "assets/naloziplacanja-Bnb08rs7.js",
  "assets/nekretnine-DGuSc_BN.js",
  "assets/nlbizvod-Bb-6Of6f.js",
  "assets/obrascidodatni-CSJQFTOw.js",
  "assets/obrascivaluta-CHYQVIk7.js",
  "assets/os2714-CUXP5bI-.js",
  "assets/paketknj-C-f69e7h.js",
  "assets/partnerizvoz-Urk3NB5f.js",
  "assets/partneruvoz-C2pBoEWO.js",
  "assets/pdf-radnik-5Iub7XIG.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-qNBriiJA.js",
  "assets/pdfmaterijalno-DKbxoJgh.js",
  "assets/pdfnekretnine-d4b8-WXD.js",
  "assets/pdfservis-XbUM44lm.js",
  "assets/pdfzspnft-Buf2oIN6.js",
  "assets/planposjeta-zokqqmLy.js",
  "assets/planprodaje-DsbGK-mE.js",
  "assets/pokazatelji-BM6G4Ndn.js",
  "assets/pristigli-CsutHWm-.js",
  "assets/rabatiuvoz-XH8g4Q0Q.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/rezerve-CV1R4yyh.js",
  "assets/robno2714-CPMULqBH.js",
  "assets/ru-BesJ-eza.js",
  "assets/salterizvod-_Ejd3ahJ.js",
  "assets/semerobnih-Dxg1RlkK.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-jNu9WJD_.js",
  "assets/tr-S8j3_U6U.js",
  "assets/uvoznaloga-C6lpbz48.js",
  "assets/uvozps-BxUVxJhk.js",
  "assets/valutaizvjestaji-DW7EwrCa.js",
  "assets/valuteoblici-Djr0S29l.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-DRnNXkco.js",
  "assets/web-Ds5ypsG8.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-DWxe8blm.js",
  "assets/ziptok-BLPXS0bw.js",
  "assets/zspnft-DZVCPF80.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-LetD4xPW.js","assets/index-CXlUfq_k.css"]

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
