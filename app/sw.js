// Service worker za web verziju Knjigovodstva — GENERISAN, ne mijenjati ručno.
// Pravi ga scripts/napravi-sw.mjs poslije svakog build-a.
//
// Uloga: aplikacija mora raditi i bez mreže (u radnji signal zna da padne), a nova
// objava na GitHub Pages-u mora sama stići do telefona. Zato se pri instalaciji
// keširaju svi fajlovi verzije, a stari keševi se brišu pri aktivaciji (osim jednog prethodnog).
const VERZIJA = "2.7.31"
const KES = 'knjigovodstvo-' + VERZIJA
const FAJLOVI = [
  "LICENCE-TRECIH-LICA.txt",
  "assets/Agencija-BJHKO6bL.js",
  "assets/CjenovniciVP-64yiWEHa.js",
  "assets/Devizno-DvTANzsN.js",
  "assets/Dobavljac-Di8nsYPB.js",
  "assets/EuPromet-CVj4NEPm.js",
  "assets/GkKontrole-DtnqFsAP.js",
  "assets/GkMasovno-C6s-CNea.js",
  "assets/GkPartneri-BlC88lsr.js",
  "assets/IzgledIspisa-Bt4ATuWt.js",
  "assets/Izgradnja-D_n6FXdR.js",
  "assets/IzvozPosebnihEvidencija-CJDqSV6T.js",
  "assets/KasaRacuni-DoQLDW9t.js",
  "assets/KaseNalozi-CHZhjd2b.js",
  "assets/Komision-D-EMSpkb.js",
  "assets/Kompenzacije-B9_b6EVm.js",
  "assets/KontniPlanovi-Lr_IGA6r.js",
  "assets/Korisnici-Bi9xMEhR.js",
  "assets/KreditiLizing-DVTIufR7.js",
  "assets/KupciVP-DMUz-isP.js",
  "assets/LjudiMenadzer-Cnq0PBZp.js",
  "assets/Materijal-7sPQbbCK.js",
  "assets/Maticni-EsLYIJlL.js",
  "assets/MenadzerRoba-oGp7Jxkh.js",
  "assets/MjestaTroska-BWVDVSIH.js",
  "assets/Mobilijar-9UH11_h1.css",
  "assets/Mobilijar-gcwoWDhr.js",
  "assets/NabavkaDobavljaci-CZ9FKUbm.js",
  "assets/Najam-BxZT92xU.js",
  "assets/NalogGlavnom-CdADEcX1.js",
  "assets/NaloziMenadzera-B46mkwdR.js",
  "assets/NaloziPlacanja-DITxUjxQ.js",
  "assets/NarudzbeKupaca-C4FkbHJT.js",
  "assets/Nekretnine-BP_3vxYq.js",
  "assets/Normativi-DycYpDiM.js",
  "assets/OsDodaci-BoH8TQPF.js",
  "assets/PaketKnjigovodje-BSExLXi5.js",
  "assets/Pokazatelji-hI_kQ2lC.js",
  "assets/PorezOdbitakForma-fEPE69lP.js",
  "assets/PorezOdbitakPregled-Dg6q74Ls.js",
  "assets/Povrati-CX-dbrjG.js",
  "assets/PreglediPoslovanja-DfpAbf1b.js",
  "assets/Prigovori-DpEdM-Ir.js",
  "assets/PrilagodiMeni-BDEP4m0u.js",
  "assets/Pristigli-sUfqYt5U.js",
  "assets/Proizvodnja-94i3PeQ0.js",
  "assets/Projekti-D5vfVYQE.js",
  "assets/PutniNalozi-CG2-4F-a.js",
  "assets/RadniNalozi-DncXdy4q.js",
  "assets/RazmjenaFirmi-CnHKtJNn.js",
  "assets/RedoviTroska-DCN-Taes.js",
  "assets/RobniIzvjestaji-C_hzYmw0.js",
  "assets/RobnoVeze-Cg5zPfHe.js",
  "assets/SerijeArtikla-TbT1OJBp.js",
  "assets/ServisPodesavanja-BPRdy_qH.js",
  "assets/Teren-tMJggQeC.js",
  "assets/TragIzmjena-eP5yQ_ju.js",
  "assets/Ugovori-_DJnWZFH.js",
  "assets/UlazRobe-u5ktLDVA.js",
  "assets/UvozNabavka-BjIUOGwp.js",
  "assets/UvozNaloga-CNj8B6X1.js",
  "assets/Vaga-zBp-JdKe.js",
  "assets/ZaPregled-DVXcPccY.js",
  "assets/ZastitaPodataka-BzAKb898.js",
  "assets/ZatvaranjePerioda-CxTk9rzh.js",
  "assets/Zspnft-DbdBD9m8.js",
  "assets/_virtual_licence-trecih-lica-yX7bAhEi.js",
  "assets/agencija-D3q4tGDO.js",
  "assets/agencijaIzvoz-1ZUeuUvY.js",
  "assets/agencijausluge-7YLU-1Mz.js",
  "assets/amblem-svijetli-192-CoeYFji2.png",
  "assets/amblem-svijetli-96-BNRmYCi1.png",
  "assets/amblem-tamni-192-Dlvx0PIq.png",
  "assets/amblem-tamni-96-D-JBuMdz.png",
  "assets/bankpdf-BGZ_FhIN.js",
  "assets/brzoknjizenje-B8W0Glcj.js",
  "assets/cijene-Bi3-m6IR.js",
  "assets/devizno-v0Ml0nUZ.js",
  "assets/dobavljackrug-dXNGh_7d.js",
  "assets/dobavljacpaket-BdOeOB_n.js",
  "assets/dobavljacprijem-BJyPtE5I.js",
  "assets/dobavljacteren-CNA6AbN3.js",
  "assets/en-Bzo5yny-.js",
  "assets/firmauzor-B1qug8FC.js",
  "assets/gkmasovno-C0hJTFvW.js",
  "assets/googleDrive-B6bceKco.js",
  "assets/index-8QnxOsAD.js",
  "assets/index-BWEoC1He.css",
  "assets/index-CSyexb4l.js",
  "assets/index-Caj5g9Gp.js",
  "assets/index-CgEv8sGE.js",
  "assets/index-DNzFMgCo.js",
  "assets/index-DkxL8XW3.js",
  "assets/index-ggsP5-uy.js",
  "assets/index-xFsXUmdk.js",
  "assets/izgradnja-BhPIHZ11.js",
  "assets/izvozposebnih-CKFI3gjS.js",
  "assets/jezik-LQzIC_0l.js",
  "assets/kasenalozi-WRnBhMhR.js",
  "assets/kljucevi-DkZudaa4.js",
  "assets/knjpregled-Cp_nuA9c.js",
  "assets/komision-BULUIel6.js",
  "assets/kompenzacije-CO7UjlUH.js",
  "assets/konsolidacija-68y-gV53.js",
  "assets/kontniplanverzije-DmU2xmjN.js",
  "assets/korisnickipregledi-BTDE-cI_.js",
  "assets/kupcivpexcel-DhTOckKl.js",
  "assets/menadzeranaliza-Cry9CoPU.js",
  "assets/menadzerkljuc-D7dsEFYw.js",
  "assets/menadzerljudi-BS-NZiUW.js",
  "assets/menadzernabavka-DsblHQrC.js",
  "assets/menadzerroba-C-uIAhzb.js",
  "assets/menadzertok-CebSVjPX.js",
  "assets/menadzervp-DrgsdtyA.js",
  "assets/mjestatroskaizvj-Dc1CkfOr.js",
  "assets/mobilijar-ekrani-4Rv2tF7B.js",
  "assets/mobilijar-klijent-DezsN_Hf.js",
  "assets/mtdokumenti-5821hOza.js",
  "assets/nabavka2714-D8zt3yNB.js",
  "assets/najam-CTLcEYlQ.js",
  "assets/naljepnice-CuvPrDU9.js",
  "assets/naloziMenadzera-e5-6BZqO.js",
  "assets/naloziplacanja-DW0mT-q5.js",
  "assets/nekretnine-DISr-ejV.js",
  "assets/nlbizvod-CyVPqcMD.js",
  "assets/normativi-Dmr8Hhqx.js",
  "assets/obavezaracuna-CTUpp6cl.js",
  "assets/os2714-utmqEcME.js",
  "assets/paketknj-Cu_E1Ml4.js",
  "assets/pdf-radnik-qNCI87lA.js",
  "assets/pdf.worker-Mx0w3D2U.js",
  "assets/pdfkompenzacije-C8PSwWek.js",
  "assets/pdfmaterijalno-C_jlppYm.js",
  "assets/pdfnekretnine-CqeGH85F.js",
  "assets/pdfservis-g3QDgvan.js",
  "assets/pdfzspnft-B5zn2d71.js",
  "assets/pokazatelji-BJE77PN4.js",
  "assets/povrati-BBsNg5YF.js",
  "assets/pristigli-GemosdjQ.js",
  "assets/proizvodnja-8OOAGbk1.js",
  "assets/razlika-radnik-B-_7vr8T.js",
  "assets/renumeracija-BWcIX-Ao.js",
  "assets/rezerve-D3S6r0qi.js",
  "assets/rezerve-zajednicko-DtFRTQWT.js",
  "assets/robnicijene-saaajmSX.js",
  "assets/robniizvj-CVj4b7Hx.js",
  "assets/robno2714-CE3FrqaF.js",
  "assets/ru-CVch8-J5.js",
  "assets/salterizvod-DdcyPLld.js",
  "assets/servisnalozi-BTV5JBRo.js",
  "assets/sql-wasm-UFUCzYNW.wasm",
  "assets/stavketroska-BbgJuPCb.js",
  "assets/tr-DLsp_1nc.js",
  "assets/ulazrobe-Uk8kmaqN.js",
  "assets/uvoznakalk-CCA51M_K.js",
  "assets/uvoznaloga-BLk9Ifec.js",
  "assets/vaga-DEyTtVHd.js",
  "assets/veza-firmi-zajednicko-BBSgkSs7.js",
  "assets/vp-cijena-zajednicko-W_J0J7rD.js",
  "assets/web-BXJjiGQ6.js",
  "assets/web-DRnNXkco.js",
  "assets/web-Dm9GofvQ.js",
  "assets/web-sfuwvzF6.js",
  "assets/worker.min-32WLk7pY.js",
  "assets/zastitapodataka-Da_TQcfd.js",
  "assets/zspnft-C9OYJFrM.js",
  "assets/zspnftindikatori-DLmgB8yb.js",
  "ikone/favicon-32.png",
  "ikone/ikona-180.png",
  "ikone/ikona-192.png",
  "ikone/ikona-512.png",
  "ikone/ikona-maskable-512.png",
  "index.html",
  "manifest.webmanifest"
]
const OBAVEZNI = ["index.html","assets/index-DkxL8XW3.js","assets/index-BWEoC1He.css"]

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
