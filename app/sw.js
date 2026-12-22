// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.41"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-DzRecprP.js",
  "assets/CjenovniciVP-BZsJf0Gt.js",
  "assets/Devizno-Dm8YWJc3.js",
  "assets/Dobavljac-CIalUzwW.js",
  "assets/EuPromet-Dt_oMfS7.js",
  "assets/GkKontrole-Btk-cl67.js",
  "assets/GkMasovno-DdXN5GS0.js",
  "assets/GkPartneri-czxJjP6g.js",
  "assets/IzgledIspisa-le1adDgX.js",
  "assets/Izgradnja-Bnq2GyNf.js",
  "assets/IzvozPosebnihEvidencija-DNluCmfB.js",
  "assets/KasaRacuni-BXbjalX4.js",
  "assets/KaseNalozi-E0p2Qw_B.js",
  "assets/Komision-Dc7RW28l.js",
  "assets/Kompenzacije-DtKv-yWU.js",
  "assets/KontniPlanovi-BLYpUtY2.js",
  "assets/Korisnici-AfYmuTXc.js",
  "assets/KreditiLizing-3647RhL7.js",
  "assets/KupciVP-2N1tMdOR.js",
  "assets/LjudiMenadzer-BXOu7bHY.js",
  "assets/Materijal-xbV3UdqG.js",
  "assets/Maticni-D3rs8FKm.js",
  "assets/MenadzerRoba-CCEUkdHd.js",
  "assets/MjestaTroska-DdSHAs5P.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-BOzW7P-n.js",
  "assets/NabavkaDobavljaci-C3TlqPIl.js",
  "assets/Najam-HXMoI-MO.js",
  "assets/NalogGlavnom-XGIEdv3B.js",
  "assets/NaloziMenadzera-DCmy8Ezo.js",
  "assets/NaloziPlacanja-BiiE8_Nf.js",
  "assets/NarudzbeKupaca-CIfsRQ8C.js",
  "assets/Nekretnine-DcU0PLJs.js",
  "assets/Normativi-BMq5acQD.js",
  "assets/OsDodaci-BXckSyBG.js",
  "assets/PaketKnjigovodje-BQvVkhJM.js",
  "assets/Pokazatelji-DwYKvj98.js",
  "assets/PorezOdbitakForma-ZRThLGk7.js",
  "assets/PorezOdbitakPregled-CgaaZkr5.js",
  "assets/Povrati-D0M09YiY.js",
  "assets/PreglediPoslovanja-BMvSv5hS.js",
  "assets/Prigovori-DGC23fqG.js",
  "assets/PrilagodiMeni-CFvizAph.js",
  "assets/Pristigli-CAbfct5-.js",
  "assets/Proizvodnja-DF8U-TY3.js",
  "assets/Projekti-DEpwNADA.js",
  "assets/PutniNalozi-BFCyRTMQ.js",
  "assets/RadniNalozi-ChHII9DW.js",
  "assets/RazmjenaFirmi-Bwx8tdNr.js",
  "assets/RedoviTroska-B2Y-Lypu.js",
  "assets/RobniIzvjestaji-C4PMLZRJ.js",
  "assets/RobnoVeze-BYacg-ri.js",
  "assets/SerijeArtikla-CdiZiLzf.js",
  "assets/ServisPodesavanja-ssiLzoZK.js",
  "assets/Teren-B0AHK1rP.js",
  "assets/TragIzmjena-CQKCvcc0.js",
  "assets/Ugovori-CovPFYWy.js",
  "assets/UlazRobe-BlfkphOh.js",
  "assets/UvozNabavka-BVwrsuNn.js",
  "assets/UvozNaloga-BmMZzOCM.js",
  "assets/Vaga-B2LxbZ0f.js",
  "assets/ZaPregled-Q4dzuMMh.js",
  "assets/ZastitaPodataka-C6uz6ulb.js",
  "assets/ZatvaranjeKoraci-Bgnh2zrZ.js",
  "assets/ZatvaranjePerioda-C_cG8i0u.js",
  "assets/Zspnft-z-LyV9K8.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-C2WbaeJW.js",
  "assets/agencijaIzvoz-BaJpXast.js",
  "assets/agencijausluge-D1AdQNW5.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-BXmBMTmM.js",
  "assets/brzoknjizenje-CGEEyYFJ.js",
  "assets/cijene-hNxiK9G-.js",
  "assets/devizno-CdM9Kq_i.js",
  "assets/dobavljackrug-bNogxStf.js",
  "assets/dobavljacpaket-_55yclqk.js",
  "assets/dobavljacprijem-f2hBm8ty.js",
  "assets/dobavljacteren-DU5YKj4Y.js",
  "assets/en-DZaWKAga.js",
  "assets/firmauzor-fJ7BgI-t.js",
  "assets/gkmasovno-CojAbA-A.js",
  "assets/googleDrive-AMR7NyMH.js",
  "assets/index-B6TjhS2j.js",
  "assets/index-BE9Gvgca.js",
  "assets/index-BWEoC1He.css",
  "assets/index-CZ1DU7zW.js",
  "assets/index-Cat8Khhu.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-DmPdmM94.js",
  "assets/index-_APp7_q-.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-B6aXNZ8z.js",
  "assets/izvozposebnih-BTULNj6a.js",
  "assets/jezik-D0WxMIqG.js",
  "assets/kasirikasa-CEuxbEzx.js",
  "assets/kljucevi-BasZLCpw.js",
  "assets/knjpregled-CdDojrbE.js",
  "assets/komision-B8y9iNT_.js",
  "assets/kompenzacije-DGvMvu2p.js",
  "assets/konsolidacija-BSXtbB1W.js",
  "assets/kontniplanverzije-DV52kGdZ.js",
  "assets/korisnickipregledi-DOljK1mg.js",
  "assets/kupcivpexcel-0xmRCIz8.js",
  "assets/menadzeranaliza-DVM5Iqce.js",
  "assets/menadzerljudi-OC3VnlX_.js",
  "assets/menadzernabavka-B8vrkreB.js",
  "assets/menadzertok-Dc2ogJop.js",
  "assets/menadzervp-PmPNfqTl.js",
  "assets/mjestatroskaizvj-CuW4or9W.js",
  "assets/mobilijar-ekrani-DuPaFmvf.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-B6FO4M2h.js",
  "assets/nabavka2714-BPNcGnW6.js",
  "assets/najam-BzMPdCwN.js",
  "assets/naljepnice-CrBM41lJ.js",
  "assets/naloziMenadzera-BuLvsiWK.js",
  "assets/naloziplacanja-CwP-eNX-.js",
  "assets/nekretnine-B_oWojeu.js",
  "assets/nlbizvod-dNftJruW.js",
  "assets/normativi-B8k4RzNc.js",
  "assets/obavezaracuna-BkXAhGnw.js",
  "assets/os2714-oo1IZyC1.js",
  "assets/paketknj-Dn6UvBnc.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-omfJjkwr.js",
  "assets/pdfmaterijalno-DxcIsv-j.js",
  "assets/pdfnekretnine-QumKQPoP.js",
  "assets/pdfservis-DiyxA2s4.js",
  "assets/pdfzspnft-Blqu4VrY.js",
  "assets/pokazatelji-98Y2SnbW.js",
  "assets/povrati-BX2GYqNt.js",
  "assets/pristigli-DWTOngtD.js",
  "assets/proizvodnja-BF3mAxDI.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-unuzBQ-4.js",
  "assets/rezerve-DNs-CLhm.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-DgcnIzrd.js",
  "assets/robniizvj-DkmAeutR.js",
  "assets/robno2714-CJdjk9yF.js",
  "assets/ru-DyI2gp1m.js",
  "assets/salterizvod-qrdrUhby.js",
  "assets/servisnalozi-Oa30EzeW.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-BXkZinJp.js",
  "assets/tr-Ds8ChvFX.js",
  "assets/ulazrobe-DLbPDVTg.js",
  "assets/uvoznakalk-CzSwCErD.js",
  "assets/uvoznaloga-Cc5ihY8C.js",
  "assets/uvozps-ZcXgp4OP.js",
  "assets/vaga-LkAohR7h.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-BrUVF30H.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-TtTZS-Qa.js",
  "assets/zspnft-JJlNigiJ.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-DmPdmM94.js","assets/index-BWEoC1He.css"]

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
