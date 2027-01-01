// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.68"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-BB3N1pe6.js",
  "assets/Atributi-fNmOifvM.js",
  "assets/CjenovniciVP-DDr_IdQ5.js",
  "assets/CjenovnikSlike-Bj1OxvOk.js",
  "assets/Devizno-nFukvD27.js",
  "assets/Dobavljac-ChKcZV1N.js",
  "assets/EuPromet-BP2Vrkm3.js",
  "assets/GkKontrole-CpqU04_b.js",
  "assets/GkMasovno-Yt5jAfQ3.js",
  "assets/GkPartneri-8hb9_PP9.js",
  "assets/IzgledIspisa-C0jnHXG-.js",
  "assets/Izgradnja-dY2ZNu7m.js",
  "assets/IzvozPosebnihEvidencija-YuS2TkV2.js",
  "assets/KasaRacuni-BPRWHiTI.js",
  "assets/KaseNalozi-B3xolFvJ.js",
  "assets/Komision-C5xK3YHX.js",
  "assets/Kompenzacije-DmSqu38X.js",
  "assets/KontniPlanovi-86cjs5NR.js",
  "assets/Korisnici-ciy-a8-6.js",
  "assets/KreditiLizing-DGwnFjIm.js",
  "assets/KupciVP-4JW8lcHD.js",
  "assets/LjudiMenadzer-XCEo6f2Q.js",
  "assets/Materijal-BeZ5wRM4.js",
  "assets/Maticni-C85h8LGq.js",
  "assets/MenadzerRoba-CKE4gw_L.js",
  "assets/MjestaIsporuke-Dr6UyIDo.js",
  "assets/MjestaTroska-9y55dE30.js",
  "assets/MjestoForma-B4UtFD7P.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-BXP879kz.js",
  "assets/NabavkaDobavljaci-DAR8NAO3.js",
  "assets/Najam-Br-UZFXu.js",
  "assets/NalogGlavnom-CZxT_tk5.js",
  "assets/NaloziMenadzera-DAmEXzt5.js",
  "assets/NaloziPlacanja-wlJnV2qf.js",
  "assets/NarudzbeKupaca-Bo_Iz1jo.js",
  "assets/Nekretnine-iluO4Nof.js",
  "assets/Neproknjizeni-BZpeph9b.js",
  "assets/Normativi-CcUZgzzQ.js",
  "assets/OpstiSifarnici-DB4Wy2e0.js",
  "assets/OsDodaci-CWB4KDG1.js",
  "assets/PaketKnjigovodje-DkzRD_kM.js",
  "assets/PlanProdaje-B_wQEcp7.js",
  "assets/Pokazatelji-BHtrTILP.js",
  "assets/PonudaIzSifarnika-DO76n6aM.js",
  "assets/PorezOdbitakForma-9x3WMPRX.js",
  "assets/PorezOdbitakPregled-DE_Ppa7L.js",
  "assets/Povrati-Hbe2Aj1l.js",
  "assets/PreglediPoslovanja-DDHipj_9.js",
  "assets/Prigovori-Y30lsk5D.js",
  "assets/PrilagodiMeni-AJhoQVxc.js",
  "assets/Pristigli-B4_tKkwT.js",
  "assets/Proizvodnja-Bs4Ry5iG.js",
  "assets/ProjMarze-DU7LNfwD.js",
  "assets/Projekti-B1BEuvK5.js",
  "assets/ProzorArtikla-CoGVUa8z.js",
  "assets/PutniNalozi-z4ujAR8U.js",
  "assets/Putnici-DUQeEZji.js",
  "assets/RadniNalozi-B97TC0jS.js",
  "assets/RazmjenaFirmi-BnS_i3Lf.js",
  "assets/RedoviTroska-BhTkS6Ea.js",
  "assets/RobneSeme-_Y8ju7QL.js",
  "assets/RobniIzvjestaji-BzvoDxVa.js",
  "assets/RobnoVeze-CRYWPNSr.js",
  "assets/Rute-CPNP8JUk.js",
  "assets/SerijeArtikla-Tx9A60gV.js",
  "assets/ServisPodesavanja-Ko2vR251.js",
  "assets/Teren-Dtt1tKkY.js",
  "assets/TragIzmjena-DN5Aoecc.js",
  "assets/Ugovori-BPcVvkpG.js",
  "assets/UlazRobe-Uj5wUi4I.js",
  "assets/UvozNabavka-BWL9rERE.js",
  "assets/UvozNaloga-BMcnKzQs.js",
  "assets/Vaga-CFWU4vsk.js",
  "assets/ZaPregled-Bb4HXtN2.js",
  "assets/ZastitaPodataka-Bh7-s0Hu.js",
  "assets/ZatvaranjeKoraci-Bz9CUr01.js",
  "assets/ZatvaranjePerioda-LVNxu1D5.js",
  "assets/Zspnft-yVVbZmTQ.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-BHrzmkd_.js",
  "assets/agencijaIzvoz-DrknhBEn.js",
  "assets/agencijausluge-BJNo0Cnc.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-C8lGwmBe.js",
  "assets/brzoknjizenje-BrtwaQSy.js",
  "assets/cijene-BECo0stg.js",
  "assets/cijeneartikla-CSESgzIY.js",
  "assets/cjenovnikdopune-BYLUp_0j.js",
  "assets/cjenovnikslike-qOij5R3z.js",
  "assets/devizno-ZozVdDuG.js",
  "assets/dobavljackrug-DX5iO-55.js",
  "assets/dobavljacpaket-BYyEL55_.js",
  "assets/dobavljacprijem-Cn6i6c6N.js",
  "assets/dobavljacteren-CLhUHFLT.js",
  "assets/en-CAldzXjD.js",
  "assets/firmauzor-CBHfYnXH.js",
  "assets/gkmasovno-DO5agV36.js",
  "assets/gkneproknjizeno-BxdvOk_5.js",
  "assets/googleDrive-CDtYI_3W.js",
  "assets/index-BuDWicrZ.js",
  "assets/index-C2tolCeo.js",
  "assets/index-CXlUfq_k.css",
  "assets/index-CiC-cAXw.js",
  "assets/index-CjzIPF1F.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-DuEjS1yq.js",
  "assets/index-HzZh5bLh.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-BFp13Mso.js",
  "assets/izlaz-docx-DZ8gmjd9.js",
  "assets/izlaz-html-Bi8tNaMC.js",
  "assets/izlaz-odt-BYvRQSXt.js",
  "assets/izlaz-rtf-Byum4OPk.js",
  "assets/izlaz-xls-nl9fjOKQ.js",
  "assets/izlaz-xlsx-CHIdrEIt.js",
  "assets/izlaz-xml-D7pdYZEW.js",
  "assets/izvozposebnih-C3D9WGDW.js",
  "assets/jediniceuvoz-CA18jDXK.js",
  "assets/jezik-WnpAdbKZ.js",
  "assets/jszip.min-Czx11_7G.js",
  "assets/kasirikasa-Dss8zSF9.js",
  "assets/kljucevi-BuHFcvwG.js",
  "assets/knjpregled-1Lr3u4_c.js",
  "assets/komision-BOZdEU7F.js",
  "assets/kompenzacije-BoiiHSM7.js",
  "assets/konsolidacija-C6tqAqMH.js",
  "assets/kontniplanverzije-DJTpLi7b.js",
  "assets/korisnickipregledi-BVBA4B6U.js",
  "assets/kupcivpexcel-ZhlvD58C.js",
  "assets/menadzeranaliza-D6oQlqUO.js",
  "assets/menadzerljudi-C0AHC8gT.js",
  "assets/menadzernabavka-BxHLe8jD.js",
  "assets/menadzertok-Ob7XWkcZ.js",
  "assets/menadzervp-D84d3doY.js",
  "assets/mjestatroskaizvj-D_yfBljn.js",
  "assets/mjestauvoz-C4DlQiEL.js",
  "assets/mobilijar-ekrani-JeDiKqAX.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mrezalista-tpsVhF9g.js",
  "assets/mtdokumenti-DsQXC0SB.js",
  "assets/najam-Crw-_trC.js",
  "assets/naljepnice-C4MqT5iG.js",
  "assets/naloziMenadzera-CKRT8kTA.js",
  "assets/naloziplacanja-BBoq7C7I.js",
  "assets/nekretnine-BUu4DeBP.js",
  "assets/nlbizvod-NcR7l_2s.js",
  "assets/obrascidodatni-C96y2_Yt.js",
  "assets/obrascivaluta-qgAmcWEe.js",
  "assets/os2714-B6lYbquK.js",
  "assets/paketknj-CLYGLv-Y.js",
  "assets/partnerizvoz-Dlnh6UnT.js",
  "assets/partneruvoz-ZTu4kOru.js",
  "assets/pdf-radnik-5Iub7XIG.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-B9NdLAMr.js",
  "assets/pdfmaterijalno-CadOpDcq.js",
  "assets/pdfnekretnine-B9sLxo_r.js",
  "assets/pdfservis-BA-XcSqL.js",
  "assets/pdfzspnft-BjTpVGsh.js",
  "assets/planposjeta-DrpkCbFD.js",
  "assets/planprodaje-B2ujl8De.js",
  "assets/pokazatelji-Blk_T_XZ.js",
  "assets/pristigli-DGgBtBFS.js",
  "assets/rabatiuvoz-CRvAIml7.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/rezerve-dW4ErMez.js",
  "assets/robno2714-BSz_Dohl.js",
  "assets/ru-C33886lO.js",
  "assets/salterizvod-DYdMD4uC.js",
  "assets/semerobnih-D0rvtsrL.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-tGGuxbBB.js",
  "assets/tr-BEzHs7Hl.js",
  "assets/uvoznaloga-Ldef2P2b.js",
  "assets/uvozps-Bmy_x1NV.js",
  "assets/valutaizvjestaji-Bu7q3e7O.js",
  "assets/valuteoblici-BMO1lPE5.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BL6zzJ9g.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-CSj5xW7o.js",
  "assets/ziptok-BLPXS0bw.js",
  "assets/zspnft-Cx5ay6xb.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-HzZh5bLh.js","assets/index-CXlUfq_k.css"]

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
