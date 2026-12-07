// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.23"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-ClwwSRLl.js",
  "assets/CjenovniciVP-BbqpaL-r.js",
  "assets/Devizno-ke80Zjad.js",
  "assets/Dobavljac-BtdezvP1.js",
  "assets/EuPromet-BaLxlyYH.js",
  "assets/GkKontrole-BpSbhoUb.js",
  "assets/GkMasovno-CbecoarF.js",
  "assets/GkPartneri-C6VW0k0K.js",
  "assets/IzgledIspisa-Ca5MJ4cj.js",
  "assets/Izgradnja-Ct13L57L.js",
  "assets/IzvozPosebnihEvidencija-BgkA-yoy.js",
  "assets/KasaRacuni-CCTkHEw1.js",
  "assets/KaseNalozi-BtUELDYs.js",
  "assets/Komision-pZHWeb4u.js",
  "assets/Kompenzacije-DnmoIjxS.js",
  "assets/KontniPlanovi-Dp6pYmhy.js",
  "assets/Korisnici-CMb8rD8o.js",
  "assets/KreditiLizing-DW_d1Q2G.js",
  "assets/KupciVP-BcZo2lgZ.js",
  "assets/LjudiMenadzer-CPFjy5Uc.js",
  "assets/Materijal-DKneDPSj.js",
  "assets/Maticni-ClnBiI6j.js",
  "assets/MenadzerRoba-C271y0B7.js",
  "assets/MjestaTroska-DHaI_V1x.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-C0PyOCS1.js",
  "assets/NabavkaDobavljaci-DrgIJbHb.js",
  "assets/NalogGlavnom-BkvuHn7Z.js",
  "assets/NaloziMenadzera-Ceb1tsty.js",
  "assets/NaloziPlacanja-DQqjKlDL.js",
  "assets/NarudzbeKupaca-Cb-IYQse.js",
  "assets/Nekretnine-CEre4AbK.js",
  "assets/Normativi-DmK1DEz7.js",
  "assets/OsDodaci-CC2WdRlM.js",
  "assets/PinDijalog-BrkU13HD.js",
  "assets/Pokazatelji-Cr1Zx6yB.js",
  "assets/PorezOdbitakForma-C6IZ29gH.js",
  "assets/PorezOdbitakPregled-BGs6G4f-.js",
  "assets/Povrati-B3E14gpl.js",
  "assets/PreglediPoslovanja-w3PGC2FD.js",
  "assets/Prigovori-D8FbjiLa.js",
  "assets/PrilagodiMeni-T6auE6PT.js",
  "assets/Pristigli-guYeJSvq.js",
  "assets/Proizvodnja-Dbis3gCU.js",
  "assets/Projekti-DzF5uvLF.js",
  "assets/PutniNalozi-DwTbxL7K.js",
  "assets/RadniNalozi-DovxUWo3.js",
  "assets/RazmjenaFirmi-BIOWm10T.js",
  "assets/RedoviTroska-wpE3QLW9.js",
  "assets/RobniIzvjestaji-DjxIb3jh.js",
  "assets/RobnoVeze-zLoRkI63.js",
  "assets/SerijeArtikla-Bu3qUwKP.js",
  "assets/ServisPodesavanja-COpZbHUY.js",
  "assets/Teren-CmBXeTnY.js",
  "assets/TragIzmjena-CssfRBQG.js",
  "assets/Ugovori-CTGQfVIk.js",
  "assets/UlazRobe-DJ0oSiqy.js",
  "assets/UvozNabavka-DTXX_dja.js",
  "assets/UvozNaloga-DP-UHXRz.js",
  "assets/Vaga-C-G2lBHw.js",
  "assets/ZaPregled-CfAkw3vS.js",
  "assets/ZastitaPodataka-D5I3syhZ.js",
  "assets/ZatvaranjePerioda-B4oMjwSC.js",
  "assets/Zspnft-BMBjxO0W.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-BPz-T-8x.js",
  "assets/agencijaIzvoz-BLWTWt6K.js",
  "assets/agencijausluge-DkvvYy_A.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-CqCJHO8U.js",
  "assets/brzoknjizenje-BLq_Qd2R.js",
  "assets/cijene-C8RFYRr4.js",
  "assets/devizno-DJ6TuJcY.js",
  "assets/dobavljackrug-BbtcYr0a.js",
  "assets/dobavljacpaket-DpYdE1Yu.js",
  "assets/dobavljacprijem-BkQvnQ8v.js",
  "assets/dobavljacteren-C0JYKnnP.js",
  "assets/en-C_czY8C8.js",
  "assets/firmauzor-Di3AJ-3h.js",
  "assets/gkmasovno-pE4royYG.js",
  "assets/googleDrive-3GOgUNHA.js",
  "assets/index-BCDdzjAT.js",
  "assets/index-BMiILkEA.js",
  "assets/index-BNyyiKon.js",
  "assets/index-BWEoC1He.css",
  "assets/index-CAWcn8fg.js",
  "assets/index-D2YUVOUJ.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-ekd9274_.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-CJJH7ZKz.js",
  "assets/izvozposebnih-o4Rcdl1s.js",
  "assets/jezik-DKE_zrjS.js",
  "assets/kasenalozi-CiMAJG-Y.js",
  "assets/kljucevi-DYT-CQAE.js",
  "assets/knjpregled-BOXVwbm-.js",
  "assets/komision-DW4fZ-Ur.js",
  "assets/kompenzacije-BO9GNO_O.js",
  "assets/konsolidacija-CnkT0AAo.js",
  "assets/kontniplanverzije-94vgNuLY.js",
  "assets/korisnickipregledi-mvwAwXdr.js",
  "assets/kupcivpexcel-D7z2iIg5.js",
  "assets/menadzeranaliza-DbFoMahI.js",
  "assets/menadzerkljuc-D7dsEFYw.js",
  "assets/menadzerljudi-Dj9jWpcR.js",
  "assets/menadzernabavka-DAXz88Yf.js",
  "assets/menadzerroba-Bs7jJPYd.js",
  "assets/menadzertok-BtZ8JbmA.js",
  "assets/menadzervp-CHKoDQ8N.js",
  "assets/mjestatroskaizvj-58Wk1GdC.js",
  "assets/mobilijar-ekrani-7JeWCgg9.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-BtefmQdA.js",
  "assets/nabavka2714-Bi5h-U2c.js",
  "assets/naljepnice-DWhCjGqB.js",
  "assets/naloziMenadzera-BdbrXQdV.js",
  "assets/naloziplacanja-wqVIlr5Q.js",
  "assets/nekretnine-D3bfKzNN.js",
  "assets/nlbizvod-MOmwPeUf.js",
  "assets/normativi-BZrqQStf.js",
  "assets/obavezaracuna-DY6Xgb5a.js",
  "assets/os2714-DglQSKDm.js",
  "assets/pdf-radnik-BtRoVg8m.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-DtUdvofW.js",
  "assets/pdfmaterijalno-DKOY-gCt.js",
  "assets/pdfnekretnine-RcAglw92.js",
  "assets/pdfservis-BzD71bJa.js",
  "assets/pdfzspnft-CjvnMJzg.js",
  "assets/pokazatelji-DGJ5DVVX.js",
  "assets/povrati-dih_LQar.js",
  "assets/pristigli-CD8XQVoR.js",
  "assets/proizvodnja-l_I-KzoW.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-BGbCOrpG.js",
  "assets/rezerve-CLhuxigs.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-Ofpt1eVy.js",
  "assets/robniizvj-a8DBen2o.js",
  "assets/robno2714-Ck_7gfEh.js",
  "assets/ru-_FtB9oGB.js",
  "assets/salterizvod-9jSbE8wh.js",
  "assets/servisnalozi-BkyfR3VS.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-BlMCPV3R.js",
  "assets/tr-BvQmpdLu.js",
  "assets/ulazrobe-lm_e4Prv.js",
  "assets/uvoznakalk-Da2CtSkw.js",
  "assets/uvoznaloga-DZLCUZca.js",
  "assets/vaga-DJwc3Ti5.js",
  "assets/veza-firmi-zajednicko-KNKIBTFh.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-BgAiJi7X.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-DYCcy7IQ.js",
  "assets/zspnft-CNbzSqU7.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-BNyyiKon.js","assets/index-BWEoC1He.css"]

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
