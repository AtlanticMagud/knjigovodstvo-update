// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.15"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-t-Gjra9u.js",
  "assets/CjenovniciVP-UEt9ZxYI.js",
  "assets/Devizno-DxgjTDNH.js",
  "assets/EuPromet-N9GqqeFR.js",
  "assets/GkKontrole-CpDfBRPl.js",
  "assets/GkMasovno-BYu9QdBz.js",
  "assets/GkPartneri-ClgGAE-W.js",
  "assets/IzgledIspisa-B_gHOgaD.js",
  "assets/Izgradnja-CaxXXyNv.js",
  "assets/IzvozPosebnihEvidencija-Cp30KvqB.js",
  "assets/KasaRacuni-CPdCHEfm.js",
  "assets/KaseNalozi-BocNkT5q.js",
  "assets/Komision-OL6GosPw.js",
  "assets/Kompenzacije-anAVwY_C.js",
  "assets/KontniPlanovi-Dwl4u78r.js",
  "assets/Korisnici-BFwtGUGa.js",
  "assets/KreditiLizing-BetZf_lX.js",
  "assets/KupciVP-CBXlu9ux.js",
  "assets/LjudiMenadzer-CHY9J_Gn.js",
  "assets/Materijal-DRmYuxMl.js",
  "assets/Maticni-s4XnWOX_.js",
  "assets/MenadzerRoba-GDVI1FTX.js",
  "assets/MjestaTroska-9e7Vn_WA.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-Sdxel-Y7.js",
  "assets/NabavkaDobavljaci-BF45Yqls.js",
  "assets/NalogGlavnom-8PTWmwjc.js",
  "assets/NaloziPlacanja-OSWi2bCn.js",
  "assets/NarudzbeKupaca-D7_lxV3p.js",
  "assets/Nekretnine-Oq_uNyCX.js",
  "assets/Normativi-BEOJG6YF.js",
  "assets/OsDodaci-Nu6q8nwa.js",
  "assets/PinDijalog-8_hESKVS.js",
  "assets/Pokazatelji-DRKRD1cm.js",
  "assets/PorezOdbitakForma-DqANuwQW.js",
  "assets/PorezOdbitakPregled-ked_19Dg.js",
  "assets/Povrati-DTf8-UgZ.js",
  "assets/PreglediPoslovanja-C-_SlPpv.js",
  "assets/Prigovori-CEsGauRq.js",
  "assets/PrilagodiMeni-CalDxxsL.js",
  "assets/Pristigli-Bgawc214.js",
  "assets/Proizvodnja-BZU4wH2p.js",
  "assets/Projekti-T-kC8oyO.js",
  "assets/PutniNalozi-BBlAlgYt.js",
  "assets/RadniNalozi-CU3-NHr5.js",
  "assets/RazmjenaFirmi-DdGJ1vG-.js",
  "assets/RedoviTroska-CxOBM4Gs.js",
  "assets/RobniIzvjestaji-CEFvhNyP.js",
  "assets/RobnoVeze-B2GKUMVz.js",
  "assets/SerijeArtikla-Z6JtnzSb.js",
  "assets/ServisPodesavanja-DPv-Rj0w.js",
  "assets/Teren-0XdNm7Ft.js",
  "assets/TragIzmjena-CxAimkV8.js",
  "assets/Ugovori-CPHq2Mc2.js",
  "assets/UlazRobe-PiTpUy97.js",
  "assets/UvozNabavka-B6mo584_.js",
  "assets/UvozNaloga-DDlScUhp.js",
  "assets/Vaga-BA3Vio8p.js",
  "assets/ZaPregled-DbuKRYHc.js",
  "assets/ZastitaPodataka-DL5AGTqt.js",
  "assets/ZatvaranjePerioda-BOY-NzHZ.js",
  "assets/Zspnft-BJQDxnHV.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-0ARNMnxX.js",
  "assets/agencijaIzvoz-DKh8n1gH.js",
  "assets/agencijausluge-C1PEKdvb.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-DNk35DF5.js",
  "assets/brzoknjizenje-BZNNp3KR.js",
  "assets/cijene-ChgNIL_G.js",
  "assets/devizno-D17DG2JV.js",
  "assets/en-DdXockYc.js",
  "assets/firmauzor-Dx-hj1il.js",
  "assets/gkmasovno-C0WtUrZC.js",
  "assets/index-B-Bjvdtk.js",
  "assets/index-BT1lQUgV.css",
  "assets/index-C_7M4LL2.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-Dal6QkUH.js",
  "assets/index-RvnaYoKx.js",
  "assets/index-ggsP5-uy.js",
  "assets/index-lfpjgv75.js",
  "assets/index-pGsKhjHj.js",
  "assets/izgradnja-DkkYZ0Zr.js",
  "assets/izvozposebnih-bgDPkLx_.js",
  "assets/jezik-CmYPO2nj.js",
  "assets/kasenalozi-BKc63tnZ.js",
  "assets/kljucevi-BHysLXtS.js",
  "assets/knjpregled-y_RbdN9P.js",
  "assets/komision-DlWWNKpY.js",
  "assets/kompenzacije-B9nsFVMu.js",
  "assets/konsolidacija-D-EF_m6L.js",
  "assets/kontniplanverzije-DFKlkz2C.js",
  "assets/korisnickipregledi-DI8U2qKW.js",
  "assets/kupcivpexcel-DUHtN3L6.js",
  "assets/menadzeranaliza-C-WOqAUB.js",
  "assets/menadzerljudi-SBRZgdNA.js",
  "assets/menadzernabavka-Dh_xq8qa.js",
  "assets/menadzerroba-oPSdXvr1.js",
  "assets/menadzertok-Fe5sWa51.js",
  "assets/menadzervp-DFLo0ft5.js",
  "assets/mjestatroskaizvj-BLwW5N-t.js",
  "assets/mobilijar-ekrani-BEvEjfkc.js",
  "assets/mobilijar-klijent-pSVfgLbI.js",
  "assets/mtdokumenti-BKmG8RJe.js",
  "assets/nabavka2714-CkBwQJjb.js",
  "assets/naljepnice-D99OzqLK.js",
  "assets/naloziplacanja-BqmuJ4lS.js",
  "assets/nekretnine-BgX8NX2K.js",
  "assets/nlbizvod-CG3YN_hi.js",
  "assets/normativi-CQFbFIL8.js",
  "assets/obavezaracuna-DfJolZZR.js",
  "assets/os2714-CODtmZ11.js",
  "assets/pdf-radnik-BtRoVg8m.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-CdZTwj2a.js",
  "assets/pdfmaterijalno-BAtR5Ige.js",
  "assets/pdfnekretnine-Dfanlyu3.js",
  "assets/pdfservis-DTvpqVBe.js",
  "assets/pdfzspnft-DvMad0Nd.js",
  "assets/pokazatelji-C5pOwwKK.js",
  "assets/povrati-D4JAqrKw.js",
  "assets/pristigli-Cf6jScqP.js",
  "assets/proizvodnja-CLYUTAgi.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-g1anbJis.js",
  "assets/robnicijene-TJBqTS9Q.js",
  "assets/robniizvj-DPVtqd4C.js",
  "assets/robno2714-K7JZnjfE.js",
  "assets/ru-CftiNjYN.js",
  "assets/salterizvod-IZnDjb-T.js",
  "assets/servisnalozi-DCvmSNqh.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-4oYvOODH.js",
  "assets/tr-DHMGM58T.js",
  "assets/ulazrobe-D7q-9HON.js",
  "assets/uvoznakalk-q36VnG3-.js",
  "assets/uvoznaloga-DtYs_oRb.js",
  "assets/vaga-C96627pz.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-C5Jas2bv.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-CDOoEPHZ.js",
  "assets/zspnft-CpwCjoP3.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-C_7M4LL2.js","assets/index-BT1lQUgV.css"]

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
