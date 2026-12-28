// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.53"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-oNtUq1pV.js",
  "assets/CjenovniciVP-6QZgu0aR.js",
  "assets/Devizno-HoWhdx7U.js",
  "assets/Dobavljac-DtXRIgns.js",
  "assets/EuPromet-CfXu3oRk.js",
  "assets/GkKontrole-CS9kS-vx.js",
  "assets/GkMasovno-D6oWf3iv.js",
  "assets/GkPartneri-DyA2zeSU.js",
  "assets/IzgledIspisa-EEsCtPrD.js",
  "assets/Izgradnja-DoJ3w6SH.js",
  "assets/IzvozPosebnihEvidencija-BxdZ80Ix.js",
  "assets/KasaRacuni-BnbPNrB5.js",
  "assets/KaseNalozi-DR3Q4TpE.js",
  "assets/Komision-v0L0svYv.js",
  "assets/Kompenzacije-D1JDzjph.js",
  "assets/KontniPlanovi-BBW6NwKo.js",
  "assets/Korisnici-D43RbMoS.js",
  "assets/KreditiLizing-DZ36HZgf.js",
  "assets/KupciVP-CFCZ4KtQ.js",
  "assets/LjudiMenadzer-7HIOnBrJ.js",
  "assets/Materijal-Ccwz1Hu-.js",
  "assets/Maticni-DOb-VXHZ.js",
  "assets/MenadzerRoba-L9KrGdl5.js",
  "assets/MjestaTroska-DJHmU_33.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-BZNZe8hf.js",
  "assets/NabavkaDobavljaci-CBgS6FFg.js",
  "assets/Najam-8zsnj7rf.js",
  "assets/NalogGlavnom-D5yeoiYJ.js",
  "assets/NaloziMenadzera-BxKevtF5.js",
  "assets/NaloziPlacanja-G5InqgW-.js",
  "assets/NarudzbeKupaca-CjOaCh5G.js",
  "assets/Nekretnine-BOPVIFaT.js",
  "assets/Normativi-D0N6mynE.js",
  "assets/OsDodaci-BKhBN663.js",
  "assets/PaketKnjigovodje-CDIJWD3n.js",
  "assets/Pokazatelji-m7jx-kLn.js",
  "assets/PorezOdbitakForma-D3ybKJQI.js",
  "assets/PorezOdbitakPregled-CKCR1gEU.js",
  "assets/Povrati-Dydv6eCF.js",
  "assets/PreglediPoslovanja-DMLnxrZ9.js",
  "assets/Prigovori-DgYrxb_o.js",
  "assets/PrilagodiMeni-DohbLJ6x.js",
  "assets/Pristigli-CoZNShgh.js",
  "assets/Proizvodnja-Bo8cXfzY.js",
  "assets/Projekti-B864Imf9.js",
  "assets/PutniNalozi-TLWSJc_1.js",
  "assets/RadniNalozi-BcoELyOq.js",
  "assets/RazmjenaFirmi-CSlVfs9A.js",
  "assets/RedoviTroska-KgMbHJia.js",
  "assets/RobniIzvjestaji-DB7AIz74.js",
  "assets/RobnoVeze-Cr4fjMoK.js",
  "assets/SerijeArtikla-cW9FYGr_.js",
  "assets/ServisPodesavanja-Dbev9iyk.js",
  "assets/Teren-CRKbRE9B.js",
  "assets/TragIzmjena-Dwl0kyJ-.js",
  "assets/Ugovori-P-WjVA2j.js",
  "assets/UlazRobe-D9HqvUUW.js",
  "assets/UvozNabavka-BVuwetkm.js",
  "assets/UvozNaloga-gJHoceJ9.js",
  "assets/Vaga-CgTC9UNo.js",
  "assets/ZaPregled-BkP2Bk1-.js",
  "assets/ZastitaPodataka-9LbJZrk2.js",
  "assets/ZatvaranjeKoraci-CcYdgFBi.js",
  "assets/ZatvaranjePerioda-D9XAgf1Y.js",
  "assets/Zspnft-BpNSjJ9i.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-BIIzg8BW.js",
  "assets/agencijaIzvoz-B6tVUJeq.js",
  "assets/agencijausluge-DmQcDn-R.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-D0s4eKtI.js",
  "assets/brzoknjizenje-BF3if1O-.js",
  "assets/cijene-CdR-x_yD.js",
  "assets/devizno-CWTVdF5n.js",
  "assets/dobavljackrug-DSqfTxEC.js",
  "assets/dobavljacpaket-XsU8xmDp.js",
  "assets/dobavljacprijem-BIh0wLv9.js",
  "assets/dobavljacteren-BX1YAiV0.js",
  "assets/en-BXOHR8A5.js",
  "assets/firmauzor-DJEWxelV.js",
  "assets/gkmasovno-CQ5A8sXX.js",
  "assets/googleDrive-B00SYAtE.js",
  "assets/index-BAEwM3eG.js",
  "assets/index-Bb4f20gD.js",
  "assets/index-BlDo15QX.js",
  "assets/index-BrM1034m.js",
  "assets/index-CWbs6d2g.js",
  "assets/index-DL1g9OpZ.css",
  "assets/index-DNzFMgCo.js",
  "assets/index-DnAgeuKg.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-C-WNLU7U.js",
  "assets/izvozposebnih-Cj2k2xBI.js",
  "assets/jezik-brvjOVHF.js",
  "assets/kasirikasa-DlGDbntc.js",
  "assets/kljucevi-DqG-2MHc.js",
  "assets/knjpregled-CXexrH0A.js",
  "assets/komision-DBv_s-Ml.js",
  "assets/kompenzacije-B_44VGCb.js",
  "assets/konsolidacija-BRC0qlny.js",
  "assets/kontniplanverzije-Cy3bB1KH.js",
  "assets/korisnickipregledi-DVyMKp0H.js",
  "assets/kupcivpexcel-eQUS3ZfQ.js",
  "assets/menadzeranaliza-C2dNlokr.js",
  "assets/menadzerljudi-CkxohSxH.js",
  "assets/menadzernabavka-8YAMcXS0.js",
  "assets/menadzertok-D7iawvTH.js",
  "assets/menadzervp-6QKmAief.js",
  "assets/mjestatroskaizvj-SxvUnQqf.js",
  "assets/mobilijar-ekrani-BnYFdfD-.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-BHjYr0h7.js",
  "assets/nabavka2714-DpsO_m3C.js",
  "assets/najam-B4yKTWj6.js",
  "assets/naljepnice-dnqd2F6j.js",
  "assets/naloziMenadzera-8NXgFWQm.js",
  "assets/naloziplacanja-1HTXESRo.js",
  "assets/nekretnine-QLrGBBUD.js",
  "assets/nlbizvod-D4axQg_i.js",
  "assets/normativi-Et6aslga.js",
  "assets/obavezaracuna-BkGRO8ok.js",
  "assets/os2714-Cn7-kZgq.js",
  "assets/paketknj-BUn923T6.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-CvzV3T1J.js",
  "assets/pdfmaterijalno-t8ypM6zK.js",
  "assets/pdfnekretnine-C04iTg1j.js",
  "assets/pdfservis-qTVBuWrq.js",
  "assets/pdfzspnft-BsYHJdOo.js",
  "assets/pokazatelji-Ca27ew0A.js",
  "assets/povrati-DYhoIiXF.js",
  "assets/prekidaci-BoIxMyGt.js",
  "assets/pristigli-Rph9HfxS.js",
  "assets/proizvodnja-Dy3QEGt8.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-Mt_yB37R.js",
  "assets/rezerve-B6sNFb1Q.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-Dl4h0fJR.js",
  "assets/robniizvj-FsoHtni2.js",
  "assets/robno2714-CsyLZVSH.js",
  "assets/ru-Bc5_uYQb.js",
  "assets/salterizvod-DlFQFck3.js",
  "assets/servisnalozi-DfJ3gEoQ.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-BR90ehJ3.js",
  "assets/tr-BZ97bXwB.js",
  "assets/ulazrobe-B5cOvUMn.js",
  "assets/uvoznakalk-CYliIo4o.js",
  "assets/uvoznaloga-CNpNx1yL.js",
  "assets/uvozps-DaNgez5r.js",
  "assets/vaga-CVy77Kwe.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-CsN19aUa.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-DF6ZIgse.js",
  "assets/zspnft-v3fYgYKf.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-BrM1034m.js","assets/index-DL1g9OpZ.css"]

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
