// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.21"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-DZn32XIK.js",
  "assets/CjenovniciVP-BrjeKMVK.js",
  "assets/Devizno-CV6Gk27s.js",
  "assets/Dobavljac-BiNtUdHo.js",
  "assets/EuPromet-JPt1sDgQ.js",
  "assets/GkKontrole-DvIrOvih.js",
  "assets/GkMasovno-CrCACLXu.js",
  "assets/GkPartneri-AHicHrD2.js",
  "assets/IzgledIspisa-O_HQcxsH.js",
  "assets/Izgradnja-BRZ69rtW.js",
  "assets/IzvozPosebnihEvidencija-BS-kCBSS.js",
  "assets/KasaRacuni-BMpdbplq.js",
  "assets/KaseNalozi-BSkUV9V9.js",
  "assets/Komision-DWrxaypz.js",
  "assets/Kompenzacije-D37OXOur.js",
  "assets/KontniPlanovi-CIJ-wEtx.js",
  "assets/Korisnici-Di-ZubAp.js",
  "assets/KreditiLizing-D01MuaXF.js",
  "assets/KupciVP-Dz-elOBu.js",
  "assets/LjudiMenadzer-CcsbZOuN.js",
  "assets/Materijal-CkycrVGh.js",
  "assets/Maticni-BwvJfkzf.js",
  "assets/MenadzerRoba-DBYf38H4.js",
  "assets/MjestaTroska-C39kz2xZ.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-BpEGaUTL.js",
  "assets/NabavkaDobavljaci-DDqp8sSM.js",
  "assets/NalogGlavnom-DEFg-6th.js",
  "assets/NaloziMenadzera-D-ixRV1K.js",
  "assets/NaloziPlacanja-DgukONZ1.js",
  "assets/NarudzbeKupaca-DTrtjHzC.js",
  "assets/Nekretnine-BX2QvvSJ.js",
  "assets/Normativi-DkhEoWln.js",
  "assets/OsDodaci-3f9UYd9T.js",
  "assets/PinDijalog-DPed3em7.js",
  "assets/Pokazatelji-B4Yu2KZp.js",
  "assets/PorezOdbitakForma-CzAVw4CI.js",
  "assets/PorezOdbitakPregled-DY0B_RwN.js",
  "assets/Povrati-CQCBDWwn.js",
  "assets/PreglediPoslovanja-Ca575cEm.js",
  "assets/Prigovori-DL_2xqkK.js",
  "assets/PrilagodiMeni-DPSj-x2m.js",
  "assets/Pristigli-_O71KLeh.js",
  "assets/Proizvodnja-CHhPfVeG.js",
  "assets/Projekti-_0FHHvlm.js",
  "assets/PutniNalozi-_CEd1qu8.js",
  "assets/RadniNalozi-Bzc4yczZ.js",
  "assets/RazmjenaFirmi-CpVcqq7b.js",
  "assets/RedoviTroska-b27EH25j.js",
  "assets/RobniIzvjestaji-yj1I1KoI.js",
  "assets/RobnoVeze-BPxewp1b.js",
  "assets/SerijeArtikla-DhfCtSBO.js",
  "assets/ServisPodesavanja-TV5w9RGH.js",
  "assets/Teren-DPBWxpja.js",
  "assets/TragIzmjena-B7t70RZC.js",
  "assets/Ugovori-CjwANzXa.js",
  "assets/UlazRobe-DIdAvgq_.js",
  "assets/UvozNabavka-FWzDbgWE.js",
  "assets/UvozNaloga-D8LLQV4u.js",
  "assets/Vaga-BPBCUDGK.js",
  "assets/ZaPregled-By3CUbvw.js",
  "assets/ZastitaPodataka-BpRajdwq.js",
  "assets/ZatvaranjePerioda-DV_kyOsS.js",
  "assets/Zspnft-W6EIDcdi.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-0xm7ldpE.js",
  "assets/agencijaIzvoz-DLZKda4F.js",
  "assets/agencijausluge-BcF46Zoj.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-Ch9bUaFp.js",
  "assets/brzoknjizenje-9pZi580P.js",
  "assets/cijene-BQ6bZU1P.js",
  "assets/devizno-GZDRGQOv.js",
  "assets/dobavljackrug-Ho93QE6P.js",
  "assets/dobavljacpaket-CRd5VmpG.js",
  "assets/dobavljacprijem-EPc91tSh.js",
  "assets/dobavljacteren-BL3pQvnp.js",
  "assets/en-D6GUc4Hk.js",
  "assets/firmauzor-DFgsZko8.js",
  "assets/gkmasovno-Dg1RwY-C.js",
  "assets/googleDrive-DYJrlK16.js",
  "assets/index-BUgWZ3sn.js",
  "assets/index-BWEoC1He.css",
  "assets/index-CK_W2JI8.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-Df7Qzo8r.js",
  "assets/index-HLH2oo2p.js",
  "assets/index-Qz8we2Kn.js",
  "assets/index-cQpWcAlm.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-DgqF8etJ.js",
  "assets/izvozposebnih-Cvh0GAgE.js",
  "assets/jezik-PwitGuZP.js",
  "assets/kasenalozi-D54fIyX8.js",
  "assets/kljucevi-DtClDPbD.js",
  "assets/knjpregled-oVfxFeQF.js",
  "assets/komision-ComU8W3e.js",
  "assets/kompenzacije-DZoxWdRf.js",
  "assets/konsolidacija-DI4Mc_0w.js",
  "assets/kontniplanverzije-DbEAdtYP.js",
  "assets/korisnickipregledi-DO5-zuMa.js",
  "assets/kupcivpexcel-fY3KCJRF.js",
  "assets/menadzeranaliza-99gX78BU.js",
  "assets/menadzerkljuc-D7dsEFYw.js",
  "assets/menadzerljudi-CwYj-UAC.js",
  "assets/menadzernabavka-C_eZ9hG1.js",
  "assets/menadzerroba-DfSpGRK8.js",
  "assets/menadzertok-Cn0mV9x-.js",
  "assets/menadzervp-Dh0ymB0V.js",
  "assets/mjestatroskaizvj-DVKrgV-X.js",
  "assets/mobilijar-ekrani-zj8CnFEd.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-DrZ6KBao.js",
  "assets/nabavka2714-DTUXlvhe.js",
  "assets/naljepnice-sZ5yioi9.js",
  "assets/naloziMenadzera-dI_9Tnyp.js",
  "assets/naloziplacanja-5KqYRJQ9.js",
  "assets/nekretnine-BJeBdKLz.js",
  "assets/nlbizvod-CN2Ka5sm.js",
  "assets/normativi-BH0GykO0.js",
  "assets/obavezaracuna-CPIT5Ucv.js",
  "assets/os2714-B5lz51CF.js",
  "assets/pdf-radnik-BtRoVg8m.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-D3bot3zx.js",
  "assets/pdfmaterijalno-BGPQAtS1.js",
  "assets/pdfnekretnine-DMEdwq9H.js",
  "assets/pdfservis-GMaWrb5p.js",
  "assets/pdfzspnft-wPyGlQbs.js",
  "assets/pokazatelji-DBHv-tYh.js",
  "assets/povrati-CYdeEDVF.js",
  "assets/pristigli-BnuR-nvd.js",
  "assets/proizvodnja-Bksd-7ip.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-BWfrI-bo.js",
  "assets/rezerve-BMAoIBCU.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-ZzCUi461.js",
  "assets/robniizvj-DuEhkxyp.js",
  "assets/robno2714-BonCTGjp.js",
  "assets/ru-B6IawEO_.js",
  "assets/salterizvod-DHwaLMej.js",
  "assets/servisnalozi-ChOWyg1O.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-S99TOmxh.js",
  "assets/tr-DHRS8inz.js",
  "assets/ulazrobe-BRSI8w5j.js",
  "assets/uvoznakalk-DAPU0UEJ.js",
  "assets/uvoznaloga-DUa_3-KW.js",
  "assets/vaga-BMjojHXM.js",
  "assets/veza-firmi-zajednicko-KNKIBTFh.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-DRnNXkco.js",
  "assets/web-DRzPg8od.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-CkUhGfaT.js",
  "assets/zspnft-fS16gWbU.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-HLH2oo2p.js","assets/index-BWEoC1He.css"]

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
