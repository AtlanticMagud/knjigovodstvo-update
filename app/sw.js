// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.48"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-B5tYwOQl.js",
  "assets/CjenovniciVP-cIpIf2k5.js",
  "assets/Devizno-DfzYOWmh.js",
  "assets/Dobavljac-CPZc1EH9.js",
  "assets/EuPromet-vEeW8CEt.js",
  "assets/GkKontrole-BY42Euu6.js",
  "assets/GkMasovno-DHejolae.js",
  "assets/GkPartneri-De_Zj6Sy.js",
  "assets/IzgledIspisa-DacFeLtt.js",
  "assets/Izgradnja-1Y-Dz4rL.js",
  "assets/IzvozPosebnihEvidencija-DhKTUr9h.js",
  "assets/KasaRacuni-DFjoqIg4.js",
  "assets/KaseNalozi-CxzqXslw.js",
  "assets/Komision-S75MoJMv.js",
  "assets/Kompenzacije-C9zeDS1G.js",
  "assets/KontniPlanovi-DcIvBbNe.js",
  "assets/Korisnici-BHwXrwry.js",
  "assets/KreditiLizing-DQ596gv2.js",
  "assets/KupciVP-D5MVeVG9.js",
  "assets/LjudiMenadzer-D25-Y8uH.js",
  "assets/Materijal-CEjIJYkT.js",
  "assets/Maticni-BjTBBxfe.js",
  "assets/MenadzerRoba-BcklPL34.js",
  "assets/MjestaTroska-09RvXVFq.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-DJr4Irsn.js",
  "assets/NabavkaDobavljaci-DqI5S6JF.js",
  "assets/Najam-DnsMx-GK.js",
  "assets/NalogGlavnom-DHsJb9nJ.js",
  "assets/NaloziMenadzera-Cmlsfjh4.js",
  "assets/NaloziPlacanja-DvbVtwsW.js",
  "assets/NarudzbeKupaca-CJ2XJa0M.js",
  "assets/Nekretnine-DgMJdkcL.js",
  "assets/Normativi-ChYaEtV9.js",
  "assets/OsDodaci-DGLYk91-.js",
  "assets/PaketKnjigovodje-CgWvzCJ2.js",
  "assets/Pokazatelji-CUh6iE7v.js",
  "assets/PorezOdbitakForma-DA2vI-7c.js",
  "assets/PorezOdbitakPregled-aB9JPNmf.js",
  "assets/Povrati-DQgEmthQ.js",
  "assets/PreglediPoslovanja-xuxL3k6r.js",
  "assets/Prigovori-BZvhdwvh.js",
  "assets/PrilagodiMeni-Q0dmTk2d.js",
  "assets/Pristigli-DTj37Ret.js",
  "assets/Proizvodnja-CWoZNgQk.js",
  "assets/Projekti-jcJYWQl9.js",
  "assets/PutniNalozi-BLXWLKSO.js",
  "assets/RadniNalozi-CUWESHNA.js",
  "assets/RazmjenaFirmi-CNdfZJgg.js",
  "assets/RedoviTroska-DLpEMa4K.js",
  "assets/RobniIzvjestaji-D06wSUQh.js",
  "assets/RobnoVeze-DbiFz2xE.js",
  "assets/SerijeArtikla-B-Z11o8S.js",
  "assets/ServisPodesavanja-D0P3wD36.js",
  "assets/Teren-CkuUAjrh.js",
  "assets/TragIzmjena-B2mIAJFI.js",
  "assets/Ugovori-Dwx5fjbJ.js",
  "assets/UlazRobe-DJlQChrU.js",
  "assets/UvozNabavka-C2bHmfSI.js",
  "assets/UvozNaloga-D34M-vld.js",
  "assets/Vaga-BnGrbngA.js",
  "assets/ZaPregled-IKgKujZE.js",
  "assets/ZastitaPodataka-DG3Jllva.js",
  "assets/ZatvaranjeKoraci-C2BSHOGz.js",
  "assets/ZatvaranjePerioda-D83ppoAd.js",
  "assets/Zspnft-mi1cwl_N.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-BF0H06cT.js",
  "assets/agencijaIzvoz-BZsMBmLP.js",
  "assets/agencijausluge-P3zUzKPF.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-e0Sb1vTQ.js",
  "assets/brzoknjizenje-WTst5qGP.js",
  "assets/cijene-BGlhqBSN.js",
  "assets/devizno-n0SluTVQ.js",
  "assets/dobavljackrug-Df2o6DRB.js",
  "assets/dobavljacpaket-Bmt49aUl.js",
  "assets/dobavljacprijem-C_198QlB.js",
  "assets/dobavljacteren-k1_9VdYi.js",
  "assets/en-DyJY7a_-.js",
  "assets/firmauzor-BG5d4ei5.js",
  "assets/gkmasovno-7I_B15Aa.js",
  "assets/googleDrive-B85265Kb.js",
  "assets/index-BP6zuyYm.js",
  "assets/index-Bt2_KS5n.js",
  "assets/index-C0tpQfIO.js",
  "assets/index-CUIperMk.js",
  "assets/index-DL1g9OpZ.css",
  "assets/index-DNzFMgCo.js",
  "assets/index-DXtevdCX.js",
  "assets/index-_No6crgn.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-klcTfNWE.js",
  "assets/izvozposebnih-IpaQKVD9.js",
  "assets/jezik-6kJDziHF.js",
  "assets/kasirikasa-DwpNz5tQ.js",
  "assets/kljucevi-DhZ2-Vp8.js",
  "assets/knjpregled-BOsJH9gg.js",
  "assets/komision-Dwu5bHGC.js",
  "assets/kompenzacije-DdRom8Oj.js",
  "assets/konsolidacija-BrypS9vq.js",
  "assets/kontniplanverzije-CI1B_SB_.js",
  "assets/korisnickipregledi-BZiALElq.js",
  "assets/kupcivpexcel-CVygy8B9.js",
  "assets/menadzeranaliza-BvphW-Kq.js",
  "assets/menadzerljudi-D0-8vwBU.js",
  "assets/menadzernabavka-DYtzf_bM.js",
  "assets/menadzertok-DzlmhHn6.js",
  "assets/menadzervp-C-45HrND.js",
  "assets/mjestatroskaizvj-auYf82AI.js",
  "assets/mobilijar-ekrani-tTaNWtP2.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-Dn1vvMq3.js",
  "assets/nabavka2714-DwVp8WFx.js",
  "assets/najam-CyHqvOX5.js",
  "assets/naljepnice-D24H_b-t.js",
  "assets/naloziMenadzera-DmFaFKMY.js",
  "assets/naloziplacanja-GH3PEsc3.js",
  "assets/nekretnine-Cm17EwKY.js",
  "assets/nlbizvod-BiwifoIS.js",
  "assets/normativi-jFxqdVlv.js",
  "assets/obavezaracuna-BpWB-Sgq.js",
  "assets/os2714-Bgy5aMT6.js",
  "assets/paketknj-DEOzKcNF.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-D9smo0Qs.js",
  "assets/pdfmaterijalno-DObBlUGH.js",
  "assets/pdfnekretnine-DxKCd7Kz.js",
  "assets/pdfservis-BTIysf72.js",
  "assets/pdfzspnft-B3ITpIAZ.js",
  "assets/pokazatelji-DKLI4FEM.js",
  "assets/povrati-HELCrtFA.js",
  "assets/pristigli-2a8C9jGz.js",
  "assets/proizvodnja-DW8fR3xd.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-tC-kuo9w.js",
  "assets/rezerve-BoO3N7e4.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-B1SoQ_7r.js",
  "assets/robniizvj-B6bBLWnO.js",
  "assets/robno2714-_nolBSS2.js",
  "assets/ru-DXtLZC8A.js",
  "assets/salterizvod-A0Iux2qX.js",
  "assets/servisnalozi-BuZOuH6W.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-DsvMPzzN.js",
  "assets/tr-C5pWpJxy.js",
  "assets/ulazrobe-G6t7G4EE.js",
  "assets/uvoznakalk-CDE-Zmqf.js",
  "assets/uvoznaloga-Clo2cHZm.js",
  "assets/uvozps-DRWKKuep.js",
  "assets/vaga-BRvv_hNi.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-CLHxRicG.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-3vSxu9Jz.js",
  "assets/zspnft-B1h16mDK.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-_No6crgn.js","assets/index-DL1g9OpZ.css"]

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
