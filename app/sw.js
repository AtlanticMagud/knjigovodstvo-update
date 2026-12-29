// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.64"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-BQzObrjA.js",
  "assets/CjenovniciVP-CGxPcVqu.js",
  "assets/Devizno-DIRTQC0I.js",
  "assets/Dobavljac-BuyzaTUG.js",
  "assets/EuPromet-DbFfb7Zn.js",
  "assets/GkKontrole-BJoyo4E8.js",
  "assets/GkMasovno-IGWR9mus.js",
  "assets/GkPartneri-UlMTkBRx.js",
  "assets/IzgledIspisa-BnUvHPeG.js",
  "assets/Izgradnja-C1aWq1_R.js",
  "assets/IzvozPosebnihEvidencija-Cbfz8nit.js",
  "assets/KasaRacuni-CgIXWK7e.js",
  "assets/KaseNalozi-CgSa0MEe.js",
  "assets/Komision-kUqd4imX.js",
  "assets/Kompenzacije-C3-jmOzm.js",
  "assets/KontniPlanovi-B9Mc7UCq.js",
  "assets/Korisnici-C01h_cyH.js",
  "assets/KreditiLizing-D3lSg0B8.js",
  "assets/KupciVP-D9tzHoQu.js",
  "assets/LjudiMenadzer-CSWfKk3A.js",
  "assets/Materijal-Bt4g1uNx.js",
  "assets/Maticni-BOq-LOWX.js",
  "assets/MenadzerRoba-uHG4mTMJ.js",
  "assets/MjestaTroska-DYxLb_Wy.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-Cq2B-538.js",
  "assets/NabavkaDobavljaci-Bt0Pr8eV.js",
  "assets/Najam-tnTuLHl6.js",
  "assets/NalogGlavnom-F4BBqlIE.js",
  "assets/NaloziMenadzera-CRB_ZjVb.js",
  "assets/NaloziPlacanja-Zf-hsJtB.js",
  "assets/NarudzbeKupaca-DWjMe-vI.js",
  "assets/Nekretnine--0pE2jgG.js",
  "assets/Neproknjizeni-DEe_eZbw.js",
  "assets/Normativi-DyNf8pP1.js",
  "assets/OsDodaci-BHnh-oPR.js",
  "assets/PaketKnjigovodje-Cz-i3f68.js",
  "assets/Pokazatelji-CchpN3IT.js",
  "assets/PorezOdbitakForma-DNsQmN40.js",
  "assets/PorezOdbitakPregled-C9tizryU.js",
  "assets/Povrati-Cr0CL27u.js",
  "assets/PreglediPoslovanja-D2u2aD2T.js",
  "assets/Prigovori-ChMJtXb3.js",
  "assets/PrilagodiMeni-iiIVDueu.js",
  "assets/Pristigli-DsCris5a.js",
  "assets/Proizvodnja-B4Q3fGQo.js",
  "assets/Projekti-BAzgjRKs.js",
  "assets/PutniNalozi-BF_W-7Y3.js",
  "assets/RadniNalozi-B2KGqh-y.js",
  "assets/RazmjenaFirmi-CXRL5_Bw.js",
  "assets/RedoviTroska-M9t0GLt-.js",
  "assets/RobneSeme-CskrNmZB.js",
  "assets/RobniIzvjestaji-6FttNb6P.js",
  "assets/RobnoVeze-trvtwvsz.js",
  "assets/SerijeArtikla-fbw4ifOO.js",
  "assets/ServisPodesavanja-C04G3mhO.js",
  "assets/Teren-GH2NQASo.js",
  "assets/TragIzmjena-B06X1bU1.js",
  "assets/Ugovori-MledwzXo.js",
  "assets/UlazRobe-LoGJSlRb.js",
  "assets/UvozNabavka-BmpZ2DSS.js",
  "assets/UvozNaloga-shNFRASC.js",
  "assets/Vaga-B9ao9lC3.js",
  "assets/ZaPregled-BndJjw0M.js",
  "assets/ZastitaPodataka-BeTLwxGG.js",
  "assets/ZatvaranjeKoraci-DFzhsDSP.js",
  "assets/ZatvaranjePerioda-CEEuZ10q.js",
  "assets/Zspnft-BcNjoxRS.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-CUFdWWW-.js",
  "assets/agencijaIzvoz-D9FNJYZq.js",
  "assets/agencijausluge-Au6yi_yK.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-DS6iaqBB.js",
  "assets/brzoknjizenje-DPrS42vq.js",
  "assets/cijene-Ct_TQXtT.js",
  "assets/devizno-CoMo97w5.js",
  "assets/dobavljackrug-Cjl7nUfO.js",
  "assets/dobavljacpaket-Cdv-TB3K.js",
  "assets/dobavljacprijem-COEnOqTH.js",
  "assets/dobavljacteren-DwJL-KYJ.js",
  "assets/en-CKFXb6Wz.js",
  "assets/firmauzor-CwbIPpP8.js",
  "assets/gkmasovno-5cPEuqBQ.js",
  "assets/gkneproknjizeno-BvIz3zeC.js",
  "assets/googleDrive-BISi-GYR.js",
  "assets/index-CTzIVsk2.js",
  "assets/index-CXlUfq_k.css",
  "assets/index-CY9GPRxK.js",
  "assets/index-CwUDmu8D.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-DoLksbmG.js",
  "assets/index-DzAbO3BP.js",
  "assets/index-ggsP5-uy.js",
  "assets/index-jYKQqvmv.js",
  "assets/izgradnja-iq26t26g.js",
  "assets/izlaz-docx-C2qvBHVJ.js",
  "assets/izlaz-html-8VRAPcsu.js",
  "assets/izlaz-odt-DzQgG2PX.js",
  "assets/izlaz-rtf-Bq4tLek5.js",
  "assets/izlaz-xls-DKz70XIZ.js",
  "assets/izlaz-xlsx-SVEmIP-s.js",
  "assets/izlaz-xml-Cvc9c18l.js",
  "assets/izvozposebnih-_0osgR76.js",
  "assets/jezik-DStYp4mO.js",
  "assets/jszip.min-Bws_wwr7.js",
  "assets/kasirikasa-CUyumcBO.js",
  "assets/kljucevi-_ZWr0Xbl.js",
  "assets/knjpregled-Dqu7U3MD.js",
  "assets/komision-BnkJRCG8.js",
  "assets/kompenzacije-CQTAA0RR.js",
  "assets/konsolidacija-oNdY9GkV.js",
  "assets/kontniplanverzije-D2zxY0q1.js",
  "assets/korisnickipregledi-DzfDY2yt.js",
  "assets/kupcivpexcel-Bm94EDlq.js",
  "assets/menadzeranaliza-DWsR2ZmC.js",
  "assets/menadzerljudi-Dr4QgE8n.js",
  "assets/menadzernabavka-Bcf6VT7-.js",
  "assets/menadzertok-BWxT6qWk.js",
  "assets/menadzervp-RBWLGPbM.js",
  "assets/mjestatroskaizvj-D1DCUXCZ.js",
  "assets/mobilijar-ekrani-DWq_sgI2.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mrezalista-B0gBJlD7.js",
  "assets/mtdokumenti-C1x8Mzs3.js",
  "assets/najam-Breovqxr.js",
  "assets/naljepnice-CqXeYj6E.js",
  "assets/naloziMenadzera-Citiw8iP.js",
  "assets/naloziplacanja-B6jw1-Xx.js",
  "assets/nekretnine-DBozOR5x.js",
  "assets/nlbizvod-DxULGPvU.js",
  "assets/obrascidodatni-B3vqsL6e.js",
  "assets/obrascivaluta-ZF5QodyK.js",
  "assets/os2714-BQ8hzfbr.js",
  "assets/paketknj-BK0U9yed.js",
  "assets/pdf-radnik-5Iub7XIG.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-Bk_QYO4f.js",
  "assets/pdfmaterijalno-DRS-uuuz.js",
  "assets/pdfnekretnine-D4NKpbkg.js",
  "assets/pdfservis-KYLvffU8.js",
  "assets/pdfzspnft-DvvoblFt.js",
  "assets/pokazatelji-0uVPNNbZ.js",
  "assets/pristigli-Diz5kD7G.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/rezerve-3EV6iZFm.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robno2714-Ju0llqL4.js",
  "assets/ru-RaMWkCO6.js",
  "assets/salterizvod-CIYH1pbC.js",
  "assets/semerobnih-66aNZ0sa.js",
  "assets/servisnalozi-COfiIugI.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-CkfN6wnH.js",
  "assets/tr-Ddc2-Axe.js",
  "assets/uvoznaloga-9n7DD5qW.js",
  "assets/uvozps-DnJTEv5h.js",
  "assets/vaga-BzLkPSiq.js",
  "assets/valutaizvjestaji-DbyCo0Iy.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-DRnNXkco.js",
  "assets/web-TUepUf-j.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-BEjvODhM.js",
  "assets/ziptok-BLPXS0bw.js",
  "assets/zspnft-C15zRvSF.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-DoLksbmG.js","assets/index-CXlUfq_k.css"]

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
