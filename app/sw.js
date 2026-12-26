// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.47"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-ByxaZAHR.js",
  "assets/CjenovniciVP-CLy7Qi7R.js",
  "assets/Devizno-D3I5EN_G.js",
  "assets/Dobavljac-ZmDM0qmN.js",
  "assets/EuPromet-1UyaeDFL.js",
  "assets/GkKontrole-C9hTVjGO.js",
  "assets/GkMasovno-CU2UV-jd.js",
  "assets/GkPartneri-iyzABDK5.js",
  "assets/IzgledIspisa-CMU7whYX.js",
  "assets/Izgradnja-CaMEDjmI.js",
  "assets/IzvozPosebnihEvidencija-KYaDQN3b.js",
  "assets/KasaRacuni-CMXD1vGT.js",
  "assets/KaseNalozi-Cyj37Bjw.js",
  "assets/Komision-BHyRYben.js",
  "assets/Kompenzacije-_RJCc-rO.js",
  "assets/KontniPlanovi-DvDyZ3QA.js",
  "assets/Korisnici-DGs9iaT_.js",
  "assets/KreditiLizing-CdhqiTOd.js",
  "assets/KupciVP-CKUc9FL1.js",
  "assets/LjudiMenadzer-DdqXX9fp.js",
  "assets/Materijal-DWzrxDmI.js",
  "assets/Maticni-CO-v2p1D.js",
  "assets/MenadzerRoba-CSnMLPqp.js",
  "assets/MjestaTroska-DaG2dCeR.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-D-ZN-Rn6.js",
  "assets/NabavkaDobavljaci-D5t0xgaz.js",
  "assets/Najam-w-7VGotV.js",
  "assets/NalogGlavnom-DaqbMyqq.js",
  "assets/NaloziMenadzera-Bmeme5mW.js",
  "assets/NaloziPlacanja-BrwcksMU.js",
  "assets/NarudzbeKupaca-CDbNVWlD.js",
  "assets/Nekretnine-BJ5i0lQQ.js",
  "assets/Normativi-iWaADqL-.js",
  "assets/OsDodaci--ehpu6Hv.js",
  "assets/PaketKnjigovodje-Eu1lSXKQ.js",
  "assets/Pokazatelji-CUhCgtz-.js",
  "assets/PorezOdbitakForma-D0BxNn2F.js",
  "assets/PorezOdbitakPregled-4gegU75g.js",
  "assets/Povrati-BLsZzn8_.js",
  "assets/PreglediPoslovanja-DwFAFkNq.js",
  "assets/Prigovori-B26_qr1F.js",
  "assets/PrilagodiMeni-CG4SmkPU.js",
  "assets/Pristigli-CNHt5EOx.js",
  "assets/Proizvodnja-bYrH4RkC.js",
  "assets/Projekti-DYNVdku-.js",
  "assets/PutniNalozi-CeDOidRX.js",
  "assets/RadniNalozi-CPjUkxdy.js",
  "assets/RazmjenaFirmi-S6Ig5Slr.js",
  "assets/RedoviTroska-C7bacx59.js",
  "assets/RobniIzvjestaji-fq8NaWkZ.js",
  "assets/RobnoVeze-B2Xw5_RC.js",
  "assets/SerijeArtikla-CJwNfdv5.js",
  "assets/ServisPodesavanja-DBD43o1h.js",
  "assets/Teren-cM3QaHdO.js",
  "assets/TragIzmjena-bl9ZjfBg.js",
  "assets/Ugovori-D25dkkkJ.js",
  "assets/UlazRobe-BHUq1WbU.js",
  "assets/UvozNabavka-aj2PYV8E.js",
  "assets/UvozNaloga-C3TUICP1.js",
  "assets/Vaga-CcWCTXEP.js",
  "assets/ZaPregled-CJbzYmui.js",
  "assets/ZastitaPodataka-MUHK9exP.js",
  "assets/ZatvaranjeKoraci-D7mopk-N.js",
  "assets/ZatvaranjePerioda-DiEeHCxt.js",
  "assets/Zspnft-QWvhItkO.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-ChjEIrMa.js",
  "assets/agencijaIzvoz-D5Y-SrLF.js",
  "assets/agencijausluge-2sSx8s_c.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-CdEhwORi.js",
  "assets/brzoknjizenje-BCGb9xQy.js",
  "assets/cijene-DY_2CEGV.js",
  "assets/devizno-BkTlbxuy.js",
  "assets/dobavljackrug-CeTnbbVx.js",
  "assets/dobavljacpaket-BHkmTl45.js",
  "assets/dobavljacprijem-4ntPouo0.js",
  "assets/dobavljacteren-Ct2pPEFm.js",
  "assets/en-DyJY7a_-.js",
  "assets/firmauzor-BHYF-iYi.js",
  "assets/gkmasovno-BdB-6s5D.js",
  "assets/googleDrive-Dy3h0I0X.js",
  "assets/index-3PMFOj2E.js",
  "assets/index-C2b_qak3.js",
  "assets/index-CoB30r5i.js",
  "assets/index-DL1g9OpZ.css",
  "assets/index-DNzFMgCo.js",
  "assets/index-PAzBSMFX.js",
  "assets/index-UflShcCO.js",
  "assets/index-ggsP5-uy.js",
  "assets/index-lcgOXB33.js",
  "assets/izgradnja-D4SDdFeB.js",
  "assets/izvozposebnih-D0FiYizn.js",
  "assets/jezik-CuDFkOG-.js",
  "assets/kasirikasa-B7EAdtIR.js",
  "assets/kljucevi-DhZ2-Vp8.js",
  "assets/knjpregled-BDhN8_Cn.js",
  "assets/komision-DPmx3qnV.js",
  "assets/kompenzacije-DhpZ8Lrk.js",
  "assets/konsolidacija-COZRwKEw.js",
  "assets/kontniplanverzije-D2BrR49m.js",
  "assets/korisnickipregledi-CkPdAZrV.js",
  "assets/kupcivpexcel-odjVmQgk.js",
  "assets/menadzeranaliza-ChbL-cJu.js",
  "assets/menadzerljudi-DZYlZE5Q.js",
  "assets/menadzernabavka-BjAo5Al2.js",
  "assets/menadzertok-BjUL-jaD.js",
  "assets/menadzervp-D-40oGl7.js",
  "assets/mjestatroskaizvj-BOdNl-uZ.js",
  "assets/mobilijar-ekrani-BX-5F4Lw.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-CZBPOFPf.js",
  "assets/nabavka2714-y9Mjue7M.js",
  "assets/najam-2OeOogpq.js",
  "assets/naljepnice-BhhEdgvC.js",
  "assets/naloziMenadzera-Bv58UBBv.js",
  "assets/naloziplacanja-YvNLQbJi.js",
  "assets/nekretnine-BnfFxxei.js",
  "assets/nlbizvod-Cis5vDuK.js",
  "assets/normativi-CJ7L4-VD.js",
  "assets/obavezaracuna-BYpx2ynj.js",
  "assets/os2714-BpaEgXEA.js",
  "assets/paketknj-Crcm0Szr.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-B8aVSXgY.js",
  "assets/pdfmaterijalno-DN7TTMPQ.js",
  "assets/pdfnekretnine-UNPn7iRr.js",
  "assets/pdfservis-Dv24BG9I.js",
  "assets/pdfzspnft-DaHv0bqw.js",
  "assets/pokazatelji-4N13JGwY.js",
  "assets/povrati-C9nOYD_H.js",
  "assets/pristigli-BeQ0mzA9.js",
  "assets/proizvodnja-BCboVmaP.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-Baor2LJf.js",
  "assets/rezerve-SLPj-t0j.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-CLHV1j2u.js",
  "assets/robniizvj-YQHnoK-i.js",
  "assets/robno2714-bPsC0gKM.js",
  "assets/ru-DXtLZC8A.js",
  "assets/salterizvod-2DAcGKFS.js",
  "assets/servisnalozi-BfnrAarN.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-D_EQf0Jn.js",
  "assets/tr-C5pWpJxy.js",
  "assets/ulazrobe-CO-rvLIN.js",
  "assets/uvoznakalk-xbEaX-Zx.js",
  "assets/uvoznaloga-BYj6JAo9.js",
  "assets/uvozps-BOQoppUA.js",
  "assets/vaga-CLK_kWwy.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-DRnNXkco.js",
  "assets/web-jyNU8L3y.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-C-Qz7ZrZ.js",
  "assets/zspnft-ean79P8m.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-UflShcCO.js","assets/index-DL1g9OpZ.css"]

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
