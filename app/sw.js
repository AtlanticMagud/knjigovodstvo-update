// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.55"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-DUOTao1I.js",
  "assets/CjenovniciVP-DdzPr511.js",
  "assets/Devizno-CnZ_KBKN.js",
  "assets/Dobavljac-BXPCyIDg.js",
  "assets/EuPromet-CC_2g_Eg.js",
  "assets/GkKontrole-C5uJMSAn.js",
  "assets/GkMasovno-D8410vvI.js",
  "assets/GkPartneri-EQPNftON.js",
  "assets/IzgledIspisa-C7usWklN.js",
  "assets/Izgradnja-DzydSLNu.js",
  "assets/IzvozPosebnihEvidencija-utF_Eloq.js",
  "assets/KasaRacuni-DPf8re3h.js",
  "assets/KaseNalozi-DSZ7_UCe.js",
  "assets/Komision-CHj2rHJv.js",
  "assets/Kompenzacije-LoBm_GVS.js",
  "assets/KontniPlanovi-DykZwmhB.js",
  "assets/Korisnici-O_AyUbZV.js",
  "assets/KreditiLizing-CDnQHCBu.js",
  "assets/KupciVP-B-0-D2-I.js",
  "assets/LjudiMenadzer-B5G4vxnu.js",
  "assets/Materijal-C7xVI7S_.js",
  "assets/Maticni-hi9nBUEZ.js",
  "assets/MenadzerRoba-wFpMI40S.js",
  "assets/MjestaTroska-BQkmS46J.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-DSxvu9HP.js",
  "assets/NabavkaDobavljaci-xp1GdKxK.js",
  "assets/Najam-CoqeXoKP.js",
  "assets/NalogGlavnom-TV4cCF7Q.js",
  "assets/NaloziMenadzera-CBlML6I4.js",
  "assets/NaloziPlacanja-BJRH0yMs.js",
  "assets/NarudzbeKupaca-SSAhQzdV.js",
  "assets/Nekretnine-f6zq8w-z.js",
  "assets/Normativi-DNak-ZDo.js",
  "assets/OsDodaci-D5299lQt.js",
  "assets/PaketKnjigovodje-B7lQdgi6.js",
  "assets/Pokazatelji-C0q2WnGg.js",
  "assets/PorezOdbitakForma-DtHOM-sx.js",
  "assets/PorezOdbitakPregled-MkZ8A_mk.js",
  "assets/Povrati-Cw6hTCyY.js",
  "assets/PreglediPoslovanja-4PcBNjti.js",
  "assets/Prigovori-CiidpFDr.js",
  "assets/PrilagodiMeni-BcX4JSKh.js",
  "assets/Pristigli-a6AhFbtV.js",
  "assets/Proizvodnja-BRX6p86J.js",
  "assets/Projekti-BKxMe73Z.js",
  "assets/PutniNalozi-BWYTAVI_.js",
  "assets/RadniNalozi-BMG7Q9ak.js",
  "assets/RazmjenaFirmi-BF6IY3-z.js",
  "assets/RedoviTroska-7U1v9Xqk.js",
  "assets/RobniIzvjestaji-ES-Uq5Y3.js",
  "assets/RobnoVeze-Q_FLouzD.js",
  "assets/SerijeArtikla-DjpWJeW6.js",
  "assets/ServisPodesavanja-BljcxTgD.js",
  "assets/Teren-CocBj6DI.js",
  "assets/TragIzmjena-D2ijtqKH.js",
  "assets/Ugovori-yKciivrj.js",
  "assets/UlazRobe-4YiVlvvf.js",
  "assets/UvozNabavka-WoAUlvI8.js",
  "assets/UvozNaloga-BAKk4MCC.js",
  "assets/Vaga-BHSWCKWv.js",
  "assets/ZaPregled-C067W_rG.js",
  "assets/ZastitaPodataka-COgMLmwQ.js",
  "assets/ZatvaranjeKoraci-BeG9lPmw.js",
  "assets/ZatvaranjePerioda-BBgfcF2C.js",
  "assets/Zspnft-FfE2JUhs.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-aObEdivQ.js",
  "assets/agencijaIzvoz--_TYWXek.js",
  "assets/agencijausluge-XdK6bBZG.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-Dy0OY7Md.js",
  "assets/brzoknjizenje-BO8ngFti.js",
  "assets/cijene-C4EaNwXT.js",
  "assets/devizno-DNtbnShC.js",
  "assets/dobavljackrug--RcgRfB5.js",
  "assets/dobavljacpaket-CfB_jzID.js",
  "assets/dobavljacprijem-dNafG5rL.js",
  "assets/dobavljacteren-CO3a05Tv.js",
  "assets/en-BXOHR8A5.js",
  "assets/firmauzor-DGXtzDiF.js",
  "assets/gkmasovno-Bo_GgAy-.js",
  "assets/googleDrive-BbPohvN-.js",
  "assets/index-B77UM03N.js",
  "assets/index-B_jJai6V.js",
  "assets/index-Bzli01pB.js",
  "assets/index-CsQcWIQ8.js",
  "assets/index-D4RKk_fZ.js",
  "assets/index-DL1g9OpZ.css",
  "assets/index-DNzFMgCo.js",
  "assets/index-DgFfWFPy.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-Drtr7QGE.js",
  "assets/izvozposebnih-Bd7cWbq3.js",
  "assets/jezik-ibFw7cOU.js",
  "assets/kasirikasa-Cj68iEIW.js",
  "assets/kljucevi-DqG-2MHc.js",
  "assets/knjpregled-DqS6dyYz.js",
  "assets/komision-DKLRv3Xs.js",
  "assets/kompenzacije-Cxl-I6wY.js",
  "assets/konsolidacija-B5FX_GNi.js",
  "assets/kontniplanverzije-CAH_sG3a.js",
  "assets/korisnickipregledi-BokVuwK0.js",
  "assets/kupcivpexcel-CE0k1_Q9.js",
  "assets/menadzeranaliza-BSAxlWBE.js",
  "assets/menadzerljudi-beTalZyZ.js",
  "assets/menadzernabavka-BG4WMru7.js",
  "assets/menadzertok-D5rX2Fml.js",
  "assets/menadzervp-C5dXZ4xM.js",
  "assets/mjestatroskaizvj-BNS2-NBR.js",
  "assets/mobilijar-ekrani-B4j0b-vi.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-BifO0Uy6.js",
  "assets/nabavka2714-CtBPZlCr.js",
  "assets/najam-BGWsByy4.js",
  "assets/naljepnice-CSlAerpm.js",
  "assets/naloziMenadzera-CNkIp3Td.js",
  "assets/naloziplacanja-fCiqOqJs.js",
  "assets/nekretnine-B9ZR6yUg.js",
  "assets/nlbizvod-DR2Kid2-.js",
  "assets/normativi-t4mYJGi6.js",
  "assets/obavezaracuna-Dwbj88nG.js",
  "assets/os2714-tdqjDdXL.js",
  "assets/paketknj-CuaHXuhU.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-1V_KswKR.js",
  "assets/pdfmaterijalno-D7d1w4K8.js",
  "assets/pdfnekretnine-nozROHnY.js",
  "assets/pdfservis-ry9Mxe8p.js",
  "assets/pdfzspnft-P_VacWLm.js",
  "assets/pokazatelji-Cg7Dt5Kq.js",
  "assets/povrati-BfNLpAbz.js",
  "assets/prekidaci-2CQ2Xizk.js",
  "assets/pristigli-CvWkHuzy.js",
  "assets/proizvodnja-cbwTwe9_.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-1jdn-51m.js",
  "assets/rezerve-Du29NQCO.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-C2jWpNv1.js",
  "assets/robniizvj-DTPgDBq6.js",
  "assets/robno2714-DlNVfRCv.js",
  "assets/ru-Bc5_uYQb.js",
  "assets/salterizvod-C3nDMY_O.js",
  "assets/servisnalozi-5xzqAarZ.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-DlphiPfl.js",
  "assets/tr-BZ97bXwB.js",
  "assets/ulazrobe-C53BnjVk.js",
  "assets/uvoznakalk-D6F_-TqV.js",
  "assets/uvoznaloga-DAg8SDyq.js",
  "assets/uvozps-gv3yU2VW.js",
  "assets/vaga-BmNqcMut.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-DIRFfOMw.js",
  "assets/web-DRnNXkco.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-Dplfn-WF.js",
  "assets/zspnft-CraKs-j4.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-DgFfWFPy.js","assets/index-DL1g9OpZ.css"]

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
