// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.22"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-BxaGi6gN.js",
  "assets/CjenovniciVP-C6tYHGfw.js",
  "assets/Devizno-DnawGlNj.js",
  "assets/Dobavljac-DY3yela-.js",
  "assets/EuPromet-C9vHZcJu.js",
  "assets/GkKontrole-Ux63BsmF.js",
  "assets/GkMasovno-B_UGhgb1.js",
  "assets/GkPartneri-Csl5XKBZ.js",
  "assets/IzgledIspisa-D6yOpr_k.js",
  "assets/Izgradnja-BbqaijMR.js",
  "assets/IzvozPosebnihEvidencija-C1VwkxAv.js",
  "assets/KasaRacuni-BJcr9ffr.js",
  "assets/KaseNalozi-DTh5bQGj.js",
  "assets/Komision-DkYVhsMU.js",
  "assets/Kompenzacije-D0O-gOXw.js",
  "assets/KontniPlanovi-BHerUpaK.js",
  "assets/Korisnici-lmhGvunt.js",
  "assets/KreditiLizing-D2LUmQRg.js",
  "assets/KupciVP-ynHsN41q.js",
  "assets/LjudiMenadzer-BsO-XTrO.js",
  "assets/Materijal-Dxe_KEnJ.js",
  "assets/Maticni-CT6SOa39.js",
  "assets/MenadzerRoba-DgNqX4MN.js",
  "assets/MjestaTroska-DKIzcSxF.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-CbZiYka1.js",
  "assets/NabavkaDobavljaci-DiGgxqvM.js",
  "assets/NalogGlavnom-CwMZcEyl.js",
  "assets/NaloziMenadzera-sM2V5ntD.js",
  "assets/NaloziPlacanja-fFECtj6c.js",
  "assets/NarudzbeKupaca-BEIEOiL1.js",
  "assets/Nekretnine-Do_Zrxx_.js",
  "assets/Normativi-PT8SNPOa.js",
  "assets/OsDodaci-B14lPyzL.js",
  "assets/PinDijalog-Cxxfa0zs.js",
  "assets/Pokazatelji-B8SYo7SG.js",
  "assets/PorezOdbitakForma-WtQ8on22.js",
  "assets/PorezOdbitakPregled-ULt1tCht.js",
  "assets/Povrati-CDPM1kYL.js",
  "assets/PreglediPoslovanja-CjZQhWb0.js",
  "assets/Prigovori-CnPEoRiV.js",
  "assets/PrilagodiMeni-BjZFQ4Ft.js",
  "assets/Pristigli-DGuvv06c.js",
  "assets/Proizvodnja-BU0GNhRM.js",
  "assets/Projekti-BvzuZDH-.js",
  "assets/PutniNalozi-D4T3PuiF.js",
  "assets/RadniNalozi-DQlQsi8N.js",
  "assets/RazmjenaFirmi-DoDrNv09.js",
  "assets/RedoviTroska-DGrOlbip.js",
  "assets/RobniIzvjestaji-B76aGUw8.js",
  "assets/RobnoVeze-DAwZPUoL.js",
  "assets/SerijeArtikla-DDd4MZ1u.js",
  "assets/ServisPodesavanja-BcbnDepn.js",
  "assets/Teren-CFo-WWIZ.js",
  "assets/TragIzmjena-C5yf3fL3.js",
  "assets/Ugovori-B8JiIlD4.js",
  "assets/UlazRobe-B8isdcan.js",
  "assets/UvozNabavka-Bfixg5HF.js",
  "assets/UvozNaloga-Cf9JKaMO.js",
  "assets/Vaga-QxQ_WImq.js",
  "assets/ZaPregled-NiL74q2D.js",
  "assets/ZastitaPodataka-CUgC-97Z.js",
  "assets/ZatvaranjePerioda-Cc-GL9Qi.js",
  "assets/Zspnft-CncMf1N7.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-37lqwXOQ.js",
  "assets/agencijaIzvoz-D1ADYNjE.js",
  "assets/agencijausluge-Cp-J_O8x.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-StCMeBcZ.js",
  "assets/brzoknjizenje-Cds-QHoo.js",
  "assets/cijene-MTng-f2S.js",
  "assets/devizno-ned2OfY6.js",
  "assets/dobavljackrug-5x5dcz0O.js",
  "assets/dobavljacpaket-VvMaJC5I.js",
  "assets/dobavljacprijem-DUZN4INl.js",
  "assets/dobavljacteren-B1W4MCXK.js",
  "assets/en-CKKLLDiS.js",
  "assets/firmauzor-B0z5q8nu.js",
  "assets/gkmasovno-Czwu1Fjw.js",
  "assets/googleDrive-ZRw6JNHa.js",
  "assets/index-B7o9q6bk.js",
  "assets/index-BWEoC1He.css",
  "assets/index-Bi5sPmk6.js",
  "assets/index-Cxhg5kut.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-DofIvieP.js",
  "assets/index-QbybrdLH.js",
  "assets/index-ggsP5-uy.js",
  "assets/index-xuRbWkfN.js",
  "assets/izgradnja-DU5m79a3.js",
  "assets/izvozposebnih-fYNIlitB.js",
  "assets/jezik-BCgBTseP.js",
  "assets/kasenalozi-1gmhbkXY.js",
  "assets/kljucevi-DNQ53_1q.js",
  "assets/knjpregled-DlWG1VPW.js",
  "assets/komision-DEsJz2d9.js",
  "assets/kompenzacije-D5tcxjYJ.js",
  "assets/konsolidacija-BbQM4_M9.js",
  "assets/kontniplanverzije-3M6CljHe.js",
  "assets/korisnickipregledi-DU8eZ-LV.js",
  "assets/kupcivpexcel-DsrFgKVQ.js",
  "assets/menadzeranaliza-C9G64p8E.js",
  "assets/menadzerkljuc-D7dsEFYw.js",
  "assets/menadzerljudi-hsBOtjmB.js",
  "assets/menadzernabavka-5dsK3Sjt.js",
  "assets/menadzerroba-CUTF9yG8.js",
  "assets/menadzertok-DfoVI4YB.js",
  "assets/menadzervp-DGMD8FyW.js",
  "assets/mjestatroskaizvj-Dfbhvz02.js",
  "assets/mobilijar-ekrani-uFvg47IK.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-rwG_BYbD.js",
  "assets/nabavka2714-CEVCSoLd.js",
  "assets/naljepnice-Kb7e0Afj.js",
  "assets/naloziMenadzera-IwAjXR2Z.js",
  "assets/naloziplacanja-mPR_E7-d.js",
  "assets/nekretnine-VBVuWfqs.js",
  "assets/nlbizvod-BUcCFgx2.js",
  "assets/normativi-B0H2gIPe.js",
  "assets/obavezaracuna-DMMSUrxp.js",
  "assets/os2714-n_k3Anj1.js",
  "assets/pdf-radnik-BtRoVg8m.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-DUWcqbeY.js",
  "assets/pdfmaterijalno-DOIWmEuw.js",
  "assets/pdfnekretnine-C00R8-ME.js",
  "assets/pdfservis-DeUzf_R1.js",
  "assets/pdfzspnft-C3p-Ve6w.js",
  "assets/pokazatelji-DFNMJhcN.js",
  "assets/povrati-pfSOsa5C.js",
  "assets/pristigli-CDYOsDpb.js",
  "assets/proizvodnja-CUhRPilI.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-DL7PRULk.js",
  "assets/rezerve-BTlndlo7.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-DAg1C_d9.js",
  "assets/robniizvj-D80wb3VR.js",
  "assets/robno2714-Cxlre_rj.js",
  "assets/ru-BserFiXF.js",
  "assets/salterizvod-DFgCND7z.js",
  "assets/servisnalozi-Czs_jcYA.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-CcrZhqdc.js",
  "assets/tr-CfjTx1Up.js",
  "assets/ulazrobe-Bqf9nsZu.js",
  "assets/uvoznakalk-CMieWyHW.js",
  "assets/uvoznaloga-BrUjEUpO.js",
  "assets/vaga-IF1yPjoB.js",
  "assets/veza-firmi-zajednicko-KNKIBTFh.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-BaXc6Loe.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-CsMX3OV1.js",
  "assets/zspnft-CHrLOMjD.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-Cxhg5kut.js","assets/index-BWEoC1He.css"]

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
