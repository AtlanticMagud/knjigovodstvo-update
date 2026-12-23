// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.43"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-B2BIcMtI.js",
  "assets/CjenovniciVP-BzdpHv7a.js",
  "assets/Devizno-C2lXZ0lZ.js",
  "assets/Dobavljac-8botgM10.js",
  "assets/EuPromet-DHp8eBNK.js",
  "assets/GkKontrole-BcsXlFCI.js",
  "assets/GkMasovno-CRVwsknV.js",
  "assets/GkPartneri-Deq69Ix9.js",
  "assets/IzgledIspisa-CB_7-i4S.js",
  "assets/Izgradnja-BwQeE6pN.js",
  "assets/IzvozPosebnihEvidencija-DWzHkSYB.js",
  "assets/KasaRacuni-BrlPZwSK.js",
  "assets/KaseNalozi-DN3F-cTD.js",
  "assets/Komision-D_tEA3oi.js",
  "assets/Kompenzacije-CBGmQFbo.js",
  "assets/KontniPlanovi-mO8VXRRA.js",
  "assets/Korisnici-CHX6SOR9.js",
  "assets/KreditiLizing-BaQf0-Q7.js",
  "assets/KupciVP-BeWfIP5c.js",
  "assets/LjudiMenadzer-D4azaWS3.js",
  "assets/Materijal-BJf0z_b5.js",
  "assets/Maticni-CRZQEG1n.js",
  "assets/MenadzerRoba-CU_T6w4J.js",
  "assets/MjestaTroska-BaWAXVe9.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-BVFCgWtS.js",
  "assets/NabavkaDobavljaci-BTNO5sRO.js",
  "assets/Najam-CxqKmHQb.js",
  "assets/NalogGlavnom-CNguD_0M.js",
  "assets/NaloziMenadzera-BYkfDdCU.js",
  "assets/NaloziPlacanja-BsZE8JGn.js",
  "assets/NarudzbeKupaca-C30ipKOY.js",
  "assets/Nekretnine-nS3Q0MCE.js",
  "assets/Normativi-CcmAIeeS.js",
  "assets/OsDodaci-CJXNP3HB.js",
  "assets/PaketKnjigovodje-BCFCiH0W.js",
  "assets/Pokazatelji-DgJOG7IX.js",
  "assets/PorezOdbitakForma-DsH7_DxM.js",
  "assets/PorezOdbitakPregled-CUDU9uOx.js",
  "assets/Povrati-CHBXyc5z.js",
  "assets/PreglediPoslovanja-Bf5wdFe_.js",
  "assets/Prigovori-UT499iIf.js",
  "assets/PrilagodiMeni-DJYrpUuk.js",
  "assets/Pristigli-BSeudCEy.js",
  "assets/Proizvodnja-CAQO36ls.js",
  "assets/Projekti-qn3IM5a7.js",
  "assets/PutniNalozi-DGIV-oQ8.js",
  "assets/RadniNalozi-D64gaZtP.js",
  "assets/RazmjenaFirmi-jQNm9R-n.js",
  "assets/RedoviTroska-BMQI3pyn.js",
  "assets/RobniIzvjestaji-CVI_UMNQ.js",
  "assets/RobnoVeze-ClRjbeeS.js",
  "assets/SerijeArtikla-UormY4Cl.js",
  "assets/ServisPodesavanja-Pw590b5S.js",
  "assets/Teren-9-gNZEWt.js",
  "assets/TragIzmjena-ZTzP3bhO.js",
  "assets/Ugovori-M98VV9AA.js",
  "assets/UlazRobe-IURyhFAz.js",
  "assets/UvozNabavka-CDgsyIVb.js",
  "assets/UvozNaloga-D0LcbJki.js",
  "assets/Vaga-CZLks_GQ.js",
  "assets/ZaPregled-Bl0pJrS-.js",
  "assets/ZastitaPodataka-CG2Bhci6.js",
  "assets/ZatvaranjeKoraci-CDWhTCGY.js",
  "assets/ZatvaranjePerioda-C5J3mcmY.js",
  "assets/Zspnft-Ca3rixY9.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-B5UXnUIO.js",
  "assets/agencijaIzvoz-C7UilcHy.js",
  "assets/agencijausluge-VRcm_w9R.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-Czx5tvor.js",
  "assets/brzoknjizenje-C3EmMJcV.js",
  "assets/cijene-CI3MCz93.js",
  "assets/devizno-ShbPbM2_.js",
  "assets/dobavljackrug-SWfTQWe7.js",
  "assets/dobavljacpaket-C0IHShjt.js",
  "assets/dobavljacprijem-u_GEUJH5.js",
  "assets/dobavljacteren-DgeYfIHZ.js",
  "assets/en-DtKiEate.js",
  "assets/firmauzor-DVgLWQuK.js",
  "assets/gkmasovno-CFiIubji.js",
  "assets/googleDrive-C3bK7Gve.js",
  "assets/index--a2EizC9.js",
  "assets/index-BWEoC1He.css",
  "assets/index-DNNA1x1e.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-DPmwU7Ge.js",
  "assets/index-DmzPrcgA.js",
  "assets/index-crKf0BOe.js",
  "assets/index-ggsP5-uy.js",
  "assets/index-nn2VxilX.js",
  "assets/izgradnja-BvcK6mHO.js",
  "assets/izvozposebnih-DGg3pf68.js",
  "assets/jezik-DNHLvC8m.js",
  "assets/kasirikasa-BygDZeuq.js",
  "assets/kljucevi-kaxxKAsc.js",
  "assets/knjpregled-BxAueIZ6.js",
  "assets/komision-nnKKlSwz.js",
  "assets/kompenzacije-DkTGr0iE.js",
  "assets/konsolidacija-l-IP_5ve.js",
  "assets/kontniplanverzije-DG0g6opl.js",
  "assets/korisnickipregledi-C7hVvKRz.js",
  "assets/kupcivpexcel-B_Gi-KRj.js",
  "assets/menadzeranaliza-CpYqmRyP.js",
  "assets/menadzerljudi-Cog8tZMh.js",
  "assets/menadzernabavka-Bb37Jqtd.js",
  "assets/menadzertok-DY5CD_iy.js",
  "assets/menadzervp-CjTwuil_.js",
  "assets/mjestatroskaizvj-CW9waZ-I.js",
  "assets/mobilijar-ekrani-DIbIgSAb.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-BrwPlGXy.js",
  "assets/nabavka2714-B1bnXITL.js",
  "assets/najam-Bhfej9Ux.js",
  "assets/naljepnice-0d72K4Tl.js",
  "assets/naloziMenadzera-BS7rFHDt.js",
  "assets/naloziplacanja-oEjJQQ_G.js",
  "assets/nekretnine-DpYNW7mm.js",
  "assets/nlbizvod-BHod5T8e.js",
  "assets/normativi-ZVwmFFSw.js",
  "assets/obavezaracuna-Dp9jkxMM.js",
  "assets/os2714-DX1vLfrB.js",
  "assets/paketknj-D4KN3yLR.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-DcjuPSd1.js",
  "assets/pdfmaterijalno-BwNBTz2F.js",
  "assets/pdfnekretnine-DfzSJq1-.js",
  "assets/pdfservis-BQxk8AnK.js",
  "assets/pdfzspnft-BKsNpqpV.js",
  "assets/pokazatelji-B8b2Col_.js",
  "assets/povrati-DGVbEmJA.js",
  "assets/pristigli-DYc5mIC5.js",
  "assets/proizvodnja-r4oQSKka.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-D8DJigGg.js",
  "assets/rezerve-BCC6qM_q.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-BvRzNug9.js",
  "assets/robniizvj-C7HW_jMw.js",
  "assets/robno2714-DuRK8NS4.js",
  "assets/ru-5NK6aPm8.js",
  "assets/salterizvod-DDfzsrPU.js",
  "assets/servisnalozi-CQ50YDPe.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-BIRvtrJi.js",
  "assets/tr-F77TNBY_.js",
  "assets/ulazrobe-DYcGJX7W.js",
  "assets/uvoznakalk-CH_Zwj5P.js",
  "assets/uvoznaloga-BWHRknqh.js",
  "assets/uvozps-DOy93f17.js",
  "assets/vaga-CerAscg4.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-CK9bxU-F.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-CEsCi_gG.js",
  "assets/zspnft-CZKab00P.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-DPmwU7Ge.js","assets/index-BWEoC1He.css"]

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
