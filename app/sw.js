// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.20"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-uRCQl3_3.js",
  "assets/CjenovniciVP-BgDBEq8S.js",
  "assets/Devizno-C137shNr.js",
  "assets/Dobavljac-npqMxKMI.js",
  "assets/EuPromet-C40j69A3.js",
  "assets/GkKontrole-hVd045vf.js",
  "assets/GkMasovno-DgU2HxvP.js",
  "assets/GkPartneri-BiDyXVr_.js",
  "assets/IzgledIspisa-daTB5uqF.js",
  "assets/Izgradnja-Bqrtb_8u.js",
  "assets/IzvozPosebnihEvidencija-DG50rUpw.js",
  "assets/KasaRacuni-2KQKxZLi.js",
  "assets/KaseNalozi-Bz-K7i9r.js",
  "assets/Komision-C5Rt-e59.js",
  "assets/Kompenzacije-Drl2eh9h.js",
  "assets/KontniPlanovi-CwseynxK.js",
  "assets/Korisnici-HkFRYMyX.js",
  "assets/KreditiLizing-BAALmBe_.js",
  "assets/KupciVP-BdsUPyse.js",
  "assets/LjudiMenadzer-CHz4yeLk.js",
  "assets/Materijal-BqmCRhEN.js",
  "assets/Maticni-DNuIcf9z.js",
  "assets/MenadzerRoba-BDxRICTP.js",
  "assets/MjestaTroska-XpBZOy-t.js",
  "assets/Mobilijar--1SPJf7q.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/NabavkaDobavljaci-CT_5Jrqw.js",
  "assets/NalogGlavnom-BHxyH7lc.js",
  "assets/NaloziMenadzera-DB2Fg2li.js",
  "assets/NaloziPlacanja-BPN_Az3B.js",
  "assets/NarudzbeKupaca-xCseU1YC.js",
  "assets/Nekretnine-DOghPo8A.js",
  "assets/Normativi-CL5WbIk6.js",
  "assets/OsDodaci-DVDXdzEx.js",
  "assets/PinDijalog-DhOjB9mo.js",
  "assets/Pokazatelji-gk75UvsF.js",
  "assets/PorezOdbitakForma-BC7NX1IN.js",
  "assets/PorezOdbitakPregled-BS1-4Mql.js",
  "assets/Povrati-C9x97D8y.js",
  "assets/PreglediPoslovanja-BtTXMrAs.js",
  "assets/Prigovori-DS_b7uVF.js",
  "assets/PrilagodiMeni-DqCjtp26.js",
  "assets/Pristigli-CcoWnBBx.js",
  "assets/Proizvodnja-HrGJCeeX.js",
  "assets/Projekti-Cd-BdBup.js",
  "assets/PutniNalozi-D3BfmZkw.js",
  "assets/RadniNalozi-DRuxWGpJ.js",
  "assets/RazmjenaFirmi-D5dZuLUS.js",
  "assets/RedoviTroska-EOy8Ot-d.js",
  "assets/RobniIzvjestaji-BYqEqF3e.js",
  "assets/RobnoVeze-DVajiNo_.js",
  "assets/SerijeArtikla-DANQl26a.js",
  "assets/ServisPodesavanja-CaoC2V9m.js",
  "assets/Teren-DW5ufdcE.js",
  "assets/TragIzmjena-DEWASecy.js",
  "assets/Ugovori-B7DpcEj5.js",
  "assets/UlazRobe-Bv0aJAjO.js",
  "assets/UvozNabavka-Ckvv2QBD.js",
  "assets/UvozNaloga-B_CehzxK.js",
  "assets/Vaga-CSuIWSjg.js",
  "assets/ZaPregled-_1psuD22.js",
  "assets/ZastitaPodataka-L4yFwimU.js",
  "assets/ZatvaranjePerioda-Cc-Q7_qs.js",
  "assets/Zspnft-BOUII_-1.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-2DkrGjVO.js",
  "assets/agencijaIzvoz-CYsQn_ut.js",
  "assets/agencijausluge-BHcaWVEt.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-BuPWt-7S.js",
  "assets/brzoknjizenje-DfkmkF_3.js",
  "assets/cijene-CfRA4i_8.js",
  "assets/devizno-C06859rT.js",
  "assets/dobavljackrug-CLH9qozr.js",
  "assets/dobavljacpaket-D-PNIvC4.js",
  "assets/dobavljacprijem-Dbqrtnr2.js",
  "assets/dobavljacteren-Ct6h-hCz.js",
  "assets/en-DQN-LpwC.js",
  "assets/firmauzor-CnK-nJ4O.js",
  "assets/gkmasovno-Ds9gXPDP.js",
  "assets/googleDrive-DfJSlE8U.js",
  "assets/index-7lOc0xUy.js",
  "assets/index-B5MogqMY.js",
  "assets/index-BWEoC1He.css",
  "assets/index-Bkww7tvS.js",
  "assets/index-C6nQe3M6.js",
  "assets/index-CvZICxy-.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-DbOz82KP.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-dzmeBph1.js",
  "assets/izvozposebnih-BEROG6sx.js",
  "assets/jezik-fjSLAqoJ.js",
  "assets/kasenalozi-BtHQJg2T.js",
  "assets/kljucevi-D24lDbDz.js",
  "assets/knjpregled-9yyZYR-v.js",
  "assets/komision-Uy95RUYl.js",
  "assets/kompenzacije-BN8itMKM.js",
  "assets/konsolidacija-BNASnh8D.js",
  "assets/kontniplanverzije-D9F_unvS.js",
  "assets/korisnickipregledi-ODBoffDt.js",
  "assets/kupcivpexcel-CcxkPp0K.js",
  "assets/menadzeranaliza-DBzmPErS.js",
  "assets/menadzerkljuc-D7dsEFYw.js",
  "assets/menadzerljudi-Cve41Fvt.js",
  "assets/menadzernabavka-B7vepZsN.js",
  "assets/menadzerroba-Cd37hf7Z.js",
  "assets/menadzertok-3jLMuQCl.js",
  "assets/menadzervp-B8hpAQ8m.js",
  "assets/mjestatroskaizvj-C7PQLghp.js",
  "assets/mobilijar-ekrani-DK6vQMWg.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-IRxkY-WY.js",
  "assets/nabavka2714-BdoigclP.js",
  "assets/naljepnice-COCaBFK3.js",
  "assets/naloziMenadzera-BLPd2xHh.js",
  "assets/naloziplacanja-DdaeFN2z.js",
  "assets/nekretnine-DirALJ3C.js",
  "assets/nlbizvod-ButTIq1o.js",
  "assets/normativi-Ctq5J16F.js",
  "assets/obavezaracuna-DiO9Q0hZ.js",
  "assets/os2714-wlX_FX8X.js",
  "assets/pdf-radnik-BtRoVg8m.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-C5g63Tg2.js",
  "assets/pdfmaterijalno-CGGn-XLj.js",
  "assets/pdfnekretnine-CrInNJDU.js",
  "assets/pdfservis-Cdx6ZxEl.js",
  "assets/pdfzspnft-g-60lrzc.js",
  "assets/pokazatelji-Ci2y5Gaf.js",
  "assets/povrati-CVyWUof4.js",
  "assets/pristigli-D2c9Lz6X.js",
  "assets/proizvodnja-BvVJUBdV.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-BBvWtXR1.js",
  "assets/rezerve-CkeYenVx.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-DRCiqCyU.js",
  "assets/robniizvj-BtUct8jk.js",
  "assets/robno2714-LYMUfhGn.js",
  "assets/ru-oZgCFWmN.js",
  "assets/salterizvod-BUejIUIa.js",
  "assets/servisnalozi-Biajohty.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-C0XRQ_bY.js",
  "assets/tr-5P71d6XR.js",
  "assets/ulazrobe-nNrKzntG.js",
  "assets/uvoznakalk-Dbdn2KNi.js",
  "assets/uvoznaloga-OAz1glNX.js",
  "assets/vaga-CplCBPbm.js",
  "assets/veza-firmi-zajednicko-KNKIBTFh.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-DRnNXkco.js",
  "assets/web-WOJLrogJ.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-CjS0uR_1.js",
  "assets/zspnft-DWdCfCff.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-7lOc0xUy.js","assets/index-BWEoC1He.css"]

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
