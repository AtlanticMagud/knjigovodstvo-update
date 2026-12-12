// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.30"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-QGgOg05U.js",
  "assets/CjenovniciVP-B4KVX7MV.js",
  "assets/Devizno-C1vtRMB2.js",
  "assets/Dobavljac-B205pFJT.js",
  "assets/EuPromet-CL03HRL3.js",
  "assets/GkKontrole-D_d0eCrJ.js",
  "assets/GkMasovno-oIlDbAai.js",
  "assets/GkPartneri-B3EJNVjb.js",
  "assets/IzgledIspisa-5eeCABBm.js",
  "assets/Izgradnja-CaRdT7mZ.js",
  "assets/IzvozPosebnihEvidencija-BHCF48Xn.js",
  "assets/KasaRacuni-B739BTH_.js",
  "assets/KaseNalozi-BV3-99m2.js",
  "assets/Komision-2nw3T_CL.js",
  "assets/Kompenzacije-DKLl6Zxr.js",
  "assets/KontniPlanovi-BpMlQUuQ.js",
  "assets/Korisnici-5tXoo2sL.js",
  "assets/KreditiLizing-DHkewvqt.js",
  "assets/KupciVP-DJnekTFV.js",
  "assets/LjudiMenadzer-BfTASas4.js",
  "assets/Materijal-CA8li47G.js",
  "assets/Maticni-BrzURCVw.js",
  "assets/MenadzerRoba-D7lPHBqO.js",
  "assets/MjestaTroska-C-LtJehl.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-BrRU4Oyb.js",
  "assets/NabavkaDobavljaci-YMhv5IqN.js",
  "assets/Najam-CckGDbM1.js",
  "assets/NalogGlavnom-Pui8vG2b.js",
  "assets/NaloziMenadzera-BGUirfvL.js",
  "assets/NaloziPlacanja-BdsvH4Lf.js",
  "assets/NarudzbeKupaca-BzMqqPWQ.js",
  "assets/Nekretnine-DXsdiynJ.js",
  "assets/Normativi-Cixty7t9.js",
  "assets/OsDodaci-D4DzmCtE.js",
  "assets/Pokazatelji-Dy4wsyj1.js",
  "assets/PorezOdbitakForma-B2PID3Bl.js",
  "assets/PorezOdbitakPregled-jVYRMzxg.js",
  "assets/Povrati-ePtkU7HA.js",
  "assets/PreglediPoslovanja-BxQ01qjW.js",
  "assets/Prigovori-DnfpS0Vz.js",
  "assets/PrilagodiMeni-4faGDvEy.js",
  "assets/Pristigli-D2NuXFLU.js",
  "assets/Proizvodnja-D9or9CFY.js",
  "assets/Projekti-CmUf9-qv.js",
  "assets/PutniNalozi-QiFaTT00.js",
  "assets/RadniNalozi-Cs0ePJ0y.js",
  "assets/RazmjenaFirmi-l2cUN6ST.js",
  "assets/RedoviTroska-k2-Xx4oz.js",
  "assets/RobniIzvjestaji-Bm-QYq7j.js",
  "assets/RobnoVeze-CEgEm5dY.js",
  "assets/SerijeArtikla--HhtHAOF.js",
  "assets/ServisPodesavanja-CzkEfzvL.js",
  "assets/Teren-4oszf2zf.js",
  "assets/TragIzmjena-Dgq3Dg_-.js",
  "assets/Ugovori-D48oRStE.js",
  "assets/UlazRobe-CbaTE11b.js",
  "assets/UvozNabavka-Du-FLvWN.js",
  "assets/UvozNaloga-Dug-6VPk.js",
  "assets/Vaga-B6AcoLCA.js",
  "assets/ZaPregled-DS1WWPo7.js",
  "assets/ZastitaPodataka-BEyJy86U.js",
  "assets/ZatvaranjePerioda-CaS7XLMJ.js",
  "assets/Zspnft-BxzxJoNe.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-BJTf42we.js",
  "assets/agencijaIzvoz-BC3zcTxs.js",
  "assets/agencijausluge-C3FvFEU9.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-32Cxc0NA.js",
  "assets/brzoknjizenje-DG6UGr4p.js",
  "assets/cijene-BHRE9OhY.js",
  "assets/devizno-D3dp-1IQ.js",
  "assets/dobavljackrug-GCeat_k1.js",
  "assets/dobavljacpaket-317b2jlD.js",
  "assets/dobavljacprijem-DG5SnRsd.js",
  "assets/dobavljacteren-CLYL3Vd9.js",
  "assets/en-Bqi8GrFB.js",
  "assets/firmauzor-BDLNxp-s.js",
  "assets/gkmasovno-CAIgW0Wy.js",
  "assets/googleDrive-BrplYOzq.js",
  "assets/index-BWEoC1He.css",
  "assets/index-CVVRkKwu.js",
  "assets/index-Cj1Ceyj-.js",
  "assets/index-D4lVh5Jv.js",
  "assets/index-DLIkDogw.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-DbShdYc_.js",
  "assets/index-QLNzg6FG.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-C1eYKOL4.js",
  "assets/izvozposebnih-CslkjlK4.js",
  "assets/jezik-C5BTp7_t.js",
  "assets/kasenalozi-B0YK9YMs.js",
  "assets/kljucevi-D0IQ8Z-j.js",
  "assets/knjpregled-CsqjRoLT.js",
  "assets/komision-qHRl792b.js",
  "assets/kompenzacije-c8gbpVcY.js",
  "assets/konsolidacija-7IUkwtiQ.js",
  "assets/kontniplanverzije-DLkI8tCY.js",
  "assets/korisnickipregledi-Erp2hAfE.js",
  "assets/kupcivpexcel-CqdN3Z_6.js",
  "assets/menadzeranaliza-D3mTyE_0.js",
  "assets/menadzerkljuc-D7dsEFYw.js",
  "assets/menadzerljudi-CTKGeovk.js",
  "assets/menadzernabavka-C8g0nuuN.js",
  "assets/menadzerroba-MEvBm-Pc.js",
  "assets/menadzertok-Y9z4rOkF.js",
  "assets/menadzervp-ChC4usOG.js",
  "assets/mjestatroskaizvj-B47aHMfy.js",
  "assets/mobilijar-ekrani-BA-gB5un.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-lBHHg0u4.js",
  "assets/nabavka2714-DhdrXXaf.js",
  "assets/najam-DXRoN9Rb.js",
  "assets/naljepnice-Bzq2OCPS.js",
  "assets/naloziMenadzera-CoQGQkEn.js",
  "assets/naloziplacanja-Dhon6ZiS.js",
  "assets/nekretnine-BEPvTHYF.js",
  "assets/nlbizvod-5vcwGt7Z.js",
  "assets/normativi-nsD0qfsg.js",
  "assets/obavezaracuna-C8npENqj.js",
  "assets/os2714-2OueGm0F.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-ChKsrRYt.js",
  "assets/pdfmaterijalno-CTUdequl.js",
  "assets/pdfnekretnine-vhrcomF0.js",
  "assets/pdfservis-hJy6Is6P.js",
  "assets/pdfzspnft-BX9o8-57.js",
  "assets/pokazatelji-D2m-KSVw.js",
  "assets/povrati-DXb5S-FD.js",
  "assets/pristigli-Digu3ru2.js",
  "assets/proizvodnja-CD4ItqpX.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-woyjoMiV.js",
  "assets/rezerve-ajuCEtMB.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-CKnaVNWl.js",
  "assets/robniizvj-PCYedOuu.js",
  "assets/robno2714-Ca8wHhK5.js",
  "assets/ru-Dpi5IC3k.js",
  "assets/salterizvod-iV8dwuVO.js",
  "assets/servisnalozi-JHnCinaZ.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-2l6EVtvp.js",
  "assets/tr-BgIetVlF.js",
  "assets/ulazrobe-9qlFoCdP.js",
  "assets/uvoznakalk-Bjq9H4Zm.js",
  "assets/uvoznaloga-BtTdbbFm.js",
  "assets/vaga-DM44uNwx.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-Co6H7TNS.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-CgWo2e2R.js",
  "assets/zspnft-CSvmeU9X.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-DLIkDogw.js","assets/index-BWEoC1He.css"]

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
