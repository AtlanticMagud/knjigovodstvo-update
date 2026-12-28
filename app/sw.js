// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.58"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-DUPzJmki.js",
  "assets/CjenovniciVP-yY5vDkcj.js",
  "assets/Devizno-79ctRLji.js",
  "assets/Dobavljac-Be3e2i_o.js",
  "assets/EuPromet-Bl5XtX6u.js",
  "assets/GkKontrole-D8Ml1ghQ.js",
  "assets/GkMasovno-CszGvwJ_.js",
  "assets/GkPartneri-CHf8IPc5.js",
  "assets/IzgledIspisa-BH02U_LQ.js",
  "assets/Izgradnja-xkPvEPnc.js",
  "assets/IzvozPosebnihEvidencija-mtnUZI-3.js",
  "assets/KasaRacuni-Dvmp_N5t.js",
  "assets/KaseNalozi-CSHBFO1s.js",
  "assets/Komision-DP5-3MTy.js",
  "assets/Kompenzacije-PLX35iZy.js",
  "assets/KontniPlanovi-D5ckpl59.js",
  "assets/Korisnici-B_KWy0Xo.js",
  "assets/KreditiLizing-DCvzGDrY.js",
  "assets/KupciVP-EnX3kPys.js",
  "assets/LjudiMenadzer-IbKny0Dy.js",
  "assets/Materijal-KCm5k9RM.js",
  "assets/Maticni-BjsdyLIs.js",
  "assets/MenadzerRoba-BF9iCX-n.js",
  "assets/MjestaTroska-BibrPDe3.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-e3LvjGPp.js",
  "assets/NabavkaDobavljaci-nETY4JBH.js",
  "assets/Najam-ChGk1gTN.js",
  "assets/NalogGlavnom-LSDIHH-N.js",
  "assets/NaloziMenadzera-KCEp8Alr.js",
  "assets/NaloziPlacanja-CyRWEvXg.js",
  "assets/NarudzbeKupaca-BRtyplyq.js",
  "assets/Nekretnine-BpHgUMd3.js",
  "assets/Normativi-CbDAEoMI.js",
  "assets/OsDodaci-k5xAs7vN.js",
  "assets/PaketKnjigovodje-DOSc_Beu.js",
  "assets/Pokazatelji-DXz8w_6v.js",
  "assets/PorezOdbitakForma-B9Cwwjdt.js",
  "assets/PorezOdbitakPregled-C2oOQ0OU.js",
  "assets/Povrati-C1b-Sc0i.js",
  "assets/PreglediPoslovanja-BNLFNDt5.js",
  "assets/Prigovori-C2JtKo0W.js",
  "assets/PrilagodiMeni-Dl3E4FQx.js",
  "assets/Pristigli-Bwr6ene9.js",
  "assets/Proizvodnja-DHm0FiBI.js",
  "assets/Projekti-ARBVEdZs.js",
  "assets/PutniNalozi-BExRiaG-.js",
  "assets/RadniNalozi-CX096zKH.js",
  "assets/RazmjenaFirmi-C017XREH.js",
  "assets/RedoviTroska-B3poNSaN.js",
  "assets/RobniIzvjestaji-edtdVzkh.js",
  "assets/RobnoVeze-DATLya_k.js",
  "assets/SerijeArtikla-onZWGZQw.js",
  "assets/ServisPodesavanja-BWbfjORf.js",
  "assets/Teren-wPE1geqK.js",
  "assets/TragIzmjena-DCr2pdhd.js",
  "assets/Ugovori-DmBZGtY2.js",
  "assets/UlazRobe-DjfHqLhx.js",
  "assets/UvozNabavka-DyCW5caP.js",
  "assets/UvozNaloga-D-npmKJJ.js",
  "assets/Vaga-CrAoz5xG.js",
  "assets/ZaPregled-Dr5EGVSe.js",
  "assets/ZastitaPodataka-BcouC4JO.js",
  "assets/ZatvaranjeKoraci-CpRUg63S.js",
  "assets/ZatvaranjePerioda-DzmEGWg2.js",
  "assets/Zspnft-BE7iiVfX.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija--1-Ivlbo.js",
  "assets/agencijaIzvoz-DvUR5Q9z.js",
  "assets/agencijausluge-DpDq0izF.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-3WXhUlPp.js",
  "assets/brzoknjizenje-DNmaCyx1.js",
  "assets/cijene-CGtSCzxn.js",
  "assets/devizno-CZlkcsWd.js",
  "assets/dobavljackrug-7C2RemN1.js",
  "assets/dobavljacpaket-BvpVca4E.js",
  "assets/dobavljacprijem-CjeHP7xS.js",
  "assets/dobavljacteren-C2Xg17hL.js",
  "assets/en-CdyBfsFj.js",
  "assets/firmauzor-DAjTYfgS.js",
  "assets/gkmasovno-DnrhUjvC.js",
  "assets/googleDrive-ClRo18sY.js",
  "assets/index-B4vKNgVx.js",
  "assets/index-BRPJYcXG.js",
  "assets/index-CLt0tGD-.css",
  "assets/index-CRrrK3Zo.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-DQykZZAJ.js",
  "assets/index-DzPWZn0r.js",
  "assets/index-ggsP5-uy.js",
  "assets/index-yAImI94G.js",
  "assets/izgradnja-U68teyZY.js",
  "assets/izvozposebnih-CieMMCY1.js",
  "assets/jezik-ByLZdD3i.js",
  "assets/kasirikasa-BNmRIkZQ.js",
  "assets/kljucevi-q5J91sTC.js",
  "assets/knjpregled-XM-bi0DK.js",
  "assets/komision-5C-Y9NYw.js",
  "assets/kompenzacije-Dk0Nb8BF.js",
  "assets/konsolidacija-EIuwHUvI.js",
  "assets/kontniplanverzije-Dj-PqbBG.js",
  "assets/korisnickipregledi-BZr2tBG7.js",
  "assets/kupcivpexcel-CtgeuRt1.js",
  "assets/menadzeranaliza-D4EnFeTf.js",
  "assets/menadzerljudi-CfIaUT9Q.js",
  "assets/menadzernabavka-BmeZ5Ev1.js",
  "assets/menadzertok-D-VqEPNP.js",
  "assets/menadzervp-BVoq32H7.js",
  "assets/mjestatroskaizvj-BPWMp_BH.js",
  "assets/mobilijar-ekrani-BXL3p1mR.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-CNmzRxjD.js",
  "assets/nabavka2714-rCm4epTn.js",
  "assets/najam-C1AlIwkX.js",
  "assets/naljepnice-D8JgDRKz.js",
  "assets/naloziMenadzera-QU-eDKZ1.js",
  "assets/naloziplacanja-Dqxv_fYX.js",
  "assets/nekretnine-CqkcrGwe.js",
  "assets/nlbizvod-BYYRssWQ.js",
  "assets/normativi-CLhoNvdh.js",
  "assets/obavezaracuna-B0-9-tz7.js",
  "assets/os2714-CFg8dzEg.js",
  "assets/paketknj-CvBn_soQ.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-KdKZxI6c.js",
  "assets/pdfmaterijalno-DssM3z08.js",
  "assets/pdfnekretnine-BJLHDkOH.js",
  "assets/pdfservis-DppdLoft.js",
  "assets/pdfzspnft-D_ekmss_.js",
  "assets/pokazatelji-Blpes8ot.js",
  "assets/povrati-Cb1wTjEJ.js",
  "assets/prekidaci-BkU06hA6.js",
  "assets/pristigli-CvFEuj9g.js",
  "assets/proizvodnja-C-Aczr1C.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-DelcbADy.js",
  "assets/rezerve-k4oLqRRZ.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-l39OV9qg.js",
  "assets/robniizvj-DxP9rBMT.js",
  "assets/robno2714-Ds6xy9GS.js",
  "assets/ru-DhzhWtbV.js",
  "assets/salterizvod-BYrpR9Px.js",
  "assets/servisnalozi-1wz7wmkt.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-D6QpVUVD.js",
  "assets/tr-BrCRXH_S.js",
  "assets/ulazrobe-D_jWn5xK.js",
  "assets/uvoznakalk-DSzo1JOG.js",
  "assets/uvoznaloga-BrrHMinP.js",
  "assets/uvozps-DBOkmsg8.js",
  "assets/vaga-BJGErPQD.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-Bf2Gzc7-.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-C40PLfu_.js",
  "assets/zspnft-3l-DgEjx.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-CRrrK3Zo.js","assets/index-CLt0tGD-.css"]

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
