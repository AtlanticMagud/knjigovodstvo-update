// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.16"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-kW7si0NO.js",
  "assets/CjenovniciVP-DKcuV0Dt.js",
  "assets/Devizno-D6-jwm7i.js",
  "assets/EuPromet-v7x6LYRJ.js",
  "assets/GkKontrole-D7HgD-Lq.js",
  "assets/GkMasovno-XOdWSR8Z.js",
  "assets/GkPartneri-CI0wfRzo.js",
  "assets/IzgledIspisa-64Kvfc8H.js",
  "assets/Izgradnja-BdbMFFXe.js",
  "assets/IzvozPosebnihEvidencija-D3Sh5Lkn.js",
  "assets/KasaRacuni-Bx_eU3FP.js",
  "assets/KaseNalozi-NUB5HU5f.js",
  "assets/Komision-DFp2-8dY.js",
  "assets/Kompenzacije-Dyvx8rje.js",
  "assets/KontniPlanovi-6GLmuNY_.js",
  "assets/Korisnici-DePQqz82.js",
  "assets/KreditiLizing-BfesoOGw.js",
  "assets/KupciVP-DyedNgMk.js",
  "assets/LjudiMenadzer-CCsx8S_Y.js",
  "assets/Materijal-BleYv10p.js",
  "assets/Maticni-Dxld-JU2.js",
  "assets/MenadzerRoba-1nGxQPm9.js",
  "assets/MjestaTroska-BoKu4TIn.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-CKwtTlVp.js",
  "assets/NabavkaDobavljaci-CWnL7qDv.js",
  "assets/NalogGlavnom-Qo-O_VfZ.js",
  "assets/NaloziPlacanja-CzAbDi1-.js",
  "assets/NarudzbeKupaca-CYP8EUWj.js",
  "assets/Nekretnine-BXLknYot.js",
  "assets/Normativi-06uStT5F.js",
  "assets/OsDodaci-RYeL9Gf6.js",
  "assets/PinDijalog-Di4HDJ_i.js",
  "assets/Pokazatelji-Dl63r8wm.js",
  "assets/PorezOdbitakForma-BfI0vmLH.js",
  "assets/PorezOdbitakPregled-BjvUfbiY.js",
  "assets/Povrati-HVjtCtSg.js",
  "assets/PreglediPoslovanja-ChWAgJoG.js",
  "assets/Prigovori-CvsRcPM8.js",
  "assets/PrilagodiMeni-CzeE5khx.js",
  "assets/Pristigli-CszXFizv.js",
  "assets/Proizvodnja-D_a0tCyS.js",
  "assets/Projekti-CRqyYmYF.js",
  "assets/PutniNalozi-D7w8N4-7.js",
  "assets/RadniNalozi-DnwOgtDQ.js",
  "assets/RazmjenaFirmi-BszHDSDq.js",
  "assets/RedoviTroska-gG2c5zED.js",
  "assets/RobniIzvjestaji-Cdzt0cvq.js",
  "assets/RobnoVeze-DP4Wgjh_.js",
  "assets/SerijeArtikla-DDhXh81p.js",
  "assets/ServisPodesavanja-B4dS2vyn.js",
  "assets/Teren-RogN17eZ.js",
  "assets/TragIzmjena-CYdg1kkj.js",
  "assets/Ugovori-C7e4FSq_.js",
  "assets/UlazRobe-XB92i8ZK.js",
  "assets/UvozNabavka-Djo4hig-.js",
  "assets/UvozNaloga-BUQyI8ds.js",
  "assets/Vaga-Ct1RKj4B.js",
  "assets/ZaPregled-8argPZdh.js",
  "assets/ZastitaPodataka-DNOCnyNh.js",
  "assets/ZatvaranjePerioda-wGg5mA_W.js",
  "assets/Zspnft-C5GVdWA9.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-B5_iQpc-.js",
  "assets/agencijaIzvoz-CQX5DfwM.js",
  "assets/agencijausluge-D7IfDwcu.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-BSnILC0O.js",
  "assets/brzoknjizenje-CFNl0UfB.js",
  "assets/cijene-Dc0yadEa.js",
  "assets/devizno-DEihdNKg.js",
  "assets/en-Bmj33U43.js",
  "assets/firmauzor-uXWQ4xzu.js",
  "assets/gkmasovno-BLFVkGlo.js",
  "assets/googleDrive-_e8qR-yv.js",
  "assets/index-4KdZvC-V.js",
  "assets/index-BFdNpxkN.js",
  "assets/index-BWEoC1He.css",
  "assets/index-CgTpnNxI.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-D_ZikAiy.js",
  "assets/index-Duk0EiWm.js",
  "assets/index-ggsP5-uy.js",
  "assets/index-sjsIk_FQ.js",
  "assets/izgradnja-HOaBRPCt.js",
  "assets/izvozposebnih-LRAIiJwO.js",
  "assets/jezik-By2u7uNb.js",
  "assets/kasenalozi-DVtAbKkT.js",
  "assets/kljucevi-TjFyMAe5.js",
  "assets/knjpregled-CDS8mom7.js",
  "assets/komision-Bs5vcjGV.js",
  "assets/kompenzacije-CHOOKwPL.js",
  "assets/konsolidacija-DrD451mX.js",
  "assets/kontniplanverzije-DeC74rpQ.js",
  "assets/korisnickipregledi-J7U-QRnz.js",
  "assets/kupcivpexcel-DXmAM6DZ.js",
  "assets/menadzeranaliza-C0j-9roP.js",
  "assets/menadzerljudi-Cv5LrsM-.js",
  "assets/menadzernabavka-CBUgY6AQ.js",
  "assets/menadzerroba-B8CaRxFb.js",
  "assets/menadzertok-pX-BWET5.js",
  "assets/menadzervp-CvDg8c0X.js",
  "assets/mjestatroskaizvj-Crf8URsZ.js",
  "assets/mobilijar-ekrani-CFxjdY1g.js",
  "assets/mobilijar-klijent-pSVfgLbI.js",
  "assets/mtdokumenti-DAI7x5AN.js",
  "assets/nabavka2714-DPhL43E1.js",
  "assets/naljepnice-Cqu3NgDF.js",
  "assets/naloziplacanja-Ft3Iahp_.js",
  "assets/nekretnine-BDbVfvn4.js",
  "assets/nlbizvod-dTGz2b2O.js",
  "assets/normativi-BhoP0cOD.js",
  "assets/obavezaracuna-DabEu7WS.js",
  "assets/os2714-p-trtJRP.js",
  "assets/pdf-radnik-BtRoVg8m.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-BwQG7ogj.js",
  "assets/pdfmaterijalno-CyVpKWwd.js",
  "assets/pdfnekretnine-B9q7gQCE.js",
  "assets/pdfservis-CSxpK75G.js",
  "assets/pdfzspnft-Dp3rXlIS.js",
  "assets/pokazatelji-BMBoZkm6.js",
  "assets/povrati-tS-puYnf.js",
  "assets/pristigli-DFfdxpet.js",
  "assets/proizvodnja-5OBeonrz.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-DnAM0R3B.js",
  "assets/rezerve-Bm33nkZh.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-Cfj0lMj8.js",
  "assets/robniizvj-B_oyH4tz.js",
  "assets/robno2714-0AmNubiU.js",
  "assets/ru-C4BtoDMF.js",
  "assets/salterizvod-D0mYnSQP.js",
  "assets/servisnalozi-C2eDMrSC.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-CN9AEn3g.js",
  "assets/tr-BXxkza5p.js",
  "assets/ulazrobe-CbbQv6je.js",
  "assets/uvoznakalk-CZIGqbSs.js",
  "assets/uvoznaloga-DPetraeS.js",
  "assets/vaga-CxJpCGIv.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-DILbApQT.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-BaHdnNbc.js",
  "assets/zspnft-CU3VYBlB.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-Duk0EiWm.js","assets/index-BWEoC1He.css"]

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
