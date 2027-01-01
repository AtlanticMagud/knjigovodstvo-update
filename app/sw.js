// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.69"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-Ct08JhCw.js",
  "assets/Atributi-BhCjksfj.js",
  "assets/CjenovniciVP-jjqNavJi.js",
  "assets/CjenovnikSlike-ihBPCiEH.js",
  "assets/Devizno-BoFHC4un.js",
  "assets/Dobavljac-wBSch7Wh.js",
  "assets/EuPromet-BiauiYn4.js",
  "assets/GkKontrole-DSQp1gV6.js",
  "assets/GkMasovno-BQaYBFLb.js",
  "assets/GkPartneri-CtIlcysG.js",
  "assets/IzgledIspisa-B3Fbn17E.js",
  "assets/Izgradnja-CEiRB5hi.js",
  "assets/IzvozPosebnihEvidencija-DlQxXKF9.js",
  "assets/KasaRacuni-DHYs4OdV.js",
  "assets/KaseNalozi-B3rxFfkW.js",
  "assets/Komision-DelMPc8r.js",
  "assets/Kompenzacije-Tdz3WG1A.js",
  "assets/KontniPlanovi-EXUi0OKq.js",
  "assets/Korisnici-DdKtly3g.js",
  "assets/KreditiLizing-S4WKKOOI.js",
  "assets/KupciVP-BZPpGncj.js",
  "assets/LjudiMenadzer-DbE1qQoP.js",
  "assets/Materijal-DLdA_m6_.js",
  "assets/Maticni-C50uVah6.js",
  "assets/MenadzerRoba-eXJ2g574.js",
  "assets/MjestaIsporuke-DtVLpFKY.js",
  "assets/MjestaTroska-7v7_bchJ.js",
  "assets/MjestoForma--g2Ei0kn.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-CWWp7FU1.js",
  "assets/NabavkaDobavljaci-dH2PIeMu.js",
  "assets/Najam-DYExhF4s.js",
  "assets/NalogGlavnom-Bfu6kEhl.js",
  "assets/NaloziMenadzera-C1bgomtQ.js",
  "assets/NaloziPlacanja-PPy9n3DC.js",
  "assets/NarudzbeKupaca-BaGTWS2p.js",
  "assets/Nekretnine-B5aGT5oS.js",
  "assets/Neproknjizeni-BXQXJHAz.js",
  "assets/Normativi-BrDTYpbC.js",
  "assets/OpstiSifarnici-D4gLaKye.js",
  "assets/OsDodaci-DBAglwG2.js",
  "assets/PaketKnjigovodje-C13DGwh7.js",
  "assets/PlanProdaje-BYnXlYcb.js",
  "assets/Pokazatelji-CslInV_9.js",
  "assets/PonudaIzSifarnika-CLQNrpfj.js",
  "assets/PorezOdbitakForma-BmgPWvgl.js",
  "assets/PorezOdbitakPregled-By-g9hOM.js",
  "assets/Povrati-CSzv7X0U.js",
  "assets/PreglediPoslovanja-WiGnyk85.js",
  "assets/Prigovori-BCCPUEnh.js",
  "assets/PrilagodiMeni-D1xwEe6N.js",
  "assets/Pristigli-FMpbIA6S.js",
  "assets/Proizvodnja-D4D0kyYO.js",
  "assets/ProjMarze-BgPFvdHY.js",
  "assets/Projekti-BKxoNhG0.js",
  "assets/ProzorArtikla-BKggG63s.js",
  "assets/PutniNalozi-C6YTFeH0.js",
  "assets/Putnici-D3cj45-h.js",
  "assets/RadniNalozi-CbNEJoCp.js",
  "assets/RazmjenaFirmi-Ddeus5Ol.js",
  "assets/RedoviTroska-DmVLgpeL.js",
  "assets/RobneSeme-DJmoa4cU.js",
  "assets/RobniIzvjestaji-C9lIIIpG.js",
  "assets/RobnoVeze-DqunQ3Rb.js",
  "assets/Rute-3Y-BH1jN.js",
  "assets/SerijeArtikla-Dz_PZo8x.js",
  "assets/ServisPodesavanja-Bi_WltYJ.js",
  "assets/Teren-CO8HBLv_.js",
  "assets/TragIzmjena-CLxy6CdM.js",
  "assets/Ugovori-DwSP-jcd.js",
  "assets/UlazRobe-B_PNLhMJ.js",
  "assets/UvozNabavka-CSkDBoQY.js",
  "assets/UvozNaloga-B9VDBmIZ.js",
  "assets/Vaga-GwY1zB5H.js",
  "assets/ZaPregled-vDLFSVwL.js",
  "assets/ZastitaPodataka-CQMn2xmC.js",
  "assets/ZatvaranjeKoraci-ayOiSaxo.js",
  "assets/ZatvaranjePerioda-DBxasb03.js",
  "assets/Zspnft-Bkhg06BA.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-MiQGv8zN.js",
  "assets/agencijaIzvoz-C4BF0wKX.js",
  "assets/agencijausluge-_YNyGyv4.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-yajOo4YB.js",
  "assets/brzoknjizenje-Iob0Z1K7.js",
  "assets/cijene-CvJNYSjP.js",
  "assets/cijeneartikla-Bp9VxTzB.js",
  "assets/cjenovnikdopune-DCJbQDx7.js",
  "assets/cjenovnikslike-Bjzamz_1.js",
  "assets/devizno-WL_Ionyi.js",
  "assets/dobavljackrug-Cuk5UlLE.js",
  "assets/dobavljacpaket-gODu-trv.js",
  "assets/dobavljacprijem-BPYXvL1_.js",
  "assets/dobavljacteren-CPe4tdqy.js",
  "assets/en-Dk9l81MY.js",
  "assets/firmauzor-C0Ecgom7.js",
  "assets/gkmasovno-hYwZibhF.js",
  "assets/gkneproknjizeno-hE2bOKX0.js",
  "assets/googleDrive-CtLXMWPH.js",
  "assets/index-C37c7XRW.js",
  "assets/index-CXlUfq_k.css",
  "assets/index-CeLshcns.js",
  "assets/index-DIeMyBtC.js",
  "assets/index-DKnweZGF.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-DTerrUCj.js",
  "assets/index-NikeSfVw.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-F4FVXXF6.js",
  "assets/izlaz-docx-uK2vp06B.js",
  "assets/izlaz-html-4k2nlCI-.js",
  "assets/izlaz-odt-BPTKTXzR.js",
  "assets/izlaz-rtf-B_Fh2THj.js",
  "assets/izlaz-xls-BL3ALUPs.js",
  "assets/izlaz-xlsx-y4HFseQm.js",
  "assets/izlaz-xml-BiHVLfxa.js",
  "assets/izvozposebnih-Bfd9BtSC.js",
  "assets/jediniceuvoz-0NxL-Zey.js",
  "assets/jezik-DfNcUSj2.js",
  "assets/jszip.min-BL5pgXUS.js",
  "assets/kasirikasa-CmbEdR8X.js",
  "assets/kljucevi-C2lfKKPo.js",
  "assets/knjpregled-CqKDnzIr.js",
  "assets/komision-us5RURKP.js",
  "assets/kompenzacije-Fnm8O9-x.js",
  "assets/konsolidacija-DFUd2Kwv.js",
  "assets/kontniplanverzije-Ci-ICk2k.js",
  "assets/korisnickipregledi-DdF8oUfj.js",
  "assets/kupcivpexcel-DMo2GF8O.js",
  "assets/menadzeranaliza-Dyv0zW2G.js",
  "assets/menadzerljudi-CIJNPWWt.js",
  "assets/menadzernabavka-CL64ZgKh.js",
  "assets/menadzertok-B1Amm_DJ.js",
  "assets/menadzervp-dnjCM0wn.js",
  "assets/mjestatroskaizvj-R7IvYncF.js",
  "assets/mjestauvoz-BUd-VzPf.js",
  "assets/mobilijar-ekrani-DykUiEge.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mrezalista-CmW7cNqO.js",
  "assets/mtdokumenti-DBn2R89N.js",
  "assets/najam-CXQAcqdp.js",
  "assets/naljepnice-1FIKKs8B.js",
  "assets/naloziMenadzera-C1gRYLBb.js",
  "assets/naloziplacanja-CEiN10Hk.js",
  "assets/nekretnine-C4mCv-ku.js",
  "assets/nlbizvod-iD8uLfAP.js",
  "assets/obrascidodatni-BLsxBEXy.js",
  "assets/obrascivaluta-D1YFolfw.js",
  "assets/os2714-Bquu9v90.js",
  "assets/paketknj-1Ly5YTqd.js",
  "assets/partnerizvoz-C0S2L1Ep.js",
  "assets/partneruvoz-CxcMB6qP.js",
  "assets/pdf-radnik-5Iub7XIG.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-BOECO-7m.js",
  "assets/pdfmaterijalno-CmROknlJ.js",
  "assets/pdfnekretnine-B2j3O1lP.js",
  "assets/pdfservis-Bily5W_T.js",
  "assets/pdfzspnft-CigLrDmB.js",
  "assets/planposjeta-ZDwlkuOU.js",
  "assets/planprodaje-BiHLCDi2.js",
  "assets/pokazatelji-Dir78JU2.js",
  "assets/pristigli-BBdRpEkk.js",
  "assets/rabatiuvoz-LSeJRfIL.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/rezerve-BID2Qv4d.js",
  "assets/robno2714-DHJwu6iQ.js",
  "assets/ru-C0qnmyJK.js",
  "assets/salterizvod-DS0_RcSf.js",
  "assets/semerobnih-_hErixiz.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-BUCmCC-g.js",
  "assets/tr-Ct6HIW5p.js",
  "assets/uvoznaloga-BYRkWW7l.js",
  "assets/uvozps-BuitZVbP.js",
  "assets/valutaizvjestaji-DYdPdi7x.js",
  "assets/valuteoblici-CXR4OiNL.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-DRnNXkco.js",
  "assets/web-kBV8v4JI.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-XXSxAFFU.js",
  "assets/ziptok-BLPXS0bw.js",
  "assets/zspnft-BzOXsxou.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-DIeMyBtC.js","assets/index-CXlUfq_k.css"]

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
