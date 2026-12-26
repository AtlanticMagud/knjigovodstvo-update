// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.49"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-DKa1X_U-.js",
  "assets/CjenovniciVP-B86WFTvE.js",
  "assets/Devizno-BELlF3-j.js",
  "assets/Dobavljac-BmssZWND.js",
  "assets/EuPromet-BbPU8ZGB.js",
  "assets/GkKontrole-xAkQoMzo.js",
  "assets/GkMasovno-NqVeOldE.js",
  "assets/GkPartneri-BE17tK2m.js",
  "assets/IzgledIspisa-DnWNQce7.js",
  "assets/Izgradnja-CKEaLlvb.js",
  "assets/IzvozPosebnihEvidencija-Bg7vZep1.js",
  "assets/KasaRacuni-D4erHKKO.js",
  "assets/KaseNalozi-CkB0pop2.js",
  "assets/Komision-kcdv-AFH.js",
  "assets/Kompenzacije-DZIEBkXq.js",
  "assets/KontniPlanovi-DBRVJikv.js",
  "assets/Korisnici-Du--1_Ar.js",
  "assets/KreditiLizing-B0Mcg6nQ.js",
  "assets/KupciVP-BeJ8TwxA.js",
  "assets/LjudiMenadzer-DECvWQUU.js",
  "assets/Materijal-3f5ygKUA.js",
  "assets/Maticni-BjTYf74k.js",
  "assets/MenadzerRoba-C3eMJvcH.js",
  "assets/MjestaTroska-C_rDfqwV.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-CJfBc2vI.js",
  "assets/NabavkaDobavljaci-CfNqxMWc.js",
  "assets/Najam-D0ZECb3B.js",
  "assets/NalogGlavnom-BURpOVh0.js",
  "assets/NaloziMenadzera-1YymU9XZ.js",
  "assets/NaloziPlacanja-IfGczqa0.js",
  "assets/NarudzbeKupaca-BM_IAAnf.js",
  "assets/Nekretnine-CW9MvC4E.js",
  "assets/Normativi-CmNSQ0IE.js",
  "assets/OsDodaci-762I9GTH.js",
  "assets/PaketKnjigovodje-ChXy79Mp.js",
  "assets/Pokazatelji-VwTHnZj4.js",
  "assets/PorezOdbitakForma-WwKw4czo.js",
  "assets/PorezOdbitakPregled-B8TbbfLV.js",
  "assets/Povrati-etiLsvbw.js",
  "assets/PreglediPoslovanja-Bk3PulMe.js",
  "assets/Prigovori-DO5mE8Gf.js",
  "assets/PrilagodiMeni-BlUDocFG.js",
  "assets/Pristigli-C_i4SBHL.js",
  "assets/Proizvodnja-CFlx6J__.js",
  "assets/Projekti-KlO2bhtc.js",
  "assets/PutniNalozi-6ACun_pO.js",
  "assets/RadniNalozi-CINedoCa.js",
  "assets/RazmjenaFirmi-D151vTCj.js",
  "assets/RedoviTroska-BSZlANrr.js",
  "assets/RobniIzvjestaji-DABKNAr3.js",
  "assets/RobnoVeze-CjZRW_P-.js",
  "assets/SerijeArtikla-CWLqlfkS.js",
  "assets/ServisPodesavanja-Kk0WT2z3.js",
  "assets/Teren-19nDPyvi.js",
  "assets/TragIzmjena-75IlTBuo.js",
  "assets/Ugovori-CeX_vdQ-.js",
  "assets/UlazRobe-tX0DPPpu.js",
  "assets/UvozNabavka-C7_Pixzf.js",
  "assets/UvozNaloga-DxdR3PDO.js",
  "assets/Vaga-BK7GLSGh.js",
  "assets/ZaPregled-CIMnW1fi.js",
  "assets/ZastitaPodataka-Bw_T0ZWH.js",
  "assets/ZatvaranjeKoraci-CfTmMjFy.js",
  "assets/ZatvaranjePerioda-Dq1OzRf2.js",
  "assets/Zspnft-COBZJybg.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-DgeHnHIG.js",
  "assets/agencijaIzvoz-Cy-iswBl.js",
  "assets/agencijausluge-BFaiEAIF.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-DGksCrzd.js",
  "assets/brzoknjizenje-D4xC-z8a.js",
  "assets/cijene-d9RR__xc.js",
  "assets/devizno-Com5MoUL.js",
  "assets/dobavljackrug-DQGq5KJl.js",
  "assets/dobavljacpaket-BnQbug_s.js",
  "assets/dobavljacprijem-FROO3jLx.js",
  "assets/dobavljacteren-CFlrgzef.js",
  "assets/en-DyJY7a_-.js",
  "assets/firmauzor-JQBLbBs6.js",
  "assets/gkmasovno-D8vQ0sH5.js",
  "assets/googleDrive-BYMxnEH5.js",
  "assets/index-B9jzrO7N.js",
  "assets/index-BtZ1QvSX.js",
  "assets/index-CkBllpt_.js",
  "assets/index-Clq9ov8k.js",
  "assets/index-CpLWxMhO.js",
  "assets/index-DL1g9OpZ.css",
  "assets/index-DNzFMgCo.js",
  "assets/index-di22-4r_.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-qzuzdi9n.js",
  "assets/izvozposebnih-ByLCVmHu.js",
  "assets/jezik-BPlDjtW8.js",
  "assets/kasirikasa-DftSEcP2.js",
  "assets/kljucevi-DhZ2-Vp8.js",
  "assets/knjpregled-CJZ-zZOq.js",
  "assets/komision-C-hzIyIP.js",
  "assets/kompenzacije-BBf1q6C0.js",
  "assets/konsolidacija-SSLlG-OP.js",
  "assets/kontniplanverzije-oSrdcPtQ.js",
  "assets/korisnickipregledi-iEs0SqVY.js",
  "assets/kupcivpexcel-Cop1J9hG.js",
  "assets/menadzeranaliza-BcvUL7O3.js",
  "assets/menadzerljudi-YxqxcCF5.js",
  "assets/menadzernabavka-Di8nl3_I.js",
  "assets/menadzertok-ezsg_Hks.js",
  "assets/menadzervp-BRZnUjV1.js",
  "assets/mjestatroskaizvj-C2cSSCHr.js",
  "assets/mobilijar-ekrani-Dizo8ngH.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-DLeJjcFE.js",
  "assets/nabavka2714-CREiqwwX.js",
  "assets/najam-CkKdbKKd.js",
  "assets/naljepnice-DgWfoS_4.js",
  "assets/naloziMenadzera-09L8sFC7.js",
  "assets/naloziplacanja-DQL9P36H.js",
  "assets/nekretnine-BHfCUCZL.js",
  "assets/nlbizvod-D5Jkewuw.js",
  "assets/normativi-ClaZuiKO.js",
  "assets/obavezaracuna-BpsrLUUx.js",
  "assets/os2714-BxAf2bFC.js",
  "assets/paketknj-BFSqbgq-.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-Bxa2BCBO.js",
  "assets/pdfmaterijalno-BPi0o9f4.js",
  "assets/pdfnekretnine-DbpMdWFw.js",
  "assets/pdfservis-DV1HRuFR.js",
  "assets/pdfzspnft-Cq_qFyqx.js",
  "assets/pokazatelji-C78NkPHv.js",
  "assets/povrati-DURjd8su.js",
  "assets/pristigli-C-H8uDO-.js",
  "assets/proizvodnja-D3qmQa4e.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-r9sYvQkc.js",
  "assets/rezerve-DuQmt7oF.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-DIflz57f.js",
  "assets/robniizvj-CM-x4vjN.js",
  "assets/robno2714-ho9j2roe.js",
  "assets/ru-DXtLZC8A.js",
  "assets/salterizvod-LG0cJQZ9.js",
  "assets/servisnalozi-QAr4mZvD.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-CFMHybrB.js",
  "assets/tr-C5pWpJxy.js",
  "assets/ulazrobe-CgyAQcsg.js",
  "assets/uvoznakalk-BAegUJXO.js",
  "assets/uvoznaloga-Btt8aRsV.js",
  "assets/uvozps-BTCZRKqE.js",
  "assets/vaga-DBS1ukG7.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-DRnNXkco.js",
  "assets/web-a0fJPh5Q.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-BzDCnu9Q.js",
  "assets/zspnft-CB-0yYaz.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-CkBllpt_.js","assets/index-DL1g9OpZ.css"]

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
