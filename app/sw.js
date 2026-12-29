// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.59"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-BJsO7Rp3.js",
  "assets/CjenovniciVP-CQFiMhGh.js",
  "assets/Devizno-gsjd5Fbp.js",
  "assets/Dobavljac-BgYHsIAp.js",
  "assets/EuPromet-DtrVOMDO.js",
  "assets/GkKontrole-DTeyM7Yn.js",
  "assets/GkMasovno-B-7zmi63.js",
  "assets/GkPartneri-BqlVN_a-.js",
  "assets/IzgledIspisa-Bgzb722_.js",
  "assets/Izgradnja-_fQnAXJK.js",
  "assets/IzvozPosebnihEvidencija-IdaX4cD2.js",
  "assets/KasaRacuni-Cdy3Ijll.js",
  "assets/KaseNalozi-Dtimn-nW.js",
  "assets/Komision-9iHpXvsR.js",
  "assets/Kompenzacije-BpGCvWRz.js",
  "assets/KontniPlanovi--s45n5ic.js",
  "assets/Korisnici-C8BbDawi.js",
  "assets/KreditiLizing-BGZDP4Ae.js",
  "assets/KupciVP-DvDUE1Eb.js",
  "assets/LjudiMenadzer-D7anAXUm.js",
  "assets/Materijal-DT2-rlv8.js",
  "assets/Maticni-De1e16yI.js",
  "assets/MenadzerRoba-CERcvmJN.js",
  "assets/MjestaTroska-3Ei3jpVG.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-BLVcqUly.js",
  "assets/NabavkaDobavljaci-C2rWep-3.js",
  "assets/Najam-D5m1VrU3.js",
  "assets/NalogGlavnom-ds9JE6Sa.js",
  "assets/NaloziMenadzera-B9bavhNa.js",
  "assets/NaloziPlacanja-D3htjPvq.js",
  "assets/NarudzbeKupaca-DJ0vqVdf.js",
  "assets/Nekretnine-D8rJMrMI.js",
  "assets/Normativi-Bo9EkcSN.js",
  "assets/OsDodaci-MXAvciBR.js",
  "assets/PaketKnjigovodje-UX1vtZcl.js",
  "assets/Pokazatelji-Bz9gdZEm.js",
  "assets/PorezOdbitakForma-DwTHTAqy.js",
  "assets/PorezOdbitakPregled-C2lMxw_-.js",
  "assets/Povrati-iCcxYSrr.js",
  "assets/PreglediPoslovanja--DBLyRVJ.js",
  "assets/Prigovori-CSG9yc4C.js",
  "assets/PrilagodiMeni-JWFBeHMV.js",
  "assets/Pristigli-cel82U2_.js",
  "assets/Proizvodnja-D8Z_iqfV.js",
  "assets/Projekti-CW8Q5VTL.js",
  "assets/PutniNalozi-8Wb70RO9.js",
  "assets/RadniNalozi--9W-9GrZ.js",
  "assets/RazmjenaFirmi-DJpkVS57.js",
  "assets/RedoviTroska-Bs4a-mVE.js",
  "assets/RobniIzvjestaji-0EaWg6PZ.js",
  "assets/RobnoVeze-D3JxVNJ0.js",
  "assets/SerijeArtikla-COZp3xpA.js",
  "assets/ServisPodesavanja-BfSFCmWg.js",
  "assets/Teren-Bltz8LbT.js",
  "assets/TragIzmjena-h5CW0fs-.js",
  "assets/Ugovori-BIPPM8MO.js",
  "assets/UlazRobe-pd4NYxqu.js",
  "assets/UvozNabavka-4D5xHBur.js",
  "assets/UvozNaloga-flZA3q9v.js",
  "assets/Vaga-C2JSNNSL.js",
  "assets/ZaPregled-eHDEFdjr.js",
  "assets/ZastitaPodataka-IvcOxhrU.js",
  "assets/ZatvaranjeKoraci-BxUTMDrx.js",
  "assets/ZatvaranjePerioda-C1asdO-s.js",
  "assets/Zspnft-AKwYH_Db.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-C28iBICs.js",
  "assets/agencijaIzvoz-BeZh8Cmp.js",
  "assets/agencijausluge-D1-xBnsD.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-raC1Ls_Y.js",
  "assets/brzoknjizenje-COIUbD2Z.js",
  "assets/cijene-CBq6-q1f.js",
  "assets/devizno-BL0I75F5.js",
  "assets/dobavljackrug-C9sPmHDg.js",
  "assets/dobavljacpaket-ChaeLONe.js",
  "assets/dobavljacprijem-Bz4sNLSE.js",
  "assets/dobavljacteren-D62CwZ-w.js",
  "assets/en-Bbw9A_wS.js",
  "assets/firmauzor-Cs5pKUZs.js",
  "assets/gkmasovno-_sqy5JDb.js",
  "assets/googleDrive-CLNNX96E.js",
  "assets/index-BUVW4M61.js",
  "assets/index-BcV1PAqc.js",
  "assets/index-CJ0pEsrN.js",
  "assets/index-CLt0tGD-.css",
  "assets/index-CzfG3BMY.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-SmIVBq74.js",
  "assets/index-gZaASawX.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-BlOYGON2.js",
  "assets/izvozposebnih-_iOqO7xw.js",
  "assets/jezik-B_n6UbmL.js",
  "assets/kasirikasa-DUnVR_5q.js",
  "assets/kljucevi-jZXtRAmq.js",
  "assets/knjpregled-CUtjEDKP.js",
  "assets/komision-Cr9GHgJo.js",
  "assets/kompenzacije-CrNdf6iZ.js",
  "assets/konsolidacija-Dx3fWYv2.js",
  "assets/kontniplanverzije-Bx-3WsPp.js",
  "assets/korisnickipregledi-BjVbVPj2.js",
  "assets/kupcivpexcel-D8qRXde6.js",
  "assets/menadzeranaliza-BtFMQwDl.js",
  "assets/menadzerljudi-DSMZI4eY.js",
  "assets/menadzernabavka-CiK76Z37.js",
  "assets/menadzertok-FjAgI99h.js",
  "assets/menadzervp-CYGsqTOE.js",
  "assets/mjestatroskaizvj-Be6naOm7.js",
  "assets/mobilijar-ekrani-IDByenAy.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-DqJ7YkvA.js",
  "assets/nabavka2714-CcbmBM7B.js",
  "assets/najam-CQC4aakX.js",
  "assets/naljepnice-DvQCblYb.js",
  "assets/naloziMenadzera-CV1-sgc3.js",
  "assets/naloziplacanja-CNjEE6k_.js",
  "assets/nekretnine-C-5Zevcj.js",
  "assets/nlbizvod-B_m98fJO.js",
  "assets/normativi-B_Lg8cYE.js",
  "assets/obavezaracuna-BQDoo80t.js",
  "assets/os2714-eMaWB2Bm.js",
  "assets/paketknj-B1uFOELs.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-BmgQY3Xu.js",
  "assets/pdfmaterijalno-D4JyzMJE.js",
  "assets/pdfnekretnine-DdFxKHfU.js",
  "assets/pdfservis-C5O4WmTn.js",
  "assets/pdfzspnft-DtCbKrFY.js",
  "assets/pokazatelji-DfwX6fZf.js",
  "assets/povrati-CZXGfXF9.js",
  "assets/prekidaci-DgOWQyNh.js",
  "assets/pristigli-DOKvTeN1.js",
  "assets/proizvodnja-Kg6AcuFr.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-ee-GpGKz.js",
  "assets/rezerve-CeGR-S-n.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-Dk68YXA1.js",
  "assets/robniizvj-C50P0N0u.js",
  "assets/robno2714-DdZN2RKb.js",
  "assets/ru-C5auDosC.js",
  "assets/salterizvod-DIevoHca.js",
  "assets/servisnalozi-CuatQy5n.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-BZ0JNj3R.js",
  "assets/tr-BJ0dcUNi.js",
  "assets/ulazrobe-3xGoBzN3.js",
  "assets/uvoznakalk-BLWB1CdM.js",
  "assets/uvoznaloga-Bt5s15DI.js",
  "assets/uvozps-NWNGO0pz.js",
  "assets/vaga-DezFG6n7.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/web-yf5mUZDk.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-CYLsq0qG.js",
  "assets/zspnft-CDfcXkpV.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-BUVW4M61.js","assets/index-CLt0tGD-.css"]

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
