// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.61"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-D8Ott5t-.js",
  "assets/CjenovniciVP-DxiNWCpc.js",
  "assets/Devizno-CGmi76FC.js",
  "assets/Dobavljac-DDX8FSHA.js",
  "assets/EuPromet-BJr6ymf4.js",
  "assets/GkKontrole-B62_tpja.js",
  "assets/GkMasovno-CRT93_8z.js",
  "assets/GkPartneri-BzxQ4vzV.js",
  "assets/IzgledIspisa-DDF8zsWi.js",
  "assets/Izgradnja-D8xyNVua.js",
  "assets/IzvozPosebnihEvidencija-NeWBvTde.js",
  "assets/KasaRacuni-B-nl36Wf.js",
  "assets/KaseNalozi-B58qrXPR.js",
  "assets/Komision-Q2Q9fgwO.js",
  "assets/Kompenzacije-B8Vu_1Y2.js",
  "assets/KontniPlanovi-DDRurXFo.js",
  "assets/Korisnici-BtJWH52D.js",
  "assets/KreditiLizing-Bn4f1_RH.js",
  "assets/KupciVP-wW4SPcFP.js",
  "assets/LjudiMenadzer-DKrMM9u0.js",
  "assets/Materijal-Qv9i8f22.js",
  "assets/Maticni-R3qlPfYj.js",
  "assets/MenadzerRoba-C5U4nkd2.js",
  "assets/MjestaTroska-CIA9OE38.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-BMjJBJLm.js",
  "assets/NabavkaDobavljaci-DLPsq6Cq.js",
  "assets/Najam-C5NS-IpG.js",
  "assets/NalogGlavnom-BXK8oiK_.js",
  "assets/NaloziMenadzera-D_5K_OYj.js",
  "assets/NaloziPlacanja-Calmt50j.js",
  "assets/NarudzbeKupaca-BVa2s98t.js",
  "assets/Nekretnine-CMTZpzfj.js",
  "assets/Normativi-EY4atyWI.js",
  "assets/OsDodaci-DpglKcTr.js",
  "assets/PaketKnjigovodje-qZmMYfC8.js",
  "assets/Pokazatelji-DXWI9SB6.js",
  "assets/PorezOdbitakForma-B5QW0wS0.js",
  "assets/PorezOdbitakPregled-TnhESE5J.js",
  "assets/Povrati-BDlbD0KL.js",
  "assets/PreglediPoslovanja-DhVC6u6V.js",
  "assets/Prigovori-BM7iY1-6.js",
  "assets/PrilagodiMeni-Dzi2Ar7H.js",
  "assets/Pristigli-DOgvQoGj.js",
  "assets/Proizvodnja-D49Z8cZb.js",
  "assets/Projekti-CGx3p2NO.js",
  "assets/PutniNalozi-B8WmRHVP.js",
  "assets/RadniNalozi-D5KjAHma.js",
  "assets/RazmjenaFirmi-BKEBvCld.js",
  "assets/RedoviTroska-DVPjCBWR.js",
  "assets/RobniIzvjestaji-Cu3Qx7Y0.js",
  "assets/RobnoVeze-C_z7CMQl.js",
  "assets/SerijeArtikla-CA5i1FqU.js",
  "assets/ServisPodesavanja-3mQgjbSC.js",
  "assets/Teren-Ch24Qkxb.js",
  "assets/TragIzmjena-DUf4V9fB.js",
  "assets/Ugovori-BnK1TkIj.js",
  "assets/UlazRobe-DFVr4_-H.js",
  "assets/UvozNabavka-CY6sQ-UM.js",
  "assets/UvozNaloga-BQSho3gB.js",
  "assets/Vaga-xAPnNDNi.js",
  "assets/ZaPregled-B_U3MALJ.js",
  "assets/ZastitaPodataka-Bdr4EMjG.js",
  "assets/ZatvaranjeKoraci-CT3DCaC0.js",
  "assets/ZatvaranjePerioda-C4tXs3jn.js",
  "assets/Zspnft-o2zTGY7N.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-DRyTTHAP.js",
  "assets/agencijaIzvoz-CvjNI7li.js",
  "assets/agencijausluge-DDhasuIo.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-BUM07p7N.js",
  "assets/brzoknjizenje-DYTW0H_T.js",
  "assets/cijene-uYiDWC_l.js",
  "assets/devizno-CHuEZB94.js",
  "assets/dobavljackrug-CDfEaEqB.js",
  "assets/dobavljacpaket-_EZMErxn.js",
  "assets/dobavljacprijem-B4bK_uG6.js",
  "assets/dobavljacteren-Do7902uA.js",
  "assets/en-CdBxPlTs.js",
  "assets/firmauzor-DORjrBqI.js",
  "assets/gkmasovno-BRd7Rdvk.js",
  "assets/googleDrive-Cmvi-Tq8.js",
  "assets/index-B0FF-htm.js",
  "assets/index-ByarkXTf.js",
  "assets/index-CK7guZFd.js",
  "assets/index-CL-m6wBz.js",
  "assets/index-CLt0tGD-.css",
  "assets/index-CeSB7E70.js",
  "assets/index-CrKajCd4.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-BD3JIcM-.js",
  "assets/izvozposebnih-CW04bOXq.js",
  "assets/jezik-CbjEpRXv.js",
  "assets/kasirikasa-C6G4os4T.js",
  "assets/kljucevi-DOlcbU9R.js",
  "assets/knjpregled-DfPaPe82.js",
  "assets/komision-rFwO2Wfn.js",
  "assets/kompenzacije-C8aCV3yn.js",
  "assets/konsolidacija-D47VrZ7I.js",
  "assets/kontniplanverzije-Cl3E_9M1.js",
  "assets/korisnickipregledi-Ch6oiaTS.js",
  "assets/kupcivpexcel-D93krk27.js",
  "assets/menadzeranaliza-DQ6JCaUs.js",
  "assets/menadzerljudi-ikDpbRGd.js",
  "assets/menadzernabavka-BlaYIzwU.js",
  "assets/menadzertok-B2oQkW8L.js",
  "assets/menadzervp-CnYomMDk.js",
  "assets/mjestatroskaizvj-DSz1HBvi.js",
  "assets/mobilijar-ekrani-KPrJGH5r.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-3pBFrUzd.js",
  "assets/nabavka2714-idrdQKUe.js",
  "assets/najam-DJBxEH1g.js",
  "assets/naljepnice-CtM2QmEJ.js",
  "assets/naloziMenadzera-CXQRGRWe.js",
  "assets/naloziplacanja-DqvBb6Sj.js",
  "assets/nekretnine-Cs8Ck9mA.js",
  "assets/nlbizvod-hpp23vyu.js",
  "assets/normativi-CnXbIeHL.js",
  "assets/obavezaracuna-F3mxCBzT.js",
  "assets/os2714-Cw133RV4.js",
  "assets/paketknj-B2SYEm-V.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-D5dPClm3.js",
  "assets/pdfmaterijalno-CHvUsDvp.js",
  "assets/pdfnekretnine-De8gpyDh.js",
  "assets/pdfservis-D26CwpLl.js",
  "assets/pdfzspnft-D-wM_2Q0.js",
  "assets/pokazatelji-CwqOlV_H.js",
  "assets/povrati-DNTTpLun.js",
  "assets/prekidaci-DqljQBNl.js",
  "assets/pristigli-D22c45dz.js",
  "assets/proizvodnja-BymS-YvA.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-B-6Dn_PM.js",
  "assets/rezerve-Cn5Cl9cK.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-CCSq5yIR.js",
  "assets/robniizvj-YXgAMWDi.js",
  "assets/robno2714-oELJ_B5-.js",
  "assets/ru-CPK_FZ0m.js",
  "assets/salterizvod-DbEh6LWk.js",
  "assets/servisnalozi-CCXxHF7L.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-BJS3B-ac.js",
  "assets/tr-CJJmDZWl.js",
  "assets/ulazrobe-bZldqDcH.js",
  "assets/uvoznakalk-LzHiATHx.js",
  "assets/uvoznaloga-BLZsKeY8.js",
  "assets/uvozps-B7x0jr8t.js",
  "assets/vaga-D4zU1Klk.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-B_QAGwV3.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-Hl9nwZko.js",
  "assets/zspnft-CnbkG_BG.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-ByarkXTf.js","assets/index-CLt0tGD-.css"]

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
