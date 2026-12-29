// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.60"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-CTL17fsU.js",
  "assets/CjenovniciVP-DSBTduDm.js",
  "assets/Devizno-DdLO0ejZ.js",
  "assets/Dobavljac-DlIzuxi_.js",
  "assets/EuPromet-D1bOv8O_.js",
  "assets/GkKontrole-9HLs4yct.js",
  "assets/GkMasovno-Bzbw30vg.js",
  "assets/GkPartneri-5G4nzYZh.js",
  "assets/IzgledIspisa-D_k1JURp.js",
  "assets/Izgradnja-ClwfNoFx.js",
  "assets/IzvozPosebnihEvidencija-Dkqhj5Id.js",
  "assets/KasaRacuni-DYk5wdrr.js",
  "assets/KaseNalozi-B_8AiYuC.js",
  "assets/Komision-B4TPNiH1.js",
  "assets/Kompenzacije-Jshzjpy3.js",
  "assets/KontniPlanovi-DXQ_tdeu.js",
  "assets/Korisnici-BzVYJEeS.js",
  "assets/KreditiLizing-DsRaoU1J.js",
  "assets/KupciVP-DntJfIEc.js",
  "assets/LjudiMenadzer-CBcEeAIT.js",
  "assets/Materijal-BWwGDkUF.js",
  "assets/Maticni-DaV5P5WM.js",
  "assets/MenadzerRoba-BH5_B5Qi.js",
  "assets/MjestaTroska-B_vy6Lw8.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-CTMEzQDz.js",
  "assets/NabavkaDobavljaci-Cf1hipAH.js",
  "assets/Najam-nOzW8zxf.js",
  "assets/NalogGlavnom-CRgAc-Pe.js",
  "assets/NaloziMenadzera-DKfn-qAk.js",
  "assets/NaloziPlacanja-Bs0ouYW4.js",
  "assets/NarudzbeKupaca-BZECiF-p.js",
  "assets/Nekretnine-CL2RbYu0.js",
  "assets/Normativi-D_QFFNjC.js",
  "assets/OsDodaci-CDn-7mts.js",
  "assets/PaketKnjigovodje-itSfCn1D.js",
  "assets/Pokazatelji-NvVCIadm.js",
  "assets/PorezOdbitakForma-yxn2HifD.js",
  "assets/PorezOdbitakPregled-DUx1VCoh.js",
  "assets/Povrati-BNYElh9t.js",
  "assets/PreglediPoslovanja-Ds_JVpLj.js",
  "assets/Prigovori-D_6rZSZZ.js",
  "assets/PrilagodiMeni-ShxD4H1d.js",
  "assets/Pristigli-DPJySgbE.js",
  "assets/Proizvodnja-BnsDIfgy.js",
  "assets/Projekti-BPGBEc_U.js",
  "assets/PutniNalozi-DPEMTd7C.js",
  "assets/RadniNalozi-SAIVJQ60.js",
  "assets/RazmjenaFirmi-D5Mt7zR-.js",
  "assets/RedoviTroska-BFYrnmuf.js",
  "assets/RobniIzvjestaji-CCeEq_nZ.js",
  "assets/RobnoVeze-BESA3Hzp.js",
  "assets/SerijeArtikla-BQVLOzAV.js",
  "assets/ServisPodesavanja-UotKYaSZ.js",
  "assets/Teren-uGuI-N2t.js",
  "assets/TragIzmjena-Bi29TxDC.js",
  "assets/Ugovori-DzdnOK7W.js",
  "assets/UlazRobe-D1Ywv0-3.js",
  "assets/UvozNabavka-BPz3Ep9e.js",
  "assets/UvozNaloga-B5-TntNQ.js",
  "assets/Vaga-OkN3-4d8.js",
  "assets/ZaPregled-WQX_IcjY.js",
  "assets/ZastitaPodataka-CYXkM073.js",
  "assets/ZatvaranjeKoraci-BYBAvkjC.js",
  "assets/ZatvaranjePerioda-Chj1L9rP.js",
  "assets/Zspnft-Dn1EFWeK.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-BWcaddEv.js",
  "assets/agencijaIzvoz-C4tjMjIS.js",
  "assets/agencijausluge-CgrWdwOc.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-DB_QINXL.js",
  "assets/brzoknjizenje-CCOWzs5P.js",
  "assets/cijene-D_WEgz1p.js",
  "assets/devizno-DAazH0P7.js",
  "assets/dobavljackrug-DwAGkJNY.js",
  "assets/dobavljacpaket-5cVnrJ4P.js",
  "assets/dobavljacprijem--Vj5hXmp.js",
  "assets/dobavljacteren-C42XziuM.js",
  "assets/en-CdBxPlTs.js",
  "assets/firmauzor-Di8TRoAO.js",
  "assets/gkmasovno-CYv8YNPw.js",
  "assets/googleDrive-Bwomy096.js",
  "assets/index-Bxy9xZ65.js",
  "assets/index-CLt0tGD-.css",
  "assets/index-Chrw3lFI.js",
  "assets/index-DB65Al3T.js",
  "assets/index-DDdw-ru-.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-Dh3DiD8g.js",
  "assets/index-ggsP5-uy.js",
  "assets/index-xvENGIEb.js",
  "assets/izgradnja-BY4JJdvj.js",
  "assets/izvozposebnih-BBnzKW2E.js",
  "assets/jezik-BbicRYtU.js",
  "assets/kasirikasa-CWVKiDId.js",
  "assets/kljucevi-DOlcbU9R.js",
  "assets/knjpregled-DNQ8OAG6.js",
  "assets/komision-BHvZGE5u.js",
  "assets/kompenzacije-D4OAOWkK.js",
  "assets/konsolidacija-B_t5X4dA.js",
  "assets/kontniplanverzije-DwSyykbC.js",
  "assets/korisnickipregledi-BdHIGOia.js",
  "assets/kupcivpexcel-Bl3I0D48.js",
  "assets/menadzeranaliza-nTobt8ED.js",
  "assets/menadzerljudi-Bcui2HTX.js",
  "assets/menadzernabavka-C_l06hyD.js",
  "assets/menadzertok-jdHfCuNi.js",
  "assets/menadzervp-RpTAUPa7.js",
  "assets/mjestatroskaizvj-1BPcOH5l.js",
  "assets/mobilijar-ekrani-D5mHOZXH.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-C-KqZuDN.js",
  "assets/nabavka2714-By9THk5R.js",
  "assets/najam-iaNSHywn.js",
  "assets/naljepnice-D5F9PKKE.js",
  "assets/naloziMenadzera-DB6l7itM.js",
  "assets/naloziplacanja-DqgHoC7z.js",
  "assets/nekretnine-ByRmENXI.js",
  "assets/nlbizvod-CaKQ_ZCU.js",
  "assets/normativi-C0w8eJ-w.js",
  "assets/obavezaracuna-C0Fe8SzY.js",
  "assets/os2714-BxDla3zV.js",
  "assets/paketknj-CgpfLtB2.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-B2uQtXh1.js",
  "assets/pdfmaterijalno-CpaFJWp6.js",
  "assets/pdfnekretnine-DmT_1MRM.js",
  "assets/pdfservis-R04auT91.js",
  "assets/pdfzspnft-BOUw83Ur.js",
  "assets/pokazatelji-D6xhLasT.js",
  "assets/povrati-DNa7-aRP.js",
  "assets/prekidaci-D-s1JLT-.js",
  "assets/pristigli-qngY2rZO.js",
  "assets/proizvodnja-CTHNhAP_.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-Cvhz6J_n.js",
  "assets/rezerve-tyb2fs0A.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-C8RgO7Ej.js",
  "assets/robniizvj-Duk6KEPx.js",
  "assets/robno2714-Dao0Xmnm.js",
  "assets/ru-CPK_FZ0m.js",
  "assets/salterizvod-DZ8pb14B.js",
  "assets/servisnalozi-BHXRrMTr.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-DrcKss-7.js",
  "assets/tr-CJJmDZWl.js",
  "assets/ulazrobe-B1fvg38i.js",
  "assets/uvoznakalk-C7myHoQI.js",
  "assets/uvoznaloga-tu1dIta_.js",
  "assets/uvozps-BHLcoG5C.js",
  "assets/vaga-D_UHOwxW.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-DRnNXkco.js",
  "assets/web-Gt_KIOm8.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-DOpXkYV_.js",
  "assets/zspnft-Cc65GTnV.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-Chrw3lFI.js","assets/index-CLt0tGD-.css"]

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
