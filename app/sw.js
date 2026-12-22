// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.40"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-BeSDyIaU.js",
  "assets/CjenovniciVP-DWurN-z2.js",
  "assets/Devizno-DC6hvI4v.js",
  "assets/Dobavljac-DWPNeJv2.js",
  "assets/EuPromet-pG2SO0tk.js",
  "assets/GkKontrole-Be3t5Guk.js",
  "assets/GkMasovno-CMaEj62W.js",
  "assets/GkPartneri-CfhniLh-.js",
  "assets/IzgledIspisa-BiZEezGi.js",
  "assets/Izgradnja-BPTycCvv.js",
  "assets/IzvozPosebnihEvidencija-gwO3WUbv.js",
  "assets/KasaRacuni-h_QnuiEg.js",
  "assets/KaseNalozi-7IuPMxV8.js",
  "assets/Komision-DpCYV1ma.js",
  "assets/Kompenzacije-PX8GCrFN.js",
  "assets/KontniPlanovi-DKoFm5Ck.js",
  "assets/Korisnici-BXprunPu.js",
  "assets/KreditiLizing-DCQEnieC.js",
  "assets/KupciVP-BinaZCSB.js",
  "assets/LjudiMenadzer-CDk-rJlN.js",
  "assets/Materijal-Dxpmn_uS.js",
  "assets/Maticni-CWGUq6HX.js",
  "assets/MenadzerRoba-DXrrrHeG.js",
  "assets/MjestaTroska-BbyTd2DX.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-CdR6Vjon.js",
  "assets/NabavkaDobavljaci-Db5Rj7el.js",
  "assets/Najam-74p9_hO2.js",
  "assets/NalogGlavnom-UH6eujCg.js",
  "assets/NaloziMenadzera-CqAhbNY_.js",
  "assets/NaloziPlacanja-DpCVKBqS.js",
  "assets/NarudzbeKupaca-DKwLeGPD.js",
  "assets/Nekretnine-BSt4pwpI.js",
  "assets/Normativi-BJJGf71N.js",
  "assets/OsDodaci-D29A3MNz.js",
  "assets/PaketKnjigovodje-D1MKD-N7.js",
  "assets/Pokazatelji-CC6Zk96S.js",
  "assets/PorezOdbitakForma-oKcRTW0E.js",
  "assets/PorezOdbitakPregled-Cy9SvJPk.js",
  "assets/Povrati-B2Su4L1e.js",
  "assets/PreglediPoslovanja-DjY5XBX5.js",
  "assets/Prigovori-9XLd7obe.js",
  "assets/PrilagodiMeni-DgIO0tvD.js",
  "assets/Pristigli-D7Uh_URE.js",
  "assets/Proizvodnja-DH5zAto8.js",
  "assets/Projekti-BnYAh2Ot.js",
  "assets/PutniNalozi-D2LmD4GV.js",
  "assets/RadniNalozi-DsxsUuqW.js",
  "assets/RazmjenaFirmi-YURSP58x.js",
  "assets/RedoviTroska-C1u6LEt4.js",
  "assets/RobniIzvjestaji-Dqr4er24.js",
  "assets/RobnoVeze-B1HZwG_w.js",
  "assets/SerijeArtikla-BbUbc84K.js",
  "assets/ServisPodesavanja-4OZidij0.js",
  "assets/Teren-CL3vV4gL.js",
  "assets/TragIzmjena-D7hQHV1a.js",
  "assets/Ugovori-BkdeJZ0J.js",
  "assets/UlazRobe-oZpm7GbW.js",
  "assets/UvozNabavka-CkA_xtsP.js",
  "assets/UvozNaloga-C9AlWSjs.js",
  "assets/Vaga-EROuFiKL.js",
  "assets/ZaPregled-BSsYubtu.js",
  "assets/ZastitaPodataka-Q60aqDSy.js",
  "assets/ZatvaranjeKoraci-BWK-mp9N.js",
  "assets/ZatvaranjePerioda-BmS9WW8x.js",
  "assets/Zspnft-67inIj2K.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-DKLW48o-.js",
  "assets/agencijaIzvoz-DEtgoBUc.js",
  "assets/agencijausluge-BIs7uDP_.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-BndcEj0e.js",
  "assets/brzoknjizenje-BkNHl9XM.js",
  "assets/cijene-BA6JvUGE.js",
  "assets/devizno-CnqT8WtU.js",
  "assets/dobavljackrug-CK11csVB.js",
  "assets/dobavljacpaket-DffhCNbl.js",
  "assets/dobavljacprijem-lZOxWdo0.js",
  "assets/dobavljacteren-CTKbrt6f.js",
  "assets/en-DZaWKAga.js",
  "assets/firmauzor-BaYNLpds.js",
  "assets/gkmasovno-DbwdiDEv.js",
  "assets/googleDrive-BqIsaiwT.js",
  "assets/index-BWEoC1He.css",
  "assets/index-C6YlmAwy.js",
  "assets/index-CEBoWS7-.js",
  "assets/index-CTY7QbZ9.js",
  "assets/index-Cydi6MOH.js",
  "assets/index-D1afgLGO.js",
  "assets/index-D1i7xEtB.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-Bxom3e0S.js",
  "assets/izvozposebnih-89yhbNF5.js",
  "assets/jezik-BpRIWikw.js",
  "assets/kasirikasa-D-2eEa5n.js",
  "assets/kljucevi-BasZLCpw.js",
  "assets/knjpregled-CLBx4gZp.js",
  "assets/komision-B_c-KGi-.js",
  "assets/kompenzacije-Div139Cw.js",
  "assets/konsolidacija-D4XYvqkK.js",
  "assets/kontniplanverzije-DKw1ckcE.js",
  "assets/korisnickipregledi-gh6AoG25.js",
  "assets/kupcivpexcel-BKmBpa6f.js",
  "assets/menadzeranaliza-DazJzqLM.js",
  "assets/menadzerljudi-CKCI7i-0.js",
  "assets/menadzernabavka-DzQ3AYjX.js",
  "assets/menadzertok-dCrPj1k7.js",
  "assets/menadzervp-WmOtD_wO.js",
  "assets/mjestatroskaizvj-Cf3DpkrQ.js",
  "assets/mobilijar-ekrani-C70KOag1.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-DS75EXsR.js",
  "assets/nabavka2714-pxhPP-wt.js",
  "assets/najam-PWLtPY7q.js",
  "assets/naljepnice-CSARZOdH.js",
  "assets/naloziMenadzera-Dt6WP_H8.js",
  "assets/naloziplacanja-CID6i_-K.js",
  "assets/nekretnine-DDmvnok8.js",
  "assets/nlbizvod-djUGySDi.js",
  "assets/normativi-loooi9HL.js",
  "assets/obavezaracuna-DLcxqx9B.js",
  "assets/os2714-DXBPn7nc.js",
  "assets/paketknj-Css8UWlR.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-D07C_517.js",
  "assets/pdfmaterijalno-DIp8YEBr.js",
  "assets/pdfnekretnine-C2X2Jd8R.js",
  "assets/pdfservis-D_qWvhcU.js",
  "assets/pdfzspnft-BH3YBX3j.js",
  "assets/pokazatelji-CJcLYSmE.js",
  "assets/povrati-CaN9D2Vq.js",
  "assets/pristigli-CdORPgbk.js",
  "assets/proizvodnja-CZOO5das.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-BlQ79hCp.js",
  "assets/rezerve-I2HghP6e.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-D6c3Qqs7.js",
  "assets/robniizvj-CNZgCEtx.js",
  "assets/robno2714-D-mbJa8-.js",
  "assets/ru-DyI2gp1m.js",
  "assets/salterizvod-CE7BGHIj.js",
  "assets/servisnalozi-BVtPIwDa.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-rcCOyjyJ.js",
  "assets/tr-Ds8ChvFX.js",
  "assets/ulazrobe-BH1kpcgw.js",
  "assets/uvoznakalk-B7ERlK_e.js",
  "assets/uvoznaloga-BE-frb51.js",
  "assets/uvozps-DZ2IBzpy.js",
  "assets/vaga-C2iDr2uM.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-CAtlA8eC.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-j2WSY90E.js",
  "assets/zspnft-CCsQ_2JC.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-D1i7xEtB.js","assets/index-BWEoC1He.css"]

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
