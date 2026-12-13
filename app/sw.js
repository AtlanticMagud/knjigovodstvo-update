// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.34"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-Ch7PSNM8.js",
  "assets/CjenovniciVP-Cx0qkpWc.js",
  "assets/Devizno-LMwIZwjG.js",
  "assets/Dobavljac-B41yDsyr.js",
  "assets/EuPromet-BX7yGgj6.js",
  "assets/GkKontrole-B_oU2Tfj.js",
  "assets/GkMasovno-CQwk1QFi.js",
  "assets/GkPartneri-CzB7P9tN.js",
  "assets/IzgledIspisa-CKImo4RM.js",
  "assets/Izgradnja-BYu7uf1B.js",
  "assets/IzvozPosebnihEvidencija-C9gAat8P.js",
  "assets/KasaRacuni-DOcFMbXe.js",
  "assets/KaseNalozi-D9FpzJi8.js",
  "assets/Komision--DPZx20u.js",
  "assets/Kompenzacije-DqoXZ2kL.js",
  "assets/KontniPlanovi-BhRBNsKb.js",
  "assets/Korisnici-CSFz8xix.js",
  "assets/KreditiLizing-dzw5UTDw.js",
  "assets/KupciVP-cORm0VLO.js",
  "assets/LjudiMenadzer-DNdO-t7p.js",
  "assets/Materijal-COLlp677.js",
  "assets/Maticni-DyfnWcRJ.js",
  "assets/MenadzerRoba-DyCKuLPQ.js",
  "assets/MjestaTroska-PJsM2-_6.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-CruxGRwV.js",
  "assets/NabavkaDobavljaci-C7nl4G5c.js",
  "assets/Najam-CWl7uCt_.js",
  "assets/NalogGlavnom-CbJGgeHn.js",
  "assets/NaloziMenadzera-DDpLqhae.js",
  "assets/NaloziPlacanja-DAjUTEXt.js",
  "assets/NarudzbeKupaca-Cwp8ti-b.js",
  "assets/Nekretnine-B7cPVarS.js",
  "assets/Normativi-Dhm-NOuO.js",
  "assets/OsDodaci-Cf9m0bMF.js",
  "assets/PaketKnjigovodje-Vt7TZZVM.js",
  "assets/Pokazatelji-CrQMIqcY.js",
  "assets/PorezOdbitakForma-BLIn_e6y.js",
  "assets/PorezOdbitakPregled-Bt9tjezu.js",
  "assets/Povrati-C803leia.js",
  "assets/PreglediPoslovanja-Dt_0ZUfe.js",
  "assets/Prigovori-BjTqQE2d.js",
  "assets/PrilagodiMeni-DnXYjb_O.js",
  "assets/Pristigli-BNhpP3s6.js",
  "assets/Proizvodnja-Do8zhaev.js",
  "assets/Projekti-DOY2Z1R3.js",
  "assets/PutniNalozi-CEkQVZ8h.js",
  "assets/RadniNalozi-rqiRVxog.js",
  "assets/RazmjenaFirmi-2g4-dOXw.js",
  "assets/RedoviTroska-CbywL55l.js",
  "assets/RobniIzvjestaji-DxRk2xZ_.js",
  "assets/RobnoVeze-kt5dCtvu.js",
  "assets/SerijeArtikla-B4iCC9mi.js",
  "assets/ServisPodesavanja-DafooWUX.js",
  "assets/Teren-CnkwzDi2.js",
  "assets/TragIzmjena-CYWRrmya.js",
  "assets/Ugovori-4xz8If9j.js",
  "assets/UlazRobe-48Tq6wWj.js",
  "assets/UvozNabavka-u8pbj9qI.js",
  "assets/UvozNaloga-DyUzdUA1.js",
  "assets/Vaga--E4qhz26.js",
  "assets/ZaPregled-XcDYrWHr.js",
  "assets/ZastitaPodataka-MILVl7Ib.js",
  "assets/ZatvaranjePerioda-Hztbv-5A.js",
  "assets/Zspnft-Cz4gJNLP.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-ClVnh-oL.js",
  "assets/agencijaIzvoz-mfPZkx4Q.js",
  "assets/agencijausluge-a0wk-dpG.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-BnqrM9Sl.js",
  "assets/brzoknjizenje-DJ05dVQK.js",
  "assets/cijene-Cir32R-8.js",
  "assets/devizno-DLOZKPBE.js",
  "assets/dobavljackrug-BqbUTD7u.js",
  "assets/dobavljacpaket-CadFXy-j.js",
  "assets/dobavljacprijem-b3zSkomY.js",
  "assets/dobavljacteren-nz-CdB7M.js",
  "assets/en-ItmCUnee.js",
  "assets/firmauzor-BaQ2OSdD.js",
  "assets/gkmasovno-CLA2-Qmt.js",
  "assets/googleDrive-B9uzn1XX.js",
  "assets/index-B0PpSeoO.js",
  "assets/index-B4CFoTT4.js",
  "assets/index-BCmB3-wf.js",
  "assets/index-BWEoC1He.css",
  "assets/index-CZK-8IkJ.js",
  "assets/index-Cc9SwZb_.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-Dox-a2vD.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-CT2SDi89.js",
  "assets/izvozposebnih-Cxa1W0Lu.js",
  "assets/jezik-BdrFNAag.js",
  "assets/kasenalozi-CsFKT49F.js",
  "assets/kljucevi-C3XPj9EK.js",
  "assets/knjpregled-BowiM99A.js",
  "assets/komision-BTnuYnCi.js",
  "assets/kompenzacije-DV6cAaX5.js",
  "assets/konsolidacija-4ck7ZG7s.js",
  "assets/kontniplanverzije-CY2PB9UR.js",
  "assets/korisnickipregledi-BO-wALXq.js",
  "assets/kupcivpexcel-Cnd3_9EC.js",
  "assets/menadzeranaliza-DNxHP6bO.js",
  "assets/menadzerkljuc-D7dsEFYw.js",
  "assets/menadzerljudi-BHc4-3oU.js",
  "assets/menadzernabavka-B9Nib1G3.js",
  "assets/menadzerroba-BDMMZlaJ.js",
  "assets/menadzertok-DTawqjMy.js",
  "assets/menadzervp-DKdIHAkK.js",
  "assets/mjestatroskaizvj-DZdZGOUj.js",
  "assets/mobilijar-ekrani-DvFksHUj.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-BDfi2T15.js",
  "assets/nabavka2714-DVbk0-q3.js",
  "assets/najam-C7he1Q7l.js",
  "assets/naljepnice-DG7aU66Z.js",
  "assets/naloziMenadzera-BD-ZvO8x.js",
  "assets/naloziplacanja-CLEPym28.js",
  "assets/nekretnine-SHshz74H.js",
  "assets/nlbizvod-B5ORNKU6.js",
  "assets/normativi-3UEGD6fN.js",
  "assets/obavezaracuna-COYOJG52.js",
  "assets/os2714-DUdWH-kJ.js",
  "assets/paketknj-DjZKvU-8.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-D907VZN4.js",
  "assets/pdfmaterijalno-B1OWShvl.js",
  "assets/pdfnekretnine-DViYEGhM.js",
  "assets/pdfservis-D41sL-TE.js",
  "assets/pdfzspnft-CZumQoQO.js",
  "assets/pokazatelji-be2nknLY.js",
  "assets/povrati-Dtava8Pz.js",
  "assets/pristigli-jxutoWhP.js",
  "assets/proizvodnja-vTI7pxKL.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-uxndMrMc.js",
  "assets/rezerve-DqNKo3kR.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-pEWe_BHX.js",
  "assets/robniizvj-DEBk-jwE.js",
  "assets/robno2714-DNiEj4oc.js",
  "assets/ru-CU_YTwK0.js",
  "assets/salterizvod-CEEc3tSb.js",
  "assets/servisnalozi-CFMKQwVR.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-D5zQ_1zi.js",
  "assets/tr-D_DT-zin.js",
  "assets/ulazrobe-CzDAlPe7.js",
  "assets/uvoznakalk-C55NH0fg.js",
  "assets/uvoznaloga--ZtS-hQm.js",
  "assets/uvozps-WoxRZEAf.js",
  "assets/vaga-DTe0wgmY.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-CuiItFTs.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-BuWmJd0W.js",
  "assets/zspnft-Dx1cj2Tc.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-B4CFoTT4.js","assets/index-BWEoC1He.css"]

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
