// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.39"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-B2S3A3xd.js",
  "assets/CjenovniciVP-DZPTnMXb.js",
  "assets/Devizno-U_c6h4uP.js",
  "assets/Dobavljac-6Ki2k6ny.js",
  "assets/EuPromet-DrFSnFLo.js",
  "assets/GkKontrole-BCiUwW0v.js",
  "assets/GkMasovno-D6VEe4mZ.js",
  "assets/GkPartneri-DUl2Zn61.js",
  "assets/IzgledIspisa-oDEH1Bak.js",
  "assets/Izgradnja-DOR2_vN7.js",
  "assets/IzvozPosebnihEvidencija-B7GTc97z.js",
  "assets/KasaRacuni-LKiUtBt1.js",
  "assets/KaseNalozi-zHhvY55O.js",
  "assets/Komision-Bx9Uj3QW.js",
  "assets/Kompenzacije-D6jzfxIh.js",
  "assets/KontniPlanovi-CWfA-0yz.js",
  "assets/Korisnici-BlQJ_Gzh.js",
  "assets/KreditiLizing-CxThIYJY.js",
  "assets/KupciVP-BFP1K4it.js",
  "assets/LjudiMenadzer-DxgHqTJ_.js",
  "assets/Materijal-7kSsgIfy.js",
  "assets/Maticni-DAIlqBBN.js",
  "assets/MenadzerRoba-DzWExxYf.js",
  "assets/MjestaTroska-DK5_7EBx.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-DJvL-Ups.js",
  "assets/NabavkaDobavljaci-BQFH4v9s.js",
  "assets/Najam-CZYOSqG8.js",
  "assets/NalogGlavnom-Cw4I_mB5.js",
  "assets/NaloziMenadzera-DNw5IVhS.js",
  "assets/NaloziPlacanja-ZAPBTS9-.js",
  "assets/NarudzbeKupaca-k6UmaKNm.js",
  "assets/Nekretnine-Czs3rhYl.js",
  "assets/Normativi-mIkqMe-q.js",
  "assets/OsDodaci-BYVW8x6C.js",
  "assets/PaketKnjigovodje-B-YnYlbp.js",
  "assets/Pokazatelji-CUGs7Rwc.js",
  "assets/PorezOdbitakForma-CrknRPcA.js",
  "assets/PorezOdbitakPregled-CiaIryUr.js",
  "assets/Povrati-Bdn47rsR.js",
  "assets/PreglediPoslovanja-Ba-kuL38.js",
  "assets/Prigovori-CTjOQAxT.js",
  "assets/PrilagodiMeni-CrQEDMab.js",
  "assets/Pristigli-DeJzd91t.js",
  "assets/Proizvodnja-BByOwU5Z.js",
  "assets/Projekti-DqCycmTh.js",
  "assets/PutniNalozi-3I7Mq2ZS.js",
  "assets/RadniNalozi-C1wfaMhd.js",
  "assets/RazmjenaFirmi-DsUWssdh.js",
  "assets/RedoviTroska-SLQ3zDT6.js",
  "assets/RobniIzvjestaji-A8k5rikt.js",
  "assets/RobnoVeze-4-XHIRM0.js",
  "assets/SerijeArtikla-DDMmFS6c.js",
  "assets/ServisPodesavanja-BUPiD5im.js",
  "assets/Teren-0mf4W9Jo.js",
  "assets/TragIzmjena-B5BwE5U7.js",
  "assets/Ugovori-BHL7rgVc.js",
  "assets/UlazRobe-D41B6dlm.js",
  "assets/UvozNabavka-BjiSW3c5.js",
  "assets/UvozNaloga-DmnP80rX.js",
  "assets/Vaga-DTFKTA_Y.js",
  "assets/ZaPregled-DFxCioPy.js",
  "assets/ZastitaPodataka-CBQPKMRz.js",
  "assets/ZatvaranjeKoraci-cBYcxmcF.js",
  "assets/ZatvaranjePerioda-CFLe6tDV.js",
  "assets/Zspnft-CBKrMrEL.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-DCmhFiYh.js",
  "assets/agencijaIzvoz-DQo4eXaX.js",
  "assets/agencijausluge-N0wdRQRF.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-CEOgJCrF.js",
  "assets/brzoknjizenje-CY1mmeeW.js",
  "assets/cijene-CElMJp4a.js",
  "assets/devizno-D_jsUVcJ.js",
  "assets/dobavljackrug-DN3Vn7Yo.js",
  "assets/dobavljacpaket-D0bTGpeN.js",
  "assets/dobavljacprijem-Cpf8_M2I.js",
  "assets/dobavljacteren-BlL2_erR.js",
  "assets/en-DZaWKAga.js",
  "assets/firmauzor-DkAX0bMi.js",
  "assets/gkmasovno-Bbcxk-Hx.js",
  "assets/googleDrive-BZn30doQ.js",
  "assets/index-BWEoC1He.css",
  "assets/index-CA4KMhYZ.js",
  "assets/index-CHz7a8Gw.js",
  "assets/index-COnx93NY.js",
  "assets/index-DG3DOoG3.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-DePuv2Xp.js",
  "assets/index-DpfGTAkC.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-CNMDVd2R.js",
  "assets/izvozposebnih-DYMRVq3f.js",
  "assets/jezik-Ci-lczue.js",
  "assets/kasirikasa-Ba9PRccI.js",
  "assets/kljucevi-BasZLCpw.js",
  "assets/knjpregled-DwsGXKTX.js",
  "assets/komision-CRqTLfVZ.js",
  "assets/kompenzacije-C06qngy_.js",
  "assets/konsolidacija-Cam9KU50.js",
  "assets/kontniplanverzije-BINtJGDL.js",
  "assets/korisnickipregledi-BEcCNb_K.js",
  "assets/kupcivpexcel-BVL5-v7k.js",
  "assets/menadzeranaliza-CFOQLeL4.js",
  "assets/menadzerljudi-CKXeRzLY.js",
  "assets/menadzernabavka-BmD_ibNX.js",
  "assets/menadzertok-BqEQfaln.js",
  "assets/menadzervp-BqRsP5sH.js",
  "assets/mjestatroskaizvj-C3wV2TRW.js",
  "assets/mobilijar-ekrani-CI12SOzo.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-DJI9e-zS.js",
  "assets/nabavka2714-BweAJHVZ.js",
  "assets/najam-6Ad3-mm0.js",
  "assets/naljepnice-CwlQ01TV.js",
  "assets/naloziMenadzera-CBcBeJHI.js",
  "assets/naloziplacanja-DxBlH0pn.js",
  "assets/nekretnine-TFGzwiQF.js",
  "assets/nlbizvod-Bl5_ehkC.js",
  "assets/normativi-D20qWbYj.js",
  "assets/obavezaracuna-_5XZKHVD.js",
  "assets/os2714-SSATTaBm.js",
  "assets/paketknj-CaZcsI7T.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-DRLZLHkG.js",
  "assets/pdfmaterijalno-t88t5Nch.js",
  "assets/pdfnekretnine-756p2cyM.js",
  "assets/pdfservis-DzAOlEAZ.js",
  "assets/pdfzspnft-BM_Qy2Ti.js",
  "assets/pokazatelji-CpR8QpV3.js",
  "assets/povrati-CxwyKFrQ.js",
  "assets/pristigli-jdrhrFB6.js",
  "assets/proizvodnja-bh-c5lQ0.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-CyqBu3qE.js",
  "assets/rezerve-U8GZalJZ.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-BrwHs-o0.js",
  "assets/robniizvj-Dhc75tNI.js",
  "assets/robno2714-oblrlxpn.js",
  "assets/ru-DyI2gp1m.js",
  "assets/salterizvod-Cb5xj79C.js",
  "assets/servisnalozi-Bs1sroc8.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-Dgi4m1Ei.js",
  "assets/tr-Ds8ChvFX.js",
  "assets/ulazrobe-BIc-uF48.js",
  "assets/uvoznakalk-BQwVMNvx.js",
  "assets/uvoznaloga-DLtBVgg6.js",
  "assets/uvozps-Bhr3lrku.js",
  "assets/vaga-B_Rmy71Q.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-CGwvVziJ.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-CF1Ui_D1.js",
  "assets/zspnft-DOXsZfvS.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-CA4KMhYZ.js","assets/index-BWEoC1He.css"]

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
