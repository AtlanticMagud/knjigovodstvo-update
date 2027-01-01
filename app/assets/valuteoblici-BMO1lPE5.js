import{s as z,i9 as E,c as S,i as g,f as m,ba as R,ia as D,f$ as O,ib as M,k as K,d4 as A}from"./index-HzZh5bLh.js";const C=`
EUR||euro||eura||eura||cent||centa||centi||&euro;
USD||američki dolar||američka dolara||američkih dolara||cent||centa||centi||&#36;
GBP||britanska funta||britanske funte||britanskih funti||peni||penija||penija||&pound;
CHF||švajcarski franak||švajcarska franka||švajcarskih franaka||rapen||rapena||rapena||CHF
RSD||dinar||dinara||dinara||para||pare||para||RSD
BAM||konvertibilna marka||konvertibilne marke||konvertibilnih maraka||fening||feninga||feninga||KM
MKD||denar||denara||denara||deni||denija||denija||MKD
TRY||turska lira||turske lire||turskih lira||kuruš||kuruša||kuruša||&#8378;
RUB||rublja||rublje||rubalja||kopejka||kopejke||kopejki||&#8381;
CNY||juan||juana||juana||fen||fena||fena||&yen;
JPY||jen||jena||jena||||||||&yen;
CAD||kanadski dolar||kanadska dolara||kanadskih dolara||cent||centa||centi||C&#36;
AUD||australijski dolar||australijska dolara||australijskih dolara||cent||centa||centi||A&#36;
SEK||švedska kruna||švedske krune||švedskih kruna||ere||ere||era||kr
NOK||norveška kruna||norveške krune||norveških kruna||ere||ere||era||kr
DKK||danska kruna||danske krune||danskih kruna||ere||ere||era||kr
PLN||zlot||zlota||zlota||groš||groša||groša||z&#322;
CZK||češka kruna||češke krune||čeških kruna||haler||halera||halera||K&#269;
HUF||forinta||forinte||forinti||filer||filera||filera||Ft
RON||lej||leja||leja||ban||bana||bana||lei
BGN||lev||leva||leva||stotinka||stotinke||stotinki||&#1083;&#1074;
ILS||šekel||šekela||šekela||agora||agore||agora||&#8362;
AED||dirham||dirhama||dirhama||fils||filsa||filsa||AED
KZT||tenge||tenge||tenge||tijin||tijina||tijina||&#8376;
HRK||kuna||kune||kuna||lipa||lipe||lipa||kn
`,c=Object.fromEntries(C.trim().split(`
`).map(a=>{const[i,e,r,n,t,o,u,b]=a.trim().split("||");return[i,{jed1:e,jed2:r,jed5:n,dio1:t,dio2:o,dio5:u,html:b}]})),f={jed1:"",jed2:"",jed5:"",dio1:"",dio2:"",dio5:"",html:""},s="jed1:Jed1||jed2:Jed2||jed5:Jed5||dio1:Dio1||dio2:Dio2||dio5:Dio5||html:HtmlOznaka".split("||").map(a=>a.split(":")),p=(a,i)=>a?Object.fromEntries(s.map(([e,r])=>[e,a[r]==null?i[e]:String(a[r])])):i;function h(a){return p(m("SELECT * FROM tblValutaDopune WHERE Oznaka=?",[a]),c[a]||f)}function T(){const a=new Map(z("SELECT * FROM tblValutaDopune").map(i=>[String(i.Oznaka),i]));return E(!0).map(i=>({...i,...p(a.get(i.oznaka),c[i.oznaka]||f)}))}function $(a){R("unos",D),g(()=>{const i=String(a.oznaka||"").trim().toUpperCase(),e=O(i);(!e||e.naziv!==a.naziv.trim()||a.simbol!=null&&e.simbol!==a.simbol.trim()||a.decimale!=null&&e.decimale!==a.decimale||a.aktivna!=null&&e.aktivna!==a.aktivna)&&M(a);const r=h(i),n={...r};for(const[o]of s)a[o]!=null&&(n[o]=String(a[o]).trim().slice(0,40));if(s.every(([o])=>n[o]===r[o]))return;if([n.jed1,n.jed2,n.jed5].filter(Boolean).length%3||[n.dio1,n.dio2,n.dio5].filter(Boolean).length%3)throw new Error("Upisuju se sva tri oblika naziva (za 1, 2 i 5).");const t=m("SELECT Izmjena FROM tblValutaDopune WHERE Oznaka=?",[i]);K(`INSERT OR REPLACE INTO tblValutaDopune (Oznaka, ${s.map(o=>o[1]).join(", ")}, Izmjena) VALUES (?,${s.map(()=>"?").join(",")},?)`,[i,...s.map(([o])=>n[o]),A(t==null?void 0:t.Izmjena)])})}const v="nula||jedan||dva||tri||četiri||pet||šest||sedam||osam||devet||deset||jedanaest||dvanaest||trinaest||četrnaest||petnaest||šesnaest||sedamnaest||osamnaest||devetnaest".split("||"),I="||||dvadeset||trideset||četrdeset||pedeset||šezdeset||sedamdeset||osamdeset||devedeset".split("||"),N="||sto||dvjesta||trista||četiristo||petsto||šeststo||sedamsto||osamsto||devetsto".split("||");function l(a,i,e,r){const n=a%10,t=a%100;return n===1&&t!==11?i:n>=2&&n<=4&&(t<12||t>14)?e:r}const k=a=>/a$/.test(a.split(" ")[0]||"");function d(a,i){const e=[],r=a%100;a>=100&&e.push(N[Math.floor(a/100)]);const n=t=>i&&t===1?"jedna":i&&t===2?"dvije":v[t];return r>=20?(e.push(I[Math.floor(r/10)]),r%10&&e.push(n(r%10))):r&&e.push(n(r)),e}function j(a,i=!1){const e=Math.floor(Math.abs(a));if(!e)return v[0];if(e>=1e12)throw new Error("Iznos je prevelik za ispis slovima.");const r=Math.floor(e/1e9),n=Math.floor(e/1e6)%1e3,t=Math.floor(e/1e3)%1e3,o=[];return r&&o.push(...d(r,!0),l(r,"milijarda","milijarde","milijardi")),n&&o.push(...d(n,!1),l(n,"milion","miliona","miliona")),t&&o.push(...t===1?[]:d(t,!0),l(t,"hiljadu","hiljade","hiljada").replace("hiljadu",t===1?"hiljadu":"hiljada")),o.push(...d(e%1e3,i)),o.join(" ")}function F(a,i="EUR"){const e=h(i),r=S(Math.abs(Number(a)||0),2),n=Math.floor(r+1e-9),t=Math.round((r-n)*100),o=`${j(n,k(e.jed1))} ${e.jed1?l(n,e.jed1,e.jed2,e.jed5):i}`,u=t?e.dio1?` i ${j(t,k(e.dio1))} ${l(t,e.dio1,e.dio2,e.dio5)}`:` i ${String(t).padStart(2,"0")}/100`:"";return(Number(a)<0?"minus ":"")+o+u}export{j as brojSlovima,F as iznosSlovima,h as obliciValute,l as oblikUzBroj,$ as snimiValutuSaOblicima,T as valuteSaOblicima};
