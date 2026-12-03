// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.17"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-OMsrLI99.js",
  "assets/CjenovniciVP-nzdCy7s0.js",
  "assets/Devizno-Gxc1UMMr.js",
  "assets/EuPromet-BEmHyVUo.js",
  "assets/GkKontrole-C_2xvnm5.js",
  "assets/GkMasovno-CNAtmVYC.js",
  "assets/GkPartneri-D7-jWY-k.js",
  "assets/IzgledIspisa-CPC-Ilbc.js",
  "assets/Izgradnja-KsrEgLvq.js",
  "assets/IzvozPosebnihEvidencija-BHrWvLK0.js",
  "assets/KasaRacuni-BUZxzgV7.js",
  "assets/KaseNalozi-CFJulzSt.js",
  "assets/Komision-DhP6Q_vM.js",
  "assets/Kompenzacije-CZ6S4pcw.js",
  "assets/KontniPlanovi-nFwzs-O7.js",
  "assets/Korisnici-CW2lPXe8.js",
  "assets/KreditiLizing-CAzA7N8A.js",
  "assets/KupciVP-BS_WWCpB.js",
  "assets/LjudiMenadzer-Bv_JJ6Oh.js",
  "assets/Materijal-DLPdrZRn.js",
  "assets/Maticni-Bq3MQVuW.js",
  "assets/MenadzerRoba-BTBFV9lx.js",
  "assets/MjestaTroska-BwRjL_MG.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-DLvp1U-_.js",
  "assets/NabavkaDobavljaci-6WWGw8gc.js",
  "assets/NalogGlavnom-CwqUKAAk.js",
  "assets/NaloziMenadzera-BEbYBFWr.js",
  "assets/NaloziPlacanja-Citulu6T.js",
  "assets/NarudzbeKupaca-D9B5Qx11.js",
  "assets/Nekretnine-Cj8wKAMj.js",
  "assets/Normativi-DXp1DUUu.js",
  "assets/OsDodaci-CxY96rSs.js",
  "assets/PinDijalog-C75Ey7wq.js",
  "assets/Pokazatelji-CXPBhhDR.js",
  "assets/PorezOdbitakForma-C-ndSt74.js",
  "assets/PorezOdbitakPregled-CAKx1UU8.js",
  "assets/Povrati-jevH-yOJ.js",
  "assets/PreglediPoslovanja-G88mGLCI.js",
  "assets/Prigovori-Dw2Djvjm.js",
  "assets/PrilagodiMeni-Z3d_T7ke.js",
  "assets/Pristigli-Doj0ZwCM.js",
  "assets/Proizvodnja-DdmiIvpE.js",
  "assets/Projekti-BwJ-7g-Y.js",
  "assets/PutniNalozi-Dxf0St7i.js",
  "assets/RadniNalozi-BccG4c0s.js",
  "assets/RazmjenaFirmi-RRNEBW1E.js",
  "assets/RedoviTroska-DBt85JxQ.js",
  "assets/RobniIzvjestaji-CEks7FOS.js",
  "assets/RobnoVeze-Bvn-7NbM.js",
  "assets/SerijeArtikla-DWxN5DJW.js",
  "assets/ServisPodesavanja-BSj0nFa_.js",
  "assets/Teren-Dg86vOsq.js",
  "assets/TragIzmjena-D3wEJf3Q.js",
  "assets/Ugovori-DAdMm0TW.js",
  "assets/UlazRobe-BLCdqL-G.js",
  "assets/UvozNabavka-CH19YkUC.js",
  "assets/UvozNaloga-kbU3BWZw.js",
  "assets/Vaga-Bd4Kdxi_.js",
  "assets/ZaPregled-CeaJi_SR.js",
  "assets/ZastitaPodataka-BQtp5YLe.js",
  "assets/ZatvaranjePerioda-Cn2q-PQl.js",
  "assets/Zspnft-BRE9vnXQ.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-D_eUhopN.js",
  "assets/agencijaIzvoz-D3T8c8lI.js",
  "assets/agencijausluge-CKy_i5Z1.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-2h8q6pPb.js",
  "assets/brzoknjizenje-BIwAMgF5.js",
  "assets/cijene-DpjlSIcy.js",
  "assets/devizno-P6TQvMrs.js",
  "assets/en-olTqw1aJ.js",
  "assets/firmauzor-Vq4pq8Yx.js",
  "assets/gkmasovno-l6cOBC2M.js",
  "assets/googleDrive-NCiY-ku5.js",
  "assets/index-B4SiJ2nK.js",
  "assets/index-BUGlASr4.js",
  "assets/index-BWEoC1He.css",
  "assets/index-BYjzXRxZ.js",
  "assets/index-CYvhdVq_.js",
  "assets/index-DJjB3VtJ.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-DrAkaEcA.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-B_DxB9t1.js",
  "assets/izvozposebnih-BP0KHlCQ.js",
  "assets/jezik-D0LDy67I.js",
  "assets/kasenalozi-BYE2Y1iy.js",
  "assets/kljucevi-BYqZvWI-.js",
  "assets/knjpregled-5ufnnvNL.js",
  "assets/komision-BZQzxBhy.js",
  "assets/kompenzacije-BXHjALbS.js",
  "assets/konsolidacija-BGuifB_a.js",
  "assets/kontniplanverzije-CyeDjFLD.js",
  "assets/korisnickipregledi-C1W4_Srd.js",
  "assets/kupcivpexcel-CEzphaEC.js",
  "assets/menadzeranaliza-Cv0ouD2n.js",
  "assets/menadzerkljuc-D7dsEFYw.js",
  "assets/menadzerljudi-BKGW-ze2.js",
  "assets/menadzernabavka-cBn34bes.js",
  "assets/menadzerroba-2_ARaWpV.js",
  "assets/menadzertok-BDpKizpS.js",
  "assets/menadzervp-C12TTvVO.js",
  "assets/mjestatroskaizvj-BLXoeJDL.js",
  "assets/mobilijar-ekrani-CzqFP7nq.js",
  "assets/mobilijar-klijent-pSVfgLbI.js",
  "assets/mtdokumenti-DSTG_-Mz.js",
  "assets/nabavka2714-gc7PI1sp.js",
  "assets/naljepnice-DIo6PKnO.js",
  "assets/naloziMenadzera-DwDkW3oO.js",
  "assets/naloziplacanja-CmKwwdPk.js",
  "assets/nekretnine-BpNWWCjL.js",
  "assets/nlbizvod-FeD7inAA.js",
  "assets/normativi-BKAZqB5t.js",
  "assets/obavezaracuna-DLFFtpIq.js",
  "assets/os2714-CmAQ3A0R.js",
  "assets/pdf-radnik-BtRoVg8m.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-_HXqWnhw.js",
  "assets/pdfmaterijalno-bhbffdT4.js",
  "assets/pdfnekretnine-DytnfjR2.js",
  "assets/pdfservis-Po2xSAMx.js",
  "assets/pdfzspnft-DVzThDeI.js",
  "assets/pokazatelji-hwQDwDZR.js",
  "assets/povrati-CCbN_EGG.js",
  "assets/pristigli-CvUdypJz.js",
  "assets/proizvodnja-uHtkzxfm.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-Coq56z1Q.js",
  "assets/rezerve-DmGF2IhR.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-Dc37-vos.js",
  "assets/robniizvj-BuZtdX8q.js",
  "assets/robno2714-DOtp8Y3f.js",
  "assets/ru-CjTnGx31.js",
  "assets/salterizvod-DHmx0O0N.js",
  "assets/servisnalozi-CiaPvey6.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-Cul7ximi.js",
  "assets/tr-ClvxIslw.js",
  "assets/ulazrobe-Df3IXxQA.js",
  "assets/uvoznakalk-C4IWBYoZ.js",
  "assets/uvoznaloga-D2rSj2MZ.js",
  "assets/vaga-DG33e7wQ.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-DNln4UMU.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-BT2WPAci.js",
  "assets/zspnft-CUR3U7HR.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-BYjzXRxZ.js","assets/index-BWEoC1He.css"]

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
