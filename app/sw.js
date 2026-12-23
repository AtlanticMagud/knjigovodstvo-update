// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.42"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-DKGMl6pJ.js",
  "assets/CjenovniciVP-CTijKIKv.js",
  "assets/Devizno-CQL94MLR.js",
  "assets/Dobavljac-BpTuqhfI.js",
  "assets/EuPromet-DXw5mxhR.js",
  "assets/GkKontrole-DbVS8fE8.js",
  "assets/GkMasovno-CALiv_1P.js",
  "assets/GkPartneri-B1pgPUzm.js",
  "assets/IzgledIspisa-DcSsPuDH.js",
  "assets/Izgradnja-Di7h6sOj.js",
  "assets/IzvozPosebnihEvidencija-CDLhHeA6.js",
  "assets/KasaRacuni-D2nPVzhL.js",
  "assets/KaseNalozi-b4lWGfvH.js",
  "assets/Komision-VeKaJ0Yi.js",
  "assets/Kompenzacije-DRsoUaa-.js",
  "assets/KontniPlanovi--ZxRkfot.js",
  "assets/Korisnici-Zy89Av1y.js",
  "assets/KreditiLizing-DYu6yB62.js",
  "assets/KupciVP-DQ3mlfa9.js",
  "assets/LjudiMenadzer-D6HlWBgq.js",
  "assets/Materijal-DlEh-UVw.js",
  "assets/Maticni-tqq7aMTP.js",
  "assets/MenadzerRoba-K1D9wszZ.js",
  "assets/MjestaTroska-CpDyGraS.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-p0TqZ0pI.js",
  "assets/NabavkaDobavljaci-DeBdCRry.js",
  "assets/Najam-KcJstIgL.js",
  "assets/NalogGlavnom-C_72u4fG.js",
  "assets/NaloziMenadzera-CpMI-lt-.js",
  "assets/NaloziPlacanja-CbSt669c.js",
  "assets/NarudzbeKupaca-CvbvZaUL.js",
  "assets/Nekretnine-DSqdPiXW.js",
  "assets/Normativi-Dz8YvtaJ.js",
  "assets/OsDodaci-lCaVlbcW.js",
  "assets/PaketKnjigovodje-C-mrkym9.js",
  "assets/Pokazatelji-D2DR2YOT.js",
  "assets/PorezOdbitakForma-DdjRbieM.js",
  "assets/PorezOdbitakPregled-CG_8EzQ7.js",
  "assets/Povrati-JG7Ar4cC.js",
  "assets/PreglediPoslovanja-DlEErYO3.js",
  "assets/Prigovori-BI4G_qfi.js",
  "assets/PrilagodiMeni-BWtHTgPI.js",
  "assets/Pristigli-Cw1hRRKj.js",
  "assets/Proizvodnja-CLDIPvpk.js",
  "assets/Projekti-uCacQ9Fs.js",
  "assets/PutniNalozi-D39ETgbX.js",
  "assets/RadniNalozi-CBSbSeo4.js",
  "assets/RazmjenaFirmi-CtU0XuJ9.js",
  "assets/RedoviTroska-CLySha0T.js",
  "assets/RobniIzvjestaji-C_vf4YLp.js",
  "assets/RobnoVeze-BCu4l2Q4.js",
  "assets/SerijeArtikla-DzejnMs3.js",
  "assets/ServisPodesavanja-BJ1er4MD.js",
  "assets/Teren-CayP2Srw.js",
  "assets/TragIzmjena-CecZJH5e.js",
  "assets/Ugovori-Ook7fkRr.js",
  "assets/UlazRobe-AqB7O-T9.js",
  "assets/UvozNabavka-NvFKcjPo.js",
  "assets/UvozNaloga-Car1VPGh.js",
  "assets/Vaga-Bpyk9G4U.js",
  "assets/ZaPregled-B4dWvfhZ.js",
  "assets/ZastitaPodataka-B8dfQqyP.js",
  "assets/ZatvaranjeKoraci-yw2ekLXp.js",
  "assets/ZatvaranjePerioda-DKukp6Uw.js",
  "assets/Zspnft-DOdbnMI4.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-DVx5VkSL.js",
  "assets/agencijaIzvoz-BHn5k0lQ.js",
  "assets/agencijausluge-Cg4yRWWi.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-yPUttrun.js",
  "assets/brzoknjizenje-CiDpeUDN.js",
  "assets/cijene-D9mfl4wo.js",
  "assets/devizno-ByU7R5sx.js",
  "assets/dobavljackrug-D1k6l2Hi.js",
  "assets/dobavljacpaket-CLm4mh_8.js",
  "assets/dobavljacprijem-1lK-nHpi.js",
  "assets/dobavljacteren-C_w7JJUR.js",
  "assets/en-DtKiEate.js",
  "assets/firmauzor-BS94o5BR.js",
  "assets/gkmasovno-e17P4UR6.js",
  "assets/googleDrive-CajO-CgF.js",
  "assets/index-BFqKBptU.js",
  "assets/index-BJD7LX-T.js",
  "assets/index-BWEoC1He.css",
  "assets/index-BvBT6v-r.js",
  "assets/index-D7kAhhyH.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-DQu5-sJU.js",
  "assets/index-DcStW0o5.js",
  "assets/index-ggsP5-uy.js",
  "assets/izgradnja-DJa5UaAu.js",
  "assets/izvozposebnih-ggVHT9kb.js",
  "assets/jezik-DfHpGHH6.js",
  "assets/kasirikasa-CUPGRluX.js",
  "assets/kljucevi-kaxxKAsc.js",
  "assets/knjpregled-DKeSZyv1.js",
  "assets/komision-Dk5GbbJD.js",
  "assets/kompenzacije-CawXK7Tk.js",
  "assets/konsolidacija-Bhz2VeyB.js",
  "assets/kontniplanverzije-BWAOZWbD.js",
  "assets/korisnickipregledi-Dvo3vqcj.js",
  "assets/kupcivpexcel-BugviJtu.js",
  "assets/menadzeranaliza-DFnKDujc.js",
  "assets/menadzerljudi-oOIRyaGQ.js",
  "assets/menadzernabavka-D6TabYmm.js",
  "assets/menadzertok-CQs_xbzu.js",
  "assets/menadzervp-D5oiHy-9.js",
  "assets/mjestatroskaizvj-CA_JGIaC.js",
  "assets/mobilijar-ekrani-Dn2xUsvk.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-Cr2d59Vb.js",
  "assets/nabavka2714-tKH2MJVd.js",
  "assets/najam-C2n-j2Zm.js",
  "assets/naljepnice-BYjQFpOl.js",
  "assets/naloziMenadzera-DF7ctMeZ.js",
  "assets/naloziplacanja-96DnZzjE.js",
  "assets/nekretnine-f0IbS6HN.js",
  "assets/nlbizvod-BFrK7_GM.js",
  "assets/normativi-CdjdcbLL.js",
  "assets/obavezaracuna-CtwSsiJT.js",
  "assets/os2714-DeLmP8sp.js",
  "assets/paketknj-w03awfv3.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-CdbX7JNA.js",
  "assets/pdfmaterijalno-B2tK6OeX.js",
  "assets/pdfnekretnine-D0SPLyXp.js",
  "assets/pdfservis-gch3gu8i.js",
  "assets/pdfzspnft-CD0hsImd.js",
  "assets/pokazatelji-BAfqYtUW.js",
  "assets/povrati-CqVWptZS.js",
  "assets/pristigli-ByUIgDFC.js",
  "assets/proizvodnja-BA_liOSm.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-BxqJds5n.js",
  "assets/rezerve-DqitvT62.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-B9lw83cF.js",
  "assets/robniizvj-D6HGqkvL.js",
  "assets/robno2714-D1iHkjJA.js",
  "assets/ru-5NK6aPm8.js",
  "assets/salterizvod-CiXFYS9a.js",
  "assets/servisnalozi-T6BjbMxn.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-D72gZIaA.js",
  "assets/tr-F77TNBY_.js",
  "assets/ulazrobe-DtnobkXP.js",
  "assets/uvoznakalk-D-TF828M.js",
  "assets/uvoznaloga-BgDro2jY.js",
  "assets/uvozps-Bmk4nmqh.js",
  "assets/vaga-_OqZQ40M.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-DRnNXkco.js",
  "assets/web-SirpiGV7.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-IVHRO3-U.js",
  "assets/zspnft-BDNK2B22.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-BJD7LX-T.js","assets/index-BWEoC1He.css"]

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
