// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.18"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-CEP7Afbh.js",
  "assets/CjenovniciVP-CuQ-82Ez.js",
  "assets/Devizno-Dsi_HBvc.js",
  "assets/EuPromet-SJCBdlyP.js",
  "assets/GkKontrole-CTzW9VDd.js",
  "assets/GkMasovno-N5hbN2gR.js",
  "assets/GkPartneri-Dr3D9fxI.js",
  "assets/IzgledIspisa-6yNx_3Fb.js",
  "assets/Izgradnja-wLgKtx5H.js",
  "assets/IzvozPosebnihEvidencija-DdWFO3HW.js",
  "assets/KasaRacuni-Cps8W94F.js",
  "assets/KaseNalozi-D7tEqaIf.js",
  "assets/Komision-De1Kyajb.js",
  "assets/Kompenzacije-DyuQz0A1.js",
  "assets/KontniPlanovi-Di--uANS.js",
  "assets/Korisnici-1orH7S6M.js",
  "assets/KreditiLizing-Bi3Z9pws.js",
  "assets/KupciVP-gr6tFivT.js",
  "assets/LjudiMenadzer-DaVR2Zje.js",
  "assets/Materijal-vLR7m-yV.js",
  "assets/Maticni-DLYrVluX.js",
  "assets/MenadzerRoba-B0A1elcM.js",
  "assets/MjestaTroska-yzZ_2k6L.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-vgiU75pi.js",
  "assets/NabavkaDobavljaci-BC5ter8e.js",
  "assets/NalogGlavnom-BH4IS_Tv.js",
  "assets/NaloziMenadzera-DSAkrt77.js",
  "assets/NaloziPlacanja-CQMPGo-e.js",
  "assets/NarudzbeKupaca-wTUUCJLJ.js",
  "assets/Nekretnine-B3z6GRY3.js",
  "assets/Normativi-CV6ZPB-Q.js",
  "assets/OsDodaci-BREihGNN.js",
  "assets/PinDijalog-ClySJufM.js",
  "assets/Pokazatelji-DAM1OZBU.js",
  "assets/PorezOdbitakForma--dvfw7XL.js",
  "assets/PorezOdbitakPregled-B1Q8YppW.js",
  "assets/Povrati-CdNz8TEQ.js",
  "assets/PreglediPoslovanja-CS4GMbNs.js",
  "assets/Prigovori-DhLkFfuX.js",
  "assets/PrilagodiMeni-BIap2s7s.js",
  "assets/Pristigli-DSPPPKEu.js",
  "assets/Proizvodnja-DqYzn9gd.js",
  "assets/Projekti-CG8AiaN6.js",
  "assets/PutniNalozi-D5a2h1r4.js",
  "assets/RadniNalozi-Wmf1DzPk.js",
  "assets/RazmjenaFirmi-B7YmC9Yi.js",
  "assets/RedoviTroska-73WbMAX_.js",
  "assets/RobniIzvjestaji-D5iDwW4F.js",
  "assets/RobnoVeze-CbUtjy1U.js",
  "assets/SerijeArtikla-BU61rbFS.js",
  "assets/ServisPodesavanja-1CfsPMhp.js",
  "assets/Teren-Dvl_mSgt.js",
  "assets/TragIzmjena-DdCuQxV4.js",
  "assets/Ugovori-BTl34tN0.js",
  "assets/UlazRobe-CggvXGZW.js",
  "assets/UvozNabavka-oHzqcpbX.js",
  "assets/UvozNaloga-CeN9Biw_.js",
  "assets/Vaga-C_0s14zZ.js",
  "assets/ZaPregled-DHTh4YSn.js",
  "assets/ZastitaPodataka-CZoOJxLy.js",
  "assets/ZatvaranjePerioda-BXJ_GGGi.js",
  "assets/Zspnft-BwrR6UEz.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-DIz0MTrk.js",
  "assets/agencijaIzvoz-8FtWK6VR.js",
  "assets/agencijausluge-Bg9wDRPY.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-BgQWfNGl.js",
  "assets/brzoknjizenje-DjI4Llnm.js",
  "assets/cijene-CIfE7q7M.js",
  "assets/devizno-B-JUTKHD.js",
  "assets/en-tkexUYkp.js",
  "assets/firmauzor-BxVLiWXF.js",
  "assets/gkmasovno-DN8aJZlZ.js",
  "assets/googleDrive-CCuCOuu9.js",
  "assets/index-BWEoC1He.css",
  "assets/index-C5XeSjw-.js",
  "assets/index-CCZFCTR_.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-DZ3j2yfo.js",
  "assets/index-DrdQLreA.js",
  "assets/index-ggsP5-uy.js",
  "assets/index-oaE5mMOl.js",
  "assets/index-vcJ0O_hv.js",
  "assets/izgradnja-BpMO9u6p.js",
  "assets/izvozposebnih-DIQJLIBD.js",
  "assets/jezik-BorVj0Ny.js",
  "assets/kasenalozi-CfycTXzK.js",
  "assets/kljucevi-CYDemEua.js",
  "assets/knjpregled-CsRHcybd.js",
  "assets/komision-CcSoxR4S.js",
  "assets/kompenzacije-Djqv9QsI.js",
  "assets/konsolidacija-BYMxVW_M.js",
  "assets/kontniplanverzije-Bz-Q0MV-.js",
  "assets/korisnickipregledi-GkkcEj5m.js",
  "assets/kupcivpexcel-DfkTw2Dz.js",
  "assets/menadzeranaliza-DUj84NaH.js",
  "assets/menadzerkljuc-D7dsEFYw.js",
  "assets/menadzerljudi-CAy6QyUB.js",
  "assets/menadzernabavka-Cw8ueZ8j.js",
  "assets/menadzerroba-CSoabHk3.js",
  "assets/menadzertok-BzAV_K9S.js",
  "assets/menadzervp-DrJqgKfH.js",
  "assets/mjestatroskaizvj-DXJT09p3.js",
  "assets/mobilijar-ekrani-CEQR0e2n.js",
  "assets/mobilijar-klijent-pSVfgLbI.js",
  "assets/mtdokumenti-Dhxk7Q_f.js",
  "assets/nabavka2714-BL0-xY7A.js",
  "assets/naljepnice-Cj83bXxy.js",
  "assets/naloziMenadzera-DH4tZw65.js",
  "assets/naloziplacanja-D2E9vkmd.js",
  "assets/nekretnine-CQUbte2X.js",
  "assets/nlbizvod-Dv4wE2Z5.js",
  "assets/normativi-Bbvzb1Km.js",
  "assets/obavezaracuna-gSMU2QzL.js",
  "assets/os2714-DvWCUG2A.js",
  "assets/pdf-radnik-BtRoVg8m.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-LY7Dxv_r.js",
  "assets/pdfmaterijalno-CosmA-2K.js",
  "assets/pdfnekretnine-ClblIRhm.js",
  "assets/pdfservis-C1t9a_wc.js",
  "assets/pdfzspnft-DqsPaBd0.js",
  "assets/pokazatelji-Bgu-wmhl.js",
  "assets/povrati-DPNsYLof.js",
  "assets/pristigli-B64YVn13.js",
  "assets/proizvodnja-qIvD-K_L.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-B2gYZDmk.js",
  "assets/rezerve-r0dkUrzL.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-CTSlRq4S.js",
  "assets/robniizvj-qAFjMRez.js",
  "assets/robno2714-B_qP5QOf.js",
  "assets/ru-BYo7r5UU.js",
  "assets/salterizvod-D4WTeTxW.js",
  "assets/servisnalozi-BDSkA535.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-BONZE4L2.js",
  "assets/tr-CBfjtoNJ.js",
  "assets/ulazrobe-hs7fyENf.js",
  "assets/uvoznakalk-Da0SxpRH.js",
  "assets/uvoznaloga-rMpaTwEP.js",
  "assets/vaga-DL8hm3m_.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/web-tQJkO3id.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-CtyV_w0p.js",
  "assets/zspnft-F9s4RwKX.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-DrdQLreA.js","assets/index-BWEoC1He.css"]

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
