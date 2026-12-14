// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.36"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-KKbcsDwc.js",
  "assets/CjenovniciVP-CxaYQudw.js",
  "assets/Devizno-BynMs8J3.js",
  "assets/Dobavljac-EzY7CQE_.js",
  "assets/EuPromet-Dbfhjeq7.js",
  "assets/GkKontrole-R-saHlgE.js",
  "assets/GkMasovno-ekZGfK4_.js",
  "assets/GkPartneri-B079P8P2.js",
  "assets/IzgledIspisa-BDWZ00lm.js",
  "assets/Izgradnja-CmjtldSJ.js",
  "assets/IzvozPosebnihEvidencija-BzpzYBe4.js",
  "assets/KasaRacuni-Dog1t0Kt.js",
  "assets/KaseNalozi-DnE4BGsG.js",
  "assets/Komision--4DdtTiG.js",
  "assets/Kompenzacije-BrZDpEhS.js",
  "assets/KontniPlanovi-Co-OWNJg.js",
  "assets/Korisnici-CTFJybSe.js",
  "assets/KreditiLizing-WJhLl7op.js",
  "assets/KupciVP-D2Yw7DqX.js",
  "assets/LjudiMenadzer-D20UIDNw.js",
  "assets/Materijal-Bi7WrH0A.js",
  "assets/Maticni-CLZTYPxB.js",
  "assets/MenadzerRoba-CXFrcwHV.js",
  "assets/MjestaTroska-Dx8wZlD2.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-DNgsSLdr.js",
  "assets/NabavkaDobavljaci-B1ZePbGL.js",
  "assets/Najam-D-s5H3zv.js",
  "assets/NalogGlavnom-CWwuk5zp.js",
  "assets/NaloziMenadzera-B3hPIJMY.js",
  "assets/NaloziPlacanja-BqRFitoX.js",
  "assets/NarudzbeKupaca-WPOfBnvF.js",
  "assets/Nekretnine-Ba7CW0Wq.js",
  "assets/Normativi-BAXJzciO.js",
  "assets/OsDodaci-uaMJNkwL.js",
  "assets/PaketKnjigovodje-DeO0QPg9.js",
  "assets/Pokazatelji-BbNLyzJo.js",
  "assets/PorezOdbitakForma-YquhxYWq.js",
  "assets/PorezOdbitakPregled-JTzA8d5K.js",
  "assets/Povrati-LRsRXtaR.js",
  "assets/PreglediPoslovanja-DfZh33SR.js",
  "assets/Prigovori-Df-OxC37.js",
  "assets/PrilagodiMeni-BJbPKmsW.js",
  "assets/Pristigli-DuPlmuUe.js",
  "assets/Proizvodnja-DxdOfqZv.js",
  "assets/Projekti-BQUUgrZe.js",
  "assets/PutniNalozi-BAEynUt8.js",
  "assets/RadniNalozi-CBhq3HIv.js",
  "assets/RazmjenaFirmi-CIcxWbzj.js",
  "assets/RedoviTroska-Bka4Z7rf.js",
  "assets/RobniIzvjestaji-yHcFb_E-.js",
  "assets/RobnoVeze-B3az_Yin.js",
  "assets/SerijeArtikla-DqeArqo_.js",
  "assets/ServisPodesavanja-Bb1gAPyv.js",
  "assets/Teren-5r2EVcFC.js",
  "assets/TragIzmjena-CAg5FWiM.js",
  "assets/Ugovori-CtxHxvXb.js",
  "assets/UlazRobe-6C7eu1bF.js",
  "assets/UvozNabavka-D8REBsAZ.js",
  "assets/UvozNaloga-BHXTVwlA.js",
  "assets/Vaga-C_RdLlvw.js",
  "assets/ZaPregled-COvwaotT.js",
  "assets/ZastitaPodataka-SK_ucx2c.js",
  "assets/ZatvaranjePerioda-BZnqcIn7.js",
  "assets/Zspnft-DXmReNx7.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-CTQVw3Gq.js",
  "assets/agencijaIzvoz-C13yDuzN.js",
  "assets/agencijausluge-DM76mSMv.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-DPqy6V0c.js",
  "assets/brzoknjizenje-CaO9yGA8.js",
  "assets/cijene-B4_-DzCR.js",
  "assets/devizno-C6BknCBl.js",
  "assets/dobavljackrug-BvTBfGRO.js",
  "assets/dobavljacpaket-FpI_lOJZ.js",
  "assets/dobavljacprijem-CTNox85J.js",
  "assets/dobavljacteren-CFtHs6m0.js",
  "assets/en-ItmCUnee.js",
  "assets/firmauzor-BlMNtqUS.js",
  "assets/gkmasovno-Bb1vw3fl.js",
  "assets/googleDrive-BLH8gu_q.js",
  "assets/index-8uH0o7zJ.js",
  "assets/index-BWEoC1He.css",
  "assets/index-CsrLyng0.js",
  "assets/index-DE85GC-l.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-MKf8TTY3.js",
  "assets/index-cX2HtKj6.js",
  "assets/index-ggsP5-uy.js",
  "assets/index-xE0g3gEA.js",
  "assets/izgradnja-DxoBUVNe.js",
  "assets/izvozposebnih-BFcS1ik4.js",
  "assets/jezik-pC8n8oQ0.js",
  "assets/kasenalozi-B4j00IXW.js",
  "assets/kljucevi-C3XPj9EK.js",
  "assets/knjpregled-dJt3aRQb.js",
  "assets/komision-D7ToBkVI.js",
  "assets/kompenzacije-DYTfyxkB.js",
  "assets/konsolidacija-sdd13A1l.js",
  "assets/kontniplanverzije-D7E4isVF.js",
  "assets/korisnickipregledi-SX6IMVKE.js",
  "assets/kupcivpexcel-CfAlVqmi.js",
  "assets/menadzeranaliza-CBKWcTH5.js",
  "assets/menadzerkljuc-D7dsEFYw.js",
  "assets/menadzerljudi-CsHLg-7l.js",
  "assets/menadzernabavka-Bs9I1AfG.js",
  "assets/menadzerroba-C_wNX20W.js",
  "assets/menadzertok-CrSJ4ThS.js",
  "assets/menadzervp-D1JhHq2n.js",
  "assets/mjestatroskaizvj-BlVquKmG.js",
  "assets/mobilijar-ekrani-3y29Q5KE.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-BY7mH161.js",
  "assets/nabavka2714-Ce8_EuOP.js",
  "assets/najam-BALF3R5W.js",
  "assets/naljepnice-D_5sjGED.js",
  "assets/naloziMenadzera-BMyzV5Kr.js",
  "assets/naloziplacanja-BKl87xVv.js",
  "assets/nekretnine-BdLJaZ-9.js",
  "assets/nlbizvod-tlkWbDRW.js",
  "assets/normativi-CspVyd7c.js",
  "assets/obavezaracuna-P2vIfgXY.js",
  "assets/os2714-BF8PFiUw.js",
  "assets/paketknj-B4e6dS_u.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-BflbzjY8.js",
  "assets/pdfmaterijalno-CFpf7_8d.js",
  "assets/pdfnekretnine-BHph4SuA.js",
  "assets/pdfservis-BEZUOznq.js",
  "assets/pdfzspnft-w2qDQHA3.js",
  "assets/pokazatelji-Bwsncowf.js",
  "assets/povrati-D9kPqR3V.js",
  "assets/pristigli-DhvwzeaL.js",
  "assets/proizvodnja-C30TgdtQ.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-dbFg_wHp.js",
  "assets/rezerve-BIzQAb7M.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-DlVncLsW.js",
  "assets/robniizvj-i1SEhrCs.js",
  "assets/robno2714-CKdaNcsV.js",
  "assets/ru-CU_YTwK0.js",
  "assets/salterizvod-0gXNMzJN.js",
  "assets/servisnalozi-C3WeOBTn.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-CO6zYFya.js",
  "assets/tr-D_DT-zin.js",
  "assets/ulazrobe-BM8svMei.js",
  "assets/uvoznakalk-BpskfucN.js",
  "assets/uvoznaloga-DGXz19SD.js",
  "assets/uvozps-B_iC18wi.js",
  "assets/vaga-D6J24SEq.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-CKeGhFeZ.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-Dip9MkHP.js",
  "assets/zspnft-B1zwWEra.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-xE0g3gEA.js","assets/index-BWEoC1He.css"]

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
