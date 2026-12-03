// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.19"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-CHYs0tGm.js",
  "assets/CjenovniciVP-kvDib_SY.js",
  "assets/Devizno-Daw1fqF0.js",
  "assets/EuPromet-Dhk-lA0C.js",
  "assets/GkKontrole-DAZztQr1.js",
  "assets/GkMasovno-DLziTYgH.js",
  "assets/GkPartneri-BcGrOTuh.js",
  "assets/IzgledIspisa--Z45X539.js",
  "assets/Izgradnja-CreKXp_a.js",
  "assets/IzvozPosebnihEvidencija-czCwQ9Sm.js",
  "assets/KasaRacuni-GsKvL2O3.js",
  "assets/KaseNalozi-Dt7DNBES.js",
  "assets/Komision-DgUKqQPu.js",
  "assets/Kompenzacije-Cf052f_B.js",
  "assets/KontniPlanovi-C2pvOxvU.js",
  "assets/Korisnici-DwUJplWr.js",
  "assets/KreditiLizing-DoPCF0kD.js",
  "assets/KupciVP-DBeSAWwk.js",
  "assets/LjudiMenadzer-fJmg9-oy.js",
  "assets/Materijal-NpT9VTec.js",
  "assets/Maticni-D45v-W7t.js",
  "assets/MenadzerRoba-BExVM3QZ.js",
  "assets/MjestaTroska-BQAwtDpI.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-DRNZWaOH.js",
  "assets/NabavkaDobavljaci-BJxxQVTj.js",
  "assets/NalogGlavnom-B40qxDCM.js",
  "assets/NaloziMenadzera-B-voe29n.js",
  "assets/NaloziPlacanja-DAmgivDN.js",
  "assets/NarudzbeKupaca-VJ-qxcf4.js",
  "assets/Nekretnine-DJUSRS5U.js",
  "assets/Normativi-mTpRbk_B.js",
  "assets/OsDodaci-Dnh6F0_j.js",
  "assets/PinDijalog-C3gkZnEn.js",
  "assets/Pokazatelji-B8T2xUqR.js",
  "assets/PorezOdbitakForma-Db_e0XNU.js",
  "assets/PorezOdbitakPregled-AL4XPTB0.js",
  "assets/Povrati-CBg9QRk2.js",
  "assets/PreglediPoslovanja-AeVAW32W.js",
  "assets/Prigovori-Cb0EGV9i.js",
  "assets/PrilagodiMeni-SB3yxlTw.js",
  "assets/Pristigli-cqdLQbIn.js",
  "assets/Proizvodnja-Dt_mu5Qw.js",
  "assets/Projekti-BvgsI1Jw.js",
  "assets/PutniNalozi-DVEdmXj-.js",
  "assets/RadniNalozi-9rc2aYKf.js",
  "assets/RazmjenaFirmi-BKWOmaEF.js",
  "assets/RedoviTroska-CK_YFUoB.js",
  "assets/RobniIzvjestaji-BWvpJiV6.js",
  "assets/RobnoVeze-CDIYU011.js",
  "assets/SerijeArtikla-ovtF9MB8.js",
  "assets/ServisPodesavanja-EyNwI4hV.js",
  "assets/Teren-D2LS_Izm.js",
  "assets/TragIzmjena-CPfHl2Fv.js",
  "assets/Ugovori-CCTamI-Z.js",
  "assets/UlazRobe-21XZ329d.js",
  "assets/UvozNabavka-CXheLH0W.js",
  "assets/UvozNaloga-BDW1aEM2.js",
  "assets/Vaga-BUEpXAPM.js",
  "assets/ZaPregled-DjHYOmjw.js",
  "assets/ZastitaPodataka-DWCAMDUG.js",
  "assets/ZatvaranjePerioda-H-YQZOug.js",
  "assets/Zspnft--84RQXMY.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-D1x6DMx9.js",
  "assets/agencijaIzvoz-CFbVi6VA.js",
  "assets/agencijausluge-Bov2-IIc.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-CNWzHrAL.js",
  "assets/brzoknjizenje-CeCz5CzK.js",
  "assets/cijene-B76wvb5G.js",
  "assets/devizno-k3RvNooB.js",
  "assets/en-DdJncIsz.js",
  "assets/firmauzor-5uErsypK.js",
  "assets/gkmasovno-CvpVyKu5.js",
  "assets/googleDrive-HdaUQUj3.js",
  "assets/index-BWEoC1He.css",
  "assets/index-BZcYI0df.js",
  "assets/index-Ca9H7As1.js",
  "assets/index-DNYVvKy7.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-DQ32szCA.js",
  "assets/index-PBwN5hWA.js",
  "assets/index-Xhg6mOjw.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-CDc2H5D4.js",
  "assets/izvozposebnih-DUYngop4.js",
  "assets/jezik-DEUYsKFV.js",
  "assets/kasenalozi-D5G2lb_e.js",
  "assets/kljucevi-BjlpNzQN.js",
  "assets/knjpregled-CuMv6Gl8.js",
  "assets/komision-GoK9yVCY.js",
  "assets/kompenzacije-4QLQm_Xx.js",
  "assets/konsolidacija-B9G7qHak.js",
  "assets/kontniplanverzije-BUNb7HYf.js",
  "assets/korisnickipregledi-DD7q58-n.js",
  "assets/kupcivpexcel-RwnNMweO.js",
  "assets/menadzeranaliza-kUpR5gvC.js",
  "assets/menadzerkljuc-D7dsEFYw.js",
  "assets/menadzerljudi-B34TaJ6n.js",
  "assets/menadzernabavka-BpufeJ9W.js",
  "assets/menadzerroba-Bpb5UhNz.js",
  "assets/menadzertok-WzeAj_4q.js",
  "assets/menadzervp-Bx1V3aa-.js",
  "assets/mjestatroskaizvj-BybL4b0l.js",
  "assets/mobilijar-ekrani-_d8Tf7vp.js",
  "assets/mobilijar-klijent-pSVfgLbI.js",
  "assets/mtdokumenti-C7gNg8S5.js",
  "assets/nabavka2714-PUKqooR7.js",
  "assets/naljepnice-B6fTeTrC.js",
  "assets/naloziMenadzera-BeK6kvL5.js",
  "assets/naloziplacanja-_4ZvME0k.js",
  "assets/nekretnine-HSVAe5hj.js",
  "assets/nlbizvod-Dj92z54T.js",
  "assets/normativi-BZnAzAY9.js",
  "assets/obavezaracuna-DlcXRA__.js",
  "assets/os2714-Dkz4TmKx.js",
  "assets/pdf-radnik-BtRoVg8m.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-ChoLN7Lk.js",
  "assets/pdfmaterijalno-ChCvpDlH.js",
  "assets/pdfnekretnine-DCruoKiE.js",
  "assets/pdfservis-Bj6Suj5G.js",
  "assets/pdfzspnft-C5apGDjq.js",
  "assets/pokazatelji-HJ_7szAe.js",
  "assets/povrati-DeUm-9WZ.js",
  "assets/pristigli-DcZ1MohP.js",
  "assets/proizvodnja-Cb0ehvFk.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-DNoLDK4B.js",
  "assets/rezerve-DtOkCHiO.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-BqSUpAtv.js",
  "assets/robniizvj-DQ1TytT_.js",
  "assets/robno2714-Ib_p5ClI.js",
  "assets/ru-BnM7hb0m.js",
  "assets/salterizvod-Bez-1YMB.js",
  "assets/servisnalozi-Dceqech4.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-CiMiPL_q.js",
  "assets/tr-Bue8ZNZX.js",
  "assets/ulazrobe-FbnybWIm.js",
  "assets/uvoznakalk-r5k84XDK.js",
  "assets/uvoznaloga-CyVtZ0xF.js",
  "assets/vaga-BaPZ4PWg.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-DRnNXkco.js",
  "assets/web-_9F-fDmZ.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-C-GwHJNS.js",
  "assets/zspnft-Z6XT5SFp.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-BZcYI0df.js","assets/index-BWEoC1He.css"]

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
