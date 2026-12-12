// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.27"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-CsF1tMHM.js",
  "assets/CjenovniciVP-DKB2OhTK.js",
  "assets/Devizno-Boe9Gqvm.js",
  "assets/Dobavljac-BtXwCSLS.js",
  "assets/EuPromet-Dm3wCd1f.js",
  "assets/GkKontrole-DGm-Zs7i.js",
  "assets/GkMasovno-D6XIQVcm.js",
  "assets/GkPartneri-aYK07blf.js",
  "assets/IzgledIspisa-C4zFLkCe.js",
  "assets/Izgradnja-B9ijFe8Y.js",
  "assets/IzvozPosebnihEvidencija-B0oYURU5.js",
  "assets/KasaRacuni-Di5wvEIJ.js",
  "assets/KaseNalozi-YF3iIx3N.js",
  "assets/Komision-AHmRivqf.js",
  "assets/Kompenzacije-6UFN4h_l.js",
  "assets/KontniPlanovi-B_JNCp8b.js",
  "assets/Korisnici-BLiEvJyv.js",
  "assets/KreditiLizing-BVtal8RA.js",
  "assets/KupciVP-CsG3JJOf.js",
  "assets/LjudiMenadzer-Die6nY_e.js",
  "assets/Materijal-sl3r_Ct0.js",
  "assets/Maticni-BmrpJ1uv.js",
  "assets/MenadzerRoba-7iZxLNa3.js",
  "assets/MjestaTroska-BI9SYt9J.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-CziQ8H51.js",
  "assets/NabavkaDobavljaci-CtMtLaCW.js",
  "assets/Najam-B7UgTguO.js",
  "assets/NalogGlavnom-CSGAIdJZ.js",
  "assets/NaloziMenadzera-Dv_t5cpH.js",
  "assets/NaloziPlacanja-BNfN9D2b.js",
  "assets/NarudzbeKupaca-BqOGaQAh.js",
  "assets/Nekretnine-B6Yq-QxA.js",
  "assets/Normativi-DT6emzLP.js",
  "assets/OsDodaci-CI5-XkOu.js",
  "assets/Pokazatelji-BHHZNHIg.js",
  "assets/PorezOdbitakForma-1EblaUj4.js",
  "assets/PorezOdbitakPregled-CWeYIjNQ.js",
  "assets/Povrati-DXuXuDGn.js",
  "assets/PreglediPoslovanja-DnM7ab4U.js",
  "assets/Prigovori-VtFoYOkX.js",
  "assets/PrilagodiMeni-DDqzNBBP.js",
  "assets/Pristigli-C-p53hnu.js",
  "assets/Proizvodnja-DM-fwnGi.js",
  "assets/Projekti-CjHCt_RT.js",
  "assets/PutniNalozi-DMZGHwuH.js",
  "assets/RadniNalozi-ByRfAczv.js",
  "assets/RazmjenaFirmi-CMFnRNc2.js",
  "assets/RedoviTroska-C0mfXjW5.js",
  "assets/RobniIzvjestaji-D0JYQMeO.js",
  "assets/RobnoVeze-BcdDAmot.js",
  "assets/SerijeArtikla-Cgm-VFD8.js",
  "assets/ServisPodesavanja-DU7mRr-j.js",
  "assets/Teren-CyDnbbEp.js",
  "assets/TragIzmjena-BrWNnr4U.js",
  "assets/Ugovori-K8B2EZDZ.js",
  "assets/UlazRobe-B_eeaCDC.js",
  "assets/UvozNabavka-Dd-hjmg6.js",
  "assets/UvozNaloga-EvFXYdvt.js",
  "assets/Vaga-DS53VLzG.js",
  "assets/ZaPregled-BZtDGijz.js",
  "assets/ZastitaPodataka-XU3rZfW1.js",
  "assets/ZatvaranjePerioda-xXbQUFhk.js",
  "assets/Zspnft-D4DmTIBL.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-CSwgG5XG.js",
  "assets/agencijaIzvoz---432cpF.js",
  "assets/agencijausluge-G0_tXKcA.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-B3E9KuvH.js",
  "assets/brzoknjizenje-DyUGbmbK.js",
  "assets/cijene-DJQEiamL.js",
  "assets/devizno-BVtUN7pa.js",
  "assets/dobavljackrug-B-lWqwBr.js",
  "assets/dobavljacpaket-CNQLn7mf.js",
  "assets/dobavljacprijem-BApZeQye.js",
  "assets/dobavljacteren-Df7iKom3.js",
  "assets/en-gVExTl0F.js",
  "assets/firmauzor-BLnhrBPU.js",
  "assets/gkmasovno-BsF9jZN8.js",
  "assets/googleDrive-BopkXpvV.js",
  "assets/index-1aiVfZeh.js",
  "assets/index-BHOE0Q4Z.js",
  "assets/index-BWEoC1He.css",
  "assets/index-DNzFMgCo.js",
  "assets/index-Dcr80K82.js",
  "assets/index-ggsP5-uy.js",
  "assets/index-kTtwMt0g.js",
  "assets/index-ofOD23Mu.js",
  "assets/index-tXZK7-lR.js",
  "assets/izgradnja-BlHifHSy.js",
  "assets/izvozposebnih-wHBBpppr.js",
  "assets/jezik-CzG9qy3l.js",
  "assets/kasenalozi-NoqfcX-u.js",
  "assets/kljucevi-DqJP68op.js",
  "assets/knjpregled-DEAefmxT.js",
  "assets/komision-r5qQp-F6.js",
  "assets/kompenzacije-CB2-rrD0.js",
  "assets/konsolidacija-I9u-_zXr.js",
  "assets/kontniplanverzije-Cqh2iw9S.js",
  "assets/korisnickipregledi-DiNLy2Rk.js",
  "assets/kupcivpexcel-Bg6XHxrJ.js",
  "assets/menadzeranaliza-TgLxQgBj.js",
  "assets/menadzerkljuc-D7dsEFYw.js",
  "assets/menadzerljudi-DycaCBdU.js",
  "assets/menadzernabavka-DbFBB-id.js",
  "assets/menadzerroba-BTSb434C.js",
  "assets/menadzertok-C-2bxyBf.js",
  "assets/menadzervp-CgjZMJVE.js",
  "assets/mjestatroskaizvj-BTN8o2h9.js",
  "assets/mobilijar-ekrani-DhFcB_6j.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-BijIRc3u.js",
  "assets/nabavka2714-BHRdHrd0.js",
  "assets/najam-B62xUkLP.js",
  "assets/naljepnice-DRiA_Kkt.js",
  "assets/naloziMenadzera-DvcBf9kh.js",
  "assets/naloziplacanja-DSnpdMZF.js",
  "assets/nekretnine-a9WnY5FH.js",
  "assets/nlbizvod-BD0mcyRr.js",
  "assets/normativi-2SU2vzU-.js",
  "assets/obavezaracuna-BfcqUXS3.js",
  "assets/os2714-DlUROUVn.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-CubOWFAj.js",
  "assets/pdfmaterijalno-CZM5Zp1J.js",
  "assets/pdfnekretnine-Bmu_H1xR.js",
  "assets/pdfservis-HqtKV0n6.js",
  "assets/pdfzspnft-BfKvcodA.js",
  "assets/pokazatelji-DDpsXUO0.js",
  "assets/povrati-TZlRyQJi.js",
  "assets/pristigli-D1m6evcK.js",
  "assets/proizvodnja-DEWpFoTj.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-Bx0W1X4w.js",
  "assets/rezerve-B9KVJalo.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-Cn1Wqh4S.js",
  "assets/robniizvj-BkPKHdlr.js",
  "assets/robno2714-BYZRXjop.js",
  "assets/ru-r_JT5kbP.js",
  "assets/salterizvod-f9Zkg2IL.js",
  "assets/servisnalozi-BuRvAbZK.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-B4bQEGub.js",
  "assets/tr-DV0a8NaP.js",
  "assets/ulazrobe-DqBox7h5.js",
  "assets/uvoznakalk-teJvvvu6.js",
  "assets/uvoznaloga-6ATyYPi4.js",
  "assets/vaga-yUhfoFE1.js",
  "assets/veza-firmi-zajednicko-KNKIBTFh.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-DRnNXkco.js",
  "assets/web-F-I8xqnc.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-GDGBxXPg.js",
  "assets/zspnft-HN5aE2Kw.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-Dcr80K82.js","assets/index-BWEoC1He.css"]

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
