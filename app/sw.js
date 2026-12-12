// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.32"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-Cni_QSTK.js",
  "assets/CjenovniciVP-D-qFWDEv.js",
  "assets/Devizno-DB7BCgk0.js",
  "assets/Dobavljac-BmJUQLce.js",
  "assets/EuPromet-DXAxmUAA.js",
  "assets/GkKontrole-UCbtPXxk.js",
  "assets/GkMasovno-DioYGeID.js",
  "assets/GkPartneri-Bz47zaOH.js",
  "assets/IzgledIspisa-CS69WO_g.js",
  "assets/Izgradnja-DrAx9soa.js",
  "assets/IzvozPosebnihEvidencija-BcWDipoX.js",
  "assets/KasaRacuni-98_fhns8.js",
  "assets/KaseNalozi-DIWqjc18.js",
  "assets/Komision-UkL5lE-l.js",
  "assets/Kompenzacije-BbDqK_iI.js",
  "assets/KontniPlanovi-BXWfkpmq.js",
  "assets/Korisnici-BNCg2w7J.js",
  "assets/KreditiLizing-BtORMDOn.js",
  "assets/KupciVP-Co90b0xd.js",
  "assets/LjudiMenadzer-DSYWixPh.js",
  "assets/Materijal-Co2EwV1h.js",
  "assets/Maticni-BGHoxjLP.js",
  "assets/MenadzerRoba-B9csFUVz.js",
  "assets/MjestaTroska-vPQFaV4E.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-BxxyAa1s.js",
  "assets/NabavkaDobavljaci-CGXypPYZ.js",
  "assets/Najam-Ds4C3QTT.js",
  "assets/NalogGlavnom-jd60Gu16.js",
  "assets/NaloziMenadzera-B1gi_bFs.js",
  "assets/NaloziPlacanja-BMyZfiuD.js",
  "assets/NarudzbeKupaca-DeBGGwwZ.js",
  "assets/Nekretnine--mQ-Hf9p.js",
  "assets/Normativi-DRy4lTDd.js",
  "assets/OsDodaci-CglGmTa1.js",
  "assets/PaketKnjigovodje-CsJldQUe.js",
  "assets/Pokazatelji-Bz9F_Y8a.js",
  "assets/PorezOdbitakForma-C9idiyxE.js",
  "assets/PorezOdbitakPregled-BC5qposC.js",
  "assets/Povrati-e-p8eWP4.js",
  "assets/PreglediPoslovanja-BSfBLauU.js",
  "assets/Prigovori-DFcDEgPf.js",
  "assets/PrilagodiMeni-B48zUJ2r.js",
  "assets/Pristigli-q1duywzc.js",
  "assets/Proizvodnja-Bs15GsQq.js",
  "assets/Projekti-C7ymAYKm.js",
  "assets/PutniNalozi-DdFtJBvY.js",
  "assets/RadniNalozi-DdCZADJ_.js",
  "assets/RazmjenaFirmi-vi27SXy0.js",
  "assets/RedoviTroska-yOd0pD6L.js",
  "assets/RobniIzvjestaji-CapMbvk3.js",
  "assets/RobnoVeze-4w-MVqnB.js",
  "assets/SerijeArtikla-KPDd6piQ.js",
  "assets/ServisPodesavanja-JXeokyr2.js",
  "assets/Teren-C8sHZSAp.js",
  "assets/TragIzmjena-BUlPXT8v.js",
  "assets/Ugovori-TNqMsSJQ.js",
  "assets/UlazRobe-CwlnSYVl.js",
  "assets/UvozNabavka-z-Qt7c4K.js",
  "assets/UvozNaloga-BwqOaog3.js",
  "assets/Vaga-BJA9DW96.js",
  "assets/ZaPregled-DC-TkuEz.js",
  "assets/ZastitaPodataka-M-fIsXsb.js",
  "assets/ZatvaranjePerioda-D5RnIzKP.js",
  "assets/Zspnft-CBPoazSQ.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-W7i4sThL.js",
  "assets/agencijaIzvoz-BhjaDQUw.js",
  "assets/agencijausluge-arAUTet9.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-0fK-deEh.js",
  "assets/brzoknjizenje-BE3XD_Ot.js",
  "assets/cijene-COs_7oZ_.js",
  "assets/devizno-CSqhHHXE.js",
  "assets/dobavljackrug-Bd6nUOm8.js",
  "assets/dobavljacpaket-CPXN-efi.js",
  "assets/dobavljacprijem-Dhxn2D7-.js",
  "assets/dobavljacteren-B4cRRFAJ.js",
  "assets/en-Bzo5yny-.js",
  "assets/firmauzor-C9QmXpsh.js",
  "assets/gkmasovno-D0uWyNEY.js",
  "assets/googleDrive-fT1FO15-.js",
  "assets/index-BOQSnOrT.js",
  "assets/index-BWEoC1He.css",
  "assets/index-BrUEBcQe.js",
  "assets/index-CHN4SYn2.js",
  "assets/index-CYcB7qVf.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-EhH-I8cE.js",
  "assets/index-ggsP5-uy.js",
  "assets/index-yan66Uhf.js",
  "assets/izgradnja-gWAy6oj3.js",
  "assets/izvozposebnih-DDsdq9J7.js",
  "assets/jezik-BIxHjvk2.js",
  "assets/kasenalozi-aiAra1tI.js",
  "assets/kljucevi-DkZudaa4.js",
  "assets/knjpregled-CRL5cBMV.js",
  "assets/komision-DEhShmnR.js",
  "assets/kompenzacije-DL6eXdIG.js",
  "assets/konsolidacija-C3PbZ0B8.js",
  "assets/kontniplanverzije-IJQh9NiQ.js",
  "assets/korisnickipregledi-wDH4zTX-.js",
  "assets/kupcivpexcel-CvYuBqgr.js",
  "assets/menadzeranaliza-CuTnVR34.js",
  "assets/menadzerkljuc-D7dsEFYw.js",
  "assets/menadzerljudi-Dtt2tL1D.js",
  "assets/menadzernabavka-BpT7dU4l.js",
  "assets/menadzerroba-Dn-7Us86.js",
  "assets/menadzertok-Pnme9QqN.js",
  "assets/menadzervp-rRKp2bru.js",
  "assets/mjestatroskaizvj-GYSHlyOQ.js",
  "assets/mobilijar-ekrani-DgxUPqLu.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-BBnqPOKP.js",
  "assets/nabavka2714-C8oWUjzZ.js",
  "assets/najam-B9sg5pW8.js",
  "assets/naljepnice-wXksh3zy.js",
  "assets/naloziMenadzera-BGf5QWVq.js",
  "assets/naloziplacanja-CmvgZ9lo.js",
  "assets/nekretnine-BhDJ5JZj.js",
  "assets/nlbizvod-D3GATEW9.js",
  "assets/normativi-DNVbW1PF.js",
  "assets/obavezaracuna-Baf4rbx9.js",
  "assets/os2714-CP6-VMa7.js",
  "assets/paketknj-D_gR44U-.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-Dialz0sG.js",
  "assets/pdfmaterijalno-vr5Y2aJZ.js",
  "assets/pdfnekretnine-rJgbubvU.js",
  "assets/pdfservis-BWZZAZq5.js",
  "assets/pdfzspnft-D95Z7nF3.js",
  "assets/pokazatelji-BtsdIrvJ.js",
  "assets/povrati-OQvhjgrb.js",
  "assets/pristigli-BNAgyVp7.js",
  "assets/proizvodnja-DbDA8fjy.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-Cdo0l1sj.js",
  "assets/rezerve-Bd-Be7Kw.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-BvrN30s-.js",
  "assets/robniizvj-ePaKrCiL.js",
  "assets/robno2714-C7Y1J5K_.js",
  "assets/ru-CVch8-J5.js",
  "assets/salterizvod-C-fFpb_n.js",
  "assets/servisnalozi-Bt3TnK0M.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-5CKuoEwS.js",
  "assets/tr-DLsp_1nc.js",
  "assets/ulazrobe-DzHk43M5.js",
  "assets/uvoznakalk-BaHfCdOQ.js",
  "assets/uvoznaloga-f9vS8bS0.js",
  "assets/vaga-Zv8z8OKZ.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-C5ZomOiN.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-CozQEAFZ.js",
  "assets/zspnft-Ce58ElN7.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-EhH-I8cE.js","assets/index-BWEoC1He.css"]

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
