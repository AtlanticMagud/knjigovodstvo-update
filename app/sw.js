// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.52"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-ZC1rFM7R.js",
  "assets/CjenovniciVP-CszgpG3W.js",
  "assets/Devizno-BdZWTR1a.js",
  "assets/Dobavljac-BQer1A61.js",
  "assets/EuPromet-DaD_PibH.js",
  "assets/GkKontrole-D-258j3x.js",
  "assets/GkMasovno-Cg6mc8O5.js",
  "assets/GkPartneri-DZavf9-1.js",
  "assets/IzgledIspisa-CIuki380.js",
  "assets/Izgradnja-Dg8qaLQs.js",
  "assets/IzvozPosebnihEvidencija-DosqgYRP.js",
  "assets/KasaRacuni-TjrwuptL.js",
  "assets/KaseNalozi-BDcVqnBp.js",
  "assets/Komision-k9RUKSQS.js",
  "assets/Kompenzacije-pP-sUurs.js",
  "assets/KontniPlanovi-BGiwos0Y.js",
  "assets/Korisnici-PYh4_Ngt.js",
  "assets/KreditiLizing-DvtwUmN8.js",
  "assets/KupciVP-EFRxN5_7.js",
  "assets/LjudiMenadzer-BxO8NbWi.js",
  "assets/Materijal-C3c5VmEk.js",
  "assets/Maticni-BN4aUWXy.js",
  "assets/MenadzerRoba-CBmiSpT8.js",
  "assets/MjestaTroska-BaPZ0c50.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-qip1M467.js",
  "assets/NabavkaDobavljaci-CG_deO_0.js",
  "assets/Najam-CBSYPRGZ.js",
  "assets/NalogGlavnom-BsY6BDNS.js",
  "assets/NaloziMenadzera-DdAacHEo.js",
  "assets/NaloziPlacanja-2eLJq2K6.js",
  "assets/NarudzbeKupaca-OMz2Pq3q.js",
  "assets/Nekretnine-ZiNwqLBT.js",
  "assets/Normativi-Yr8L8na5.js",
  "assets/OsDodaci-eyGrsovm.js",
  "assets/PaketKnjigovodje-BWFbXozj.js",
  "assets/Pokazatelji-Dv99F4Hd.js",
  "assets/PorezOdbitakForma-BhPLkK8h.js",
  "assets/PorezOdbitakPregled-D3qEahCv.js",
  "assets/Povrati-BFSjNXBM.js",
  "assets/PreglediPoslovanja-BYj-35dL.js",
  "assets/Prigovori-D29WWdoK.js",
  "assets/PrilagodiMeni-BcFcHfpY.js",
  "assets/Pristigli-G5DI4iQG.js",
  "assets/Proizvodnja-C9Af8opJ.js",
  "assets/Projekti-Dzf0TxKz.js",
  "assets/PutniNalozi-DQfTQ8aD.js",
  "assets/RadniNalozi-DxtWBp9m.js",
  "assets/RazmjenaFirmi-DGGG6xC-.js",
  "assets/RedoviTroska-DK6a0QhM.js",
  "assets/RobniIzvjestaji-BizXxBsP.js",
  "assets/RobnoVeze-CFNdCUzi.js",
  "assets/SerijeArtikla-Bu3KY7ZK.js",
  "assets/ServisPodesavanja-BzklPgdP.js",
  "assets/Teren-BB2Bl6co.js",
  "assets/TragIzmjena-MwaxiZH4.js",
  "assets/Ugovori-uA5fQDz4.js",
  "assets/UlazRobe-DNqDn7DA.js",
  "assets/UvozNabavka-DyOPfjFr.js",
  "assets/UvozNaloga-BbpvPy4t.js",
  "assets/Vaga-You9Ig5x.js",
  "assets/ZaPregled-Dhpc6aDm.js",
  "assets/ZastitaPodataka-DJkhonpg.js",
  "assets/ZatvaranjeKoraci-CYHlMczB.js",
  "assets/ZatvaranjePerioda-BdO2fJqU.js",
  "assets/Zspnft-YV8IPaG8.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-XCZy0EbV.js",
  "assets/agencijaIzvoz-DF61X1G5.js",
  "assets/agencijausluge-BmUxM8XV.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-Ca8Nueu_.js",
  "assets/brzoknjizenje-BaVr8jFR.js",
  "assets/cijene-Sy59S-88.js",
  "assets/devizno-CoSoCCFo.js",
  "assets/dobavljackrug-DA2SR5M7.js",
  "assets/dobavljacpaket-BJoch9gy.js",
  "assets/dobavljacprijem-DZ7qRWKx.js",
  "assets/dobavljacteren-B8B5ZpX2.js",
  "assets/en-C-s-ao12.js",
  "assets/firmauzor-88HaI49v.js",
  "assets/gkmasovno-DOp5ZLRy.js",
  "assets/googleDrive-D367B2o9.js",
  "assets/index-946H9LHA.js",
  "assets/index-CRgqbSkW.js",
  "assets/index-CVYpi0fg.js",
  "assets/index-CXIvZe1A.js",
  "assets/index-DL1g9OpZ.css",
  "assets/index-DNzFMgCo.js",
  "assets/index-DfgK1rYu.js",
  "assets/index-ggsP5-uy.js",
  "assets/index-mckbvfYU.js",
  "assets/izgradnja-45rY-B-V.js",
  "assets/izvozposebnih-CFqr97F2.js",
  "assets/jezik-CsLdeBYU.js",
  "assets/kasirikasa-CLDyIBAF.js",
  "assets/kljucevi-COkMy09w.js",
  "assets/knjpregled-C08MbBYW.js",
  "assets/komision-CAFuOsks.js",
  "assets/kompenzacije-C5JrZMWc.js",
  "assets/konsolidacija-BIg8j9mZ.js",
  "assets/kontniplanverzije-C1ZGuJ-U.js",
  "assets/korisnickipregledi-Byi6szZf.js",
  "assets/kupcivpexcel-DE6BcVa-.js",
  "assets/menadzeranaliza-D5JBd9CR.js",
  "assets/menadzerljudi-DndtYFYf.js",
  "assets/menadzernabavka-0_k0a74P.js",
  "assets/menadzertok-BpoPQoat.js",
  "assets/menadzervp-CNaM1FhH.js",
  "assets/mjestatroskaizvj-C0O1iBL0.js",
  "assets/mobilijar-ekrani-B2_CkwN4.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-DZfIdef1.js",
  "assets/nabavka2714-WkDlmsR0.js",
  "assets/najam-By57OFgj.js",
  "assets/naljepnice-CXoT_Ute.js",
  "assets/naloziMenadzera-Dt-hsE4W.js",
  "assets/naloziplacanja-C1QVKDae.js",
  "assets/nekretnine-Wwnltvl-.js",
  "assets/nlbizvod-BSepEpcY.js",
  "assets/normativi-DVL8D45_.js",
  "assets/obavezaracuna-mRTZCfi6.js",
  "assets/os2714-OcklUPd9.js",
  "assets/paketknj-Db8lb3mY.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-CkeL4ZD8.js",
  "assets/pdfmaterijalno-CWPJORR_.js",
  "assets/pdfnekretnine-Oc3GZZAW.js",
  "assets/pdfservis-DDcCtY8h.js",
  "assets/pdfzspnft-duWVmn9k.js",
  "assets/pokazatelji-DK2dHnCV.js",
  "assets/povrati-DF3zvlkf.js",
  "assets/prekidaci-D-fy-pHo.js",
  "assets/pristigli-BYR1j2qi.js",
  "assets/proizvodnja-CosvWXrN.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-CeIs_YWj.js",
  "assets/rezerve-fj7Xdwax.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-It6Svdcp.js",
  "assets/robniizvj-DRCl8ETE.js",
  "assets/robno2714-B-IBQUIW.js",
  "assets/ru-CdUjp-6b.js",
  "assets/salterizvod-_D-An8xo.js",
  "assets/servisnalozi-CzWd-WuK.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-CE_FjzgF.js",
  "assets/tr-DgKP4ksp.js",
  "assets/ulazrobe-OFKV3j1T.js",
  "assets/uvoznakalk-B6-m90AQ.js",
  "assets/uvoznaloga-CrwNozhF.js",
  "assets/uvozps-DasLIU-1.js",
  "assets/vaga-BHAcvdGJ.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-Cwb2tmXM.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-4SPbm1wW.js",
  "assets/zspnft-Cxyv6hHK.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-CRgqbSkW.js","assets/index-DL1g9OpZ.css"]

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
