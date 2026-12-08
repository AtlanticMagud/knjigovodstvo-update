// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.24"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-Cydrfxob.js",
  "assets/CjenovniciVP-CNu5JUE-.js",
  "assets/Devizno-DVnmUIoP.js",
  "assets/Dobavljac-Bm-3SwTV.js",
  "assets/EuPromet-Cm8-ng5v.js",
  "assets/GkKontrole-DN3hnu5F.js",
  "assets/GkMasovno-C3QYCUwD.js",
  "assets/GkPartneri-ZJCYikJR.js",
  "assets/IzgledIspisa-CLvPO6Dl.js",
  "assets/Izgradnja-DpWn4ZDL.js",
  "assets/IzvozPosebnihEvidencija-Cbk-DkHX.js",
  "assets/KasaRacuni-BllgigVF.js",
  "assets/KaseNalozi-fGItRr1Q.js",
  "assets/Komision-CKiqst5u.js",
  "assets/Kompenzacije-CHgT1vxi.js",
  "assets/KontniPlanovi-D0tdzS5K.js",
  "assets/Korisnici-Dw4tDsYy.js",
  "assets/KreditiLizing-NDVlmKsJ.js",
  "assets/KupciVP-CyKgjf2W.js",
  "assets/LjudiMenadzer-C5qOj3xa.js",
  "assets/Materijal-msh4O6bZ.js",
  "assets/Maticni-BF_cTfBj.js",
  "assets/MenadzerRoba-8ZBnBsad.js",
  "assets/MjestaTroska-DxxVO5sc.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-DVJTuqLO.js",
  "assets/NabavkaDobavljaci-Cucn3e8M.js",
  "assets/Najam-vjD1QLYW.js",
  "assets/NalogGlavnom-CrWsye7K.js",
  "assets/NaloziMenadzera-BwWAwdGv.js",
  "assets/NaloziPlacanja-BoEyHBzq.js",
  "assets/NarudzbeKupaca-Dh9d6W8v.js",
  "assets/Nekretnine-DnU8b27j.js",
  "assets/Normativi--h2srmBy.js",
  "assets/OsDodaci-BxCQuuHp.js",
  "assets/PinDijalog-BT-DDiui.js",
  "assets/Pokazatelji-BAmo8ap0.js",
  "assets/PorezOdbitakForma-oSlF0Qkh.js",
  "assets/PorezOdbitakPregled-_8JuVmYi.js",
  "assets/Povrati-DQw4fgpJ.js",
  "assets/PreglediPoslovanja-D4n3lz4D.js",
  "assets/Prigovori-D0NlekSz.js",
  "assets/PrilagodiMeni-zkixC9-o.js",
  "assets/Pristigli-71_rB-1P.js",
  "assets/Proizvodnja-DjeW5VHF.js",
  "assets/Projekti-BkUPBTPz.js",
  "assets/PutniNalozi-ChoPpLmr.js",
  "assets/RadniNalozi-r1BOQUTS.js",
  "assets/RazmjenaFirmi-DZZuuA1b.js",
  "assets/RedoviTroska-RvGhlLxZ.js",
  "assets/RobniIzvjestaji-B2QxSG9Z.js",
  "assets/RobnoVeze-DaoeVyal.js",
  "assets/SerijeArtikla-D0nE6f-h.js",
  "assets/ServisPodesavanja-Drxi1xwe.js",
  "assets/Teren-DO1TdZne.js",
  "assets/TragIzmjena-DHjF1Gn1.js",
  "assets/Ugovori-ovaP-m_7.js",
  "assets/UlazRobe-kfCHIMje.js",
  "assets/UvozNabavka-1MU_I_WE.js",
  "assets/UvozNaloga-DCBGyMs2.js",
  "assets/Vaga--WUeXFSx.js",
  "assets/ZaPregled-B-3GAp1w.js",
  "assets/ZastitaPodataka-Bt523GOd.js",
  "assets/ZatvaranjePerioda-DO1x0pP-.js",
  "assets/Zspnft-mk8mCH3i.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-BcV8s1t-.js",
  "assets/agencijaIzvoz-pbD3xsDY.js",
  "assets/agencijausluge-CUZ_JtYu.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-Ca_xQdwQ.js",
  "assets/brzoknjizenje-DI7lrxFj.js",
  "assets/cijene-DEqcAukm.js",
  "assets/devizno-BG5An03o.js",
  "assets/dobavljackrug-Co_zjUfq.js",
  "assets/dobavljacpaket-BqTxj-U6.js",
  "assets/dobavljacprijem-D3sNrm4H.js",
  "assets/dobavljacteren-D0_06fSr.js",
  "assets/en-Coo57xda.js",
  "assets/firmauzor-DDa0HAJs.js",
  "assets/gkmasovno-Bm55ZI9L.js",
  "assets/googleDrive-B5TOtY1b.js",
  "assets/index-BRSP5zhp.js",
  "assets/index-BWEoC1He.css",
  "assets/index-BYcEObjE.js",
  "assets/index-BuXJC7XZ.js",
  "assets/index-CXzlurL1.js",
  "assets/index-D4EEP6dJ.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-DmdlmkAU.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-CyeSruN8.js",
  "assets/izvozposebnih-DE3wZS3o.js",
  "assets/jezik-DfPvd90x.js",
  "assets/kasenalozi-O9kdtvon.js",
  "assets/kljucevi-Co--njcF.js",
  "assets/knjpregled-DM86Ka-l.js",
  "assets/komision-BcA5eWsu.js",
  "assets/kompenzacije-9fWG5YiK.js",
  "assets/konsolidacija-DnpEianN.js",
  "assets/kontniplanverzije-DrftMHAH.js",
  "assets/korisnickipregledi-BG2h-4VT.js",
  "assets/kupcivpexcel-DSHgliqU.js",
  "assets/menadzeranaliza-BrZINsDJ.js",
  "assets/menadzerkljuc-D7dsEFYw.js",
  "assets/menadzerljudi-DVNF3YNM.js",
  "assets/menadzernabavka-aXZSPRoD.js",
  "assets/menadzerroba-BK989uwr.js",
  "assets/menadzertok-Cw1ujETH.js",
  "assets/menadzervp-B4KoeCEk.js",
  "assets/mjestatroskaizvj-CvZ3ffPd.js",
  "assets/mobilijar-ekrani-CC-F63U5.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-BJ3FEqgE.js",
  "assets/nabavka2714-DpoFfyac.js",
  "assets/najam-CJx-Spns.js",
  "assets/naljepnice-BiEPyC4o.js",
  "assets/naloziMenadzera-BRXZyNr-.js",
  "assets/naloziplacanja-XV_slNE-.js",
  "assets/nekretnine-dHVGYo9C.js",
  "assets/nlbizvod-SOf7-xZ4.js",
  "assets/normativi-Gdg0wF3m.js",
  "assets/obavezaracuna-CPOXxq_L.js",
  "assets/os2714-Bg1MsHuR.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-BzYbb-DB.js",
  "assets/pdfmaterijalno-CIYmla0J.js",
  "assets/pdfnekretnine-IdBZo0KR.js",
  "assets/pdfservis-C7VmcjKc.js",
  "assets/pdfzspnft-Dwrzq2Vo.js",
  "assets/pokazatelji-CjQsqqL2.js",
  "assets/povrati-cAOLYzJ3.js",
  "assets/pristigli-B-2-IFFY.js",
  "assets/proizvodnja-iD2lXv5C.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-t965Fnih.js",
  "assets/rezerve-CgidCpnH.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-PwkX-HoX.js",
  "assets/robniizvj-IQkAtxwX.js",
  "assets/robno2714-CEeRC8AO.js",
  "assets/ru-CXP0XZE7.js",
  "assets/salterizvod-CmGsueTh.js",
  "assets/servisnalozi-DkIiGMHE.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-Cdh4QBsy.js",
  "assets/tr-C794FTGM.js",
  "assets/ulazrobe-DV2WrjCn.js",
  "assets/uvoznakalk-Br470jgt.js",
  "assets/uvoznaloga-CbqCNZSV.js",
  "assets/vaga-BbdpYYwo.js",
  "assets/veza-firmi-zajednicko-KNKIBTFh.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-BfI7t7Uo.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-GMa_QlQW.js",
  "assets/zspnft-WNObXwGv.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-D4EEP6dJ.js","assets/index-BWEoC1He.css"]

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
