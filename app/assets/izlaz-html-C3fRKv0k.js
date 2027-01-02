import{B3 as c,B4 as f,B5 as p,B6 as h}from"./index-LetD4xPW.js";const o=t=>String(Math.round(t*100)/100),$={l:"left",c:"center",d:"right"},m=t=>p(t).replace(/\n/g,"<br>").replace(/ {2}/g," &nbsp;");function j(t,e){const r=[t.vel!==e?`font-size:${o(t.vel)}pt`:"",t.boja?`color:${t.boja}`:""].filter(Boolean).join(";");let i=m(t.t);return t.i&&(i=`<i>${i}</i>`),t.b&&(i=`<b>${i}</b>`),r?`<span style="${r}">${i}</span>`:i}function v(t,e,r,i){const a=[t.vel!==r?`font-size:${o(t.vel)}pt`:"",t.por!=="l"?`text-align:${$[t.por]}`:"",t.fill?`background:${t.fill}`:"",t.boja?`color:${t.boja}`:"",t.b&&!e?"font-weight:bold":"",t.i?"font-style:italic":"",i&&t.n!==void 0?"white-space:nowrap":""].filter(Boolean).join(";"),n=e?"th":"td";return`<${n}${t.span?` colspan="${t.span}"`:""}${t.rs?` rowspan="${t.rs}"`:""}${a?` style="${a}"`:""}>${t.blokovi?b(t.blokovi):m(t.t)}</${n}>`}function u(t){var n,s;const e=t.sirine.reduce((l,d)=>l+d,0)||1,r=((s=(n=t.redovi[t.zaglavlje])==null?void 0:n.find(l=>l))==null?void 0:s.vel)??8,i=(l,d)=>`<tr>${l.map(g=>g?v(g,d,r,t.zaglavlje>0):"").join("")}</tr>`,a=[`<table class="${t.okvir}" style="font-size:${o(r)}pt;width:${o(e)}pt;max-width:100%${t.gore?`;margin-top:${o(t.gore)}pt`:""}${t.dolje?`;margin-bottom:${o(t.dolje)}pt`:""}"><colgroup>${t.sirine.map(l=>`<col style="width:${o(100*l/e)}%">`).join("")}</colgroup>`];t.zaglavlje&&a.push("<thead>",...t.redovi.slice(0,t.zaglavlje).map(l=>i(l,!0)),"</thead>"),a.push("<tbody>");for(let l=t.zaglavlje;l<t.redovi.length;l++)a.push(i(t.redovi[l],!1));return a.push("</tbody></table>"),a.join(`
`)}function b(t){return t.map(e=>{var r;if(e.vrsta==="pasus"){const i=((r=e.dijelovi[0])==null?void 0:r.vel)??9;return`<p style="font-size:${o(i)}pt${e.por!=="l"?`;text-align:${$[e.por]}`:""}${e.gore?`;margin-top:${o(e.gore)}pt`:""}${e.dolje?`;margin-bottom:${o(e.dolje)}pt`:""}">${e.dijelovi.map(a=>j(a,i)).join("")}</p>`}if(e.vrsta==="tabela")return u(e);if(e.vrsta==="kolone"){const i=e.kolone.reduce((a,n)=>a+n.sirina,0)||1;return`<table class="raspored"${e.gore||e.dolje?` style="margin-top:${o(e.gore)}pt;margin-bottom:${o(e.dolje)}pt"`:""}><tr>${e.kolone.map(a=>`<td style="width:${o(100*a.sirina/i)}%">${b(a.blokovi)}</td>`).join("")}</tr></table>`}return e.vrsta==="slika"?`<p style="text-align:${$[e.por]}"><img src="${p(e.podaci)}" alt="" style="width:${o(e.w)}pt;height:${o(e.h)}pt"></p>`:e.vrsta==="linija"?`<hr style="border:0;border-top:${o(e.debljina)}pt solid ${e.boja}">`:'<div class="prelom"></div>'}).join(`
`)}function y(t){const[e,r,i,a]=t.margine,n=t.podnozje.filter(s=>!s.includes(c)&&!s.includes(f)).join(" · ");return`<!DOCTYPE html>
<html lang="${t.jezik==="en"?"en":t.jezik==="de"?"de":"sr-Latn-ME"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p([t.naslov,t.firma.naziv].filter(Boolean).join(" · "))}</title>
<style>
@page{size:A4 ${t.polozeno?"landscape":"portrait"};margin:${o(r)}pt ${o(i)}pt ${o(a)}pt ${o(e)}pt}
body{font-family:Roboto,Arial,Helvetica,sans-serif;font-size:9pt;color:#000;background:#fff;margin:0}
.list{width:${o(h(t))}pt;max-width:100%;margin:0 auto}
p{margin:0;line-height:1.2}
table{border-collapse:collapse;table-layout:fixed;margin:0 auto}
th,td{padding:1.5pt 2.5pt;text-align:left;vertical-align:top;overflow-wrap:anywhere}
.mreza th,.mreza td{border:.4pt solid #B9C6D2}
.linije th,.linije td{border-bottom:.4pt solid #D3DCE6}
.bez th,.bez td{padding:.5pt 2.5pt .5pt 0}
.raspored{width:100%}.raspored>tbody>tr>td{padding:0 4pt 0 0}
thead{display:table-header-group}tr{page-break-inside:avoid}
.prelom{page-break-after:always}
.podnozje{margin-top:14pt;font-size:7pt;color:#5A6B7B}
@media screen{body{padding:${o(r)}pt 12pt}.prelom{border-bottom:1px dashed #B9C6D2;margin:12pt 0}}
@media print{thead th,tbody td{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
</style>
</head>
<body>
<div class="list">
${b(t.blokovi)}
${n?`<p class="podnozje">${p(n)}</p>`:""}
</div>
</body>
</html>
`}export{y as htmlDokumenta};
