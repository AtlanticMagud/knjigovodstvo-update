// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.38"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-Jbqb5QEL.js",
  "assets/CjenovniciVP-pIlZ3JHi.js",
  "assets/Devizno-CuzONzy-.js",
  "assets/Dobavljac-B4fjo-Wh.js",
  "assets/EuPromet-BeFkESxa.js",
  "assets/GkKontrole-Bi6p3KIT.js",
  "assets/GkMasovno-D9J3WtuZ.js",
  "assets/GkPartneri-DjKOJfpX.js",
  "assets/IzgledIspisa-TrBGMHTv.js",
  "assets/Izgradnja-2XisZr1s.js",
  "assets/IzvozPosebnihEvidencija-CO5jos0s.js",
  "assets/KasaRacuni-Dzuy10d5.js",
  "assets/KaseNalozi-84jkmXXf.js",
  "assets/Komision-RAb917Ws.js",
  "assets/Kompenzacije-qvtzPO9S.js",
  "assets/KontniPlanovi-B7S91WuT.js",
  "assets/Korisnici-bQX7Jz-R.js",
  "assets/KreditiLizing-BRuPQ4Py.js",
  "assets/KupciVP-DdOhurxn.js",
  "assets/LjudiMenadzer-mnyM5XFW.js",
  "assets/Materijal-iLfXpOfV.js",
  "assets/Maticni-DvV6BJFo.js",
  "assets/MenadzerRoba-DrehAITn.js",
  "assets/MjestaTroska-B9bjE3el.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-CuPD5erZ.js",
  "assets/NabavkaDobavljaci-DkH0LkQ8.js",
  "assets/Najam-BfKnaXvf.js",
  "assets/NalogGlavnom-DLjlFF2X.js",
  "assets/NaloziMenadzera-k5TgDkhj.js",
  "assets/NaloziPlacanja-DOV-RMMu.js",
  "assets/NarudzbeKupaca-D2H1dbmC.js",
  "assets/Nekretnine-DvRTjl-T.js",
  "assets/Normativi-CzCKJDI5.js",
  "assets/OsDodaci-kNNH78pS.js",
  "assets/PaketKnjigovodje-Dz1WtK03.js",
  "assets/Pokazatelji-DaMl7WJw.js",
  "assets/PorezOdbitakForma-BU1gc1zb.js",
  "assets/PorezOdbitakPregled-b2cPMMOx.js",
  "assets/Povrati-B9mdL4pI.js",
  "assets/PreglediPoslovanja-DcT5tYs_.js",
  "assets/Prigovori-O3sxiRiA.js",
  "assets/PrilagodiMeni-C2JxGhD1.js",
  "assets/Pristigli-ChbhU5sP.js",
  "assets/Proizvodnja-BK08mXeh.js",
  "assets/Projekti-r52wT3Xf.js",
  "assets/PutniNalozi-CuButSWi.js",
  "assets/RadniNalozi-BBBFf9_M.js",
  "assets/RazmjenaFirmi-brnGq02d.js",
  "assets/RedoviTroska-CO3Y6dsp.js",
  "assets/RobniIzvjestaji-DVdYdUVJ.js",
  "assets/RobnoVeze-UWo3U6Ed.js",
  "assets/SerijeArtikla-CgPQgbBu.js",
  "assets/ServisPodesavanja-BfuLtZmb.js",
  "assets/Teren-eumG80i6.js",
  "assets/TragIzmjena-vg1HMcRS.js",
  "assets/Ugovori-D7ey4-BT.js",
  "assets/UlazRobe-D3jfbQ5e.js",
  "assets/UvozNabavka-BNmhgGfa.js",
  "assets/UvozNaloga-DSuoBENh.js",
  "assets/Vaga-ovGxvqxt.js",
  "assets/ZaPregled-BaEbdfVT.js",
  "assets/ZastitaPodataka-BDiX8wHG.js",
  "assets/ZatvaranjePerioda-BXqCB7WX.js",
  "assets/Zspnft-C6UcFD3c.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-Df57UI7R.js",
  "assets/agencijaIzvoz-sl8YUzdT.js",
  "assets/agencijausluge--3F_ZCxI.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-BcYFAt1Z.js",
  "assets/brzoknjizenje-CGR8xQqq.js",
  "assets/cijene-BNDm0YPf.js",
  "assets/devizno-C94p2EWx.js",
  "assets/dobavljackrug-BUJvpviK.js",
  "assets/dobavljacpaket-Di6Mm499.js",
  "assets/dobavljacprijem-nIRh2lKr.js",
  "assets/dobavljacteren-OsDXCzMj.js",
  "assets/en-ItmCUnee.js",
  "assets/firmauzor-DgVwGij-.js",
  "assets/gkmasovno-CzQzqz2l.js",
  "assets/googleDrive-RExojKUn.js",
  "assets/index-BB9LAytf.js",
  "assets/index-BWEoC1He.css",
  "assets/index-BiTqjo9d.js",
  "assets/index-Bl8iyslx.js",
  "assets/index-BzkpLo1v.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-I5WAdyFG.js",
  "assets/index-ggsP5-uy.js",
  "assets/index-mTI2pwI3.js",
  "assets/izgradnja-xGeVi-TL.js",
  "assets/izvozposebnih-CReZgF6V.js",
  "assets/jezik-BNSUjz5W.js",
  "assets/kasirikasa-TIfOwscg.js",
  "assets/kljucevi-C3XPj9EK.js",
  "assets/knjpregled-C6BlB6Ok.js",
  "assets/komision-BW5l4KLc.js",
  "assets/kompenzacije-c2hFS7om.js",
  "assets/konsolidacija-ilPmmo1T.js",
  "assets/kontniplanverzije-Be02EFFy.js",
  "assets/korisnickipregledi-BBkT4jYG.js",
  "assets/kupcivpexcel-CiBVXkCG.js",
  "assets/menadzeranaliza-7xB08hCu.js",
  "assets/menadzerljudi-B_RsMtgl.js",
  "assets/menadzernabavka-DfQ8cIUx.js",
  "assets/menadzerroba-y1eEm_R8.js",
  "assets/menadzertok-94FNTPQG.js",
  "assets/menadzervp-DrMt4rVm.js",
  "assets/mjestatroskaizvj-UVp_ikk7.js",
  "assets/mobilijar-ekrani-CBoxoXfp.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-BdL4VSWg.js",
  "assets/nabavka2714-CUQR2RQy.js",
  "assets/najam-CsFcSero.js",
  "assets/naljepnice-DsGiM-dX.js",
  "assets/naloziMenadzera-Bb68_c7R.js",
  "assets/naloziplacanja-DJaLjE6Y.js",
  "assets/nekretnine-Bt22fkgz.js",
  "assets/nlbizvod-jjRz92PL.js",
  "assets/normativi-CMmvizjy.js",
  "assets/obavezaracuna-Bv_KYyS9.js",
  "assets/os2714-CiBQI8_t.js",
  "assets/paketknj-uKKP9_ZX.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-3moBGz_z.js",
  "assets/pdfmaterijalno-C-hXkY1H.js",
  "assets/pdfnekretnine-D2Wf8VTA.js",
  "assets/pdfservis-CBe_azyN.js",
  "assets/pdfzspnft-DbjmzybJ.js",
  "assets/pokazatelji-WmzY6uxD.js",
  "assets/povrati-DxAJGye9.js",
  "assets/pristigli-u0cDwRfP.js",
  "assets/proizvodnja-C3sH8B4e.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-DsjTFjVv.js",
  "assets/rezerve-CjeX9ej5.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-ki4C3bta.js",
  "assets/robniizvj-CBmuDdKp.js",
  "assets/robno2714-MOnfT6sH.js",
  "assets/ru-CU_YTwK0.js",
  "assets/salterizvod-BfkWzQcE.js",
  "assets/servisnalozi-B5V2az4m.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-BO5CLC-v.js",
  "assets/tr-D_DT-zin.js",
  "assets/ulazrobe-DwBf28jl.js",
  "assets/uvoznakalk-B4z-zwhK.js",
  "assets/uvoznaloga-B1n7m0B4.js",
  "assets/uvozps-CScEMf3j.js",
  "assets/vaga-DOl0Whm_.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-B1-o9JSS.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-hYa5BssF.js",
  "assets/zspnft-DZXADwI5.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-I5WAdyFG.js","assets/index-BWEoC1He.css"]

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
