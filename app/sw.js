// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.12"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-nxCq2bxT.js",
  "assets/CjenovniciVP-DANMjuNu.js",
  "assets/GkPartneri-bKnhPbCG.js",
  "assets/Izgradnja-CgD0NeYi.js",
  "assets/IzvozPosebnihEvidencija-CQY0W9zG.js",
  "assets/KasaRacuni-CX3n5nL9.js",
  "assets/KaseNalozi-C9V4sLBg.js",
  "assets/Kompenzacije-BXKpfZN1.js",
  "assets/Korisnici-DH0fpSqt.js",
  "assets/KupciVP-DILfx5tc.js",
  "assets/LjudiMenadzer-Bt0Cc3Jh.js",
  "assets/Materijal-CyPncPNF.js",
  "assets/Maticni-CqAqVytt.js",
  "assets/MenadzerRoba-D0XmK-px.js",
  "assets/MjestaTroska-D_FCDCZB.js",
  "assets/NalogGlavnom-Bo_0Y37x.js",
  "assets/NarudzbeKupaca-n7lQGlYA.js",
  "assets/Nekretnine-BMnnJdPe.js",
  "assets/Normativi-DB3MS8vX.js",
  "assets/PinDijalog-Dn0Ke76f.js",
  "assets/PorezOdbitakForma-C0hdImKK.js",
  "assets/PorezOdbitakPregled-2qFA_SkC.js",
  "assets/Povrati-DBGRwY-8.js",
  "assets/Prigovori-BNMlMnDk.js",
  "assets/PrilagodiMeni-CxdvgwIx.js",
  "assets/Proizvodnja-D-U2bMQk.js",
  "assets/Projekti-CWqEB89I.js",
  "assets/RadniNalozi-CtkXeVn-.js",
  "assets/RobniIzvjestaji-D5XpR1sJ.js",
  "assets/ServisPodesavanja-Dwsio9bl.js",
  "assets/Teren-hbWhLcmw.js",
  "assets/TragIzmjena-DvryN7aG.js",
  "assets/Ugovori-DiXZUWNz.js",
  "assets/UlazRobe-D7uz7diP.js",
  "assets/UvozNabavka-Bkvq-MeI.js",
  "assets/ZaPregled-DCTITjpa.js",
  "assets/ZatvaranjePerioda-EtDI1qco.js",
  "assets/Zspnft-CHWfGymK.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-dFIoJce9.js",
  "assets/agencijaIzvoz-_zKsIyTo.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-CWuOD1k8.js",
  "assets/cijene-AYKeaPan.js",
  "assets/en-DmqUL44l.js",
  "assets/index-BNzk4z4X.js",
  "assets/index-Bqayt8GS.js",
  "assets/index-BzXZfUTp.js",
  "assets/index-CAQIkflu.js",
  "assets/index-CFqvgU6a.css",
  "assets/index-C_Rx8Cq_.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-aim_woID.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-tS8dAzuh.js",
  "assets/izvozposebnih-BYe5VGw7.js",
  "assets/jezik-DKA-Yy65.js",
  "assets/kasenalozi-CgcCs3Pf.js",
  "assets/kljucevi-C-Hrcw5Z.js",
  "assets/knjpregled-D-P3iA_6.js",
  "assets/kompenzacije-lIsKbx90.js",
  "assets/konsolidacija-De2CXrEV.js",
  "assets/kupcivpexcel-B-a3V7NJ.js",
  "assets/menadzeranaliza-Do2d4_O-.js",
  "assets/menadzerljudi-DAnBPCf_.js",
  "assets/menadzernabavka-Bv7wRROF.js",
  "assets/menadzerroba-Cyp9PrZL.js",
  "assets/menadzertok-DK94kird.js",
  "assets/menadzervp-BA7ysQAw.js",
  "assets/mjestatroskaizvj-Do3k5Mfb.js",
  "assets/naljepnice-D5POhNzG.js",
  "assets/nekretnine-BytcxmLf.js",
  "assets/nlbizvod-lyxmhEEV.js",
  "assets/normativi-1oJvIERP.js",
  "assets/pdf-radnik-BtRoVg8m.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-h68Yc2r5.js",
  "assets/pdfmaterijalno-D5_nRpzl.js",
  "assets/pdfnekretnine-Dcj1u5Zo.js",
  "assets/pdfservis-G8o_g5Dh.js",
  "assets/pdfzspnft-C1ay2sjQ.js",
  "assets/povrati-D1OOjIKF.js",
  "assets/proizvodnja-CZb-_yeg.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-DKdU0hHN.js",
  "assets/robniizvj-DiA08iLP.js",
  "assets/ru-B7RF5q-h.js",
  "assets/salterizvod-DkrwMYr5.js",
  "assets/servisnalozi-C9xoJ9pu.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/tr-CNFwUQTq.js",
  "assets/ulazrobe-Q5n_zEKW.js",
  "assets/uvoznakalk-BfnCadTU.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-CwuxtGp_.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zspnft-DzO_03ad.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-CAQIkflu.js","assets/index-CFqvgU6a.css"]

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
