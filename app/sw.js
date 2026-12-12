// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.28"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-CGAOuSVn.js",
  "assets/CjenovniciVP-fSHilX4r.js",
  "assets/Devizno-DyBG6WPc.js",
  "assets/Dobavljac-Dc-_4zqK.js",
  "assets/EuPromet-DMxD4gEk.js",
  "assets/GkKontrole-BYNPhze-.js",
  "assets/GkMasovno-Bb84xnlW.js",
  "assets/GkPartneri-BngWp-hS.js",
  "assets/IzgledIspisa-A_x6M3xm.js",
  "assets/Izgradnja-CMOdcEeJ.js",
  "assets/IzvozPosebnihEvidencija-Ow-B5An4.js",
  "assets/KasaRacuni-CfuMIj7W.js",
  "assets/KaseNalozi-C7Qjr6vL.js",
  "assets/Komision-BX9QX-l9.js",
  "assets/Kompenzacije-31DiNYr5.js",
  "assets/KontniPlanovi-D-Ozgwhp.js",
  "assets/Korisnici-DkJ0WyDC.js",
  "assets/KreditiLizing-DsNEeaKX.js",
  "assets/KupciVP-Cgp8TsKI.js",
  "assets/LjudiMenadzer-CWpVkFQB.js",
  "assets/Materijal-D8z0iaA-.js",
  "assets/Maticni-D-LKypKv.js",
  "assets/MenadzerRoba-BElwT2Xw.js",
  "assets/MjestaTroska-CZSNtrWn.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-CIFpeq86.js",
  "assets/NabavkaDobavljaci-DFqL-THg.js",
  "assets/Najam-DQCkFfWh.js",
  "assets/NalogGlavnom-CeWI8AGb.js",
  "assets/NaloziMenadzera-BDqBH_ok.js",
  "assets/NaloziPlacanja-C0yrWRII.js",
  "assets/NarudzbeKupaca-BdtPKSYF.js",
  "assets/Nekretnine-B3Y-XHJD.js",
  "assets/Normativi-DmQMAKae.js",
  "assets/OsDodaci-DGYkKUgh.js",
  "assets/Pokazatelji-DlmPY-kd.js",
  "assets/PorezOdbitakForma-lF6lLQI3.js",
  "assets/PorezOdbitakPregled-7hRn6rlu.js",
  "assets/Povrati-BCyAM9kZ.js",
  "assets/PreglediPoslovanja-CITwhiXc.js",
  "assets/Prigovori-BmGJVBkf.js",
  "assets/PrilagodiMeni-J3RCVXUN.js",
  "assets/Pristigli-DCVS72rA.js",
  "assets/Proizvodnja-DYo5PCT1.js",
  "assets/Projekti-BFD7foOj.js",
  "assets/PutniNalozi-CKoalRXE.js",
  "assets/RadniNalozi-Bf8GIFhd.js",
  "assets/RazmjenaFirmi-BSChFcsn.js",
  "assets/RedoviTroska-D0ZVPf1R.js",
  "assets/RobniIzvjestaji-Dmt7ch_B.js",
  "assets/RobnoVeze-CrOjZTDo.js",
  "assets/SerijeArtikla-2rrcTCSq.js",
  "assets/ServisPodesavanja-CwpYalGd.js",
  "assets/Teren-CWV14TTn.js",
  "assets/TragIzmjena-Z9NKRc1v.js",
  "assets/Ugovori-ChVjTmPF.js",
  "assets/UlazRobe-qhpAnfrN.js",
  "assets/UvozNabavka-CnnGF_21.js",
  "assets/UvozNaloga-CkT-1KQy.js",
  "assets/Vaga-DFsLh8_x.js",
  "assets/ZaPregled-DZFdHDLr.js",
  "assets/ZastitaPodataka-CC3XWndM.js",
  "assets/ZatvaranjePerioda-CoA4J-tu.js",
  "assets/Zspnft-Dh__Aq8y.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-DI5MDiLz.js",
  "assets/agencijaIzvoz-TmISU-Um.js",
  "assets/agencijausluge-inrDdqYy.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-DjbuDJY6.js",
  "assets/brzoknjizenje-DNEUnOq4.js",
  "assets/cijene-MgC3rzHG.js",
  "assets/devizno-Cg4uXHs0.js",
  "assets/dobavljackrug-BUmDI9Yn.js",
  "assets/dobavljacpaket-EpNWJ837.js",
  "assets/dobavljacprijem-XMku_2TU.js",
  "assets/dobavljacteren-Bnq8tNS_.js",
  "assets/en-t1wjFAcU.js",
  "assets/firmauzor-zZHmapY9.js",
  "assets/gkmasovno-X0Gft5Wl.js",
  "assets/googleDrive-BmUMV-36.js",
  "assets/index-BWEoC1He.css",
  "assets/index-BeHggy75.js",
  "assets/index-CNjm7Ori.js",
  "assets/index-CYI6G3T8.js",
  "assets/index-D2MnXblo.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-DZGWclpQ.js",
  "assets/index-Dj1tDwvW.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-DhDroBUG.js",
  "assets/izvozposebnih-mdqh9GDc.js",
  "assets/jezik-Bt5GMtZ8.js",
  "assets/kasenalozi-BhRYmF4E.js",
  "assets/kljucevi-B1fLQJvs.js",
  "assets/knjpregled-209l8Z0q.js",
  "assets/komision-C4WjnkFd.js",
  "assets/kompenzacije-n8NdEaIi.js",
  "assets/konsolidacija-BTCi906v.js",
  "assets/kontniplanverzije-CSlB_biX.js",
  "assets/korisnickipregledi-C-3qGh--.js",
  "assets/kupcivpexcel-C6KZEmBM.js",
  "assets/menadzeranaliza-DPejnQti.js",
  "assets/menadzerkljuc-D7dsEFYw.js",
  "assets/menadzerljudi-BH9EHliT.js",
  "assets/menadzernabavka-JrEsYKTN.js",
  "assets/menadzerroba-qg3EaWZC.js",
  "assets/menadzertok-CRa3KN4u.js",
  "assets/menadzervp-BaColWYj.js",
  "assets/mjestatroskaizvj-PP4UhOjK.js",
  "assets/mobilijar-ekrani-C7L_xyfB.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-0wyYCDek.js",
  "assets/nabavka2714-DLEBu64D.js",
  "assets/najam-CAJczM2b.js",
  "assets/naljepnice-BJ-368w_.js",
  "assets/naloziMenadzera-CGfF1NWN.js",
  "assets/naloziplacanja-Suy86uu3.js",
  "assets/nekretnine-BXDuxcLY.js",
  "assets/nlbizvod-1G1GKoWb.js",
  "assets/normativi-DeFQtahs.js",
  "assets/obavezaracuna-CBb6b-zQ.js",
  "assets/os2714-DE1HRo2p.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-5Yo0Ob2D.js",
  "assets/pdfmaterijalno-IXhJ40rS.js",
  "assets/pdfnekretnine-BlNwDCfN.js",
  "assets/pdfservis-gFjayq6_.js",
  "assets/pdfzspnft-BhnO_mXv.js",
  "assets/pokazatelji-CGEc0_bq.js",
  "assets/povrati-BKRsRBG1.js",
  "assets/pristigli-DtDmiV9H.js",
  "assets/proizvodnja-DyOgPYoW.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-BIPzYUQt.js",
  "assets/rezerve-Cwa4H63b.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-kpTWKsWW.js",
  "assets/robniizvj-VB0-j67c.js",
  "assets/robno2714-BNluG823.js",
  "assets/ru-CthgcFxe.js",
  "assets/salterizvod-6RMWGIXr.js",
  "assets/servisnalozi-C7neQb06.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-DmC3vKaJ.js",
  "assets/tr-CsKGM6W7.js",
  "assets/ulazrobe-DEAgXF5z.js",
  "assets/uvoznakalk-D4klokgN.js",
  "assets/uvoznaloga-Cq5e40kb.js",
  "assets/vaga-YO1yc6zW.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-DRnNXkco.js",
  "assets/web-UzIlYzrc.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-aNYd2rVj.js",
  "assets/zspnft-CMVDo-K6.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-BeHggy75.js","assets/index-BWEoC1He.css"]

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
