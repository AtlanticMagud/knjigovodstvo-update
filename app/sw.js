// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.26"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-DjkAOLIb.js",
  "assets/CjenovniciVP-Ca6s02J9.js",
  "assets/Devizno-CxsvKl7I.js",
  "assets/Dobavljac-CHbWykyx.js",
  "assets/EuPromet-BK08kLsI.js",
  "assets/GkKontrole-CwdoGbHl.js",
  "assets/GkMasovno-CmMUrEMS.js",
  "assets/GkPartneri-Dn19yjjM.js",
  "assets/IzgledIspisa-1PyWO8d3.js",
  "assets/Izgradnja-DNpbwxzj.js",
  "assets/IzvozPosebnihEvidencija-Bb3dJ_Ch.js",
  "assets/KasaRacuni-CW3wGbqa.js",
  "assets/KaseNalozi-DLifRcNy.js",
  "assets/Komision-YuhOD9y7.js",
  "assets/Kompenzacije-DnZILSOl.js",
  "assets/KontniPlanovi-BflpTAhh.js",
  "assets/Korisnici-CmNlhgDW.js",
  "assets/KreditiLizing-WopVMLiS.js",
  "assets/KupciVP-LPEoT3nN.js",
  "assets/LjudiMenadzer-30gFRgKs.js",
  "assets/Materijal-qSk8sSUC.js",
  "assets/Maticni-D6eM3er8.js",
  "assets/MenadzerRoba-Cfu-rRxp.js",
  "assets/MjestaTroska-DMd6B67c.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-DBjfcQ56.js",
  "assets/NabavkaDobavljaci-DosrqdX9.js",
  "assets/Najam-DeOIS42b.js",
  "assets/NalogGlavnom-C3CQAWlS.js",
  "assets/NaloziMenadzera-0Hstt0zT.js",
  "assets/NaloziPlacanja-BxTuOrJr.js",
  "assets/NarudzbeKupaca-CaiyHQKG.js",
  "assets/Nekretnine-uM962JLd.js",
  "assets/Normativi-SuIfdXgG.js",
  "assets/OsDodaci-BTFkua9l.js",
  "assets/PinDijalog-CX61HShw.js",
  "assets/Pokazatelji-DbyttB-5.js",
  "assets/PorezOdbitakForma-CcyJGPAD.js",
  "assets/PorezOdbitakPregled-DwZ0zczY.js",
  "assets/Povrati-CaeOZ9wm.js",
  "assets/PreglediPoslovanja-WhWx14RF.js",
  "assets/Prigovori-BxkswVTw.js",
  "assets/PrilagodiMeni-8A8P01EJ.js",
  "assets/Pristigli-DHo4CHhA.js",
  "assets/Proizvodnja-C79KDLbZ.js",
  "assets/Projekti-BZ2RYeg8.js",
  "assets/PutniNalozi-P5QO52ND.js",
  "assets/RadniNalozi-CdKZRZ-j.js",
  "assets/RazmjenaFirmi-F3njAo-X.js",
  "assets/RedoviTroska-DKp-Zzhx.js",
  "assets/RobniIzvjestaji-BCECs69e.js",
  "assets/RobnoVeze-Bea6apiR.js",
  "assets/SerijeArtikla-DZt94aBJ.js",
  "assets/ServisPodesavanja-DZznHphh.js",
  "assets/Teren-CQu1cF5E.js",
  "assets/TragIzmjena-5bEClgHV.js",
  "assets/Ugovori-ObEVRcga.js",
  "assets/UlazRobe-DBSkmzQA.js",
  "assets/UvozNabavka-CIbvA537.js",
  "assets/UvozNaloga-DJodK27-.js",
  "assets/Vaga-CgO6R_ZC.js",
  "assets/ZaPregled-CXtEhtuy.js",
  "assets/ZastitaPodataka-DqCckoF7.js",
  "assets/ZatvaranjePerioda-L3qEKosn.js",
  "assets/Zspnft-DpxQWnqf.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-BE_8tDnF.js",
  "assets/agencijaIzvoz-CgHJHxNM.js",
  "assets/agencijausluge-BezIcjO9.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-DmXPSkq3.js",
  "assets/brzoknjizenje-hQDCs1AU.js",
  "assets/cijene-B9YHs9ki.js",
  "assets/devizno-BNfBHy01.js",
  "assets/dobavljackrug-Cf4XYtC4.js",
  "assets/dobavljacpaket-qv8pkyr1.js",
  "assets/dobavljacprijem-Dkrq77uC.js",
  "assets/dobavljacteren-B0fO_oRl.js",
  "assets/en-1gwkB_M9.js",
  "assets/firmauzor-fvnSxPTn.js",
  "assets/gkmasovno-9X9vEBwh.js",
  "assets/googleDrive-CEE1cACr.js",
  "assets/index-6pXtilex.js",
  "assets/index-BWEoC1He.css",
  "assets/index-CPr1HomA.js",
  "assets/index-C_eP-Kex.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-DZS68WSS.js",
  "assets/index-MExWGr8r.js",
  "assets/index-OQ5BMhg_.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-C7Mm4WM9.js",
  "assets/izvozposebnih-CIl0rOJU.js",
  "assets/jezik-Av4Xk4Fp.js",
  "assets/kasenalozi-CccHI_Pe.js",
  "assets/kljucevi-HSfBaSId.js",
  "assets/knjpregled-C2MXBbgm.js",
  "assets/komision-D-SG5hAs.js",
  "assets/kompenzacije-B-1drIXG.js",
  "assets/konsolidacija-BirHkBfG.js",
  "assets/kontniplanverzije-14ylRG2t.js",
  "assets/korisnickipregledi-BZWGiXeJ.js",
  "assets/kupcivpexcel-DXyfKKNY.js",
  "assets/menadzeranaliza-Cnp2tpPp.js",
  "assets/menadzerkljuc-D7dsEFYw.js",
  "assets/menadzerljudi-BLMdjxLe.js",
  "assets/menadzernabavka-jo3XFKrs.js",
  "assets/menadzerroba-C5MEAwZC.js",
  "assets/menadzertok-7dpHwtNi.js",
  "assets/menadzervp-CpQ9X8q9.js",
  "assets/mjestatroskaizvj-BJtlcYQu.js",
  "assets/mobilijar-ekrani-BdLqzR4n.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-BzO4sk-d.js",
  "assets/nabavka2714-CutkhIVu.js",
  "assets/najam-B19mlO_8.js",
  "assets/naljepnice-uC_iJact.js",
  "assets/naloziMenadzera-KyfYPkSr.js",
  "assets/naloziplacanja-DE1LQgZC.js",
  "assets/nekretnine-C7GKAfHy.js",
  "assets/nlbizvod-DoW3KMbm.js",
  "assets/normativi-ByOWE5DZ.js",
  "assets/obavezaracuna-qinoU5ic.js",
  "assets/os2714-DraqlG7B.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-ZTLhh0tw.js",
  "assets/pdfmaterijalno-4nPGqugq.js",
  "assets/pdfnekretnine-C_rqql1Y.js",
  "assets/pdfservis-147PE_Fr.js",
  "assets/pdfzspnft-LpiK_zHn.js",
  "assets/pokazatelji-Cmcp5Ebs.js",
  "assets/povrati-C6B6RbHW.js",
  "assets/pristigli-7qNFFdQA.js",
  "assets/proizvodnja-BAz2HJvO.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-CqG_Kux8.js",
  "assets/rezerve-DOFULukk.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-COyxWb2Z.js",
  "assets/robniizvj-CT9f8lgr.js",
  "assets/robno2714-CzFE2Nb_.js",
  "assets/ru-D9LM4s5b.js",
  "assets/salterizvod-4m-KmRBh.js",
  "assets/servisnalozi-DSoMh128.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-ENQcMuCH.js",
  "assets/tr-CpkBDjpD.js",
  "assets/ulazrobe-CVA65Vyw.js",
  "assets/uvoznakalk-CRxTD9NF.js",
  "assets/uvoznaloga-BLiFoFOr.js",
  "assets/vaga-BDOctu9-.js",
  "assets/veza-firmi-zajednicko-KNKIBTFh.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BX-PJ47e.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-CSdhSvnQ.js",
  "assets/zspnft-BAhOwC-V.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-MExWGr8r.js","assets/index-BWEoC1He.css"]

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
