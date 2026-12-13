// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.35"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-CZqUMhK0.js",
  "assets/CjenovniciVP-ClX6lQDU.js",
  "assets/Devizno-xDDmj0X6.js",
  "assets/Dobavljac-58Hvu2a_.js",
  "assets/EuPromet-BfUjNgvd.js",
  "assets/GkKontrole-DYFELp_i.js",
  "assets/GkMasovno-CQxy-wHI.js",
  "assets/GkPartneri-OTuc6Tr0.js",
  "assets/IzgledIspisa-Chjhd8QO.js",
  "assets/Izgradnja-Be1asIXD.js",
  "assets/IzvozPosebnihEvidencija-BtY9U8Oo.js",
  "assets/KasaRacuni-BKtkU05G.js",
  "assets/KaseNalozi-BrZ2tg1y.js",
  "assets/Komision-Dv8mMzs1.js",
  "assets/Kompenzacije-gcndkMfQ.js",
  "assets/KontniPlanovi-DAo4jHCY.js",
  "assets/Korisnici-CfzMRlwS.js",
  "assets/KreditiLizing-BuTevyFC.js",
  "assets/KupciVP-tFnjCH8i.js",
  "assets/LjudiMenadzer-CPWDW2Bz.js",
  "assets/Materijal-CN9sA6IQ.js",
  "assets/Maticni-CqI7dS-4.js",
  "assets/MenadzerRoba-C6WAjNNP.js",
  "assets/MjestaTroska-B99Zyce3.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-UtEPBrj8.js",
  "assets/NabavkaDobavljaci-CXchQSL7.js",
  "assets/Najam-BgYYUq1C.js",
  "assets/NalogGlavnom-CZycvZ-r.js",
  "assets/NaloziMenadzera-BFaSl9yo.js",
  "assets/NaloziPlacanja-Dgq49ze1.js",
  "assets/NarudzbeKupaca-CvaT8aHf.js",
  "assets/Nekretnine-Cg5npPb0.js",
  "assets/Normativi-C8zEFs2B.js",
  "assets/OsDodaci-DcE9Vj8T.js",
  "assets/PaketKnjigovodje-Bzkr21SL.js",
  "assets/Pokazatelji-DTflsk0f.js",
  "assets/PorezOdbitakForma-oegIx0me.js",
  "assets/PorezOdbitakPregled-DNmqADCb.js",
  "assets/Povrati-BYsxYvSX.js",
  "assets/PreglediPoslovanja-CARu-D2A.js",
  "assets/Prigovori-QnSqgfj5.js",
  "assets/PrilagodiMeni-Dn5CO8uQ.js",
  "assets/Pristigli-BBSfrAYD.js",
  "assets/Proizvodnja-Cm1MXXLz.js",
  "assets/Projekti-D-KFM2lK.js",
  "assets/PutniNalozi-DtptOxFg.js",
  "assets/RadniNalozi-DVGHJQLf.js",
  "assets/RazmjenaFirmi-XEDY8GVr.js",
  "assets/RedoviTroska-B_ekuTrP.js",
  "assets/RobniIzvjestaji-CvZqwrJz.js",
  "assets/RobnoVeze-DaiLpvEv.js",
  "assets/SerijeArtikla-x_fpPX4I.js",
  "assets/ServisPodesavanja-DxuyFIkx.js",
  "assets/Teren-DxcI7_Oj.js",
  "assets/TragIzmjena-BDTgkfG_.js",
  "assets/Ugovori-DsuetRaE.js",
  "assets/UlazRobe-D430BSfi.js",
  "assets/UvozNabavka-D3Ewo2AU.js",
  "assets/UvozNaloga-DmZayDso.js",
  "assets/Vaga-CvCpXsb8.js",
  "assets/ZaPregled-DC6ai9Mr.js",
  "assets/ZastitaPodataka-BP8c5F-t.js",
  "assets/ZatvaranjePerioda-C0Y3VKRt.js",
  "assets/Zspnft-YyKp_6T2.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-Cn5uSi7t.js",
  "assets/agencijaIzvoz-D5U7xJuj.js",
  "assets/agencijausluge-DYlOVtgq.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-BNzPXlc3.js",
  "assets/brzoknjizenje-AnHUOQHK.js",
  "assets/cijene-BsDo1K6b.js",
  "assets/devizno-BbadEnXc.js",
  "assets/dobavljackrug-Caoakblw.js",
  "assets/dobavljacpaket-CfX1g4s8.js",
  "assets/dobavljacprijem-yrxXaRRP.js",
  "assets/dobavljacteren-BoUmgLu1.js",
  "assets/en-ItmCUnee.js",
  "assets/firmauzor-Cb3hXxi6.js",
  "assets/gkmasovno-CpmZNQeK.js",
  "assets/googleDrive-BBFu8odB.js",
  "assets/index-BWEoC1He.css",
  "assets/index-BwPC5Jfj.js",
  "assets/index-CCe5XR8m.js",
  "assets/index-CkEFODiG.js",
  "assets/index-DJPVVNx7.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-HU9BHNgd.js",
  "assets/index-ggsP5-uy.js",
  "assets/index-tFw3ttf8.js",
  "assets/izgradnja-B-snI6XV.js",
  "assets/izvozposebnih-C7-Qco0w.js",
  "assets/jezik-CvlJrFdI.js",
  "assets/kasenalozi-Bp-li2eq.js",
  "assets/kljucevi-C3XPj9EK.js",
  "assets/knjpregled-CdA7pVKG.js",
  "assets/komision-BlFU8C-R.js",
  "assets/kompenzacije-D5TLoZzt.js",
  "assets/konsolidacija-BDdBdCGs.js",
  "assets/kontniplanverzije-BY1RbmMR.js",
  "assets/korisnickipregledi-BFssayc2.js",
  "assets/kupcivpexcel-BYgMFYuD.js",
  "assets/menadzeranaliza-4_Ex73lz.js",
  "assets/menadzerkljuc-D7dsEFYw.js",
  "assets/menadzerljudi-DE_jEbYh.js",
  "assets/menadzernabavka-BgIpgDAU.js",
  "assets/menadzerroba-1s5HPmMV.js",
  "assets/menadzertok-dCJcHcPu.js",
  "assets/menadzervp-CWBRRBtb.js",
  "assets/mjestatroskaizvj-Ds-1oeLT.js",
  "assets/mobilijar-ekrani-CDUvEAww.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-C_gZ7Y_U.js",
  "assets/nabavka2714-BMDEG9w7.js",
  "assets/najam-DXjlEntM.js",
  "assets/naljepnice-D_93HSj-.js",
  "assets/naloziMenadzera-C2yHQ1Rc.js",
  "assets/naloziplacanja-BW-Tieqr.js",
  "assets/nekretnine-CHqNpE1A.js",
  "assets/nlbizvod-V26DZsox.js",
  "assets/normativi-B8Xcr-5Y.js",
  "assets/obavezaracuna-BhkV2LxN.js",
  "assets/os2714-BXyHrud-.js",
  "assets/paketknj-D6EIqL8x.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-BtZNoccI.js",
  "assets/pdfmaterijalno-B6MzNhxL.js",
  "assets/pdfnekretnine-DcJNIwHo.js",
  "assets/pdfservis-BUzmubzQ.js",
  "assets/pdfzspnft-3fBMI942.js",
  "assets/pokazatelji-IReIp6f8.js",
  "assets/povrati-Bf9xX8PQ.js",
  "assets/pristigli-CvgWuAHY.js",
  "assets/proizvodnja-CPi7ozNO.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-AR5muqbD.js",
  "assets/rezerve-CV0hOFFd.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-CzkhWYp9.js",
  "assets/robniizvj-BLJzyt8d.js",
  "assets/robno2714-DpsKqsm9.js",
  "assets/ru-CU_YTwK0.js",
  "assets/salterizvod-FLzhpx0n.js",
  "assets/servisnalozi-DeI3XlKV.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-Bcq4m5dZ.js",
  "assets/tr-D_DT-zin.js",
  "assets/ulazrobe-B7CcyuDy.js",
  "assets/uvoznakalk-BanP-Bf7.js",
  "assets/uvoznaloga-A-DFxMUt.js",
  "assets/uvozps-DB4kxFaN.js",
  "assets/vaga-C-gDPhGv.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-CtrYI3cj.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-zec2gEDe.js",
  "assets/zspnft-C7CxvNtU.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-CkEFODiG.js","assets/index-BWEoC1He.css"]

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
