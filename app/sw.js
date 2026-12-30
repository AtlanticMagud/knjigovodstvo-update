// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.65"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-DWL-yk3z.js",
  "assets/CjenovniciVP-Dr20oaYp.js",
  "assets/Devizno-Fz-AKOYP.js",
  "assets/Dobavljac-xKgw6Md2.js",
  "assets/EuPromet-lIEkT9Bu.js",
  "assets/GkKontrole-DQ78gHKj.js",
  "assets/GkMasovno-DZFcTQ4C.js",
  "assets/GkPartneri-iBt0QOKp.js",
  "assets/IzgledIspisa-irnR6WQN.js",
  "assets/Izgradnja-n2XYC6pN.js",
  "assets/IzvozPosebnihEvidencija-LWi3v311.js",
  "assets/KasaRacuni-VMN0JDm3.js",
  "assets/KaseNalozi-D5LV6bTR.js",
  "assets/Komision-DkD-X_3K.js",
  "assets/Kompenzacije-CntwRSzy.js",
  "assets/KontniPlanovi-9tXaKlrb.js",
  "assets/Korisnici-Ciigs0WE.js",
  "assets/KreditiLizing-CSwdt707.js",
  "assets/KupciVP-Lh2itFmW.js",
  "assets/LjudiMenadzer-B93I355m.js",
  "assets/Materijal-CWetMbIL.js",
  "assets/Maticni-DwuMOHpO.js",
  "assets/MenadzerRoba-b9sdnkij.js",
  "assets/MjestaTroska-DBB2o5R9.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-CBVjTbRr.js",
  "assets/NabavkaDobavljaci-BjGFccCt.js",
  "assets/Najam-wt7VuUHu.js",
  "assets/NalogGlavnom-sTKvmsoZ.js",
  "assets/NaloziMenadzera-Bk_UbfkI.js",
  "assets/NaloziPlacanja-CQrNYv_k.js",
  "assets/NarudzbeKupaca-BJTlwYXe.js",
  "assets/Nekretnine-CSY9a3F4.js",
  "assets/Neproknjizeni--WGPvxB9.js",
  "assets/Normativi-BYLQe2U0.js",
  "assets/OsDodaci-sExkWMyJ.js",
  "assets/PaketKnjigovodje-EwAzUyMQ.js",
  "assets/Pokazatelji-CiYTLG5h.js",
  "assets/PorezOdbitakForma-hpXavvkl.js",
  "assets/PorezOdbitakPregled-D-9dqcy7.js",
  "assets/Povrati-DTL87wrq.js",
  "assets/PreglediPoslovanja-BZAhoQcK.js",
  "assets/Prigovori-JDFqyCCx.js",
  "assets/PrilagodiMeni-DWGhNSFX.js",
  "assets/Pristigli-Cs808rb6.js",
  "assets/Proizvodnja-CI3slvYP.js",
  "assets/Projekti-BY1N1v3I.js",
  "assets/PutniNalozi-Di8pcDom.js",
  "assets/RadniNalozi-CT0Uze3q.js",
  "assets/RazmjenaFirmi-ChklQ5JL.js",
  "assets/RedoviTroska-B9AN7EH2.js",
  "assets/RobneSeme-D_uAQeN3.js",
  "assets/RobniIzvjestaji-CAUZDZ24.js",
  "assets/RobnoVeze-CIBnnpSB.js",
  "assets/SerijeArtikla-JUI--3Jl.js",
  "assets/ServisPodesavanja-DKznKWlg.js",
  "assets/Teren-BqI2cipC.js",
  "assets/TragIzmjena-DVAcQfgE.js",
  "assets/Ugovori-DxrYJu8Y.js",
  "assets/UlazRobe-B7ZHeBo6.js",
  "assets/UvozNabavka-kbOSaOc0.js",
  "assets/UvozNaloga-Ci3xu0vS.js",
  "assets/Vaga-CJxGTS4W.js",
  "assets/ZaPregled-Djz3DaJv.js",
  "assets/ZastitaPodataka-NaTBMrsh.js",
  "assets/ZatvaranjeKoraci-Bdbl777b.js",
  "assets/ZatvaranjePerioda-BxxX-5Ws.js",
  "assets/Zspnft-Blzmz1xm.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-BOoqQbKU.js",
  "assets/agencijaIzvoz-B0Cc0sbh.js",
  "assets/agencijausluge-B2y5Hlqa.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-BON6eDf1.js",
  "assets/brzoknjizenje-BCQ9TPtW.js",
  "assets/cijene-DdnLwLp_.js",
  "assets/devizno-B_ih96-w.js",
  "assets/dobavljackrug-Dbtct-3S.js",
  "assets/dobavljacpaket-pqStFa9w.js",
  "assets/dobavljacprijem-CvP0J6f3.js",
  "assets/dobavljacteren-Dv5YDm10.js",
  "assets/en-1h8iK_uU.js",
  "assets/firmauzor-B3D0D4lM.js",
  "assets/gkmasovno-Db_hCeco.js",
  "assets/gkneproknjizeno-6Nz4Y2yA.js",
  "assets/googleDrive-Dl5nhZen.js",
  "assets/index-4q8OOU8h.js",
  "assets/index-BEvRbA8H.js",
  "assets/index-CXlUfq_k.css",
  "assets/index-DNzFMgCo.js",
  "assets/index-D_sfx0Vd.js",
  "assets/index-DfnYA2m0.js",
  "assets/index-Kecqe2nD.js",
  "assets/index-ggsP5-uy.js",
  "assets/index-v0V6JlI9.js",
  "assets/izgradnja-Dknbri5R.js",
  "assets/izlaz-docx-BIKcacPw.js",
  "assets/izlaz-html-Ch8Z_sEY.js",
  "assets/izlaz-odt-tsL86tCJ.js",
  "assets/izlaz-rtf-CF6z_VCL.js",
  "assets/izlaz-xls-Cq7IAEs7.js",
  "assets/izlaz-xlsx-Dz5Ihxj1.js",
  "assets/izlaz-xml-CM7F41Gz.js",
  "assets/izvozposebnih-Bp_btCeq.js",
  "assets/jezik-0T1pU0TD.js",
  "assets/jszip.min-BhEP_oy7.js",
  "assets/kasirikasa-Dxtd9dUa.js",
  "assets/kljucevi-B2BUxgs1.js",
  "assets/knjpregled-CNMA6iaz.js",
  "assets/komision-dn5AcO9V.js",
  "assets/kompenzacije-tMhECU6t.js",
  "assets/konsolidacija-Bcs94X_f.js",
  "assets/kontniplanverzije-tmSRzAKl.js",
  "assets/korisnickipregledi-B09aXGgo.js",
  "assets/kupcivpexcel-BHgtqKx1.js",
  "assets/menadzeranaliza-BolPthTE.js",
  "assets/menadzerljudi-CFzWH0Co.js",
  "assets/menadzernabavka-Ca5qu5c0.js",
  "assets/menadzertok-DqKNSHzY.js",
  "assets/menadzervp-DlYYSEvd.js",
  "assets/mjestatroskaizvj-CbbCnAQe.js",
  "assets/mobilijar-ekrani-CJhSQN6A.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mrezalista-CadN_3Ev.js",
  "assets/mtdokumenti-BAOOyueN.js",
  "assets/najam-tGkAdl4t.js",
  "assets/naljepnice-DpBn-XB3.js",
  "assets/naloziMenadzera-DfRSa0eS.js",
  "assets/naloziplacanja-BYz04HxA.js",
  "assets/nekretnine-B_ZTNWg4.js",
  "assets/nlbizvod-0_fJaZ07.js",
  "assets/obrascidodatni-p8lPTEEm.js",
  "assets/obrascivaluta-CZlQkGcf.js",
  "assets/os2714-EHrPy38A.js",
  "assets/paketknj-BL-hBfvz.js",
  "assets/pdf-radnik-5Iub7XIG.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-D_oJTPUV.js",
  "assets/pdfmaterijalno-BINwrFyL.js",
  "assets/pdfnekretnine-jitw6xRM.js",
  "assets/pdfservis-qEc1q6gA.js",
  "assets/pdfzspnft-C80gTYw5.js",
  "assets/pokazatelji-CdYtcqPO.js",
  "assets/pristigli-B4PwWptn.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/rezerve-DgcL7R7a.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robno2714-Bh3ANeGl.js",
  "assets/ru-Cb-LuhCA.js",
  "assets/salterizvod-guDve72o.js",
  "assets/semerobnih-BHn1iPjQ.js",
  "assets/servisnalozi-B19QNHad.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-Cqt97k1p.js",
  "assets/tr-Bk5d6_-j.js",
  "assets/uvoznaloga-u2-6sm5d.js",
  "assets/uvozps-CKmMXdlP.js",
  "assets/vaga-43VRefm3.js",
  "assets/valutaizvjestaji-4Vg6s1wG.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-DRnNXkco.js",
  "assets/web-n28YwnOE.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-D3N0ceNc.js",
  "assets/ziptok-BLPXS0bw.js",
  "assets/zspnft-j0U3Xo8y.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-D_sfx0Vd.js","assets/index-CXlUfq_k.css"]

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
