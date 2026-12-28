// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.56"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-CfzKjfuQ.js",
  "assets/CjenovniciVP-LrmDaoW2.js",
  "assets/Devizno-L32vYhaE.js",
  "assets/Dobavljac-Cioe4_vV.js",
  "assets/EuPromet-CqfYRAyL.js",
  "assets/GkKontrole-C3V2eEd1.js",
  "assets/GkMasovno-DUfBad8U.js",
  "assets/GkPartneri-C0SiEdMU.js",
  "assets/IzgledIspisa-BCSSlrQC.js",
  "assets/Izgradnja-Bz-aliaw.js",
  "assets/IzvozPosebnihEvidencija-DQQq_r09.js",
  "assets/KasaRacuni-CPPkNg3Z.js",
  "assets/KaseNalozi-v3OxulEZ.js",
  "assets/Komision-SXdjDxjz.js",
  "assets/Kompenzacije-DpIeXb0f.js",
  "assets/KontniPlanovi-BFSGOcR0.js",
  "assets/Korisnici-CDIgSSdc.js",
  "assets/KreditiLizing-DdFFXpfP.js",
  "assets/KupciVP-CKTb06BL.js",
  "assets/LjudiMenadzer-DEt2LWRN.js",
  "assets/Materijal-DA4c6vEL.js",
  "assets/Maticni-Bvfby2BZ.js",
  "assets/MenadzerRoba-YOo-YNmu.js",
  "assets/MjestaTroska-DEc4C9mc.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-BEuyIxD3.js",
  "assets/NabavkaDobavljaci-B6OEEaeJ.js",
  "assets/Najam-C6GXZhaA.js",
  "assets/NalogGlavnom-BTAjhErg.js",
  "assets/NaloziMenadzera-CuIp4Kot.js",
  "assets/NaloziPlacanja-BKIY8G0q.js",
  "assets/NarudzbeKupaca-BA0DeEao.js",
  "assets/Nekretnine-CCU_szSY.js",
  "assets/Normativi-BOwDVcww.js",
  "assets/OsDodaci-DgQyNeXR.js",
  "assets/PaketKnjigovodje-T-_SSS2k.js",
  "assets/Pokazatelji-CFrB0v8U.js",
  "assets/PorezOdbitakForma-B4zRvPPB.js",
  "assets/PorezOdbitakPregled-DqPmULJt.js",
  "assets/Povrati-IPMlgCeC.js",
  "assets/PreglediPoslovanja-DncEw7BM.js",
  "assets/Prigovori-DqPcS5uQ.js",
  "assets/PrilagodiMeni-DZ9uo5KG.js",
  "assets/Pristigli-CdKY9WAc.js",
  "assets/Proizvodnja-DXKWonYL.js",
  "assets/Projekti-BMgeb4H_.js",
  "assets/PutniNalozi-BI0QGRje.js",
  "assets/RadniNalozi-CmjNYJoA.js",
  "assets/RazmjenaFirmi-DR3Fn8e3.js",
  "assets/RedoviTroska-DxudxlDt.js",
  "assets/RobniIzvjestaji-Bb3BOR7_.js",
  "assets/RobnoVeze-DIklT826.js",
  "assets/SerijeArtikla-B6oaYthL.js",
  "assets/ServisPodesavanja-2vq6eSGV.js",
  "assets/Teren-CgG-z2Gk.js",
  "assets/TragIzmjena-DqLlREwX.js",
  "assets/Ugovori-BRJO5PHX.js",
  "assets/UlazRobe-Dtoz-XCe.js",
  "assets/UvozNabavka-BWxsZgL4.js",
  "assets/UvozNaloga-Dh10hEm3.js",
  "assets/Vaga-D3oRMAiz.js",
  "assets/ZaPregled-WUbEHuAv.js",
  "assets/ZastitaPodataka-jz-l_vHB.js",
  "assets/ZatvaranjeKoraci-lI9y86Ms.js",
  "assets/ZatvaranjePerioda-BOVzqnCd.js",
  "assets/Zspnft-Cq3l0WWY.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-Drh3F2wu.js",
  "assets/agencijaIzvoz-B1fiRuvq.js",
  "assets/agencijausluge-CuccEFpx.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-CzcyyAMm.js",
  "assets/brzoknjizenje-CoCCRS1p.js",
  "assets/cijene-jJ9agZrR.js",
  "assets/devizno-BkUCEi6M.js",
  "assets/dobavljackrug-0vs-ZtAc.js",
  "assets/dobavljacpaket-Dnqve76j.js",
  "assets/dobavljacprijem-C3FMXR9O.js",
  "assets/dobavljacteren-CpR_QZhP.js",
  "assets/en-CdyBfsFj.js",
  "assets/firmauzor-4tbRfciZ.js",
  "assets/gkmasovno-jFCXwEw6.js",
  "assets/googleDrive-B94tFp2j.js",
  "assets/index-BVmq2ASs.js",
  "assets/index-BZyXULBp.js",
  "assets/index-CHnQ75ni.js",
  "assets/index-CcZPXtxn.js",
  "assets/index-CytdfCSG.js",
  "assets/index-DL1g9OpZ.css",
  "assets/index-DNzFMgCo.js",
  "assets/index-ZiPrxdef.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-CvGqTAs1.js",
  "assets/izvozposebnih-xpJCyxdk.js",
  "assets/jezik-BgtFrxMl.js",
  "assets/kasirikasa-Dbo5KWd6.js",
  "assets/kljucevi-q5J91sTC.js",
  "assets/knjpregled-DBupEVvv.js",
  "assets/komision-CA1Po69t.js",
  "assets/kompenzacije-CHgYxNwD.js",
  "assets/konsolidacija-DWYH8eXf.js",
  "assets/kontniplanverzije-CptlgxVg.js",
  "assets/korisnickipregledi-CwwwXEWS.js",
  "assets/kupcivpexcel-C_6o9C1o.js",
  "assets/menadzeranaliza-CK1IEeg_.js",
  "assets/menadzerljudi-BQYG8Hdn.js",
  "assets/menadzernabavka-KuNREI6P.js",
  "assets/menadzertok-DtotQFyj.js",
  "assets/menadzervp-B5qjHzUc.js",
  "assets/mjestatroskaizvj-sbxgMTar.js",
  "assets/mobilijar-ekrani-X-iOr8lw.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-BTIvqHu7.js",
  "assets/nabavka2714-CZRNN_TE.js",
  "assets/najam-ChfEYzXA.js",
  "assets/naljepnice-B1R2oSry.js",
  "assets/naloziMenadzera-DNG_SpEW.js",
  "assets/naloziplacanja-C6RgQStg.js",
  "assets/nekretnine-CQpZMtNA.js",
  "assets/nlbizvod-D2KMD02O.js",
  "assets/normativi-6TeiiWHN.js",
  "assets/obavezaracuna-BmmZxNzU.js",
  "assets/os2714-DD1u0HmW.js",
  "assets/paketknj-HuL9ElmZ.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-qPvhVVZ7.js",
  "assets/pdfmaterijalno-DCFNUGXA.js",
  "assets/pdfnekretnine-cbbpNL_6.js",
  "assets/pdfservis-D8rSE3WI.js",
  "assets/pdfzspnft-D3f5Hq4v.js",
  "assets/pokazatelji-Ch4pmaz0.js",
  "assets/povrati-j29NHy5D.js",
  "assets/prekidaci-CKg_8ouW.js",
  "assets/pristigli-CJU6xibm.js",
  "assets/proizvodnja-DCVC9Bip.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-5GMXmHrs.js",
  "assets/rezerve-CVjryAhz.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-CDKx04mT.js",
  "assets/robniizvj-BX5EeZri.js",
  "assets/robno2714-D8cGAprL.js",
  "assets/ru-DhzhWtbV.js",
  "assets/salterizvod-5qAh8X8s.js",
  "assets/servisnalozi-Df7WHQ4g.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-DUFX0hkW.js",
  "assets/tr-BrCRXH_S.js",
  "assets/ulazrobe-TcQIWlcT.js",
  "assets/uvoznakalk-jfFHQfoL.js",
  "assets/uvoznaloga-C_4CEU5t.js",
  "assets/uvozps-DdSkWBXH.js",
  "assets/vaga-DnlCsyfb.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-CbBY3aBa.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-BVk_nGk5.js",
  "assets/zspnft-BelqoN8f.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-ZiPrxdef.js","assets/index-DL1g9OpZ.css"]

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
