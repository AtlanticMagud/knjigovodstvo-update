// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.25"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-BEK81OqU.js",
  "assets/CjenovniciVP-CIkKojrS.js",
  "assets/Devizno-KPkHFyA6.js",
  "assets/Dobavljac-Bi4YHNOs.js",
  "assets/EuPromet-BCxCdp3Y.js",
  "assets/GkKontrole-BWN22ouO.js",
  "assets/GkMasovno-DjvjgTl0.js",
  "assets/GkPartneri-CFAohQ9q.js",
  "assets/IzgledIspisa-DdAayx8F.js",
  "assets/Izgradnja-2SKth5L6.js",
  "assets/IzvozPosebnihEvidencija-jCaiE4fe.js",
  "assets/KasaRacuni-CCtaZ5K3.js",
  "assets/KaseNalozi-BAh5tuNV.js",
  "assets/Komision-ELyjbbzA.js",
  "assets/Kompenzacije-Iiq3qAHO.js",
  "assets/KontniPlanovi-B3BfCj1D.js",
  "assets/Korisnici-D-PmF7uB.js",
  "assets/KreditiLizing-SP0xjdCW.js",
  "assets/KupciVP-BNA7aWyJ.js",
  "assets/LjudiMenadzer-CrZ6zAvf.js",
  "assets/Materijal-Df175ROf.js",
  "assets/Maticni-B51sGvYR.js",
  "assets/MenadzerRoba-DkUJY7oj.js",
  "assets/MjestaTroska-BE_dmpr5.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-DTQyaPkg.js",
  "assets/NabavkaDobavljaci-yDN7Agl0.js",
  "assets/Najam-Bx_8VYeq.js",
  "assets/NalogGlavnom-D_Y0wv8f.js",
  "assets/NaloziMenadzera-B0eH-_PY.js",
  "assets/NaloziPlacanja-CTT1tafA.js",
  "assets/NarudzbeKupaca-dcamBpCj.js",
  "assets/Nekretnine-CsVvfLhA.js",
  "assets/Normativi-_sDapcSd.js",
  "assets/OsDodaci-BUWt8mJZ.js",
  "assets/PinDijalog-D50b2nvv.js",
  "assets/Pokazatelji--4uOgQVh.js",
  "assets/PorezOdbitakForma-3MFkPweU.js",
  "assets/PorezOdbitakPregled-CrXv-vTb.js",
  "assets/Povrati-S2J2eehH.js",
  "assets/PreglediPoslovanja-Cu3EfQ28.js",
  "assets/Prigovori-Cb_xo2yp.js",
  "assets/PrilagodiMeni-a9DurtRy.js",
  "assets/Pristigli-DgLwO87Z.js",
  "assets/Proizvodnja-OFMCn7m0.js",
  "assets/Projekti-DZlOk-3J.js",
  "assets/PutniNalozi-bHSdu3x-.js",
  "assets/RadniNalozi-vo3Y2Uar.js",
  "assets/RazmjenaFirmi-DEY-3cUX.js",
  "assets/RedoviTroska-CdQj3oC8.js",
  "assets/RobniIzvjestaji-C4e2DShC.js",
  "assets/RobnoVeze-nHy67Kzf.js",
  "assets/SerijeArtikla-gMhmvdnQ.js",
  "assets/ServisPodesavanja-BFWsTjRZ.js",
  "assets/Teren-DY1ogiGi.js",
  "assets/TragIzmjena-CGYeoyxE.js",
  "assets/Ugovori-cufmi0ZI.js",
  "assets/UlazRobe-DMoNSvyT.js",
  "assets/UvozNabavka-vGML05J7.js",
  "assets/UvozNaloga-BCRJofSZ.js",
  "assets/Vaga-Bmz9SV9m.js",
  "assets/ZaPregled-C2XYWNGN.js",
  "assets/ZastitaPodataka-CsFo1C2_.js",
  "assets/ZatvaranjePerioda-Nm5a2MdC.js",
  "assets/Zspnft-DE42PktH.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-D4KHQ5ac.js",
  "assets/agencijaIzvoz-DcIakX7l.js",
  "assets/agencijausluge-BokPp3hc.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-BBSWrMSD.js",
  "assets/brzoknjizenje-CYEnAwnA.js",
  "assets/cijene-DZSZiavp.js",
  "assets/devizno-fsz1Oho3.js",
  "assets/dobavljackrug-Dz0Sk5Vk.js",
  "assets/dobavljacpaket-C1T8LY-G.js",
  "assets/dobavljacprijem-CmkSYGqV.js",
  "assets/dobavljacteren-zo1HLlk6.js",
  "assets/en-DftV_ZQN.js",
  "assets/firmauzor-BhFhoiFY.js",
  "assets/gkmasovno-q0DnE4yb.js",
  "assets/googleDrive-Bpv0GsPa.js",
  "assets/index-9iBLn38h.js",
  "assets/index-BGtFE5Wa.js",
  "assets/index-BLNIwEGO.js",
  "assets/index-BWEoC1He.css",
  "assets/index-D6WlXrUR.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-DcSsrKpS.js",
  "assets/index-ggsP5-uy.js",
  "assets/index-tv6P97mz.js",
  "assets/izgradnja-DHW30ZaO.js",
  "assets/izvozposebnih-B1ZlW0Ez.js",
  "assets/jezik-CnzlkM0K.js",
  "assets/kasenalozi-BDi9jVEr.js",
  "assets/kljucevi-DGX9sFer.js",
  "assets/knjpregled-CSjJ_muN.js",
  "assets/komision-CpEzzF5b.js",
  "assets/kompenzacije-C1LqXXFz.js",
  "assets/konsolidacija-HD0mxXAx.js",
  "assets/kontniplanverzije-CkTd5SMs.js",
  "assets/korisnickipregledi-aoNnkF7S.js",
  "assets/kupcivpexcel-Cx3SyL7c.js",
  "assets/menadzeranaliza-BYJ8jY4N.js",
  "assets/menadzerkljuc-D7dsEFYw.js",
  "assets/menadzerljudi-BD_Jc_JP.js",
  "assets/menadzernabavka-D2N-T7ZU.js",
  "assets/menadzerroba-DI7X4gjy.js",
  "assets/menadzertok-Dcx_4Q7m.js",
  "assets/menadzervp-BE6TZwti.js",
  "assets/mjestatroskaizvj-CMzZ5fz0.js",
  "assets/mobilijar-ekrani-lfsNBf6I.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-DSkgKtp1.js",
  "assets/nabavka2714-r59zAtvd.js",
  "assets/najam-D7JFhBrl.js",
  "assets/naljepnice-Wz80CxR3.js",
  "assets/naloziMenadzera-Y6KT1vV0.js",
  "assets/naloziplacanja-iQdJy3NW.js",
  "assets/nekretnine-CbOe9ykC.js",
  "assets/nlbizvod-DLl_xDAl.js",
  "assets/normativi-BJA056yc.js",
  "assets/obavezaracuna-3XeKlU5F.js",
  "assets/os2714-B-OgR7UB.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-DGvIDBy7.js",
  "assets/pdfmaterijalno-Bm50AdYS.js",
  "assets/pdfnekretnine-CMx7tDhc.js",
  "assets/pdfservis-DVnpsdE8.js",
  "assets/pdfzspnft-C0-71MI5.js",
  "assets/pokazatelji-CuIvmKJ3.js",
  "assets/povrati-CQ8595Ia.js",
  "assets/pristigli-BiSvdncd.js",
  "assets/proizvodnja-CAsacfph.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-CZCpoGfz.js",
  "assets/rezerve-DBFYNn1E.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-aH3Y3ItJ.js",
  "assets/robniizvj-DEKNgq_7.js",
  "assets/robno2714-Ba0Qbo7l.js",
  "assets/ru-Dj1DV0dN.js",
  "assets/salterizvod-BiOp1RY7.js",
  "assets/servisnalozi-DrloQVaA.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-6tg5Y-tG.js",
  "assets/tr-3B9Rd09v.js",
  "assets/ulazrobe-DDDpRwpS.js",
  "assets/uvoznakalk-CGezqZPG.js",
  "assets/uvoznaloga-D2-Llc8d.js",
  "assets/vaga-WvdFNAzq.js",
  "assets/veza-firmi-zajednicko-KNKIBTFh.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-5FBYeMW6.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-DzCeZrVa.js",
  "assets/zspnft-B0A-YmNf.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-tv6P97mz.js","assets/index-BWEoC1He.css"]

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
