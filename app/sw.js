// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.37"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-BS-wLyAI.js",
  "assets/CjenovniciVP-DPxZUd8g.js",
  "assets/Devizno-BaA2PZgO.js",
  "assets/Dobavljac-Bo5gYVw8.js",
  "assets/EuPromet-ZJaKkd-O.js",
  "assets/GkKontrole-Bsoqjj9Z.js",
  "assets/GkMasovno-CDVaH9j5.js",
  "assets/GkPartneri-DhH1RPxq.js",
  "assets/IzgledIspisa-DMs9CbZ_.js",
  "assets/Izgradnja-BQ2w9mHo.js",
  "assets/IzvozPosebnihEvidencija-pfczNvVh.js",
  "assets/KasaRacuni-FrQM11FZ.js",
  "assets/KaseNalozi-Bwu9MrsD.js",
  "assets/Komision-CIDFU8fe.js",
  "assets/Kompenzacije-CmKbUt_E.js",
  "assets/KontniPlanovi-CgXwmIbB.js",
  "assets/Korisnici-B0tzvFkK.js",
  "assets/KreditiLizing-DvSRQHNd.js",
  "assets/KupciVP-BSqdhWEh.js",
  "assets/LjudiMenadzer-DfuQ_qsl.js",
  "assets/Materijal-Dqx5fYn-.js",
  "assets/Maticni-CR_9dur_.js",
  "assets/MenadzerRoba-BnoTi4xA.js",
  "assets/MjestaTroska-Cr5jGnSO.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-vDYbOLHp.js",
  "assets/NabavkaDobavljaci-BRaGeOWK.js",
  "assets/Najam-CFr-DY3I.js",
  "assets/NalogGlavnom-B-7tWguA.js",
  "assets/NaloziMenadzera-Eat-EqhW.js",
  "assets/NaloziPlacanja-UnkDwle_.js",
  "assets/NarudzbeKupaca-3WwG74c9.js",
  "assets/Nekretnine-B17nUgXR.js",
  "assets/Normativi-CpqycwsW.js",
  "assets/OsDodaci-CpZIuFnG.js",
  "assets/PaketKnjigovodje-Bw9_0PL4.js",
  "assets/Pokazatelji-D3xDAozW.js",
  "assets/PorezOdbitakForma-C2ZQErG9.js",
  "assets/PorezOdbitakPregled-DBjTVp2s.js",
  "assets/Povrati-Disr7ql0.js",
  "assets/PreglediPoslovanja-CAwH_FeD.js",
  "assets/Prigovori-D3FpSiZ2.js",
  "assets/PrilagodiMeni-DRP_pCLK.js",
  "assets/Pristigli-BtvsZ1Ju.js",
  "assets/Proizvodnja-CxhcSAa1.js",
  "assets/Projekti-5q_4vdls.js",
  "assets/PutniNalozi-BgH9qEuc.js",
  "assets/RadniNalozi-aUAz96V6.js",
  "assets/RazmjenaFirmi-oLe3msjK.js",
  "assets/RedoviTroska-er1P7O6P.js",
  "assets/RobniIzvjestaji-D3k1F0gv.js",
  "assets/RobnoVeze-BRm43WQS.js",
  "assets/SerijeArtikla-CgpTNpCk.js",
  "assets/ServisPodesavanja-BYRsVDOA.js",
  "assets/Teren-DGF9Hx4R.js",
  "assets/TragIzmjena-Cz8okBur.js",
  "assets/Ugovori-B09wya4a.js",
  "assets/UlazRobe-CWQDbKGD.js",
  "assets/UvozNabavka-aGrUeaPp.js",
  "assets/UvozNaloga-BDTyNMCM.js",
  "assets/Vaga-DpEU_8mH.js",
  "assets/ZaPregled-DPAm_vob.js",
  "assets/ZastitaPodataka-CFlNiIZd.js",
  "assets/ZatvaranjePerioda-CrIdUIHR.js",
  "assets/Zspnft-D1Qob9PF.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-DeaMPqYs.js",
  "assets/agencijaIzvoz-Ba4Lg_u5.js",
  "assets/agencijausluge-BXv1HvKo.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-Gi8AgCxX.js",
  "assets/brzoknjizenje-WDGi2jz7.js",
  "assets/cijene-yhKOM75v.js",
  "assets/devizno-CCcZnWmu.js",
  "assets/dobavljackrug-DjP2BObp.js",
  "assets/dobavljacpaket-DU2dVaL7.js",
  "assets/dobavljacprijem-OZ0UFsil.js",
  "assets/dobavljacteren--ch4aC4M.js",
  "assets/en-ItmCUnee.js",
  "assets/firmauzor-B02ADj3O.js",
  "assets/gkmasovno-BUm9wZDY.js",
  "assets/googleDrive-Cs8ohZP8.js",
  "assets/index-BWEoC1He.css",
  "assets/index-BwDg7ZkF.js",
  "assets/index-CBQrEWVb.js",
  "assets/index-D4bQOlkz.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-DjfzVcg6.js",
  "assets/index-ggsP5-uy.js",
  "assets/index-hrYInXgH.js",
  "assets/index-ibQ5wPwg.js",
  "assets/izgradnja-Dg846usO.js",
  "assets/izvozposebnih-DWMUin4Y.js",
  "assets/jezik-Bwm6_soy.js",
  "assets/kasirikasa-Hh1LKqcO.js",
  "assets/kljucevi-C3XPj9EK.js",
  "assets/knjpregled-aD72qjN5.js",
  "assets/komision-B2twbBqX.js",
  "assets/kompenzacije--Mm3qMnS.js",
  "assets/konsolidacija-BDYHYuR3.js",
  "assets/kontniplanverzije-DF8hqrIj.js",
  "assets/korisnickipregledi-CuB05s43.js",
  "assets/kupcivpexcel-DP59gC4u.js",
  "assets/menadzeranaliza-DMNIv4j5.js",
  "assets/menadzerljudi-C6GsClpL.js",
  "assets/menadzernabavka-BphEEhRu.js",
  "assets/menadzerroba-EJLllc3H.js",
  "assets/menadzertok-DOkC57eQ.js",
  "assets/menadzervp-C5rx8Oh5.js",
  "assets/mjestatroskaizvj-C5yRyjqX.js",
  "assets/mobilijar-ekrani-BSUT2poE.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-CIVy7zLA.js",
  "assets/nabavka2714-BPO1D5s2.js",
  "assets/najam-BIj3Eslz.js",
  "assets/naljepnice-CNmTBQMO.js",
  "assets/naloziMenadzera-DehsRhWa.js",
  "assets/naloziplacanja-BjvovTEl.js",
  "assets/nekretnine-DPi6f-ea.js",
  "assets/nlbizvod-COXb8ZZ4.js",
  "assets/normativi-DXZKz_DC.js",
  "assets/obavezaracuna-B6oUV8oU.js",
  "assets/os2714-BF6l9ByZ.js",
  "assets/paketknj-BQskkPxy.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-Cbnm4qZI.js",
  "assets/pdfmaterijalno-xmQFK-on.js",
  "assets/pdfnekretnine-C1OUKOOm.js",
  "assets/pdfservis-CjEeAqmT.js",
  "assets/pdfzspnft-C0gFe1fr.js",
  "assets/pokazatelji-DUz_XMHw.js",
  "assets/povrati-CaXPmqvt.js",
  "assets/pristigli-BAMnYBwz.js",
  "assets/proizvodnja-E8-vhTM1.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-BQYegbnh.js",
  "assets/rezerve-Tn9CGVob.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-DsmdyZui.js",
  "assets/robniizvj-Bekk1ZN1.js",
  "assets/robno2714-BJ8WfQo1.js",
  "assets/ru-CU_YTwK0.js",
  "assets/salterizvod-CnGXLd3U.js",
  "assets/servisnalozi-9QNL2rln.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-Cz4mHzP-.js",
  "assets/tr-D_DT-zin.js",
  "assets/ulazrobe-BFX1l71y.js",
  "assets/uvoznakalk-D4ZhcwFU.js",
  "assets/uvoznaloga-D5MD0X0S.js",
  "assets/uvozps-BZkHlzag.js",
  "assets/vaga-DZ3scTJq.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-DRnNXkco.js",
  "assets/web-SVvsJQU6.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-BshDmRp0.js",
  "assets/zspnft-Ck6jeEa8.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-DjfzVcg6.js","assets/index-BWEoC1He.css"]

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
