// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.44"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-CzKFrvKO.js",
  "assets/CjenovniciVP-CbTVnEBe.js",
  "assets/Devizno-BJYyc25c.js",
  "assets/Dobavljac-DG4xoXf1.js",
  "assets/EuPromet-e7YgwV1t.js",
  "assets/GkKontrole-Xm8WhKV8.js",
  "assets/GkMasovno-ekCbvO4R.js",
  "assets/GkPartneri-COPLpY--.js",
  "assets/IzgledIspisa-CnLq0TRR.js",
  "assets/Izgradnja-JLhdzw_v.js",
  "assets/IzvozPosebnihEvidencija-vpmcTJks.js",
  "assets/KasaRacuni-CDvjDiQu.js",
  "assets/KaseNalozi-D9KBbr9N.js",
  "assets/Komision-D9DVNflj.js",
  "assets/Kompenzacije-MbO1Ot-0.js",
  "assets/KontniPlanovi-ByiHuYvX.js",
  "assets/Korisnici-CLVbdjhP.js",
  "assets/KreditiLizing-DPh6qCey.js",
  "assets/KupciVP-C6QxS8Eb.js",
  "assets/LjudiMenadzer-DBp-wmB1.js",
  "assets/Materijal-BeVt4mDS.js",
  "assets/Maticni-CvJaorMK.js",
  "assets/MenadzerRoba-Bz1tsg8K.js",
  "assets/MjestaTroska-DWUrydh4.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-CZbAzFCI.js",
  "assets/NabavkaDobavljaci-u8z1_gsj.js",
  "assets/Najam-BEl5w82u.js",
  "assets/NalogGlavnom-CZqxhVjv.js",
  "assets/NaloziMenadzera-CUZp6Qb9.js",
  "assets/NaloziPlacanja-C7PhVDU4.js",
  "assets/NarudzbeKupaca-UkGBv7uH.js",
  "assets/Nekretnine-DZ6kJ5Xk.js",
  "assets/Normativi-DA1eaXxn.js",
  "assets/OsDodaci-C7UniRvI.js",
  "assets/PaketKnjigovodje-CKVD2QcX.js",
  "assets/Pokazatelji-BanpX0wE.js",
  "assets/PorezOdbitakForma-Ceh9w2QC.js",
  "assets/PorezOdbitakPregled-C2qTUzqx.js",
  "assets/Povrati-Bvw0KZJM.js",
  "assets/PreglediPoslovanja-BPCSz8Qv.js",
  "assets/Prigovori-DWN8EQUf.js",
  "assets/PrilagodiMeni-DKtMAnp_.js",
  "assets/Pristigli-BeHjhcW5.js",
  "assets/Proizvodnja-D9yAhsch.js",
  "assets/Projekti-CfR3vvs7.js",
  "assets/PutniNalozi-Db5q9kjt.js",
  "assets/RadniNalozi-DDjqBYK9.js",
  "assets/RazmjenaFirmi-BZtDNX2Q.js",
  "assets/RedoviTroska-2irSDLMm.js",
  "assets/RobniIzvjestaji-B6Iouaa8.js",
  "assets/RobnoVeze-jqtJ6FmT.js",
  "assets/SerijeArtikla-DOlmv6Ci.js",
  "assets/ServisPodesavanja-B4GAp0br.js",
  "assets/Teren-dFX8_cMR.js",
  "assets/TragIzmjena-C0ns6lXF.js",
  "assets/Ugovori-BsGlht4k.js",
  "assets/UlazRobe-eqBrZCqu.js",
  "assets/UvozNabavka-TAs1NeQW.js",
  "assets/UvozNaloga-BJk8ZLc8.js",
  "assets/Vaga-D_d6lRQK.js",
  "assets/ZaPregled-lGk2CFMF.js",
  "assets/ZastitaPodataka-DdfoahUs.js",
  "assets/ZatvaranjeKoraci-038SZc8k.js",
  "assets/ZatvaranjePerioda-lWc4qEjc.js",
  "assets/Zspnft-BmphTsaR.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-uqouKeWV.js",
  "assets/agencijaIzvoz-BO94-jit.js",
  "assets/agencijausluge-D0j1F-4n.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-0qEA-azv.js",
  "assets/brzoknjizenje-D7xrtK1a.js",
  "assets/cijene-DI-kCn0e.js",
  "assets/devizno-NXIGhgWC.js",
  "assets/dobavljackrug-C21R96Eg.js",
  "assets/dobavljacpaket-DN5wTKKn.js",
  "assets/dobavljacprijem-DunTF9AW.js",
  "assets/dobavljacteren-6jhZiZa-.js",
  "assets/en-DtKiEate.js",
  "assets/firmauzor-CB32ax6V.js",
  "assets/gkmasovno-BMwhtpRz.js",
  "assets/googleDrive-CoQpAzA0.js",
  "assets/index-BWEoC1He.css",
  "assets/index-BWKkovrN.js",
  "assets/index-CcWfFafp.js",
  "assets/index-Cwu9ybfC.js",
  "assets/index-D-g-i5zO.js",
  "assets/index-DAm9h5ZG.js",
  "assets/index-DDXeYogR.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-Cba_RGMX.js",
  "assets/izvozposebnih-CroPlBKB.js",
  "assets/jezik-8zcLwpDy.js",
  "assets/kasirikasa-Ckn1mTfr.js",
  "assets/kljucevi-kaxxKAsc.js",
  "assets/knjpregled-DslSIgRy.js",
  "assets/komision-CjNtx7BO.js",
  "assets/kompenzacije-BibMjqpP.js",
  "assets/konsolidacija-CTK6566K.js",
  "assets/kontniplanverzije-yJBP8lJk.js",
  "assets/korisnickipregledi-DM5t-JxK.js",
  "assets/kupcivpexcel-gRlSHCI9.js",
  "assets/menadzeranaliza-DG6yZcUx.js",
  "assets/menadzerljudi-CLjyn2zr.js",
  "assets/menadzernabavka-uZQjVk3m.js",
  "assets/menadzertok-Dqz22qA8.js",
  "assets/menadzervp-Bd3OCdKo.js",
  "assets/mjestatroskaizvj-C_UIYdpy.js",
  "assets/mobilijar-ekrani-Bh3TeWpH.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-BsjZpJN5.js",
  "assets/nabavka2714-CtGv5vNv.js",
  "assets/najam-B3DmBANz.js",
  "assets/naljepnice-CnkPkC-L.js",
  "assets/naloziMenadzera-D0ceyAgD.js",
  "assets/naloziplacanja-CKmlNZ8h.js",
  "assets/nekretnine-BJlZ0wND.js",
  "assets/nlbizvod-AZE5-VmR.js",
  "assets/normativi-BxrMR7g-.js",
  "assets/obavezaracuna-DfA7aGGd.js",
  "assets/os2714-BH8aLvAk.js",
  "assets/paketknj-C1n22glk.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-3t3_uCgd.js",
  "assets/pdfmaterijalno-SIxYVHJZ.js",
  "assets/pdfnekretnine-Dher6UyC.js",
  "assets/pdfservis-DTv_A5RP.js",
  "assets/pdfzspnft-CckemMYJ.js",
  "assets/pokazatelji-B_YzVSXY.js",
  "assets/povrati-xG0lRHd1.js",
  "assets/pristigli-DHDs8U1g.js",
  "assets/proizvodnja-C8pWkzTn.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-DGw4nvNZ.js",
  "assets/rezerve-DcLSJa23.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-DaADULKH.js",
  "assets/robniizvj-CqUFtTo_.js",
  "assets/robno2714-BlQs7mhx.js",
  "assets/ru-5NK6aPm8.js",
  "assets/salterizvod-D5haVlnV.js",
  "assets/servisnalozi-6a-1hc1I.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-BDVrPZvX.js",
  "assets/tr-F77TNBY_.js",
  "assets/ulazrobe-PgpPfmJP.js",
  "assets/uvoznakalk-CjDbQVNC.js",
  "assets/uvoznaloga-Cq4CCzXR.js",
  "assets/uvozps-CbcIjg0u.js",
  "assets/vaga-ZImcez1k.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-DRnNXkco.js",
  "assets/web-OPAJcWvU.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-BQZ0OCcm.js",
  "assets/zspnft-D1QjiI2e.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-Cwu9ybfC.js","assets/index-BWEoC1He.css"]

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
