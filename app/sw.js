// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.13"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-CaHwri89.js",
  "assets/CjenovniciVP-C9a4jfKI.js",
  "assets/Devizno-BVd3a5z_.js",
  "assets/GkKontrole-BX0vEYv4.js",
  "assets/GkMasovno-C_SJbqea.js",
  "assets/GkPartneri-oV4jPYW9.js",
  "assets/Izgradnja-CczXd9gS.js",
  "assets/IzvozPosebnihEvidencija-3ixoc-gA.js",
  "assets/KasaRacuni-7BX3gUOd.js",
  "assets/KaseNalozi-DDkZaqle.js",
  "assets/Kompenzacije-D9S8BNFa.js",
  "assets/Korisnici-DF-c3bI8.js",
  "assets/KupciVP-D3pen-qf.js",
  "assets/LjudiMenadzer-gxnn2a90.js",
  "assets/Materijal-Bn5tj7pO.js",
  "assets/Maticni-BxRObulj.js",
  "assets/MenadzerRoba-DUXB8H57.js",
  "assets/MjestaTroska-CtF0AU5d.js",
  "assets/NalogGlavnom-CNEdqbpg.js",
  "assets/NaloziPlacanja-Dt7dMacz.js",
  "assets/NarudzbeKupaca-CECFKb9i.js",
  "assets/Nekretnine-DIbG4zN3.js",
  "assets/Normativi-DZae3V_L.js",
  "assets/PinDijalog-C7BHdNh-.js",
  "assets/Pokazatelji-BnEzTwna.js",
  "assets/PorezOdbitakForma-fLqWyxue.js",
  "assets/PorezOdbitakPregled-BRcLom_c.js",
  "assets/Povrati-eeKtgVQL.js",
  "assets/Prigovori-C7fOA1mE.js",
  "assets/PrilagodiMeni-B6eieVs7.js",
  "assets/Pristigli-Cce7kXbS.js",
  "assets/Proizvodnja-krzwjhs_.js",
  "assets/Projekti-CKtKImgl.js",
  "assets/PutniNalozi-DVuhCpMw.js",
  "assets/RadniNalozi-jhP9e4UV.js",
  "assets/RedoviTroska-Dl-vc0sU.js",
  "assets/RobniIzvjestaji-CerQ8bg7.js",
  "assets/ServisPodesavanja-My3vCndR.js",
  "assets/Teren-CA8ueQKo.js",
  "assets/TragIzmjena-rWZ_mPa6.js",
  "assets/Ugovori-D_xnoKmP.js",
  "assets/UlazRobe-CNe6kVD5.js",
  "assets/UvozNabavka-CVDqHdvR.js",
  "assets/ZaPregled-BCUWg52u.js",
  "assets/ZastitaPodataka-Cw58qi3G.js",
  "assets/ZatvaranjePerioda-CcxyoL0o.js",
  "assets/Zspnft-DmMwXEUe.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-BdHm0cu-.js",
  "assets/agencijaIzvoz-H4XOA_bj.js",
  "assets/agencijausluge-CzIX8BSt.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-D7zb1IoP.js",
  "assets/brzoknjizenje-B7HgV4tw.js",
  "assets/cijene-BYe0IoXK.js",
  "assets/devizno-CwHEdq7l.js",
  "assets/en-ZDJYR4Yp.js",
  "assets/firmauzor-BEsShQeo.js",
  "assets/gkmasovno-GxAgaZHs.js",
  "assets/index-9N_UFNtd.js",
  "assets/index-B25JIfWM.js",
  "assets/index-BFi8zeNd.js",
  "assets/index-BT1lQUgV.css",
  "assets/index-CPL29kga.js",
  "assets/index-D744NMEN.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-D_PwYtSs.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-CZAZuqCD.js",
  "assets/izvozposebnih-CEdiDwTv.js",
  "assets/jezik-DSVu7JZl.js",
  "assets/kasenalozi-BrhrIRw4.js",
  "assets/kljucevi-DVvPq0u1.js",
  "assets/knjpregled-DPzFNkxl.js",
  "assets/kompenzacije-DBGw46H4.js",
  "assets/konsolidacija-D5C9F6dM.js",
  "assets/kupcivpexcel-C26t-auy.js",
  "assets/menadzeranaliza-KpjWJn5M.js",
  "assets/menadzerljudi-CGXR1HNL.js",
  "assets/menadzernabavka-DW3Z7bUc.js",
  "assets/menadzerroba-Zj-qmeLs.js",
  "assets/menadzertok-rTeiReRW.js",
  "assets/menadzervp-DxKtebC0.js",
  "assets/mjestatroskaizvj-3DZVuuXz.js",
  "assets/mtdokumenti-WtZ63TEW.js",
  "assets/naljepnice-CDp4VjWV.js",
  "assets/naloziplacanja-CiuTgPGm.js",
  "assets/nekretnine-Cil12pZg.js",
  "assets/nlbizvod-Cf_m353p.js",
  "assets/normativi-COKBl7hc.js",
  "assets/pdf-radnik-BtRoVg8m.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-CaFvBOnz.js",
  "assets/pdfmaterijalno-C_xjhHtU.js",
  "assets/pdfnekretnine-D09RtJ2P.js",
  "assets/pdfservis-B59JYjNI.js",
  "assets/pdfzspnft-58vYHQBv.js",
  "assets/pokazatelji-BYFkh31v.js",
  "assets/povrati-CbzRleWr.js",
  "assets/pristigli-DiGb4btC.js",
  "assets/proizvodnja-DNhraWAS.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-Bh6BHOfU.js",
  "assets/robnicijene-D7IYQD1m.js",
  "assets/robniizvj-CR5xOXPU.js",
  "assets/ru-C1qtu58F.js",
  "assets/salterizvod-CZxZCqt2.js",
  "assets/servisnalozi-BJ-SpccA.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-iK0148a8.js",
  "assets/tr-DhLGltkH.js",
  "assets/ulazrobe-BIty1ED7.js",
  "assets/uvoznakalk-B5cGSDmM.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-DRnNXkco.js",
  "assets/web-Dd3KobE5.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-0uicoi_u.js",
  "assets/zspnft-8sBxIH8t.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-9N_UFNtd.js","assets/index-BT1lQUgV.css"]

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
