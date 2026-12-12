// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.29"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-FXEtk121.js",
  "assets/CjenovniciVP-DaMD4RiF.js",
  "assets/Devizno-Y68q1398.js",
  "assets/Dobavljac-Dlf18-E-.js",
  "assets/EuPromet-VCffn5yp.js",
  "assets/GkKontrole-Bglixm9t.js",
  "assets/GkMasovno-DUCBNfZY.js",
  "assets/GkPartneri-C5Wo6_QE.js",
  "assets/IzgledIspisa-BIjV4Saj.js",
  "assets/Izgradnja-Bw7sSrB9.js",
  "assets/IzvozPosebnihEvidencija-CVWvnCPQ.js",
  "assets/KasaRacuni-BJJ2Galw.js",
  "assets/KaseNalozi-CSIx9mi3.js",
  "assets/Komision-Ct0E7-S_.js",
  "assets/Kompenzacije-BxW183BE.js",
  "assets/KontniPlanovi-D1UYzmWl.js",
  "assets/Korisnici-bvVd5JTO.js",
  "assets/KreditiLizing-BPx0ho1U.js",
  "assets/KupciVP-CiV_UEDq.js",
  "assets/LjudiMenadzer-CiS0lDN-.js",
  "assets/Materijal-tbpF82MV.js",
  "assets/Maticni-CisX8aa5.js",
  "assets/MenadzerRoba-D29hoz26.js",
  "assets/MjestaTroska-DXJLNand.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-ByGDjyT2.js",
  "assets/NabavkaDobavljaci-Bv6_4IhR.js",
  "assets/Najam-DEiMvurM.js",
  "assets/NalogGlavnom-CLjOuQlE.js",
  "assets/NaloziMenadzera-COSoy1n1.js",
  "assets/NaloziPlacanja-BJhUEOxd.js",
  "assets/NarudzbeKupaca-B5t3LmU9.js",
  "assets/Nekretnine-CBDAS16I.js",
  "assets/Normativi-CM5HjPi6.js",
  "assets/OsDodaci-B1acNCCE.js",
  "assets/Pokazatelji-BZ85nXO_.js",
  "assets/PorezOdbitakForma-DkgZVoib.js",
  "assets/PorezOdbitakPregled-CXEgCif8.js",
  "assets/Povrati-D56WfIFV.js",
  "assets/PreglediPoslovanja-DQfniseD.js",
  "assets/Prigovori-D2LwcVZj.js",
  "assets/PrilagodiMeni-DViVTLvM.js",
  "assets/Pristigli-CEqE-3hs.js",
  "assets/Proizvodnja-C4DEIzne.js",
  "assets/Projekti-DL4dUhTt.js",
  "assets/PutniNalozi-CJ1Nfgc1.js",
  "assets/RadniNalozi-DPYpSupz.js",
  "assets/RazmjenaFirmi-DpvqC2bQ.js",
  "assets/RedoviTroska-BH5cj4hV.js",
  "assets/RobniIzvjestaji-D9Xqm3Oz.js",
  "assets/RobnoVeze-DPmP5y_7.js",
  "assets/SerijeArtikla-qkglhhBC.js",
  "assets/ServisPodesavanja-C_r_yJ0m.js",
  "assets/Teren-P0npjSfp.js",
  "assets/TragIzmjena-Dv6QhIK9.js",
  "assets/Ugovori-Be2jUm-n.js",
  "assets/UlazRobe-BCXjLWo5.js",
  "assets/UvozNabavka-DvulpMO1.js",
  "assets/UvozNaloga-BfAdgCny.js",
  "assets/Vaga-C_EXkU-B.js",
  "assets/ZaPregled-Bt-tQJfW.js",
  "assets/ZastitaPodataka-BpThKH5q.js",
  "assets/ZatvaranjePerioda-B1VMXvEl.js",
  "assets/Zspnft-DusWHZ3-.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-DSCYf9ov.js",
  "assets/agencijaIzvoz-BvQaUm1Q.js",
  "assets/agencijausluge-C-Gp4fAm.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-CVD6g6an.js",
  "assets/brzoknjizenje-_znSeudj.js",
  "assets/cijene-CEQqaVIO.js",
  "assets/devizno-BIqz3_jB.js",
  "assets/dobavljackrug-fcSLtn9J.js",
  "assets/dobavljacpaket-BpV7hlTL.js",
  "assets/dobavljacprijem-CEZQYwS4.js",
  "assets/dobavljacteren-inMLa65H.js",
  "assets/en-Bqi8GrFB.js",
  "assets/firmauzor-D9D_NFBN.js",
  "assets/gkmasovno-o1BVEZX7.js",
  "assets/googleDrive-TdW4W6ZW.js",
  "assets/index-4x2ExWU1.js",
  "assets/index-BN4LAoW5.js",
  "assets/index-BWEoC1He.css",
  "assets/index-Bs8cHZN6.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-JQ59y69g.js",
  "assets/index-Y8RHNvoG.js",
  "assets/index-ggsP5-uy.js",
  "assets/index-lyTiIYl5.js",
  "assets/izgradnja-5HD9d0is.js",
  "assets/izvozposebnih-DBHB3JYc.js",
  "assets/jezik-wIbbED82.js",
  "assets/kasenalozi-bLfCq4eG.js",
  "assets/kljucevi-D0IQ8Z-j.js",
  "assets/knjpregled-BWeuOtYR.js",
  "assets/komision-GhrI4R-b.js",
  "assets/kompenzacije-Dxt485sH.js",
  "assets/konsolidacija-BDj3Vxht.js",
  "assets/kontniplanverzije-Ca0rug4E.js",
  "assets/korisnickipregledi-C4FWqIBU.js",
  "assets/kupcivpexcel-uvR1RBBl.js",
  "assets/menadzeranaliza-BzuC3LxA.js",
  "assets/menadzerkljuc-D7dsEFYw.js",
  "assets/menadzerljudi-CUFPpXLL.js",
  "assets/menadzernabavka-DSJoahC7.js",
  "assets/menadzerroba-BJXdpoZm.js",
  "assets/menadzertok-CVvRKgSY.js",
  "assets/menadzervp-DpiZ4wlR.js",
  "assets/mjestatroskaizvj-CwlZrWoQ.js",
  "assets/mobilijar-ekrani-DVuaeY7Z.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-CQOwDtNb.js",
  "assets/nabavka2714-DjE85jA7.js",
  "assets/najam-LeD2cP0d.js",
  "assets/naljepnice-ksUolSSa.js",
  "assets/naloziMenadzera-CO_Hb2Ew.js",
  "assets/naloziplacanja-L50XHR7S.js",
  "assets/nekretnine-BWJPA118.js",
  "assets/nlbizvod-CPXUp_H8.js",
  "assets/normativi-C3SAajA1.js",
  "assets/obavezaracuna-DyTCjUeY.js",
  "assets/os2714-CXrj2_QY.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-CMrZEZ99.js",
  "assets/pdfmaterijalno-TH_7C6qY.js",
  "assets/pdfnekretnine-F3P1rRlo.js",
  "assets/pdfservis-DmIyAzbN.js",
  "assets/pdfzspnft-tpfGqaVc.js",
  "assets/pokazatelji-CoyhNm93.js",
  "assets/povrati-nMWMR7uK.js",
  "assets/pristigli-DvZFrkWz.js",
  "assets/proizvodnja-kRI4BXnH.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-e-deW8Ui.js",
  "assets/rezerve-DEixXux9.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-DYbphSCE.js",
  "assets/robniizvj-D0-Ss2Z0.js",
  "assets/robno2714-Dl-JCmNu.js",
  "assets/ru-Dpi5IC3k.js",
  "assets/salterizvod-BAc6mADp.js",
  "assets/servisnalozi-D-lJG9Zb.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-6_UkS_Bw.js",
  "assets/tr-BgIetVlF.js",
  "assets/ulazrobe-udyVUW1E.js",
  "assets/uvoznakalk-zsuObxcB.js",
  "assets/uvoznaloga-CnBDUdF8.js",
  "assets/vaga-C6eQunmg.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-BtpnFiqg.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-Dv9U42u3.js",
  "assets/zspnft-Bmf5fax3.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-JQ59y69g.js","assets/index-BWEoC1He.css"]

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
