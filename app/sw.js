// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.50"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-DUmroaR7.js",
  "assets/CjenovniciVP-Bm59XGuL.js",
  "assets/Devizno-Ccd_Nvya.js",
  "assets/Dobavljac-Bvs_qdrq.js",
  "assets/EuPromet-DM2EvRVP.js",
  "assets/GkKontrole-BP-MBUUV.js",
  "assets/GkMasovno-iYRPyDA1.js",
  "assets/GkPartneri-D8931A17.js",
  "assets/IzgledIspisa-e5cC7J65.js",
  "assets/Izgradnja-D9xQUhPB.js",
  "assets/IzvozPosebnihEvidencija-B2vPCz1c.js",
  "assets/KasaRacuni-DaC94YvF.js",
  "assets/KaseNalozi-BC_df0sv.js",
  "assets/Komision-BvfyrNsp.js",
  "assets/Kompenzacije-iOHNz8Gs.js",
  "assets/KontniPlanovi-D68kvxiN.js",
  "assets/Korisnici-CtW32oKs.js",
  "assets/KreditiLizing-BMBZtXPb.js",
  "assets/KupciVP-Figcfyvm.js",
  "assets/LjudiMenadzer-MUwW1rAJ.js",
  "assets/Materijal-CkIaa_KH.js",
  "assets/Maticni-oHHBLSYl.js",
  "assets/MenadzerRoba-BELf82yT.js",
  "assets/MjestaTroska-DnoT7Jvj.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-xElFX9Dq.js",
  "assets/NabavkaDobavljaci-BJ5NthL8.js",
  "assets/Najam-DeD6_uHY.js",
  "assets/NalogGlavnom-8OHQAmCl.js",
  "assets/NaloziMenadzera-CT23Mbnn.js",
  "assets/NaloziPlacanja-BWW51vpT.js",
  "assets/NarudzbeKupaca-SNOsGCH3.js",
  "assets/Nekretnine-UX8bAXQ1.js",
  "assets/Normativi-CWFKNbEl.js",
  "assets/OsDodaci-CHGsOkzr.js",
  "assets/PaketKnjigovodje-DGtml2ao.js",
  "assets/Pokazatelji-g4jW1flu.js",
  "assets/PorezOdbitakForma-CmYJWRTN.js",
  "assets/PorezOdbitakPregled-C3zjKvbn.js",
  "assets/Povrati-l4Kmp_UO.js",
  "assets/PreglediPoslovanja-B2AyPil6.js",
  "assets/Prigovori-B95vvU8-.js",
  "assets/PrilagodiMeni-BPNkEttO.js",
  "assets/Pristigli-CB8SVUCF.js",
  "assets/Proizvodnja-BoazIz15.js",
  "assets/Projekti-BfYIwTd-.js",
  "assets/PutniNalozi-D5A3LPte.js",
  "assets/RadniNalozi-CnWVuaE4.js",
  "assets/RazmjenaFirmi-DI6h4afi.js",
  "assets/RedoviTroska-7utumvG9.js",
  "assets/RobniIzvjestaji-DUIPVwFA.js",
  "assets/RobnoVeze-Cu95Uea3.js",
  "assets/SerijeArtikla-DfcBbMFJ.js",
  "assets/ServisPodesavanja-DImhRW0N.js",
  "assets/Teren-BJqdFw0b.js",
  "assets/TragIzmjena-BQOrilFX.js",
  "assets/Ugovori-CRHd7yRk.js",
  "assets/UlazRobe-DYUpsvlV.js",
  "assets/UvozNabavka-B_sOcnUb.js",
  "assets/UvozNaloga-CtCrFlsO.js",
  "assets/Vaga-CydJdYyg.js",
  "assets/ZaPregled-BuYe3TpU.js",
  "assets/ZastitaPodataka-BpUpB4Y3.js",
  "assets/ZatvaranjeKoraci-BmHLLZFu.js",
  "assets/ZatvaranjePerioda-BImJly8o.js",
  "assets/Zspnft-BQEjIcx0.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-BonpRynN.js",
  "assets/agencijaIzvoz-BNB1D9rs.js",
  "assets/agencijausluge-BPjB5VTF.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-_sr_aLKG.js",
  "assets/brzoknjizenje-Ds3pDB1X.js",
  "assets/cijene-B7nYiBIb.js",
  "assets/devizno-CQCO70Z-.js",
  "assets/dobavljackrug-Bg49hUOm.js",
  "assets/dobavljacpaket-CN4yZAPj.js",
  "assets/dobavljacprijem-K0tQOeVQ.js",
  "assets/dobavljacteren-GiOg9K-c.js",
  "assets/en-DyJY7a_-.js",
  "assets/firmauzor-B7XmlCem.js",
  "assets/gkmasovno-fOlwcmy-.js",
  "assets/googleDrive-BDn8Ptm3.js",
  "assets/index-BZY23tFI.js",
  "assets/index-BaRzmm3S.js",
  "assets/index-CShzX0Mq.js",
  "assets/index-D9A7uWAm.js",
  "assets/index-DCwF4joO.js",
  "assets/index-DL1g9OpZ.css",
  "assets/index-DNzFMgCo.js",
  "assets/index-DrNYemmH.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-Bi4X8M3v.js",
  "assets/izvozposebnih-B0MVvqaJ.js",
  "assets/jezik--oBIkbfy.js",
  "assets/kasirikasa-Cww25Ggi.js",
  "assets/kljucevi-DhZ2-Vp8.js",
  "assets/knjpregled-C0GIKZtr.js",
  "assets/komision-CxIqLKn7.js",
  "assets/kompenzacije-0p5IDet1.js",
  "assets/konsolidacija-B54L00Pj.js",
  "assets/kontniplanverzije-Cb-UXyNX.js",
  "assets/korisnickipregledi-CVURPN_f.js",
  "assets/kupcivpexcel-WVYETs8r.js",
  "assets/menadzeranaliza-tT2yT2vc.js",
  "assets/menadzerljudi-YZJ2H9aw.js",
  "assets/menadzernabavka-BkWqpG5U.js",
  "assets/menadzertok-BQvrLdKT.js",
  "assets/menadzervp-DKQWnfxI.js",
  "assets/mjestatroskaizvj-FeViN1pu.js",
  "assets/mobilijar-ekrani-BKphZUBG.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-B6hNoCh_.js",
  "assets/nabavka2714-B6opCfe9.js",
  "assets/najam-BDaEMA-g.js",
  "assets/naljepnice-MyuUs__p.js",
  "assets/naloziMenadzera-BYHjF4Jp.js",
  "assets/naloziplacanja-0_dpW5Rp.js",
  "assets/nekretnine-BnGz6hiX.js",
  "assets/nlbizvod-CGsjCJDv.js",
  "assets/normativi-DDDjYboA.js",
  "assets/obavezaracuna-BTarN--k.js",
  "assets/os2714-D3MCytkz.js",
  "assets/paketknj-DZOJhW76.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-CcaWdcJc.js",
  "assets/pdfmaterijalno-D1fdAFAZ.js",
  "assets/pdfnekretnine-BKiByh_v.js",
  "assets/pdfservis-CNkCd7AL.js",
  "assets/pdfzspnft-B4jRiDH5.js",
  "assets/pokazatelji-D-wlLHiO.js",
  "assets/povrati-BnGEpEmR.js",
  "assets/pristigli-DFNWdtOE.js",
  "assets/proizvodnja-CDdkPlJW.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-D5HHpbPj.js",
  "assets/rezerve-CVr71Z0G.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-CVokM1MB.js",
  "assets/robniizvj-M2ULSnog.js",
  "assets/robno2714-D9LIzjXU.js",
  "assets/ru-DXtLZC8A.js",
  "assets/salterizvod-BXOnYEW6.js",
  "assets/servisnalozi-Bwar4bwK.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-T48HG7qA.js",
  "assets/tr-C5pWpJxy.js",
  "assets/ulazrobe-2bEX2gIr.js",
  "assets/uvoznakalk-B52bM2gb.js",
  "assets/uvoznaloga-_3iu3E5c.js",
  "assets/uvozps-E_nx2EJR.js",
  "assets/vaga-BAcD8qMi.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-D9VWSoIf.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-BXAe-o8s.js",
  "assets/zspnft-rRwqXEoP.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-DCwF4joO.js","assets/index-DL1g9OpZ.css"]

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
