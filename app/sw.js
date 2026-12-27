// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.51"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-FlGhfVik.js",
  "assets/CjenovniciVP-CXUQQKlc.js",
  "assets/Devizno-DaL8cPi9.js",
  "assets/Dobavljac-DWudEFoX.js",
  "assets/EuPromet-CNn1HVvd.js",
  "assets/GkKontrole-CR8yE4gl.js",
  "assets/GkMasovno-BA2QJ-p9.js",
  "assets/GkPartneri-G_q3eRUM.js",
  "assets/IzgledIspisa-Dvi3tZVB.js",
  "assets/Izgradnja-iE5UAn9W.js",
  "assets/IzvozPosebnihEvidencija-DqJD4Kjf.js",
  "assets/KasaRacuni-B2NS44Am.js",
  "assets/KaseNalozi-C3dWAXGu.js",
  "assets/Komision-PBjnVWI7.js",
  "assets/Kompenzacije-DsTSZ-aF.js",
  "assets/KontniPlanovi-BoPfCpSg.js",
  "assets/Korisnici-D12kNUea.js",
  "assets/KreditiLizing-DP_lsSin.js",
  "assets/KupciVP-DTEj2QxP.js",
  "assets/LjudiMenadzer-ByNormiW.js",
  "assets/Materijal-DqS6wASZ.js",
  "assets/Maticni-CWEbIPjP.js",
  "assets/MenadzerRoba-QZ29naCZ.js",
  "assets/MjestaTroska-D_5X2gEe.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-CzSsXpyP.js",
  "assets/NabavkaDobavljaci-DldYMSgf.js",
  "assets/Najam-Bga2NljQ.js",
  "assets/NalogGlavnom-C-7wCFQ3.js",
  "assets/NaloziMenadzera-CBClfvYR.js",
  "assets/NaloziPlacanja-DReR0eR4.js",
  "assets/NarudzbeKupaca-oNcsaJGk.js",
  "assets/Nekretnine-DF85nCE3.js",
  "assets/Normativi--BMaDxbQ.js",
  "assets/OsDodaci-x_f5VA7N.js",
  "assets/PaketKnjigovodje-lyVLWGwv.js",
  "assets/Pokazatelji-L9OmXRtO.js",
  "assets/PorezOdbitakForma-DDeqjm-g.js",
  "assets/PorezOdbitakPregled-x4XIM8Yv.js",
  "assets/Povrati-D_iDk53w.js",
  "assets/PreglediPoslovanja-R96VCDS1.js",
  "assets/Prigovori-_rZ-PPvb.js",
  "assets/PrilagodiMeni-CdNMYsUw.js",
  "assets/Pristigli-BpVSwEQ3.js",
  "assets/Proizvodnja-CmYmHc9M.js",
  "assets/Projekti-DKxi6KkI.js",
  "assets/PutniNalozi-cBY7rJNW.js",
  "assets/RadniNalozi-Dnrcz8oe.js",
  "assets/RazmjenaFirmi-CWFgRRWi.js",
  "assets/RedoviTroska-DSG7bCVk.js",
  "assets/RobniIzvjestaji-Bb9eDNMY.js",
  "assets/RobnoVeze-CscktrZF.js",
  "assets/SerijeArtikla-DOpqh1Ig.js",
  "assets/ServisPodesavanja-By3rM2qV.js",
  "assets/Teren-DWrWwq6u.js",
  "assets/TragIzmjena-5GocP0p7.js",
  "assets/Ugovori-D4XT1Hlf.js",
  "assets/UlazRobe-Cd0dd2pr.js",
  "assets/UvozNabavka-DPSTUlCQ.js",
  "assets/UvozNaloga-D6SoIFR3.js",
  "assets/Vaga-CIkiodED.js",
  "assets/ZaPregled-BA1d_7Nr.js",
  "assets/ZastitaPodataka-D-Z8SP9C.js",
  "assets/ZatvaranjeKoraci-DL5F91mD.js",
  "assets/ZatvaranjePerioda-CF7UqdyO.js",
  "assets/Zspnft-2x9PbSBe.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-Cpd6YvAW.js",
  "assets/agencijaIzvoz-PHr04bOR.js",
  "assets/agencijausluge-Bh83ovcF.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-Dl9nnD8U.js",
  "assets/brzoknjizenje-BPMdf23D.js",
  "assets/cijene-rRQDzpTj.js",
  "assets/devizno-BoVoQYTf.js",
  "assets/dobavljackrug-DZxJA8mn.js",
  "assets/dobavljacpaket-DvU1FbFE.js",
  "assets/dobavljacprijem-CSLS8rpU.js",
  "assets/dobavljacteren-Da4GWp3o.js",
  "assets/en-DyJY7a_-.js",
  "assets/firmauzor-_4qHdXwL.js",
  "assets/gkmasovno-Dji0xx6F.js",
  "assets/googleDrive-Dvymmh0L.js",
  "assets/index-BCGTM614.js",
  "assets/index-BDaJniHa.js",
  "assets/index-CNwC2T-C.js",
  "assets/index-CbGLn006.js",
  "assets/index-DL1g9OpZ.css",
  "assets/index-DNzFMgCo.js",
  "assets/index-br2Trnfl.js",
  "assets/index-ggsP5-uy.js",
  "assets/index-vhWefVVN.js",
  "assets/izgradnja-DD3fa3PX.js",
  "assets/izvozposebnih-BDOdhMQq.js",
  "assets/jezik-DoC0gLvW.js",
  "assets/kasirikasa-B7gM49y5.js",
  "assets/kljucevi-DhZ2-Vp8.js",
  "assets/knjpregled-Y1Wd0NM8.js",
  "assets/komision-CS7NpJKD.js",
  "assets/kompenzacije-SRmXt_LW.js",
  "assets/konsolidacija-CiLSGb4j.js",
  "assets/kontniplanverzije-DkzEeMD6.js",
  "assets/korisnickipregledi-gJjvH3CC.js",
  "assets/kupcivpexcel-BY4mNYT2.js",
  "assets/menadzeranaliza-BPGiHnCE.js",
  "assets/menadzerljudi-DOeuWIUX.js",
  "assets/menadzernabavka-BD9nHnnU.js",
  "assets/menadzertok-D3WF7Ccv.js",
  "assets/menadzervp-WgZDWIFm.js",
  "assets/mjestatroskaizvj-3gP3roeN.js",
  "assets/mobilijar-ekrani-CoQWlEEU.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-CtNw40s0.js",
  "assets/nabavka2714-BUmpQpED.js",
  "assets/najam-Xd927v7T.js",
  "assets/naljepnice-BcVgUFNx.js",
  "assets/naloziMenadzera-C0zXCS5O.js",
  "assets/naloziplacanja-HbrGVI5b.js",
  "assets/nekretnine-X4BDeBd2.js",
  "assets/nlbizvod-CY7VGozz.js",
  "assets/normativi-DDrjA404.js",
  "assets/obavezaracuna-C5CXtdHM.js",
  "assets/os2714-DH25Rzdb.js",
  "assets/paketknj-WuxcLqfq.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-Bg-E6GSf.js",
  "assets/pdfmaterijalno-BgvC4rSR.js",
  "assets/pdfnekretnine-BmyIWLhC.js",
  "assets/pdfservis-FrKTdlEH.js",
  "assets/pdfzspnft-BD6oJW3d.js",
  "assets/pokazatelji-ahKwZuuG.js",
  "assets/povrati-z8ygBtkh.js",
  "assets/pristigli-BjKsBqwg.js",
  "assets/proizvodnja-BUyOyRu0.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-C04f6zzn.js",
  "assets/rezerve-B0dGhKHZ.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-B-VV99oC.js",
  "assets/robniizvj-Cxbhjm8F.js",
  "assets/robno2714-D8QNcAhU.js",
  "assets/ru-DXtLZC8A.js",
  "assets/salterizvod-DWHIRKEI.js",
  "assets/servisnalozi-PiuUYjbQ.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-Cb3Uv-k-.js",
  "assets/tr-C5pWpJxy.js",
  "assets/ulazrobe-DAoOcgir.js",
  "assets/uvoznakalk-Bkk5U9cS.js",
  "assets/uvoznaloga-CpEihIR6.js",
  "assets/uvozps-STCsRTrg.js",
  "assets/vaga-rTepJx6j.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-BgYoUtFz.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-C7DzBfS8.js",
  "assets/zspnft-DoLydYHY.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-BDaJniHa.js","assets/index-DL1g9OpZ.css"]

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
