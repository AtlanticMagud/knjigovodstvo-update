// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.33"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-B37Lg1Y4.js",
  "assets/CjenovniciVP-BbHrFmhE.js",
  "assets/Devizno-D5wtUpX5.js",
  "assets/Dobavljac-B_jLfbGN.js",
  "assets/EuPromet-CnVIPEhu.js",
  "assets/GkKontrole-CqeyeOpX.js",
  "assets/GkMasovno-xVAvwtZs.js",
  "assets/GkPartneri-BFjCjjPE.js",
  "assets/IzgledIspisa-G_uaioWS.js",
  "assets/Izgradnja-BTMcicVm.js",
  "assets/IzvozPosebnihEvidencija-CI7AbOCx.js",
  "assets/KasaRacuni-DK-1L7V0.js",
  "assets/KaseNalozi-DXdfaNP4.js",
  "assets/Komision-D_2SCPjw.js",
  "assets/Kompenzacije-BOhlyS8a.js",
  "assets/KontniPlanovi-BuEwf9L8.js",
  "assets/Korisnici-xWeV7l-o.js",
  "assets/KreditiLizing-DgHGXJ7x.js",
  "assets/KupciVP-BIwPCR4M.js",
  "assets/LjudiMenadzer-BBe7B6E3.js",
  "assets/Materijal-nMv-awf1.js",
  "assets/Maticni-DnwUhft9.js",
  "assets/MenadzerRoba-Bz3zQJ0C.js",
  "assets/MjestaTroska-BwWk5xyX.js",
  "assets/Mobilijar-2o98Sk8p.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/NabavkaDobavljaci-TJpB9JQ9.js",
  "assets/Najam-BfAyaYpL.js",
  "assets/NalogGlavnom-BxqGCTfI.js",
  "assets/NaloziMenadzera-BVYsydX-.js",
  "assets/NaloziPlacanja-CtWO64qL.js",
  "assets/NarudzbeKupaca-CHkar8az.js",
  "assets/Nekretnine-CZ4tRNZ5.js",
  "assets/Normativi-Bfh9IY0L.js",
  "assets/OsDodaci-CZ1aiTE8.js",
  "assets/PaketKnjigovodje-Cor_XJMb.js",
  "assets/Pokazatelji-C9RPRpn8.js",
  "assets/PorezOdbitakForma-CIbm0pKZ.js",
  "assets/PorezOdbitakPregled--9RJQN_N.js",
  "assets/Povrati-Dx2nxHq1.js",
  "assets/PreglediPoslovanja-RIvb4yad.js",
  "assets/Prigovori-DbQftp5B.js",
  "assets/PrilagodiMeni-DskqjcyS.js",
  "assets/Pristigli-C3iEMqXB.js",
  "assets/Proizvodnja-CBZNOAGO.js",
  "assets/Projekti-D0Ts4Q8S.js",
  "assets/PutniNalozi-DUKF9PFP.js",
  "assets/RadniNalozi-CicGsNvD.js",
  "assets/RazmjenaFirmi-BOGmNTJf.js",
  "assets/RedoviTroska-DF1fmaQF.js",
  "assets/RobniIzvjestaji-CyFMKpKn.js",
  "assets/RobnoVeze-CkY2iu-l.js",
  "assets/SerijeArtikla-CE-o3iP9.js",
  "assets/ServisPodesavanja-BKRlluR6.js",
  "assets/Teren-C1mO4Oe8.js",
  "assets/TragIzmjena-BQm6o0mo.js",
  "assets/Ugovori-C1QgHNnM.js",
  "assets/UlazRobe-CQDsMEF2.js",
  "assets/UvozNabavka-DCr5bGKP.js",
  "assets/UvozNaloga-BBPo2lqi.js",
  "assets/Vaga-BuiDDbx4.js",
  "assets/ZaPregled-BSp_66Y4.js",
  "assets/ZastitaPodataka-C_BD9505.js",
  "assets/ZatvaranjePerioda-D2zNnFHa.js",
  "assets/Zspnft-MOY6MSZ5.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-I8kwk-ax.js",
  "assets/agencijaIzvoz-BjtUCWjP.js",
  "assets/agencijausluge-Bq7KPqgK.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-CPHcLQr7.js",
  "assets/brzoknjizenje-Chb1M8bw.js",
  "assets/cijene-CWdVQmHs.js",
  "assets/devizno-BhhpQZI7.js",
  "assets/dobavljackrug-CkH9PCFU.js",
  "assets/dobavljacpaket-DHnXvbyR.js",
  "assets/dobavljacprijem-apR-z31p.js",
  "assets/dobavljacteren-6NeQlZT1.js",
  "assets/en-ItmCUnee.js",
  "assets/firmauzor-C4ZdZRob.js",
  "assets/gkmasovno-Dfpzucrl.js",
  "assets/googleDrive-BnpWf7QM.js",
  "assets/index-B-X3rQ6g.js",
  "assets/index-BWEoC1He.css",
  "assets/index-BbrWoZ3v.js",
  "assets/index-BnYegVs3.js",
  "assets/index-CrjFB-2a.js",
  "assets/index-D-PRG_2t.js",
  "assets/index-D6SUaF1N.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-DfnUbdTp.js",
  "assets/izvozposebnih-WQACnuLT.js",
  "assets/jezik-er5Gz9wN.js",
  "assets/kasenalozi-BXi_ygPC.js",
  "assets/kljucevi-C3XPj9EK.js",
  "assets/knjpregled-ab-NghgH.js",
  "assets/komision-DgncfRpR.js",
  "assets/kompenzacije-YIjLgrc6.js",
  "assets/konsolidacija-DYBSuWlP.js",
  "assets/kontniplanverzije-BfspKaqG.js",
  "assets/korisnickipregledi-1rGLe46A.js",
  "assets/kupcivpexcel-Da2uRPdo.js",
  "assets/menadzeranaliza-D6td6nae.js",
  "assets/menadzerkljuc-D7dsEFYw.js",
  "assets/menadzerljudi-Brgr6tg8.js",
  "assets/menadzernabavka-D1zs7H5K.js",
  "assets/menadzerroba-DaxQtuYY.js",
  "assets/menadzertok-DleC8Idk.js",
  "assets/menadzervp-CyllWtWU.js",
  "assets/mjestatroskaizvj-DT3KSc5R.js",
  "assets/mobilijar-ekrani-CqnlX9HV.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-BOMXRRrH.js",
  "assets/nabavka2714-BV_8YrDP.js",
  "assets/najam-BkcGGr8I.js",
  "assets/naljepnice-DRu5fWnK.js",
  "assets/naloziMenadzera-BBYvnsRB.js",
  "assets/naloziplacanja-Bd7yhvF-.js",
  "assets/nekretnine-BDjKb-Cj.js",
  "assets/nlbizvod-SZQb8iCB.js",
  "assets/normativi-4gIENgUE.js",
  "assets/obavezaracuna-6VnbIL1P.js",
  "assets/os2714-DMd3R0Fc.js",
  "assets/paketknj-CV-8_2rY.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-pwb3W6Na.js",
  "assets/pdfmaterijalno-DdZT3VJD.js",
  "assets/pdfnekretnine-CUIM9drI.js",
  "assets/pdfservis-B5oRrmdW.js",
  "assets/pdfzspnft-Q2hiku9k.js",
  "assets/pokazatelji-BQv0sYx3.js",
  "assets/povrati-j2QfdK_9.js",
  "assets/pristigli-BbGxKD2s.js",
  "assets/proizvodnja-B55s0nUT.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-CXScuGQQ.js",
  "assets/rezerve-BMcpDwn3.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-C9rtbDaB.js",
  "assets/robniizvj-Dr6l8RGF.js",
  "assets/robno2714-CBFJgVJB.js",
  "assets/ru-CU_YTwK0.js",
  "assets/salterizvod-cXmtvdcK.js",
  "assets/servisnalozi-BcPI5UwA.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-0fH4RVKc.js",
  "assets/tr-D_DT-zin.js",
  "assets/ulazrobe-Bw3eoWNS.js",
  "assets/uvoznakalk-CHcLszd7.js",
  "assets/uvoznaloga-w8CX3xf6.js",
  "assets/uvozps-CM2row1h.js",
  "assets/vaga-nfVI2LO6.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-CW3xM9Cz.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-BYDXprLb.js",
  "assets/zspnft-B64_PNjW.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-BbrWoZ3v.js","assets/index-BWEoC1He.css"]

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
