// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.14"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-DSmdDNHI.js",
  "assets/CjenovniciVP-CwLf_STk.js",
  "assets/Devizno-C9JAej9P.js",
  "assets/EuPromet-D27-6V4U.js",
  "assets/GkKontrole-2W95Z32M.js",
  "assets/GkMasovno-C3HgPQHK.js",
  "assets/GkPartneri-CeVTuH7W.js",
  "assets/IzgledIspisa-CUkzbiY5.js",
  "assets/Izgradnja-L5GjQQM2.js",
  "assets/IzvozPosebnihEvidencija-BBkKdIAO.js",
  "assets/KasaRacuni-CXcn1G57.js",
  "assets/KaseNalozi-CSK1lOA_.js",
  "assets/Komision-PydRNPKE.js",
  "assets/Kompenzacije-DO9vpIJL.js",
  "assets/KontniPlanovi-CkzZKU56.js",
  "assets/Korisnici-CwiE6kh4.js",
  "assets/KreditiLizing-njQCe9gH.js",
  "assets/KupciVP-C54COots.js",
  "assets/LjudiMenadzer-BYt9eWE2.js",
  "assets/Materijal-D73suIdh.js",
  "assets/Maticni-DxQ5uzfr.js",
  "assets/MenadzerRoba-BBXvwgqB.js",
  "assets/MjestaTroska-sbSREgQE.js",
  "assets/Mobilijar-BTAH2d2d.js",
  "assets/Mobilijar-CsDxxaAU.css",
  "assets/NabavkaDobavljaci-CJWfx1dR.js",
  "assets/NalogGlavnom-Cly5G9qj.js",
  "assets/NaloziPlacanja-vx8oOcja.js",
  "assets/NarudzbeKupaca-BjjivjX1.js",
  "assets/Nekretnine-DFQ5GfeF.js",
  "assets/Normativi-DH3wFxPP.js",
  "assets/OsDodaci-BgFQB2vT.js",
  "assets/PinDijalog-CoY7F3B7.js",
  "assets/Pokazatelji-DckJGc-j.js",
  "assets/PorezOdbitakForma-vUxQVrQy.js",
  "assets/PorezOdbitakPregled-CqzqDJA3.js",
  "assets/Povrati-DHibAAZC.js",
  "assets/PreglediPoslovanja-XvqDcwhE.js",
  "assets/Prigovori-D4MDL8dU.js",
  "assets/PrilagodiMeni-De7KePKL.js",
  "assets/Pristigli-DsFKhf67.js",
  "assets/Proizvodnja-BKjYfEzA.js",
  "assets/Projekti-DQbUG5ts.js",
  "assets/PutniNalozi-BTz9jFPQ.js",
  "assets/RadniNalozi-DL0V7bm1.js",
  "assets/RazmjenaFirmi-Dc0GEDJv.js",
  "assets/RedoviTroska-ibt5OKGi.js",
  "assets/RobniIzvjestaji-C2pXQI5f.js",
  "assets/RobnoVeze-DWki4qkl.js",
  "assets/SerijeArtikla-CzNukyeJ.js",
  "assets/ServisPodesavanja-fgUTLyLi.js",
  "assets/Teren-CF6y-p8N.js",
  "assets/TragIzmjena-CgXWWxfn.js",
  "assets/Ugovori-DUzulvm8.js",
  "assets/UlazRobe-DD_BsC4r.js",
  "assets/UvozNabavka-BRisnGMX.js",
  "assets/UvozNaloga-DUkzzVyG.js",
  "assets/Vaga-D8-Sa4q1.js",
  "assets/ZaPregled-BRCtDw5R.js",
  "assets/ZastitaPodataka-BOPdb_y7.js",
  "assets/ZatvaranjePerioda-CP8fDREk.js",
  "assets/Zspnft-CRRuzz47.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-CGQFgswc.js",
  "assets/agencijaIzvoz-BFX8kIFB.js",
  "assets/agencijausluge-1EBxLUig.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-jnRTXSLU.js",
  "assets/brzoknjizenje-DJ5T77L5.js",
  "assets/cijene-6IV_ye0H.js",
  "assets/devizno-Co6QFTT8.js",
  "assets/en-DUbc9c9o.js",
  "assets/firmauzor-Ct_RFIyo.js",
  "assets/gkmasovno-IzeoxMeo.js",
  "assets/index-5j_2AKgL.js",
  "assets/index-BT1lQUgV.css",
  "assets/index-D9g-J44n.js",
  "assets/index-DNlpSTGD.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-DplzNMAy.js",
  "assets/index-TxsraLJc.js",
  "assets/index-UHPZAB_h.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-DlTStSJ7.js",
  "assets/izvozposebnih-MkY1gyxH.js",
  "assets/jezik-CTT5pp0m.js",
  "assets/kasenalozi-oIqE9kcg.js",
  "assets/kljucevi-BayQtwav.js",
  "assets/knjpregled-BBQv7BeR.js",
  "assets/komision-Dg-wXUMF.js",
  "assets/kompenzacije-BongcYCo.js",
  "assets/konsolidacija-C2o2ZYEr.js",
  "assets/kontniplanverzije-DHUGEdGd.js",
  "assets/korisnickipregledi-tQm0eRjq.js",
  "assets/kupcivpexcel-CdkKU8dv.js",
  "assets/menadzeranaliza-B6kf4XzD.js",
  "assets/menadzerljudi-CGusnQO2.js",
  "assets/menadzernabavka-CvymJLPq.js",
  "assets/menadzerroba-B4iV2cG3.js",
  "assets/menadzertok-DHf7mqUR.js",
  "assets/menadzervp-D_WYYTpM.js",
  "assets/mjestatroskaizvj-Ty1m4v8m.js",
  "assets/mobilijar-ekrani-DnMH9Rxd.js",
  "assets/mobilijar-klijent-pSVfgLbI.js",
  "assets/mtdokumenti-Dm4EBEXq.js",
  "assets/nabavka2714-zdMncHlL.js",
  "assets/naljepnice-D9O-Tltz.js",
  "assets/naloziplacanja-BH1qdMDP.js",
  "assets/nekretnine-OIUD1IJc.js",
  "assets/nlbizvod-CkWnhbFZ.js",
  "assets/normativi-DhUB3dGL.js",
  "assets/obavezaracuna-xV7oBp-C.js",
  "assets/os2714-BAyZzRdB.js",
  "assets/pdf-radnik-BtRoVg8m.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-BKr1E1_e.js",
  "assets/pdfmaterijalno-BRuUXM8Q.js",
  "assets/pdfnekretnine-tvzSxPCu.js",
  "assets/pdfservis-Bu4astdl.js",
  "assets/pdfzspnft-DYfielmu.js",
  "assets/pokazatelji-CZITcJ6N.js",
  "assets/povrati-DCKEQF-P.js",
  "assets/pristigli-Ukourmxg.js",
  "assets/proizvodnja-CskFf1gv.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-ZfjVYuYW.js",
  "assets/robnicijene-Dj3uFX3R.js",
  "assets/robniizvj-C3bSyb1g.js",
  "assets/robno2714-B4w0utE5.js",
  "assets/ru-CfC0yRc9.js",
  "assets/salterizvod-BGmreWNY.js",
  "assets/servisnalozi-I7BsqGw8.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-U7uWFVC_.js",
  "assets/tr-CgWmQiNS.js",
  "assets/ulazrobe-B8aClnbI.js",
  "assets/uvoznakalk--DPrW33Z.js",
  "assets/uvoznaloga-B3HIZPDb.js",
  "assets/vaga-DUwfem4P.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-B_Z0vnah.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-BXGdNtxo.js",
  "assets/zspnft-2ngyPQvU.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-TxsraLJc.js","assets/index-BT1lQUgV.css"]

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
