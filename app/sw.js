// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.72"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-BsXSLuL9.js",
  "assets/Atributi-D0VGrxJH.js",
  "assets/CjenovniciVP-uP5wwIjb.js",
  "assets/CjenovnikSlike-Cjo2rgx-.js",
  "assets/Devizno-BTvFohII.js",
  "assets/Dobavljac-DfeIO4r0.js",
  "assets/EuPromet-uI9BW_2-.js",
  "assets/GkKontrole-Ckaer9A-.js",
  "assets/GkMasovno-JbUvOKdG.js",
  "assets/GkPartneri-Cb2OmJNb.js",
  "assets/IzgledIspisa-DNwLk8eW.js",
  "assets/Izgradnja-Ch0SF1GI.js",
  "assets/IzvozPosebnihEvidencija-JG7tTgpg.js",
  "assets/KasaRacuni-BimES2_n.js",
  "assets/KaseNalozi-CAo2UiM6.js",
  "assets/Komision-HEFXHvFV.js",
  "assets/Kompenzacije-DsvkEP7x.js",
  "assets/KontniPlanovi-DBqmh_Xy.js",
  "assets/Korisnici-C2cmttZZ.js",
  "assets/KreditiLizing-CeuO4VG3.js",
  "assets/KupciVP-o7-T3T_4.js",
  "assets/LjudiMenadzer-B7IpwZW_.js",
  "assets/Materijal-CY_d4b1V.js",
  "assets/Maticni-DvU7dpjx.js",
  "assets/MenadzerRoba-BQ3iELmZ.js",
  "assets/MjestaIsporuke-DWzf8Ytz.js",
  "assets/MjestaTroska-CZWk4a1Y.js",
  "assets/MjestoForma-CXpW8RVa.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-Bez_L2qV.js",
  "assets/NabavkaDobavljaci-DJ42uHkQ.js",
  "assets/Najam-Bn6r9teT.js",
  "assets/NalogGlavnom-B8qvjHXF.js",
  "assets/NaloziMenadzera-CU_d_0T7.js",
  "assets/NaloziPlacanja-DW1MTpBF.js",
  "assets/NarudzbeKupaca-C8Ud2_ZK.js",
  "assets/Nekretnine-ToY82jPQ.js",
  "assets/Neproknjizeni-BxIbyoHY.js",
  "assets/Normativi-DEaSJpBD.js",
  "assets/OpstiSifarnici-DnRDOl0b.js",
  "assets/OsDodaci-D9gRG3qq.js",
  "assets/PaketKnjigovodje-Bs5r6-7P.js",
  "assets/PlanProdaje-DSl2A91u.js",
  "assets/Pokazatelji-CN_CnPTU.js",
  "assets/PonudaIzSifarnika-U_eDM3up.js",
  "assets/PorezOdbitakForma-BRkI1HEt.js",
  "assets/PorezOdbitakPregled-BMMcnka9.js",
  "assets/Povrati-C-fRkh8A.js",
  "assets/PreglediPoslovanja-DMfo8rPN.js",
  "assets/Prigovori-D_6ApH0o.js",
  "assets/PrilagodiMeni-DmTDAwmh.js",
  "assets/Pristigli-BFT_lxoR.js",
  "assets/Proizvodnja-Clf2cvVH.js",
  "assets/ProjMarze-Bob3rQUZ.js",
  "assets/Projekti-CpKx5uG6.js",
  "assets/ProzorArtikla-iIsUkK7r.js",
  "assets/PutniNalozi-_LnUnrDx.js",
  "assets/Putnici-Dgqkrkm9.js",
  "assets/RadniNalozi-BBRauz0J.js",
  "assets/RazmjenaFirmi-CMAdOeJj.js",
  "assets/RedoviTroska-DKJNApY4.js",
  "assets/RobneSeme-BvNLzbn5.js",
  "assets/RobniIzvjestaji-BdhgttK5.js",
  "assets/RobnoVeze-DxEeL0_C.js",
  "assets/Rute-s74Ji63Q.js",
  "assets/SerijeArtikla-CkhqZyn8.js",
  "assets/ServisPodesavanja-znQufgXr.js",
  "assets/Teren-BJI9QIYf.js",
  "assets/TragIzmjena-Bug9u4fj.js",
  "assets/Ugovori-DMSeD1sE.js",
  "assets/UlazRobe-MfV-AhRV.js",
  "assets/UvozNabavka-a2M7csre.js",
  "assets/UvozNaloga-Bpifbx62.js",
  "assets/Vaga-BZ1ZR9vj.js",
  "assets/ZaPregled-Bxk99ela.js",
  "assets/ZastitaPodataka-DVRBE_1B.js",
  "assets/ZatvaranjeKoraci-Zp60AcA5.js",
  "assets/ZatvaranjePerioda-DDMjN2pq.js",
  "assets/Zspnft-BAfSJpfz.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-CgYGf8dc.js",
  "assets/agencijaIzvoz-Cxkn-WTv.js",
  "assets/agencijausluge-C7Emtrv-.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-BGrXVHO5.js",
  "assets/brzoknjizenje-BCk3h-X5.js",
  "assets/cijene-B8B4lbsi.js",
  "assets/cijeneartikla-DpNxztbl.js",
  "assets/cjenovnikdopune-CtdEuG4v.js",
  "assets/cjenovnikslike-BWxGu8ok.js",
  "assets/devizno-DWC7g89R.js",
  "assets/dobavljackrug-CP8bCkSN.js",
  "assets/dobavljacpaket-P7gzXIHs.js",
  "assets/dobavljacprijem-L2846-Ef.js",
  "assets/dobavljacteren-F7rYXyPY.js",
  "assets/en-emiPQjYo.js",
  "assets/firmauzor-DkfkIBMR.js",
  "assets/gkmasovno-Dd0RuOYI.js",
  "assets/gkneproknjizeno-C5sIHk6B.js",
  "assets/googleDrive-Bl76G9kk.js",
  "assets/index-CL-Jj0YQ.js",
  "assets/index-CMCiw_Wf.js",
  "assets/index-CXlUfq_k.css",
  "assets/index-CYbnn7A7.js",
  "assets/index-DK3P86cN.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-Db6WCblJ.js",
  "assets/index-ggsP5-uy.js",
  "assets/index-hUEV_AG9.js",
  "assets/izgradnja-C1hgBBdH.js",
  "assets/izlaz-docx-DEIPRjhE.js",
  "assets/izlaz-html-2-xUofZZ.js",
  "assets/izlaz-odt-3mWv2tvf.js",
  "assets/izlaz-rtf-mALAeToq.js",
  "assets/izlaz-xls-CUJuB6O8.js",
  "assets/izlaz-xlsx-Bl3Cu4u_.js",
  "assets/izlaz-xml-C8YYeD9a.js",
  "assets/izvozposebnih-CCyGOxCE.js",
  "assets/jediniceuvoz-DxN5KTwa.js",
  "assets/jezik-gALe09K5.js",
  "assets/jszip.min-BYlOZ4_G.js",
  "assets/kasirikasa-Doyfkb80.js",
  "assets/kljucevi-Cs9xUBb5.js",
  "assets/knjpregled-Di3G_TJc.js",
  "assets/komision-gie8ogAr.js",
  "assets/kompenzacije-De1fyYg5.js",
  "assets/konsolidacija-DA8Uka5W.js",
  "assets/kontniplanverzije-Dtc6-JFP.js",
  "assets/korisnickipregledi-CIOB48cq.js",
  "assets/kupcivpexcel-BZNTzeCY.js",
  "assets/menadzeranaliza-CS634qps.js",
  "assets/menadzerljudi-DozLHQvV.js",
  "assets/menadzernabavka-DJB_dMfB.js",
  "assets/menadzertok-DzsNAwjD.js",
  "assets/menadzervp-BXMtPl9Q.js",
  "assets/mjestatroskaizvj-BWrtg926.js",
  "assets/mjestauvoz-CQCLDACy.js",
  "assets/mobilijar-ekrani-ByE6-prg.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mrezalista-Bs34tzF1.js",
  "assets/mtdokumenti-BipmiBLX.js",
  "assets/najam-DA5Os6cl.js",
  "assets/naljepnice-C92ZIrtH.js",
  "assets/naloziMenadzera-D5n54Ffu.js",
  "assets/naloziplacanja-DhymK55E.js",
  "assets/nekretnine-DURvY8dS.js",
  "assets/nlbizvod-C5kgbn2l.js",
  "assets/obrascidodatni-DaSNMSuN.js",
  "assets/obrascivaluta-DtXFrMsL.js",
  "assets/os2714-DdJsk6hZ.js",
  "assets/paketknj-CqK-P5De.js",
  "assets/partnerizvoz-xRqKMHwg.js",
  "assets/partneruvoz-CigcqSBV.js",
  "assets/pdf-radnik-5Iub7XIG.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-BVPECRXC.js",
  "assets/pdfmaterijalno-qgbqCiNj.js",
  "assets/pdfnekretnine-CyIXBbZ0.js",
  "assets/pdfservis-DOmiiCQK.js",
  "assets/pdfzspnft-CvF4BF1u.js",
  "assets/planposjeta-C64ZGoMq.js",
  "assets/planprodaje-CpIotbmi.js",
  "assets/pokazatelji-DBAWA7Zk.js",
  "assets/pristigli-C3a9mPYK.js",
  "assets/rabatiuvoz--M403oGf.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/rezerve-BBOwx8UJ.js",
  "assets/robno2714-DQBKV-lo.js",
  "assets/ru-DNoM5vS_.js",
  "assets/salterizvod-D5bBFA9q.js",
  "assets/semerobnih-sSBLxR17.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-d7wJgBLt.js",
  "assets/svojecijene-DjjpFEWo.js",
  "assets/tr-Vc8KOLtp.js",
  "assets/uvoznaloga-BnpTXIgf.js",
  "assets/uvozps-iN9inqtY.js",
  "assets/valutaizvjestaji-k2Kfh-wk.js",
  "assets/valuteoblici-DFXMuixv.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/web-v5QYwZm6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-DzqHZWj9.js",
  "assets/ziptok-BLPXS0bw.js",
  "assets/zspnft-BsXOKDgz.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-DK3P86cN.js","assets/index-CXlUfq_k.css"]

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
