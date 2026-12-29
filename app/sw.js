// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.63"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-COnGbUfC.js",
  "assets/CjenovniciVP-CT-cuOjY.js",
  "assets/Devizno-BfkA-Ozr.js",
  "assets/Dobavljac-bTRtIHK2.js",
  "assets/EuPromet-B_wPitxn.js",
  "assets/GkKontrole-D9ke-fmG.js",
  "assets/GkMasovno-BqOr91TO.js",
  "assets/GkPartneri-CkRKYh-m.js",
  "assets/IzgledIspisa-BPBgVHyf.js",
  "assets/Izgradnja-C7GQCjGd.js",
  "assets/IzvozPosebnihEvidencija-CgVLJkxP.js",
  "assets/KasaRacuni-yjdUT2LX.js",
  "assets/KaseNalozi-YINGmUzV.js",
  "assets/Komision-Bo6cWGCT.js",
  "assets/Kompenzacije-D8zixLAA.js",
  "assets/KontniPlanovi-t4d8rlXg.js",
  "assets/Korisnici-B3dumvbp.js",
  "assets/KreditiLizing-CvtZ8kmA.js",
  "assets/KupciVP-DHxBkLay.js",
  "assets/LjudiMenadzer-BwxDiR35.js",
  "assets/Materijal-C7A0g3rl.js",
  "assets/Maticni-CUwL4rUP.js",
  "assets/MenadzerRoba-BQhaOapc.js",
  "assets/MjestaTroska-u7PgJmf7.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-BPjV3L50.js",
  "assets/NabavkaDobavljaci-5mp_Wt27.js",
  "assets/Najam-CxkY7bKG.js",
  "assets/NalogGlavnom-D9hGxZ34.js",
  "assets/NaloziMenadzera-CdUcU3h0.js",
  "assets/NaloziPlacanja-COc4V9u7.js",
  "assets/NarudzbeKupaca-o5uDki7m.js",
  "assets/Nekretnine-CFKNf2gj.js",
  "assets/Normativi-7N43v1iQ.js",
  "assets/OsDodaci-B04FwN4h.js",
  "assets/PaketKnjigovodje-D9Xu7ibE.js",
  "assets/Pokazatelji-BQPxvPYP.js",
  "assets/PorezOdbitakForma-BtnygAD6.js",
  "assets/PorezOdbitakPregled-CoytsJwy.js",
  "assets/Povrati-Wk39vVKU.js",
  "assets/PreglediPoslovanja-B5ILl-1q.js",
  "assets/Prigovori-Dg75FYoZ.js",
  "assets/PrilagodiMeni-DPxgMUcF.js",
  "assets/Pristigli-Bk6KZ3WS.js",
  "assets/Proizvodnja-86RkF9CO.js",
  "assets/Projekti-OAVdAW2G.js",
  "assets/PutniNalozi-p7TQGoba.js",
  "assets/RadniNalozi-CS7epRwr.js",
  "assets/RazmjenaFirmi-D49bJc0E.js",
  "assets/RedoviTroska-C6wNtR2x.js",
  "assets/RobniIzvjestaji-BtMIE94Y.js",
  "assets/RobnoVeze-BWEdLnGZ.js",
  "assets/SerijeArtikla-2M9lMClv.js",
  "assets/ServisPodesavanja-DSbwkOYb.js",
  "assets/Teren-DFt25GuN.js",
  "assets/TragIzmjena-C1igY4Ct.js",
  "assets/Ugovori-BiJrKuCQ.js",
  "assets/UlazRobe-BlkaucPJ.js",
  "assets/UvozNabavka-DKxQGjd5.js",
  "assets/UvozNaloga-BZ63ruWM.js",
  "assets/Vaga-OsQnQhKq.js",
  "assets/ZaPregled-De7C0Dgs.js",
  "assets/ZastitaPodataka-c9Tbyc0K.js",
  "assets/ZatvaranjeKoraci-BVUewT0g.js",
  "assets/ZatvaranjePerioda-UMrv7fan.js",
  "assets/Zspnft-CETbisHd.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-DZ_-2H-H.js",
  "assets/agencijaIzvoz-DZdnW9_w.js",
  "assets/agencijausluge-DCSM9Mkr.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-D1vUhqgv.js",
  "assets/brzoknjizenje-sfdPiaTM.js",
  "assets/cijene-CvzL_3_z.js",
  "assets/devizno-B56Ah7cT.js",
  "assets/dobavljackrug-CWdjrQus.js",
  "assets/dobavljacpaket-tFUZ2uwz.js",
  "assets/dobavljacprijem-W7OvYV1N.js",
  "assets/dobavljacteren-BHjIUWFW.js",
  "assets/en-CdBxPlTs.js",
  "assets/firmauzor-DIceNXkw.js",
  "assets/gkmasovno-CjvEkqfG.js",
  "assets/googleDrive-BWKK73g6.js",
  "assets/index-B1osI2jP.js",
  "assets/index-BjC42Nu4.js",
  "assets/index-CLt0tGD-.css",
  "assets/index-Cqt33xqK.js",
  "assets/index-D2l-d5mg.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-DT6KlVir.js",
  "assets/index-DsoalMHs.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-C3eNEnqc.js",
  "assets/izvozposebnih-bgfZ8oKN.js",
  "assets/jezik-BjIpcpe7.js",
  "assets/jszip.min-32IKoAVJ.js",
  "assets/kasirikasa-BcFxf6Vn.js",
  "assets/kljucevi-DOlcbU9R.js",
  "assets/knjpregled-0kIQicCL.js",
  "assets/komision-Bbwdat2A.js",
  "assets/kompenzacije-hbTx5-EL.js",
  "assets/konsolidacija-COvg6PO9.js",
  "assets/kontniplanverzije-BDVb7NUe.js",
  "assets/korisnickipregledi-BpbOPpbj.js",
  "assets/kupcivpexcel-TvdbOogm.js",
  "assets/menadzeranaliza-CiohMZXo.js",
  "assets/menadzerljudi-UVFbyRtJ.js",
  "assets/menadzernabavka-BW2k0VMz.js",
  "assets/menadzertok-mdqvdPjL.js",
  "assets/menadzervp-eh8IXE15.js",
  "assets/mjestatroskaizvj-jrwifbAO.js",
  "assets/mobilijar-ekrani-D5gF1Gar.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-DXJ3KYeP.js",
  "assets/nabavka2714-EX_Mh8UL.js",
  "assets/najam-l30ogRbz.js",
  "assets/naljepnice-Dnxe5VeN.js",
  "assets/naloziMenadzera-zwey1bYk.js",
  "assets/naloziplacanja-x591-AaB.js",
  "assets/nekretnine-Bpf5N7DM.js",
  "assets/nlbizvod-DvjbPH2l.js",
  "assets/normativi-CqcC-MMZ.js",
  "assets/obavezaracuna-FVogF44N.js",
  "assets/os2714-DTYc8blK.js",
  "assets/paketknj-CqbbgoqV.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-hbGLSRKY.js",
  "assets/pdfmaterijalno-a-FLzxXw.js",
  "assets/pdfnekretnine-BbVNFvnx.js",
  "assets/pdfservis-Ckqu4Cly.js",
  "assets/pdfzspnft-CUy3l3hy.js",
  "assets/pokazatelji-CH1qCf-9.js",
  "assets/povrati-Bx4CsKYL.js",
  "assets/prekidaci-D7Wj8LAR.js",
  "assets/pristigli-EHqogL6e.js",
  "assets/proizvodnja-DW9k4XER.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-Czmr-OAF.js",
  "assets/rezerve-Bq_5AZdh.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-CmShKSdx.js",
  "assets/robniizvj-DlQbcXgn.js",
  "assets/robno2714-CwnFk9bD.js",
  "assets/ru-CPK_FZ0m.js",
  "assets/salterizvod-BlWSA7_Z.js",
  "assets/servisnalozi-C6Q6nupy.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-DaNhPPce.js",
  "assets/tr-CJJmDZWl.js",
  "assets/ulazrobe-D0t_MFhF.js",
  "assets/uvoznakalk-DeJWL03Y.js",
  "assets/uvoznaloga-Bz8Jq4MR.js",
  "assets/uvozps-CVnvUNiB.js",
  "assets/vaga-CDQe_hbq.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-DRnNXkco.js",
  "assets/web-ZcdYVq82.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-BDP7MEKC.js",
  "assets/zspnft-Dy1oIof7.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-BjC42Nu4.js","assets/index-CLt0tGD-.css"]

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
