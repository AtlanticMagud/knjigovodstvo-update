// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.62"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-D0yOQgnr.js",
  "assets/CjenovniciVP-DWGHxrnJ.js",
  "assets/Devizno-BLSn-34c.js",
  "assets/Dobavljac-iKWISq-1.js",
  "assets/EuPromet-BrFvm-SI.js",
  "assets/GkKontrole-CDZ4Wvsd.js",
  "assets/GkMasovno-hhr32acX.js",
  "assets/GkPartneri-BjWTbg6S.js",
  "assets/IzgledIspisa-BdYXyFWZ.js",
  "assets/Izgradnja-_Gelbwpy.js",
  "assets/IzvozPosebnihEvidencija-B5qAk49U.js",
  "assets/KasaRacuni-DqgZmNOc.js",
  "assets/KaseNalozi-DnFJ-HPk.js",
  "assets/Komision-D4NqOl7D.js",
  "assets/Kompenzacije-BvAZP5ve.js",
  "assets/KontniPlanovi-BkFEvbYC.js",
  "assets/Korisnici-rOYXUClK.js",
  "assets/KreditiLizing-VUMKSjAh.js",
  "assets/KupciVP-CSQ7hOU7.js",
  "assets/LjudiMenadzer-DhliCTkD.js",
  "assets/Materijal-DakJG6Hw.js",
  "assets/Maticni-BZxKAxuX.js",
  "assets/MenadzerRoba-D6vvQ0sR.js",
  "assets/MjestaTroska-iyK-NW01.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-D64cbCaE.js",
  "assets/NabavkaDobavljaci-CQDstC19.js",
  "assets/Najam-C1jBtUZT.js",
  "assets/NalogGlavnom-D0tXufAv.js",
  "assets/NaloziMenadzera-DIbQ7H99.js",
  "assets/NaloziPlacanja-B5wq35mL.js",
  "assets/NarudzbeKupaca-Ai7FC45d.js",
  "assets/Nekretnine-BJwqiC49.js",
  "assets/Normativi-CDQmHIBE.js",
  "assets/OsDodaci-CntCL0C_.js",
  "assets/PaketKnjigovodje-DQzVD-x8.js",
  "assets/Pokazatelji-DfyS76LY.js",
  "assets/PorezOdbitakForma-BBkseP46.js",
  "assets/PorezOdbitakPregled-vcv4cWqc.js",
  "assets/Povrati-CagTSPVS.js",
  "assets/PreglediPoslovanja-9DjBwzc_.js",
  "assets/Prigovori-DbxHKqEM.js",
  "assets/PrilagodiMeni-DT8zHFY0.js",
  "assets/Pristigli-CT4uYF6c.js",
  "assets/Proizvodnja-DLEWilC3.js",
  "assets/Projekti-Dr__yhmM.js",
  "assets/PutniNalozi-CaLNEMZz.js",
  "assets/RadniNalozi-CQXciS7R.js",
  "assets/RazmjenaFirmi-yc9rM4Po.js",
  "assets/RedoviTroska-BOJqzfcW.js",
  "assets/RobniIzvjestaji-DJB1tbbP.js",
  "assets/RobnoVeze-DxdFpmk-.js",
  "assets/SerijeArtikla-DY77pO39.js",
  "assets/ServisPodesavanja-D9fTpfnm.js",
  "assets/Teren-DyDq_ebe.js",
  "assets/TragIzmjena-68mC-WK5.js",
  "assets/Ugovori-D1bK0ol-.js",
  "assets/UlazRobe-B1QskKTW.js",
  "assets/UvozNabavka-QoEc4qxl.js",
  "assets/UvozNaloga-XgL0HmkX.js",
  "assets/Vaga-Dn0PY0I0.js",
  "assets/ZaPregled-MpKGZk_9.js",
  "assets/ZastitaPodataka-fGLXaXN-.js",
  "assets/ZatvaranjeKoraci-C3f1x35t.js",
  "assets/ZatvaranjePerioda-C18I7Cuv.js",
  "assets/Zspnft-pTEsS20O.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-BgVT1xhj.js",
  "assets/agencijaIzvoz-QDnaccOY.js",
  "assets/agencijausluge-DwOEd62Y.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-DzKrQ7Dn.js",
  "assets/brzoknjizenje-BblMzhDk.js",
  "assets/cijene-D93Y5iL8.js",
  "assets/devizno-DKKu8WY8.js",
  "assets/dobavljackrug-OdmYrEB8.js",
  "assets/dobavljacpaket-CVlX19kz.js",
  "assets/dobavljacprijem-C50c2Ge9.js",
  "assets/dobavljacteren-BcAOLnN-.js",
  "assets/en-CdBxPlTs.js",
  "assets/firmauzor-BjHWnlU3.js",
  "assets/gkmasovno-B0UeyLfV.js",
  "assets/googleDrive-C-oU8WQz.js",
  "assets/index-AvTrSaUd.js",
  "assets/index-BUsWFsmC.js",
  "assets/index-BmdT2v_K.js",
  "assets/index-CLt0tGD-.css",
  "assets/index-Cuf57p9f.js",
  "assets/index-D2d2jthE.js",
  "assets/index-D5IOa4pn.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-BKxvypuo.js",
  "assets/izvozposebnih-BUTagoVz.js",
  "assets/jezik-D3Ga_23F.js",
  "assets/kasirikasa-B6dSdNgc.js",
  "assets/kljucevi-DOlcbU9R.js",
  "assets/knjpregled-rHtLOf3N.js",
  "assets/komision-BQ92KzzJ.js",
  "assets/kompenzacije-BC1-Bwdr.js",
  "assets/konsolidacija-BdRUCpdF.js",
  "assets/kontniplanverzije-DB1J5PWx.js",
  "assets/korisnickipregledi-BLB4HBwq.js",
  "assets/kupcivpexcel-CT8t3JsF.js",
  "assets/menadzeranaliza-DHvne6sk.js",
  "assets/menadzerljudi-2n0OILuf.js",
  "assets/menadzernabavka-D4GPo9Lr.js",
  "assets/menadzertok-C3rNEr1Z.js",
  "assets/menadzervp-DMtEw8Al.js",
  "assets/mjestatroskaizvj-D0TvEFqb.js",
  "assets/mobilijar-ekrani-l5kAy5aC.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-cCGu-vcM.js",
  "assets/nabavka2714-2QVfrzgA.js",
  "assets/najam-DUK7GEHk.js",
  "assets/naljepnice-D-iF4_uO.js",
  "assets/naloziMenadzera-CQpqVN2D.js",
  "assets/naloziplacanja-rLVwid3g.js",
  "assets/nekretnine-D8S0dX2z.js",
  "assets/nlbizvod-BHA8sD1L.js",
  "assets/normativi-u_ttwq7P.js",
  "assets/obavezaracuna-CfkUIV-_.js",
  "assets/os2714-gItXb0-G.js",
  "assets/paketknj-DcQM-84h.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-CKaKmivk.js",
  "assets/pdfmaterijalno-B2_9vuhv.js",
  "assets/pdfnekretnine-DBR_sF3d.js",
  "assets/pdfservis-B6ER80XA.js",
  "assets/pdfzspnft-CrXf23eQ.js",
  "assets/pokazatelji-CHbw-p-t.js",
  "assets/povrati-U46TIe73.js",
  "assets/prekidaci-CI156RTn.js",
  "assets/pristigli-BoFkNusL.js",
  "assets/proizvodnja-JIJyFhON.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-Ba_lTHZv.js",
  "assets/rezerve-C3Oer2CM.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-ZTHLCqZD.js",
  "assets/robniizvj-BIvftPp6.js",
  "assets/robno2714-CuV-HWJC.js",
  "assets/ru-CPK_FZ0m.js",
  "assets/salterizvod-CZ6rfiqp.js",
  "assets/servisnalozi-vmWglC58.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-DyWIVj7p.js",
  "assets/tr-CJJmDZWl.js",
  "assets/ulazrobe-Ceg4IgZE.js",
  "assets/uvoznakalk-DzihhCGP.js",
  "assets/uvoznaloga-_GTge4ET.js",
  "assets/uvozps-znTkvt12.js",
  "assets/vaga-DhdML7oF.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-DRnNXkco.js",
  "assets/web-DhPJM5_9.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-Bs75NuV1.js",
  "assets/zspnft-l0-IU4sT.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-Cuf57p9f.js","assets/index-CLt0tGD-.css"]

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
