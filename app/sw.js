// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.45"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-CvlP1FnB.js",
  "assets/CjenovniciVP-B3_9lmsa.js",
  "assets/Devizno-B8w5EvOP.js",
  "assets/Dobavljac-DX_EWJpB.js",
  "assets/EuPromet-CUn9NjRC.js",
  "assets/GkKontrole-nK-1SAkq.js",
  "assets/GkMasovno-DV3E8mFU.js",
  "assets/GkPartneri-Dci_GFr2.js",
  "assets/IzgledIspisa-CgEcfSsY.js",
  "assets/Izgradnja-Ci_GTNMT.js",
  "assets/IzvozPosebnihEvidencija-DP8E3gb8.js",
  "assets/KasaRacuni-BJvQJxim.js",
  "assets/KaseNalozi-ba8ltGKP.js",
  "assets/Komision-ypjAKRxG.js",
  "assets/Kompenzacije-CGUXSeOa.js",
  "assets/KontniPlanovi-BthKZn2F.js",
  "assets/Korisnici-Wb7MHRe6.js",
  "assets/KreditiLizing-D8Skv6Qg.js",
  "assets/KupciVP-BQHU-t89.js",
  "assets/LjudiMenadzer-t05mTz_s.js",
  "assets/Materijal-eTTwKQDF.js",
  "assets/Maticni-14npAUSy.js",
  "assets/MenadzerRoba-BaQ6VG3_.js",
  "assets/MjestaTroska-DJTuLozz.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-CT1H6_6c.js",
  "assets/NabavkaDobavljaci-BrXlK-Oj.js",
  "assets/Najam-CG2AEMj6.js",
  "assets/NalogGlavnom-q7JifeuD.js",
  "assets/NaloziMenadzera-C8rKLLjC.js",
  "assets/NaloziPlacanja-DLQQFahL.js",
  "assets/NarudzbeKupaca-CZ7NFOqJ.js",
  "assets/Nekretnine-Cc6clCSb.js",
  "assets/Normativi-uWTqS4WN.js",
  "assets/OsDodaci-Bp5A_jTe.js",
  "assets/PaketKnjigovodje-BXNcnMz7.js",
  "assets/Pokazatelji-DkjM6ZtF.js",
  "assets/PorezOdbitakForma-DL2L6BJW.js",
  "assets/PorezOdbitakPregled-C09Qy9v2.js",
  "assets/Povrati-BjGwT6Zk.js",
  "assets/PreglediPoslovanja-CIdfU4Cs.js",
  "assets/Prigovori-HfV5--oO.js",
  "assets/PrilagodiMeni-CZjVy5Zo.js",
  "assets/Pristigli-DrhNDhb-.js",
  "assets/Proizvodnja-XFYI2s71.js",
  "assets/Projekti-C5D-nHVM.js",
  "assets/PutniNalozi-aSWXPAuz.js",
  "assets/RadniNalozi-DZbWYBym.js",
  "assets/RazmjenaFirmi-D8V_jt_K.js",
  "assets/RedoviTroska-DDsWUiDH.js",
  "assets/RobniIzvjestaji-BCVUx-BW.js",
  "assets/RobnoVeze-Cy82KMJo.js",
  "assets/SerijeArtikla-B4CyZBX3.js",
  "assets/ServisPodesavanja-BzBBUfNP.js",
  "assets/Teren-D4vCFqMm.js",
  "assets/TragIzmjena-CvxkecGZ.js",
  "assets/Ugovori-BoVQL3n6.js",
  "assets/UlazRobe-CjIVFV5D.js",
  "assets/UvozNabavka-CqYBCB02.js",
  "assets/UvozNaloga-CYXoSVks.js",
  "assets/Vaga-B-WdED9f.js",
  "assets/ZaPregled-JpizDrR4.js",
  "assets/ZastitaPodataka-a4iX1ktz.js",
  "assets/ZatvaranjeKoraci-B6hc_D-0.js",
  "assets/ZatvaranjePerioda-CF7vQuSS.js",
  "assets/Zspnft-BP2ZDy38.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-DNScaaXa.js",
  "assets/agencijaIzvoz-D6wX08fV.js",
  "assets/agencijausluge-D1p5pioR.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-Bo_B6q_D.js",
  "assets/brzoknjizenje-C_PFpS8R.js",
  "assets/cijene-BkD_Ln6c.js",
  "assets/devizno-C2DYRmrR.js",
  "assets/dobavljackrug-CltK1BGr.js",
  "assets/dobavljacpaket-B9pGb278.js",
  "assets/dobavljacprijem-BopMIVok.js",
  "assets/dobavljacteren-DpSZK_oK.js",
  "assets/en-DtKiEate.js",
  "assets/firmauzor-Bw2yf9Lp.js",
  "assets/gkmasovno-BF_RjxJN.js",
  "assets/googleDrive-CkYsf0BO.js",
  "assets/index-826a0mwK.js",
  "assets/index-B0dXlROc.js",
  "assets/index-B2-KvXJ6.js",
  "assets/index-B5dPrTWz.js",
  "assets/index-BWEoC1He.css",
  "assets/index-CaBuqoQ2.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-ggsP5-uy.js",
  "assets/index-usZmKX2h.js",
  "assets/izgradnja-CQ8wYex3.js",
  "assets/izvozposebnih-DQy5Awz7.js",
  "assets/jezik-Cnt5RgsX.js",
  "assets/kasirikasa-c4uP_43W.js",
  "assets/kljucevi-kaxxKAsc.js",
  "assets/knjpregled-Cnmm0Ax3.js",
  "assets/komision-B2Q71VyV.js",
  "assets/kompenzacije-DZ4u3xa1.js",
  "assets/konsolidacija-DxJaXi8o.js",
  "assets/kontniplanverzije-CQedTio5.js",
  "assets/korisnickipregledi-HpRnjtIV.js",
  "assets/kupcivpexcel-D0iPTj9o.js",
  "assets/menadzeranaliza-YPcf87y6.js",
  "assets/menadzerljudi-CE5j-KEx.js",
  "assets/menadzernabavka-CzZ4mZIG.js",
  "assets/menadzertok-DZfNSmRO.js",
  "assets/menadzervp-DgJ7iNvn.js",
  "assets/mjestatroskaizvj-CrFZKPIj.js",
  "assets/mobilijar-ekrani-Cl09z5aM.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-C4w0y70l.js",
  "assets/nabavka2714-5_q25I0-.js",
  "assets/najam-BJHNZ6wC.js",
  "assets/naljepnice-B7r6BU3s.js",
  "assets/naloziMenadzera-besSzSKa.js",
  "assets/naloziplacanja-26o-5-4B.js",
  "assets/nekretnine-fsrqevYH.js",
  "assets/nlbizvod-D8lwVoT-.js",
  "assets/normativi-DS4Ye1Sm.js",
  "assets/obavezaracuna-CAtEC3N_.js",
  "assets/os2714-BfAl9Spz.js",
  "assets/paketknj-Cr8oAtd1.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-CrAAIEIi.js",
  "assets/pdfmaterijalno-D-OMcAuJ.js",
  "assets/pdfnekretnine-DsqfMKjT.js",
  "assets/pdfservis-DsVpzwVj.js",
  "assets/pdfzspnft-DVOgEB1y.js",
  "assets/pokazatelji-BrLKmnIw.js",
  "assets/povrati-Dbx9iIVY.js",
  "assets/pristigli-DikdPLHC.js",
  "assets/proizvodnja-5ni3wUZ4.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-B9wSPdVS.js",
  "assets/rezerve-D4mZE8UN.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-fm7sqME6.js",
  "assets/robniizvj-D-veVHVM.js",
  "assets/robno2714-B1N4u7mE.js",
  "assets/ru-5NK6aPm8.js",
  "assets/salterizvod-JHj-QCN0.js",
  "assets/servisnalozi-DnzBQOAo.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-3MVmlJaT.js",
  "assets/tr-F77TNBY_.js",
  "assets/ulazrobe-Gff6sdwH.js",
  "assets/uvoznakalk-j7ZoEn34.js",
  "assets/uvoznaloga-7ppOr8Va.js",
  "assets/uvozps-EQ3OwuRA.js",
  "assets/vaga-LgN-lnMI.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-BgShzgKc.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-eRd4Ggs3.js",
  "assets/zspnft-CD3vDEiM.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-B2-KvXJ6.js","assets/index-BWEoC1He.css"]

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
