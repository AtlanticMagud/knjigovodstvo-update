// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.54"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-Dl0eI9Qh.js",
  "assets/CjenovniciVP-DMIvmO2T.js",
  "assets/Devizno-C1Kje3aB.js",
  "assets/Dobavljac-BaDsSPpQ.js",
  "assets/EuPromet-DEIPVBdK.js",
  "assets/GkKontrole-0Mfcbe9T.js",
  "assets/GkMasovno-B4Ea3NcL.js",
  "assets/GkPartneri-COlj0cne.js",
  "assets/IzgledIspisa-CyPcLINx.js",
  "assets/Izgradnja-DM1kLSG8.js",
  "assets/IzvozPosebnihEvidencija-CRvtSoLD.js",
  "assets/KasaRacuni-DpifiVeb.js",
  "assets/KaseNalozi-BhuXhXJ3.js",
  "assets/Komision-Dcz3oFrb.js",
  "assets/Kompenzacije-CP97sjtI.js",
  "assets/KontniPlanovi-BG_B9Lf1.js",
  "assets/Korisnici-DMxdPCmf.js",
  "assets/KreditiLizing-iUdDqPt7.js",
  "assets/KupciVP-TCRfIYNq.js",
  "assets/LjudiMenadzer-BTL2MrHp.js",
  "assets/Materijal-3Ellp7u9.js",
  "assets/Maticni-CD3aibzw.js",
  "assets/MenadzerRoba--extg1CG.js",
  "assets/MjestaTroska-5PiAUJXA.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-e7HsAO52.js",
  "assets/NabavkaDobavljaci-BwfC3rGL.js",
  "assets/Najam-DJuQS1MH.js",
  "assets/NalogGlavnom-CuXShps6.js",
  "assets/NaloziMenadzera-BSCk4lJt.js",
  "assets/NaloziPlacanja-DmItouiV.js",
  "assets/NarudzbeKupaca-DFU3lOP6.js",
  "assets/Nekretnine-DQiAYNQo.js",
  "assets/Normativi-tu9wE-2H.js",
  "assets/OsDodaci-Cga0gPNW.js",
  "assets/PaketKnjigovodje-BRYlndMy.js",
  "assets/Pokazatelji-Ckxw0HZC.js",
  "assets/PorezOdbitakForma-M3_9dEqN.js",
  "assets/PorezOdbitakPregled-DnnHOgKs.js",
  "assets/Povrati-DferhPSQ.js",
  "assets/PreglediPoslovanja-rgva-pA1.js",
  "assets/Prigovori-sRJre63q.js",
  "assets/PrilagodiMeni-DbPTHQfb.js",
  "assets/Pristigli--eX9O3Nt.js",
  "assets/Proizvodnja-CX8Nm2tu.js",
  "assets/Projekti-uWGZYoDv.js",
  "assets/PutniNalozi-qz_B0GLp.js",
  "assets/RadniNalozi-BYFz75rL.js",
  "assets/RazmjenaFirmi-BdMk7GsQ.js",
  "assets/RedoviTroska-Bpn5gNB0.js",
  "assets/RobniIzvjestaji-D9Nb8DmH.js",
  "assets/RobnoVeze-DbCJ_JoY.js",
  "assets/SerijeArtikla-CBrZt2K-.js",
  "assets/ServisPodesavanja-C915hU8n.js",
  "assets/Teren-DCp_URdq.js",
  "assets/TragIzmjena-DVtscoHK.js",
  "assets/Ugovori-DGuDBb4S.js",
  "assets/UlazRobe-CL8xEu-3.js",
  "assets/UvozNabavka-YGycOJWK.js",
  "assets/UvozNaloga-VYSlcbq-.js",
  "assets/Vaga-Ox_0e9gR.js",
  "assets/ZaPregled-Die7svwD.js",
  "assets/ZastitaPodataka-Ck2txcoF.js",
  "assets/ZatvaranjeKoraci-rFXyHR-4.js",
  "assets/ZatvaranjePerioda-C7vESbhI.js",
  "assets/Zspnft-BlLns1vM.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-9wa8IJCE.js",
  "assets/agencijaIzvoz-im9c3Hp7.js",
  "assets/agencijausluge-CXojKLsa.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-DRhUCp94.js",
  "assets/brzoknjizenje-C__UFb4v.js",
  "assets/cijene-DoNzms2M.js",
  "assets/devizno-Cav-oB11.js",
  "assets/dobavljackrug-DTAbzFgv.js",
  "assets/dobavljacpaket-x5F8LTWj.js",
  "assets/dobavljacprijem-9qqzTqYF.js",
  "assets/dobavljacteren-5_7p9so_.js",
  "assets/en-BXOHR8A5.js",
  "assets/firmauzor-ABs5D3NX.js",
  "assets/gkmasovno-DNjR_i8h.js",
  "assets/googleDrive-B57TPMxL.js",
  "assets/index-6hNxU07w.js",
  "assets/index-BfKRYN3R.js",
  "assets/index-C5_c8L3i.js",
  "assets/index-CTNUy8Ry.js",
  "assets/index-DKdZ2JO8.js",
  "assets/index-DL1g9OpZ.css",
  "assets/index-DNzFMgCo.js",
  "assets/index-DeDqG6pj.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-CHvvc45R.js",
  "assets/izvozposebnih-CYE2cK9G.js",
  "assets/jezik-BkRGD5nR.js",
  "assets/kasirikasa-CfGqgU2f.js",
  "assets/kljucevi-DqG-2MHc.js",
  "assets/knjpregled-DF6sp_0-.js",
  "assets/komision-8NyH6x7h.js",
  "assets/kompenzacije-ChDXQYu3.js",
  "assets/konsolidacija-gUr_5cGb.js",
  "assets/kontniplanverzije-C4Nke5_x.js",
  "assets/korisnickipregledi-DCvkWL98.js",
  "assets/kupcivpexcel-CMFxZuKn.js",
  "assets/menadzeranaliza-AmcSWf05.js",
  "assets/menadzerljudi-D7eLMIzF.js",
  "assets/menadzernabavka-DduVRs2e.js",
  "assets/menadzertok-JU-zupB-.js",
  "assets/menadzervp-B5FDBUSF.js",
  "assets/mjestatroskaizvj-RnzNF30O.js",
  "assets/mobilijar-ekrani-CZSCBktV.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-CvNshX_P.js",
  "assets/nabavka2714-mub5MmhR.js",
  "assets/najam-CxxTahsB.js",
  "assets/naljepnice-CwUhmI6J.js",
  "assets/naloziMenadzera-CBgK66uA.js",
  "assets/naloziplacanja-BvMCdi4C.js",
  "assets/nekretnine-2_tdVzYK.js",
  "assets/nlbizvod-BkX9P7O5.js",
  "assets/normativi-Bjf_Z4YS.js",
  "assets/obavezaracuna-UDDljs-Y.js",
  "assets/os2714-C46eGub7.js",
  "assets/paketknj-VVFpove-.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-CjbG549V.js",
  "assets/pdfmaterijalno-Cz4lhnMk.js",
  "assets/pdfnekretnine-C8gps75_.js",
  "assets/pdfservis-BQ0nW8LN.js",
  "assets/pdfzspnft-BBiyBxxM.js",
  "assets/pokazatelji-Ba8qX2sk.js",
  "assets/povrati-B5DRbQQj.js",
  "assets/prekidaci-DfTCtto7.js",
  "assets/pristigli-CxPS-nPx.js",
  "assets/proizvodnja-C5zd4fuX.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-oEc-R3jS.js",
  "assets/rezerve-DO5M3E0O.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-BdcJIyIU.js",
  "assets/robniizvj-BpcxIUxi.js",
  "assets/robno2714-2I--AhOU.js",
  "assets/ru-Bc5_uYQb.js",
  "assets/salterizvod-E7mhur6R.js",
  "assets/servisnalozi-Cq8ifv3U.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-B27wZ47g.js",
  "assets/tr-BZ97bXwB.js",
  "assets/ulazrobe-DBb1kpqx.js",
  "assets/uvoznakalk-CWaAeRez.js",
  "assets/uvoznaloga-DTAan-7J.js",
  "assets/uvozps-wCso8IRF.js",
  "assets/vaga-D9s2LZPV.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-CN6edBoN.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-BWRj-10K.js",
  "assets/zspnft-BtM4xeV4.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-DeDqG6pj.js","assets/index-DL1g9OpZ.css"]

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
