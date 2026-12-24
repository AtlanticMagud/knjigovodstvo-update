// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.46"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-BOewC2gX.js",
  "assets/CjenovniciVP-DSEJ50_p.js",
  "assets/Devizno-CAAk5y4C.js",
  "assets/Dobavljac-Qs2_y0wt.js",
  "assets/EuPromet-B5pHN0fM.js",
  "assets/GkKontrole-BuP5JrPu.js",
  "assets/GkMasovno-GBxT2d0X.js",
  "assets/GkPartneri-9hGM15LG.js",
  "assets/IzgledIspisa-CbsmBo2s.js",
  "assets/Izgradnja-DrAR_YL5.js",
  "assets/IzvozPosebnihEvidencija-Bn4owv13.js",
  "assets/KasaRacuni-DFLo4srm.js",
  "assets/KaseNalozi-CyPpjaj6.js",
  "assets/Komision-Bu0G-Fgr.js",
  "assets/Kompenzacije-dMSg1mHJ.js",
  "assets/KontniPlanovi-rUaHVGzE.js",
  "assets/Korisnici-sbuzkhHi.js",
  "assets/KreditiLizing-DU4MGFQK.js",
  "assets/KupciVP-BnTVzQ53.js",
  "assets/LjudiMenadzer-b6FcrI_R.js",
  "assets/Materijal-CJmhedjv.js",
  "assets/Maticni-CdKVYIO4.js",
  "assets/MenadzerRoba-1Q_WkOZg.js",
  "assets/MjestaTroska-BorcSdLd.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-ClGWgSeZ.js",
  "assets/NabavkaDobavljaci-Du-dbm9X.js",
  "assets/Najam-DwFpJ6Il.js",
  "assets/NalogGlavnom-Bm_rvee-.js",
  "assets/NaloziMenadzera-TLNwByl3.js",
  "assets/NaloziPlacanja-DV7D1CFK.js",
  "assets/NarudzbeKupaca-BlM4E-nI.js",
  "assets/Nekretnine-B3bRhnmU.js",
  "assets/Normativi-BmjyUAVt.js",
  "assets/OsDodaci-Dbsn_Klb.js",
  "assets/PaketKnjigovodje-D91rVV2B.js",
  "assets/Pokazatelji-wiGvfCSF.js",
  "assets/PorezOdbitakForma-DBA4Uu2E.js",
  "assets/PorezOdbitakPregled-C1N5VtoE.js",
  "assets/Povrati-Zdc_8LGD.js",
  "assets/PreglediPoslovanja-B69P8-vf.js",
  "assets/Prigovori-DTSW0wii.js",
  "assets/PrilagodiMeni-BmrqViZf.js",
  "assets/Pristigli-D1MhvA0o.js",
  "assets/Proizvodnja-DIWmAY7V.js",
  "assets/Projekti-DtA3Jnoa.js",
  "assets/PutniNalozi-DdUBneX5.js",
  "assets/RadniNalozi-DEPhYvCJ.js",
  "assets/RazmjenaFirmi-Q_N4x27b.js",
  "assets/RedoviTroska-CqfTgQom.js",
  "assets/RobniIzvjestaji-D3S5cFFn.js",
  "assets/RobnoVeze-BWtPD8J8.js",
  "assets/SerijeArtikla-C5ekhYDS.js",
  "assets/ServisPodesavanja-ad3LKRIW.js",
  "assets/Teren--fzUlisK.js",
  "assets/TragIzmjena-nDd0FF74.js",
  "assets/Ugovori-D_uNtJUG.js",
  "assets/UlazRobe-B80pgNhi.js",
  "assets/UvozNabavka-CHFPSRI9.js",
  "assets/UvozNaloga-BfR-4rjV.js",
  "assets/Vaga-CtLPAYtj.js",
  "assets/ZaPregled-Noauz9Uw.js",
  "assets/ZastitaPodataka-CFoAcT5z.js",
  "assets/ZatvaranjeKoraci-Dw2dj_JO.js",
  "assets/ZatvaranjePerioda-CDZXd1qk.js",
  "assets/Zspnft-DYzhRGkb.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-CbKmdL40.js",
  "assets/agencijaIzvoz-C665p7pJ.js",
  "assets/agencijausluge-BEBsj_ma.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-D6f6RN18.js",
  "assets/brzoknjizenje-C_iriWLU.js",
  "assets/cijene-UuePFM11.js",
  "assets/devizno-CqFEiKKG.js",
  "assets/dobavljackrug-CvQ9cwVy.js",
  "assets/dobavljacpaket-BegKkmM2.js",
  "assets/dobavljacprijem-BW6pVI0L.js",
  "assets/dobavljacteren-Ct49AXHH.js",
  "assets/en-DyJY7a_-.js",
  "assets/firmauzor-DCDpGow2.js",
  "assets/gkmasovno-_lsYysz5.js",
  "assets/googleDrive-BxkAHBJB.js",
  "assets/index-9D9p448k.js",
  "assets/index-BKfUxTkJ.js",
  "assets/index-C3LkKRoL.js",
  "assets/index-D9TuyHSf.js",
  "assets/index-DL1g9OpZ.css",
  "assets/index-DNzFMgCo.js",
  "assets/index-DYrw6tBL.js",
  "assets/index-ggsP5-uy.js",
  "assets/index-r7S7rkae.js",
  "assets/izgradnja-Cxu4KDnp.js",
  "assets/izvozposebnih-gNYxDTSD.js",
  "assets/jezik-BVxmuClC.js",
  "assets/kasirikasa-COZdOdpH.js",
  "assets/kljucevi-DhZ2-Vp8.js",
  "assets/knjpregled-ChyRISZO.js",
  "assets/komision-y-uupIt2.js",
  "assets/kompenzacije-CFJ87h1o.js",
  "assets/konsolidacija-O14PxAB7.js",
  "assets/kontniplanverzije-DY-xiDor.js",
  "assets/korisnickipregledi-DKlVVjL2.js",
  "assets/kupcivpexcel-DGNLVSoi.js",
  "assets/menadzeranaliza-YHdaIyP7.js",
  "assets/menadzerljudi-HoXvgKFq.js",
  "assets/menadzernabavka-Cu0cISUn.js",
  "assets/menadzertok-Balrw6J2.js",
  "assets/menadzervp-q4ze9TQu.js",
  "assets/mjestatroskaizvj-CAMXJS_S.js",
  "assets/mobilijar-ekrani-WbuaCgSv.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-BzZHatGy.js",
  "assets/nabavka2714-BlQOaee0.js",
  "assets/najam-CyRYJIOS.js",
  "assets/naljepnice-uCy3xew9.js",
  "assets/naloziMenadzera-B624Jiyz.js",
  "assets/naloziplacanja-IVjQV5Mt.js",
  "assets/nekretnine-CaOLi1o0.js",
  "assets/nlbizvod-VD1tWm5z.js",
  "assets/normativi-Xw-oChle.js",
  "assets/obavezaracuna-ByXr9J33.js",
  "assets/os2714-4qbshMg9.js",
  "assets/paketknj-BjCpv7mv.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-BYXyYVei.js",
  "assets/pdfmaterijalno-BZNr3viB.js",
  "assets/pdfnekretnine-Q2i8y7te.js",
  "assets/pdfservis-b53RGhTy.js",
  "assets/pdfzspnft-C6DyuRI9.js",
  "assets/pokazatelji-C7W68M89.js",
  "assets/povrati-qxhCX1sg.js",
  "assets/pristigli-BHW2Bbjx.js",
  "assets/proizvodnja-Cpy8HV0n.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-BI7VsUMf.js",
  "assets/rezerve-fxj9J-rA.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-Dv-KBAQ8.js",
  "assets/robniizvj-CzylsR-A.js",
  "assets/robno2714-DCe2YEg4.js",
  "assets/ru-DXtLZC8A.js",
  "assets/salterizvod-Da6wVsJB.js",
  "assets/servisnalozi-DpEbU5-h.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-DMddxETP.js",
  "assets/tr-C5pWpJxy.js",
  "assets/ulazrobe-BdyIAMWa.js",
  "assets/uvoznakalk-E0It8ITl.js",
  "assets/uvoznaloga-udbGfWGO.js",
  "assets/uvozps-DBNREQHT.js",
  "assets/vaga-B2ZJKR56.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-D0kyRGEE.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-DhSzZap1.js",
  "assets/zspnft-CmyfHgcj.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-C3LkKRoL.js","assets/index-DL1g9OpZ.css"]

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
