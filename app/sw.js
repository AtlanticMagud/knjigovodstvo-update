// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.66"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-CKTGHAg0.js",
  "assets/CjenovniciVP-BkaucpRH.js",
  "assets/Devizno-BMQ7ubYW.js",
  "assets/Dobavljac-GslQeKf8.js",
  "assets/EuPromet-DvGk4xdN.js",
  "assets/GkKontrole-EA9iIjjS.js",
  "assets/GkMasovno-BJ7tcuCh.js",
  "assets/GkPartneri-DuYMve30.js",
  "assets/IzgledIspisa-DQKI3E4w.js",
  "assets/Izgradnja-BJOgpcge.js",
  "assets/IzvozPosebnihEvidencija-Bc8oB5DM.js",
  "assets/KasaRacuni-K3KLOAah.js",
  "assets/KaseNalozi-DXHugl-8.js",
  "assets/Komision-CBtSAKfw.js",
  "assets/Kompenzacije-BJp2klOr.js",
  "assets/KontniPlanovi-B98liZhR.js",
  "assets/Korisnici-DQDm-vc_.js",
  "assets/KreditiLizing-DhOmuvb8.js",
  "assets/KupciVP-D7pYQw4B.js",
  "assets/LjudiMenadzer-CCCHxBRY.js",
  "assets/Materijal-CFlKG7k_.js",
  "assets/Maticni-CNsqzq8L.js",
  "assets/MenadzerRoba-CGpz_E3w.js",
  "assets/MjestaTroska-BJUUMNhT.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-CM5qeMlq.js",
  "assets/NabavkaDobavljaci-DqVxWuaw.js",
  "assets/Najam-rK9w3y8j.js",
  "assets/NalogGlavnom-dNWCt89V.js",
  "assets/NaloziMenadzera-CyyXvpph.js",
  "assets/NaloziPlacanja-BwXoptje.js",
  "assets/NarudzbeKupaca-DBBAQag8.js",
  "assets/Nekretnine-DgzBYI2_.js",
  "assets/Neproknjizeni-BvMc9ESi.js",
  "assets/Normativi-KMLU6KGi.js",
  "assets/OsDodaci-CP66q8b-.js",
  "assets/PaketKnjigovodje-CPO89Oxd.js",
  "assets/Pokazatelji-Bd8pETSk.js",
  "assets/PorezOdbitakForma-OIHIrZIX.js",
  "assets/PorezOdbitakPregled-BmPNd-xJ.js",
  "assets/Povrati-DM7h73j_.js",
  "assets/PreglediPoslovanja-Bi3RjLRS.js",
  "assets/Prigovori-CPnDMZ8d.js",
  "assets/PrilagodiMeni-CSNpDZSV.js",
  "assets/Pristigli-DGY6KS0r.js",
  "assets/Proizvodnja-DjcIQy3U.js",
  "assets/Projekti-0oLAwoDX.js",
  "assets/PutniNalozi-BNWEJPUW.js",
  "assets/RadniNalozi-B2uaFxs4.js",
  "assets/RazmjenaFirmi-C7ZQ1QGA.js",
  "assets/RedoviTroska-CbP0Knvx.js",
  "assets/RobneSeme-BY48xeIz.js",
  "assets/RobniIzvjestaji-C7yeCnSt.js",
  "assets/RobnoVeze-DjYmdOY5.js",
  "assets/SerijeArtikla-b3VYX5Ts.js",
  "assets/ServisPodesavanja-ClxDekLY.js",
  "assets/Teren-CERZMfl8.js",
  "assets/TragIzmjena-CeFQds5T.js",
  "assets/Ugovori-CpH8B0bV.js",
  "assets/UlazRobe-C_GBXCTe.js",
  "assets/UvozNabavka-B8w3ahpn.js",
  "assets/UvozNaloga-t1UDfCFI.js",
  "assets/Vaga-CCI4WCf9.js",
  "assets/ZaPregled-DACMKaFM.js",
  "assets/ZastitaPodataka-CauZ0d-4.js",
  "assets/ZatvaranjeKoraci-B4KfU0Vy.js",
  "assets/ZatvaranjePerioda-DlbcVtW5.js",
  "assets/Zspnft-B-dgCMks.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-BYfkUC5M.js",
  "assets/agencijaIzvoz-DIIEtMja.js",
  "assets/agencijausluge-DBA-KD8_.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-B7xHYOcY.js",
  "assets/brzoknjizenje-C9POifJp.js",
  "assets/cijene-Bba18tKn.js",
  "assets/devizno-C1B3AWYs.js",
  "assets/dobavljackrug-BUvCkzRI.js",
  "assets/dobavljacpaket-BOGw84hp.js",
  "assets/dobavljacprijem-DQYjXwec.js",
  "assets/dobavljacteren-DfrCdY1M.js",
  "assets/en-C6qbzaZc.js",
  "assets/firmauzor-BXsAqX1e.js",
  "assets/gkmasovno-I9e41ZrX.js",
  "assets/gkneproknjizeno-CrqGym-3.js",
  "assets/googleDrive-Bwh0WnyE.js",
  "assets/index-734OiR-U.js",
  "assets/index-BMGPc7I2.js",
  "assets/index-CXlUfq_k.css",
  "assets/index-Ccbcb1EB.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-Dcs8zowK.js",
  "assets/index-DpjbUmOl.js",
  "assets/index-_TR9nNS7.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-BN7JihR7.js",
  "assets/izlaz-docx-CLQVJ35m.js",
  "assets/izlaz-html-Bvqd39tL.js",
  "assets/izlaz-odt-D57j0Xk_.js",
  "assets/izlaz-rtf-BFis2x1M.js",
  "assets/izlaz-xls-CadrleGk.js",
  "assets/izlaz-xlsx-C_gZ2cJH.js",
  "assets/izlaz-xml-C7KQ3vs2.js",
  "assets/izvozposebnih-Bo89XjOx.js",
  "assets/jezik-CNmHWf_y.js",
  "assets/jszip.min-Bi8wQHUP.js",
  "assets/kasirikasa-CwdER8sf.js",
  "assets/kljucevi-Beuf2qPt.js",
  "assets/knjpregled-BwDLVfvC.js",
  "assets/komision-BDPTSJjH.js",
  "assets/kompenzacije-HzUOhukZ.js",
  "assets/konsolidacija-ByRszdiG.js",
  "assets/kontniplanverzije-HorXCVoX.js",
  "assets/korisnickipregledi-CW15I2eF.js",
  "assets/kupcivpexcel-CEQD9Eds.js",
  "assets/menadzeranaliza-CwdYrH4S.js",
  "assets/menadzerljudi-C2XtsEIA.js",
  "assets/menadzernabavka-D2HLymIL.js",
  "assets/menadzertok-BhJ2MxPw.js",
  "assets/menadzervp-qdUAsZ1m.js",
  "assets/mjestatroskaizvj-Bb8r6HSP.js",
  "assets/mobilijar-ekrani-aG6wj4oj.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mrezalista-BsKnNFoh.js",
  "assets/mtdokumenti-C8VXJqSi.js",
  "assets/najam-JA7948md.js",
  "assets/naljepnice-DYVMHswz.js",
  "assets/naloziMenadzera-Dr72w2Xh.js",
  "assets/naloziplacanja-CfTkMosw.js",
  "assets/nekretnine-B_4NlaEU.js",
  "assets/nlbizvod-GTh3c9NH.js",
  "assets/obrascidodatni-Bk6oGHZk.js",
  "assets/obrascivaluta-DRCc8Xva.js",
  "assets/os2714-CeQCO4DJ.js",
  "assets/paketknj-2Yyu_hmr.js",
  "assets/pdf-radnik-5Iub7XIG.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-P04sBE53.js",
  "assets/pdfmaterijalno-B2Dg41Vx.js",
  "assets/pdfnekretnine-DkF6SWS0.js",
  "assets/pdfservis-CVn2k5Sf.js",
  "assets/pdfzspnft-DQ1dnu6l.js",
  "assets/pokazatelji-DZrw2Ydg.js",
  "assets/pristigli-BR65WX7T.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/rezerve-BZ5mwU4t.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robno2714-D06ixNIl.js",
  "assets/ru-CT8tPpLV.js",
  "assets/salterizvod-Cg3Hf9Qt.js",
  "assets/semerobnih-CxezVmK4.js",
  "assets/servisnalozi-bJNPQQ78.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-WxQFq0sa.js",
  "assets/tr-Dfnvpil_.js",
  "assets/uvoznaloga-BTrp23Ps.js",
  "assets/uvozps-DB_4DRCB.js",
  "assets/vaga-BZXI8i6_.js",
  "assets/valutaizvjestaji-BQqFaAcG.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-CQfyaTkS.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-RSDuZMhz.js",
  "assets/ziptok-BLPXS0bw.js",
  "assets/zspnft-C5PvWMKF.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-Dcs8zowK.js","assets/index-CXlUfq_k.css"]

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
