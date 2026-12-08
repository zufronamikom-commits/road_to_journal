/* ===== Logo SVG bawaan (XAU, perak, Nasdaq, S&P, Dow) ===== */
const LG=(()=>{
const U=s=>'data:image/svg+xml;utf8,'+encodeURIComponent(s),
X='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">',
D=(id,a,b,v)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${v?0:1}" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`,
metal=(a,b,c)=>U(`${X}<defs>${D('b',a,b)}${D('g','#ffffff',c,1)}</defs><circle cx="24" cy="24" r="24" fill="url(#b)"/><g fill="url(#g)" stroke="rgba(0,0,0,.28)" stroke-width=".8" stroke-linejoin="round"><path d="M18 13h12l3 9H15z"/><path d="M9 25h12l3 8H6z"/><path d="M27 25h12l3 8H24z"/></g></svg>`),
txt=(a,b,t,s)=>U(`${X}<defs>${D('b',a,b)}</defs><circle cx="24" cy="24" r="24" fill="url(#b)"/><text x="24" y="${24+s*.36}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="${s}" fill="#fff">${t}</text></svg>`),
gold=metal('#fbd34d','#c58a06','#f3c13a'),silver=metal('#e5e7eb','#8a94a3','#b8c0cc'),
nq=U(`${X}<defs>${D('b','#27c0f5','#0a6cc0')}</defs><circle cx="24" cy="24" r="24" fill="url(#b)"/><path d="M15 34V14l18 20V14" fill="none" stroke="#fff" stroke-width="4.6" stroke-linejoin="miter" stroke-miterlimit="10"/></svg>`),
sp=txt('#ef4444','#a31515','S&amp;P',14),dj=txt('#3b82f6','#1e3a8a','DJ',15),m={};
[[['XAUUSD','XAUEUR','GC','MGC'],gold],[['XAGUSD','SI'],silver],[['NQ','MNQ','US100','NAS100','USTEC'],nq],[['ES','MES','US500','SPX500'],sp],[['YM','MYM','US30','DJ30'],dj]].forEach(r=>r[0].forEach(k=>m[k]=r[1]));
return m})();


/* =====================================================================
   05-config.js  —  Pengaturan yang biasa diubah
   ===================================================================== */

/* URL backend broker. Kosong = mode demo (data contoh). */
const BROKER_API='';

/* Folder gambar/video background sertifikat (mis. 'bg/'). Kosong = satu folder dengan index.html.
   Buka lewat server (http://localhost / hosting), bukan file://, supaya PNG/video bisa diunduh. */
const BG_DIR='';

/* Banner sponsor di halaman Account (carousel). */
const SPONSORS=[{img:'sponsor/laven.jpg',c:'#f59e0b',ink:'#2a1503',logo:'https://zufronamikom-commits.github.io/toko_gantungan_kunci/logo.png',tag:'LAVEN ACRYLIC & DESIGN HOUSE',h:'Gantungan akrilik untuk para trader',sub:'Akrilik premium · cetak UV · kirim ke seluruh Indonesia',btn:'Pesan Sekarang',url:'https://zufronamikom-commits.github.io/toko_gantungan_kunci/'},
{img:'sponsor/portofolio.jpg',c:'#3ecf8e',ink:'#04120b',tag:'PORTFOLIO',h:'ZUFRONSMT',sub:'Web Developer dan Forex Trader',btn:'Lihat Portofolio',url:'https://zufronamikom-commits.github.io/portofolio/'},
{img:'sponsor/discord.jpg',c:'#5865F2',ink:'#ffffff',logo:'https://cdn.simpleicons.org/discord/ffffff',tag:'DISCORD',h:'Road to Funded Account $1M',sub:'Komunitas trader: sharing dan diskusi bareng',btn:'Gabung Discord',url:'https://discord.gg/rfwJd9gJe7'},
{img:'sponsor/whatsapp.jpg',c:'#25D366',ink:'#04210f',logo:'https://cdn.simpleicons.org/whatsapp/ffffff',tag:'WHATSAPP',h:'Grup Trader WhatsApp',sub:'Info dan diskusi trading harian',btn:'Gabung WhatsApp',url:'https://chat.whatsapp.com/Ltv6VmRCsJjD66jRGMFUgY'}];


/* =====================================================================
   DATABASE SIMBOL + LOGO + PENCARIAN PAIR
   Logo sendiri: taruh file di logos/pair/<SIMBOL>.png
   ===================================================================== */
const SYM=(()=>{
const CF={USD:'us',EUR:'eu',GBP:'gb',JPY:'jp',AUD:'au',NZD:'nz',CAD:'ca',CHF:'ch',CNH:'cn',SGD:'sg',HKD:'hk',MXN:'mx',ZAR:'za',TRY:'tr',NOK:'no',SEK:'se',IDR:'id',INR:'in',THB:'th',PLN:'pl',KRW:'kr'};
const CN={USD:'US Dollar',EUR:'Euro',GBP:'British Pound',JPY:'Japanese Yen',AUD:'Australian Dollar',NZD:'New Zealand Dollar',CAD:'Canadian Dollar',CHF:'Swiss Franc',CNH:'Chinese Yuan',SGD:'Singapore Dollar',HKD:'Hong Kong Dollar',MXN:'Mexican Peso',ZAR:'South African Rand',TRY:'Turkish Lira',NOK:'Norwegian Krone',SEK:'Swedish Krona',IDR:'Indonesian Rupiah',INR:'Indian Rupee',THB:'Thai Baht',PLN:'Polish Zloty',KRW:'South Korean Won'};
const DB=[],M={};
const add=(s,n,c,l)=>{const e={s,n,c,l};DB.push(e);M[s]=e};
const bd=(l,c1,c2,k)=>({t:'b',l,c:[c1,c2],k:k||'#fff'});
/* Forex */
'EURUSD GBPUSD USDJPY USDCHF USDCAD AUDUSD NZDUSD EURGBP EURJPY EURCHF EURAUD EURCAD EURNZD GBPJPY GBPCHF GBPAUD GBPCAD GBPNZD AUDJPY AUDCAD AUDCHF AUDNZD NZDJPY NZDCAD NZDCHF CADJPY CADCHF CHFJPY USDSGD USDHKD USDMXN USDZAR USDTRY USDNOK USDSEK USDCNH USDIDR USDINR USDTHB USDPLN USDKRW'.split(' ').forEach(s=>add(s,CN[s.slice(0,3)]+' / '+CN[s.slice(3)],'Forex',{t:'fx',a:s.slice(0,3),b:s.slice(3)}));
/* Metal */
add('XAUUSD','Gold / US Dollar','Metals',bd('Au','#fde68a','#b8860b','#3b2a00'));
add('XAUEUR','Gold / Euro','Metals',bd('Au','#fde68a','#b8860b','#3b2a00'));
add('XAGUSD','Silver / US Dollar','Metals',bd('Ag','#f1f5f9','#94a3b8','#1e293b'));
add('XPTUSD','Platinum / US Dollar','Metals',bd('Pt','#e2e8f0','#64748b','#0f172a'));
add('XPDUSD','Palladium / US Dollar','Metals',bd('Pd','#cbd5e1','#475569','#0f172a'));
/* Komoditas */
[['USOIL','WTI Crude Oil','Oil','#374151','#111827'],['UKOIL','Brent Crude Oil','Oil','#374151','#111827'],['XTIUSD','WTI Crude Oil / US Dollar','Oil','#374151','#111827'],['XBRUSD','Brent Oil / US Dollar','Oil','#374151','#111827'],['NGAS','Natural Gas','Gas','#60a5fa','#1d4ed8'],['COPPER','Copper','Cu','#fb923c','#9a3412'],['WHEAT','Wheat','Wh','#fcd34d','#b45309'],['CORN','Corn','Cn','#facc15','#a16207'],['SOYBEAN','Soybean','Sy','#a3e635','#4d7c0f'],['COFFEE','Coffee','Cf','#a16207','#451a03'],['SUGAR','Sugar','Su','#f9a8d4','#be185d'],['COCOA','Cocoa','Co','#92400e','#451a03'],['COTTON','Cotton','Ct','#e2e8f0','#64748b']].forEach(a=>add(a[0],a[1],'Commodities',bd(a[2],a[3],a[4])));
/* Indeks */
const NQ=bd('↗','#38bdf8','#1d6fe0'),SP=bd('S&P','#ef4444','#b91c1c'),DJ=bd('DJ','#3b82f6','#1e3a8a'),fg=cc=>({t:'f',cc});
[['US100','Nasdaq 100',NQ],['NAS100','Nasdaq 100',NQ],['USTEC','Nasdaq 100 (Tech)',NQ],['US500','S&P 500',SP],['SPX500','S&P 500',SP],['US30','Dow Jones 30',DJ],['DJ30','Dow Jones 30',DJ],['US2000','Russell 2000',bd('R2K','#a855f7','#6b21a8')],['VIX','Volatility Index',bd('VIX','#f59e0b','#92400e')],['GER40','DAX 40 Germany',fg('de')],['DE40','DAX 40 Germany',fg('de')],['UK100','FTSE 100 UK',fg('gb')],['FRA40','CAC 40 France',fg('fr')],['EU50','Euro Stoxx 50',fg('eu')],['JP225','Nikkei 225 Japan',fg('jp')],['HK50','Hang Seng Hong Kong',fg('hk')],['AUS200','ASX 200 Australia',fg('au')],['CHINA50','China A50',fg('cn')],['ES35','IBEX 35 Spain',fg('es')],['SWI20','SMI 20 Switzerland',fg('ch')]].forEach(a=>add(a[0],a[1],'Indices',a[2]));
/* Futures */
[['NQ','Nasdaq 100 Futures',NQ],['MNQ','Micro Nasdaq 100 Futures',NQ],['ES','S&P 500 Futures',SP],['MES','Micro S&P 500 Futures',SP],['YM','Dow Futures',DJ],['MYM','Micro Dow Futures',DJ],['RTY','Russell 2000 Futures',bd('R2K','#a855f7','#6b21a8')],['M2K','Micro Russell 2000 Futures',bd('R2K','#a855f7','#6b21a8')],['GC','Gold Futures',bd('Au','#fde68a','#b8860b','#3b2a00')],['MGC','Micro Gold Futures',bd('Au','#fde68a','#b8860b','#3b2a00')],['SI','Silver Futures',bd('Ag','#f1f5f9','#94a3b8','#1e293b')],['CL','Crude Oil Futures',bd('Oil','#374151','#111827')],['MCL','Micro Crude Oil Futures',bd('Oil','#374151','#111827')],['NG','Natural Gas Futures',bd('Gas','#60a5fa','#1d4ed8')],['ZB','30Y T-Bond Futures',bd('ZB','#64748b','#1e293b')],['ZN','10Y T-Note Futures',bd('ZN','#64748b','#1e293b')],['6E','Euro FX Futures',fg('eu')],['6B','British Pound Futures',fg('gb')],['6J','Japanese Yen Futures',fg('jp')],['6A','Australian Dollar Futures',fg('au')]].forEach(a=>add(a[0],a[1],'Futures',a[2]));
/* Crypto */
const coin=(t,n,c)=>{const sp={t:'i',u:'https://cdn.jsdelivr.net/gh/spothq/cryptocurrency-icons@master/128/color/'+t.toLowerCase()+'.png',l:t.slice(0,3),c:[c,c]};add(t+'USDT',n+' / Tether','Crypto',sp);add(t+'USD',n+' / US Dollar','Crypto',sp)};
[['BTC','Bitcoin','#f7931a'],['ETH','Ethereum','#627eea'],['BNB','BNB','#f3ba2f'],['SOL','Solana','#9945ff'],['XRP','XRP','#23292f'],['ADA','Cardano','#0033ad'],['DOGE','Dogecoin','#c2a633'],['AVAX','Avalanche','#e84142'],['DOT','Polkadot','#e6007a'],['POL','Polygon','#8247e5'],['LINK','Chainlink','#2a5ada'],['LTC','Litecoin','#345d9d'],['TRX','Tron','#ff060a'],['SHIB','Shiba Inu','#f00500'],['TON','Toncoin','#0098ea'],['ATOM','Cosmos','#2e3148'],['UNI','Uniswap','#ff007a'],['XLM','Stellar','#14b6e7'],['NEAR','NEAR Protocol','#111'],['APT','Aptos','#111'],['ARB','Arbitrum','#28a0f0'],['OP','Optimism','#ff0420'],['SUI','Sui','#4da2ff'],['PEPE','Pepe','#4c9a2a'],['INJ','Injective','#00b2ff'],['FIL','Filecoin','#0090ff'],['ETC','Ethereum Classic','#328332'],['BCH','Bitcoin Cash','#8dc351'],['AAVE','Aave','#b6509e'],['HBAR','Hedera','#222'],['ICP','Internet Computer','#29abe2'],['RUNE','THORChain','#33ff99'],['WLD','Worldcoin','#111'],['TIA','Celestia','#7b2bf9'],['SEI','Sei','#9b1c1c'],['FET','Fetch.ai','#1d2951']].forEach(a=>coin(a[0],a[1],a[2]));
/* Saham dan ETF */
[['AAPL','Apple','apple.com'],['MSFT','Microsoft','microsoft.com'],['GOOGL','Alphabet (Google)','google.com'],['AMZN','Amazon','amazon.com'],['NVDA','NVIDIA','nvidia.com'],['META','Meta Platforms','meta.com'],['TSLA','Tesla','tesla.com'],['NFLX','Netflix','netflix.com'],['AMD','AMD','amd.com'],['INTC','Intel','intel.com'],['ORCL','Oracle','oracle.com'],['ADBE','Adobe','adobe.com'],['CRM','Salesforce','salesforce.com'],['PYPL','PayPal','paypal.com'],['UBER','Uber','uber.com'],['DIS','Walt Disney','disney.com'],['BA','Boeing','boeing.com'],['JPM','JPMorgan Chase','jpmorganchase.com'],['V','Visa','visa.com'],['MA','Mastercard','mastercard.com'],['WMT','Walmart','walmart.com'],['KO','Coca-Cola','coca-cola.com'],['PEP','PepsiCo','pepsico.com'],['MCD','McDonald\'s','mcdonalds.com'],['NKE','Nike','nike.com'],['XOM','Exxon Mobil','exxonmobil.com'],['CVX','Chevron','chevron.com'],['PFE','Pfizer','pfizer.com'],['JNJ','Johnson & Johnson','jnj.com'],['COIN','Coinbase','coinbase.com'],['PLTR','Palantir','palantir.com'],['SHOP','Shopify','shopify.com'],['BABA','Alibaba','alibaba.com'],['TSM','TSMC','tsmc.com'],['SMCI','Super Micro Computer','supermicro.com'],['MSTR','MicroStrategy','strategy.com'],['BBCA','Bank Central Asia','bca.co.id'],['BBRI','Bank Rakyat Indonesia','bri.co.id'],['TLKM','Telkom Indonesia','telkom.co.id'],['GOTO','GoTo Gojek Tokopedia','gotocompany.com']].forEach(a=>add(a[0],a[1],'Stocks',{t:'i',u:'https://www.google.com/s2/favicons?domain='+a[2]+'&sz=128',l:a[0].slice(0,2),c:['#fff','#e5e7eb'],k:'#111'}));
[['SPY','SPDR S&P 500 ETF','#ef4444'],['QQQ','Invesco QQQ (Nasdaq 100)','#38bdf8'],['IWM','iShares Russell 2000','#a855f7'],['DIA','SPDR Dow Jones ETF','#3b82f6'],['GLD','SPDR Gold Shares','#d4a017'],['TLT','iShares 20+Y Treasury','#64748b']].forEach(a=>add(a[0],a[1],'ETF',bd(a[0].slice(0,3),a[2],'#111')));
const hc=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))%360;return'hsl('+h+',55%,42%)'};
const base=s=>String(s||'').toUpperCase().split(/[^A-Z0-9]/)[0];
const infer=s=>{const b=base(s);if(M[b])return M[b].l;
if(/^[A-Z]{6}$/.test(b)&&CF[b.slice(0,3)]&&CF[b.slice(3)])return{t:'fx',a:b.slice(0,3),b:b.slice(3)};
const q=b.match(/^([A-Z0-9]{2,10}?)(USDT|USDC|BUSD|USD)$/);
if(q)return{t:'i',u:'https://cdn.jsdelivr.net/gh/spothq/cryptocurrency-icons@master/128/color/'+q[1].toLowerCase()+'.png',l:q[1].slice(0,3),c:[hc(q[1]),'#111']};
return{t:'b',l:(b||'?').slice(0,3),c:[hc(b||'?'),'#111'],k:'#fff'}};
const POP='XAUUSD EURUSD GBPUSD USDJPY BTCUSDT ETHUSDT US100 US30 NQ ES AAPL TSLA'.split(' ');
return{CF,DB,M,base,infer,POP}})();
const symFlag=(c,w)=>'https://flagcdn.com/w'+(w||40)+'/'+c+'.png';
function slogo(sym){const sp=SYM.infer(sym),b=SYM.base(sym),im=u=>`<img src="${u}" alt="" loading="lazy" onload="this.parentNode.classList.add('ok')" onerror="this.remove()">`;let h;
if(LG[b])h=`<span class="sl">${im(LG[b])}</span>`;else if(sp.t=='fx')h=`<span class="slp"><span class="sl">${im(symFlag(SYM.CF[sp.a]))}</span><span class="sl">${im(symFlag(SYM.CF[sp.b]))}</span></span>`;
else if(sp.t=='f')h=`<span class="sl">${im(symFlag(sp.cc))}</span>`;
else h=`<span class="sl" style="background:linear-gradient(145deg,${sp.c[0]},${sp.c[1]});color:${sp.k||'#fff'}">${esc(sp.l)}${sp.t=='i'?im(sp.u):''}</span>`;
return`<span class="slw">${h}<img class="slc" src="logos/pair/${b}.png" alt="" onload="this.parentNode.classList.add('cu')" onerror="this.remove()"></span>`}
function symRes(q){q=(q||'').trim().toUpperCase();if(!q)return SYM.POP.map(s=>SYM.M[s]).filter(Boolean);
const a=[],b=[];for(const e of SYM.DB){if(e.s.startsWith(q))a.push(e);else if(e.s.includes(q)||e.n.toUpperCase().includes(q)||e.c.toUpperCase().includes(q))b.push(e)}return a.concat(b).slice(0,40)}
function symField(){return`<div class="f sf"><label>Trading Pair / Symbol</label><div class="sfw"><span class="sfi" id="sfi">${S.form.sym?slogo(S.form.sym):''}</span><input id="symin" autocomplete="off" autocapitalize="characters" placeholder="XAU, EURUSD, BTC, AAPL…" value="${esc(S.form.sym)}" oninput="symType(this.value)" onfocus="symShow(this.value)" onblur="setTimeout(symHide,150)"></div><div class="sfl" id="sfl" hidden></div></div>`}
function symShow(v){const l=$('#sfl');if(!l)return;const r=symRes(v);l.innerHTML=r.length?r.map(e=>`<div class="sfo" onmousedown="symPick('${e.s}')">${slogo(e.s)}<span class="sfn"><b>${e.s}</b><small>${esc(e.n)}</small></span><span class="sfc">${e.c}</span></div>`).join(''):`<div class="sm" style="padding:10px">${L('Tidak ada di daftar. Simbol yang kamu ketik tetap dipakai.','Not in the list. The symbol you typed will still be used.')}</div>`;l.hidden=false}
function symHide(){const l=$('#sfl');if(l)l.hidden=true}
function symType(v){S.form.sym=v.toUpperCase();const i=$('#sfi');if(i)i.innerHTML=v.trim()?slogo(v):'';symShow(v)}
function symPick(s){S.form.sym=s;const i=$('#symin');if(i)i.value=s;const f=$('#sfi');if(f)f.innerHTML=slogo(s);symHide()}


/* =====================================================================
   20-state.js  —  Konstanta, state global S, bahasa L(), localStorage
   ===================================================================== */

const $=s=>document.querySelector(s),TODAY=(d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'))(new Date()),KEY='rtj_v3';
/* pengaturan tambahan (tersimpan terpisah: rtj_v3_set) */
const SD={dir:'Buy',sess:'London',emo:'Disciplined',start:'dashboard',hide:0,tz:'Asia/Jakarta',df:'DD/MM/YYYY',plan:'free',bill:'month',nt:{dd:1,tg:1,cf:1}},SETK=KEY+'_set';
const SET=(()=>{let j={};try{j=JSON.parse(localStorage.getItem(SETK)||'{}')||{}}catch(e){}return{...SD,...j,nt:{...SD.nt,...(j.nt||{})}}})();
const saveSet=()=>{try{localStorage.setItem(SETK,JSON.stringify(SET))}catch(e){toast('Penyimpanan penuh, export data kamu')}};
const IC={dashboard:'<rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/>',analytics:'<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',journal:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',add:'<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',strategies:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',notes:'<path d="M5 3h10l4 4v14H5z"/><path d="M9 12h6M9 16h6"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',up:'<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',account:'<path d="M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 7V6a2 2 0 0 1 2-2h12"/><circle cx="16.5" cy="13.5" r="1"/>'};
const ic=k=>`<svg class="i" viewBox="0 0 24 24">${IC[k]}</svg>`;
const NAV=[['dashboard','Dashboard'],['account','Account'],['analytics','Analytics'],['journal','Journal'],['add','Add Trade'],['strategies','Strategies'],['notes','Notes'],['calendar','P&L Calendar'],['settings','Settings']];
const CUR={USD:'$',IDR:'Rp',EUR:'€',JPY:'¥',GBP:'£'},NM={XAUUSD:'Gold / US Dollar',EURUSD:'Euro / US Dollar',GBPUSD:'British Pound / US Dollar',NQ:'Nasdaq 100 Futures',ES:'S&P 500 Futures',GC:'Gold Futures'};
const TYPES=['Funded Account','Evaluation','Personal Account','Demo'],MON=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
/* Data awal kosong. Data tersimpan di localStorage masing-masing browser. */
const ACC={'My Account':{bal:10000,dd:1000,type:'Personal Account',ddType:'static',target:0,t:[]}};
const nf=()=>({dir:SET.dir,sess:SET.sess,emo:SET.emo,date:TODAY});
const S={page:'dashboard',acc:'My Account',cur:'USD',mode:'basic',tags:[],form:nf(),edit:null,q:'',res:'all',ses:'all',sort:['date',-1],pg:0,sel:TODAY,rng:'all',strat:null,rules:{},zone:'shot',cm:[+TODAY.slice(0,4),+TODAY.slice(5,7)-1],notes:[],lang:'id',country:'ID',theme:'dark',prof:{name:'',user:''},pf:null,cd:false,cq:''};
/* bahasa: L(indonesia, english) */
const L=(a,b)=>S.lang=='en'?b:a;
const MONE=['January','February','March','April','May','June','July','August','September','October','November','December'],WDI=['Min','Sen','Sel','Rab','Kam','Jum','Sab','Total'],WDE=['Sun','Mon','Tue','Wed','Thu','Fri','Sat','Total'];
const MN=()=>S.lang=='en'?MONE:MON,WD=()=>S.lang=='en'?WDE:WDI;
/* persistence */
function save(){try{localStorage.setItem(KEY,JSON.stringify({ACC,notes:S.notes,rules:S.rules,cur:S.cur,acc:S.acc,pref:{lang:S.lang,country:S.country,theme:S.theme,prof:S.prof}}))}catch(e){toast('Penyimpanan penuh, export data kamu')}}
function load(){try{const j=JSON.parse(localStorage.getItem(KEY)||'null');if(!j||!j.ACC||!Object.keys(j.ACC).length)return;Object.keys(ACC).forEach(k=>delete ACC[k]);Object.assign(ACC,j.ACC);S.notes=j.notes||S.notes;S.rules=j.rules||{};S.cur=j.cur||'USD';const p=j.pref||{};S.lang=p.lang=='en'?'en':'id';S.country=p.country||'ID';S.theme=p.theme=='light'?'light':'dark';S.prof=p.prof||S.prof;S.acc=ACC[j.acc]?j.acc:Object.keys(ACC)[0]}catch(e){}}
addEventListener('beforeunload',save);
const T=()=>ACC[S.acc].t,sum=a=>a.reduce((x,y)=>x+y,0),cls=v=>v>=0?'gn':'rd',esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const fm=v=>(v<0?'-':'+')+CUR[S.cur]+Math.abs(v).toLocaleString('en-US'),fm2=v=>(v<0?'-':'+')+CUR[S.cur]+Math.abs(v).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}),fa=v=>CUR[S.cur]+v.toLocaleString('en-US');
const latest=()=>T().map(x=>x.date).sort().pop()||TODAY,wk=()=>{const l=latest();return sum(T().filter(x=>(new Date(l)-new Date(x.date))/864e5<7).map(x=>x.pnl))},mo=()=>{const l=latest();return sum(T().filter(x=>x.date.slice(0,7)==l.slice(0,7)).map(x=>x.pnl))};
function st(t){const w=t.filter(x=>x.pnl>0),l=t.filter(x=>x.pnl<0),tot=sum(t.map(x=>x.pnl));let eq=ACC[S.acc].bal,pk=eq,dd=0;t.slice().sort((a,b)=>a.date.localeCompare(b.date)).forEach(x=>{eq+=x.pnl;pk=Math.max(pk,eq);dd=Math.max(dd,pk-eq)});return{tot,wr:t.length?Math.round(w.length/t.length*100):0,n:t.length,w:w.length,l:l.length,bw:Math.max(0,...t.map(x=>x.pnl)),bl:Math.min(0,...t.map(x=>x.pnl)),pf:l.length?(sum(w.map(x=>x.pnl))/Math.abs(sum(l.map(x=>x.pnl)))).toFixed(2):'–',rr:t.length?(sum(t.map(x=>Math.abs(x.rr)))/t.length).toFixed(1):'0',dd,eq:ACC[S.acc].bal+tot,aw:w.length?Math.round(sum(w.map(x=>x.pnl))/w.length):0,al:l.length?Math.round(sum(l.map(x=>x.pnl))/l.length):0}}
const card=(l,v,c='')=>`<div class="card"><div class="lab">${l}</div><div class="big ${c}">${v}</div></div>`;
const empty=m=>`<div class="empty"><div style="font-size:30px">◌</div><p>${m}</p><button class="btn y" onclick="newTrade()">+ Add your first trade</button></div>`;


/* =====================================================================
   30-calc.js  —  Gauge/donut/bar, equity curve, drawdown & alert
   ===================================================================== */

const gauge=(lab,p,col,txt,sub)=>{p=Math.max(0,Math.min(100,+p||0));const G=251.33;return`<div class="card gcard"><div class="lab">${lab}</div><svg class="gg2" viewBox="0 0 200 112"><path class="gtr" d="M20 100A80 80 0 0 1 180 100"/><path class="gfl" d="M20 100A80 80 0 0 1 180 100" style="stroke:${col};stroke-dasharray:${(G*p/100).toFixed(1)} ${G}"/><text x="100" y="96" text-anchor="middle" class="gtx" style="fill:${col}">${txt}</text></svg><div class="sm gsub">${sub||''}</div></div>`};
const DPAL=['#6fcf9f','#7cc4ea','#e8b863','#b48be0','#e58a87','#5fc4b8','#d8c25e','#e08db8','#8c97a8'];
function pairDonut(){const m={};T().forEach(x=>m[x.sym]=(m[x.sym]||0)+1);let a=Object.entries(m).sort((p,q)=>q[1]-p[1]);const n=T().length,np=a.length;if(!n)return'';
if(a.length>8){const rest=a.slice(8).reduce((t,x)=>t+x[1],0);a=a.slice(0,8).concat([['Lainnya',rest]])}
const C=2*Math.PI*44;let off=0;
const seg=a.map((x,i)=>{const l=x[1]/n*C,d=Math.max(0,l-(a.length>1?1.5:0)),r=`<circle class="dseg" cx="60" cy="60" r="44" stroke="${DPAL[i%DPAL.length]}" stroke-dasharray="${d.toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}"/>`;off+=l;return r}).join('');
return`<div class="dnw"><svg class="dn" viewBox="0 0 120 120">${seg}<text x="60" y="58" text-anchor="middle" class="dnb">${n}</text><text x="60" y="70" text-anchor="middle" class="dns">trade</text><text x="60" y="80" text-anchor="middle" class="dns">${np} pair</text></svg><div class="dlg">${a.map((x,i)=>`<div class="dli"><i style="background:${DPAL[i%DPAL.length]}"></i><span>${esc(x[0])}</span><b>${x[1]}</b></div>`).join('')}</div></div>`}
function by(k,multi){const m={};T().forEach(x=>(multi?x[k]:[x[k]]).forEach(g=>{m[g]=(m[g]||0)+x.pnl}));return Object.entries(m).sort((a,b)=>b[1]-a[1])}
const bars=(a,l)=>pb(a,l);
let EC;
function curve(){const all=T().slice().sort((a,b)=>a.date.localeCompare(b.date)),last=new Date(all[all.length-1].date),days={week:7,month:30,all:9999}[S.rng],inR=x=>(last-new Date(x.date))/864e5<days,t=all.filter(inR);let e=ACC[S.acc].bal+sum(all.filter(x=>!inR(x)).map(x=>x.pnl));const p=[e];t.forEach(x=>p.push(e+=x.pnl));
const W=800,H=260,mn=Math.min(...p),mx=Math.max(...p),r=(mx-mn)||1,xy=p.map((v,i)=>[44+i/(p.length-1||1)*(W-56),H-24-(v-mn)/r*(H-60)]);EC={t,p,xy,W};const ln=xy.map(a=>a.join(',')).join(' ');
return`<svg viewBox="0 0 ${W} ${H}" id="ec" style="width:100%;height:auto;touch-action:none;cursor:crosshair" onpointermove="ecm(event)" onpointerdown="ecm(event)"><defs><linearGradient id="gg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--gn)" stop-opacity=".22"/><stop offset="1" stop-color="var(--gn)" stop-opacity="0"/></linearGradient></defs>${[0,1,2,3].map(i=>`<line x1="44" x2="${W-8}" y1="${36+i*(H-60)/3}" y2="${36+i*(H-60)/3}" stroke="var(--bd)"/>`).join('')}<text x="0" y="40" font-size="11" fill="var(--mu)">${fa(mx)}</text><text x="0" y="${H-20}" font-size="11" fill="var(--mu)">${fa(mn)}</text><polygon points="${xy[0][0]},${H-24} ${ln} ${xy[xy.length-1][0]},${H-24}" fill="url(#gg)"/><polyline points="${ln}" fill="none" stroke="var(--gn)" stroke-width="2.4" stroke-linejoin="round"/><line id="cl" y1="20" y2="${H-24}" stroke="var(--mu)" stroke-dasharray="3 3" opacity="0"/><circle id="cd" r="5.5" fill="var(--gn)" stroke="var(--sf)" stroke-width="2.5" opacity="0"/></svg><div id="tip" class="tip">Arahkan kursor atau sentuh grafik untuk melihat detail harian.</div>`}
function ecm(e){const b=$('#ec').getBoundingClientRect(),x=(e.clientX-b.left)/b.width*EC.W;let i=0,m=1e9;EC.xy.forEach((a,k)=>{const d=Math.abs(a[0]-x);if(d<m){m=d;i=k}});const a=EC.xy[i];$('#cl').setAttribute('x1',a[0]);$('#cl').setAttribute('x2',a[0]);$('#cd').setAttribute('cx',a[0]);$('#cd').setAttribute('cy',a[1]);$('#cl').setAttribute('opacity',1);$('#cd').setAttribute('opacity',1);
if(!i){$('#tip').innerHTML='Starting balance <b>'+fa(EC.p[0])+'</b>';return}const x0=EC.t[i-1],d=T().filter(y=>y.date==x0.date),dp=sum(d.map(y=>y.pnl));$('#tip').innerHTML=`<b>${x0.date}</b> · Daily P&amp;L <b class="${cls(dp)}">${fm(dp)}</b> · ${d.length} trade · Win rate ${Math.round(d.filter(y=>y.pnl>0).length/d.length*100)}% · Equity <b>${fa(EC.p[i])}</b>`}
function groups(){const m={};T().forEach(x=>{const k=x.strat||'Unassigned';(m[k]=m[k]||[]).push(x)});return Object.entries(m).map(([n,a])=>{const cf={};a.forEach(x=>x.conf.forEach(c=>cf[c]=(cf[c]||0)+1));return{n,a,s:st(a),cf:Object.entries(cf).sort((p,q)=>q[1]-p[1]).slice(0,3).map(z=>z[0])}}).sort((p,q)=>q.s.tot-p.s.tot)}
const pad=n=>String(n).padStart(2,'0');
function calNav(n){let[y,m]=S.cm;m+=n;if(m<0){m=11;y--}if(m>11){m=0;y++}S.cm=[y,m];render()}
/* drawdown & target engine */
function ddInfo(){
const A=ACC[S.acc],ty=A.ddType||'static',tg=A.target||0,
t=T().slice().sort((a,b)=>a.date.localeCompare(b.date));
let eq=A.bal,pk=eq;
t.forEach(x=>{eq+=x.pnl;pk=Math.max(pk,eq)});
const floor=ty=='trailing'?Math.min(pk-A.dd,A.bal):A.bal-A.dd,
left=eq-floor,used=Math.max(0,A.dd-left),
pct=A.dd?used/A.dd:0,profit=eq-A.bal,tp=tg?profit/tg:0;
const dday=latest(),dl=sum(T().filter(x=>x.date==dday).map(x=>x.pnl)),dd2=A.ddd||0,dused=Math.max(0,-dl),dpct=dd2?dused/dd2:0;
return{A,ty,tg,eq,pk,floor,left,used,pct,profit,tp,dday,dl,dd2,dused,dpct}}
function alerts(){
const d=ddInfo(),o=[];
if(d.A.dd&&d.pct>0){
if(d.left<=0)o.push(['rd','🚨 '+L('BREACH! Equity menyentuh batas drawdown ('+fa(Math.round(d.floor))+'). Berhenti trading, tarik napas, dan evaluasi dulu sebelum lanjut.','BREACH! Equity hit the drawdown limit ('+fa(Math.round(d.floor))+'). Stop trading, take a breath, and review before continuing.')]);
else if(d.pct>=.8)o.push(['rd','⚠️ '+L('Akun kamu hampir breach! Sisa ruang drawdown hanya '+fa(Math.round(d.left))+' ('+Math.round((1-d.pct)*100)+'%). Turunkan risk per trade, kecilkan lot, dan jangan revenge trading.','Your account is close to breaching! Remaining drawdown room is only '+fa(Math.round(d.left))+' ('+Math.round((1-d.pct)*100)+'%). Lower your risk per trade, reduce lot size, and avoid revenge trading.')]);
else if(d.pct>=.5)o.push(['yl','⚠️ '+L('Drawdown sudah terpakai '+Math.round(d.pct*100)+'%. Mulai kurangi risk dan hanya ambil setup terbaik (A+).','Drawdown is '+Math.round(d.pct*100)+'% used. Start reducing risk and only take your best (A+) setups.')])}
if(d.dd2&&d.dpct>0){
if(d.dpct>=1)o.push(['rd','🚨 '+L('Batas daily drawdown ('+fa(d.dd2)+') sudah tercapai. Stop trading sampai besok.','Daily drawdown limit ('+fa(d.dd2)+') reached. Stop trading until tomorrow.')]);
else if(d.dpct>=.8)o.push(['rd','⚠️ '+L('Daily drawdown hampir habis ('+Math.round(d.dpct*100)+'%). Berhenti dulu dan jangan revenge trading.','Daily drawdown almost used ('+Math.round(d.dpct*100)+'%). Stop for now and avoid revenge trading.')])}
if(d.tg&&d.profit>0){
if(d.tp>=1)o.push(['gn','🏆 '+L('SELAMAT! Target profit tercapai ('+fa(d.tg)+')! Kamu membuktikan konsistensi dan disiplin. Amankan hasilnya, jangan serakah.','CONGRATULATIONS! Profit target reached ('+fa(d.tg)+')! You proved your consistency and discipline. Secure the result, do not get greedy.')]);
else if(d.tp>=.9)o.push(['gn','🔥 '+L('Sedikit lagi! Tinggal '+fa(Math.round(d.tg-d.profit))+' menuju target. Tetap sabar, ikuti rules, jangan overtrade.','Almost there! Only '+fa(Math.round(d.tg-d.profit))+' left to the target. Stay patient, follow your rules, and do not overtrade.')]);
else if(d.tp>=.5)o.push(['gn','💪 '+L('Kamu sudah setengah jalan menuju target ('+Math.round(d.tp*100)+'%). Konsistensi adalah kunci, terus pertahankan!','You are halfway to the target ('+Math.round(d.tp*100)+'%). Consistency is key, keep it up!')])}
return o}
function bn(){return alerts().map(a=>`<div class="alr ${a[0]}">${a[1]}</div>`).join('')}
function riskCards(x){
const d=ddInfo(),A=d.A;x=x||'';
if(!A.dd&&!A.target&&!A.ddd)return x?`<div class="grid g3 gg3 wrm" style="margin-bottom:14px">${x}</div>`:'';
const col=p=>p>=.8?'var(--rd)':p>=.5?'var(--yl)':'var(--gn)',nd=L('Belum diatur','Not set');
return`<div class="grid g3 gg3" style="margin-bottom:14px">${
gauge('Max Drawdown '+(d.ty=='trailing'?'(Trailing)':'(Static)'),A.dd?d.pct*100:0,col(d.pct),A.dd?Math.round(d.pct*100)+'%':'–',A.dd?fa(Math.round(d.used))+' / '+fa(A.dd)+' · '+L('Sisa ','Left ')+fa(Math.max(0,Math.round(d.left))):nd)}${
gauge('Daily Drawdown',A.ddd?d.dpct*100:0,col(d.dpct),A.ddd?Math.round(d.dpct*100)+'%':'–',A.ddd?d.dday+' · '+fm(Math.round(d.dl))+' / '+L('limit ','limit ')+fa(A.ddd):nd)}${
gauge('Target Profit',A.target?Math.max(0,d.tp*100):0,'var(--gn)',A.target?Math.max(0,Math.round(d.tp*100))+'%':'–',A.target?(d.tp>=1?L('Target tercapai 🎉','Target reached 🎉'):fm(Math.round(d.profit))+' / '+fa(A.target)):nd)}${x}</div>`}
function notify(){const a=alerts();if(a.length){toast(a[0][1].replace(/^\S+\s/,''));if(/^🏆/.test(a[0][1])&&window.fxConfetti)fxConfetti(1.3)}}

/* bar gaya metalik dengan logo pair */
window.pb=(a,logo)=>{const mx=Math.max(1,...a.map(x=>Math.abs(x[1])));
return a.map((x,i)=>`<div class="mbar ${x[1]<0?'ls':''}"><i style="width:${Math.max(8,Math.abs(x[1])/mx*100)}%;animation-delay:${i*90}ms"></i><span class="slr">${logo?slogo(x[0]):''}<span class="mt">${esc(x[0])}</span></span><b class="pn">${fm(x[1])}</b></div>`).join('')};
const pb=window.pb;


/* =====================================================================
   40-pages-core.js  —  Analytics, Add Trade (basic), P&L Calendar
   (Settings sekarang ada di 60-settings.js)
   ===================================================================== */

const V={
analytics(){const s=st(T());if(!s.n)return empty('Analytics muncul setelah ada trade.');const ex=Math.round(s.wr/100*s.aw+(100-s.wr)/100*s.al),sr=by('sess');
return`<div class="grid g4">${card('Total Trades',s.n)}${card('Loss Rate',(100-s.wr)+'%','rd')}${card('Profit Factor',s.pf)}${card('Expectancy',fm(ex),cls(ex))}${card('Average Win',fm(s.aw),'gn')}${card('Average Loss',fm(s.al),'rd')}${card('Best Session',sr[0][0])}${card('Worst Session',sr[sr.length-1][0])}</div>
<div class="grid ge" style="margin-top:14px">${gauge('Win Rate',s.wr,'var(--gn)',s.wr+'%',s.w+'W · '+s.l+'L · '+s.n+' trades')}<div class="card"><b>Distribusi Pair</b><div style="margin-top:12px">${pairDonut()}</div></div><div class="card"><b>Performance by Session</b>${bars(sr)}</div><div class="card"><b>Performance by Symbol</b>${bars(by('sym'),1)}</div><div class="card"><b>Performance by Confluence</b>${bars(by('conf',1))}</div><div class="card"><b>Performance by Emotion</b>${bars(by('emo'))}</div></div>`},
add(){const pro=S.mode=='pro',f=S.form,I=(n,l,p='',m='decimal')=>`<div class="f"><label>${l}</label><input name="${n}" inputmode="${m}" autocomplete="off" placeholder="${p}" value="${esc(f[n])}" oninput="S.form.${n}=this.value"></div>`,C=(n,o)=>`<div class="chips">${o.map(x=>`<button type="button" class="chip ${f[n]==x?'on':''}" onclick="S.form.${n}='${x}';render()">${x}</button>`).join('')}</div>`;
return`<div class="row sp" style="margin-bottom:14px"><div class="seg"><button class="${!pro?'on':''}" onclick="S.mode='basic';render()">Basic Mode</button><button class="${pro?'on':''}" onclick="S.mode='pro';render()">Pro Mode</button></div><span class="sm">${S.edit?'Editing trade #'+S.edit+' · ':''}Akun: ${esc(S.acc)} · Data tetap tersimpan saat pindah mode</span></div>
<div class="card"><div class="grid ge"><div>${symField()}<div class="f"><label>Buy / Sell</label>${C('dir',['Buy','Sell'])}</div>${I('date','Date (YYYY-MM-DD)','','text')}${I('entry','Entry Price','0.00')}${I('exit','Exit Price','0.00')}</div><div>${I('pnl','P&L','mis. 1515 atau -200')}${I('rr','Risk Reward (RR)','mis. 2.4')}${I('lot','Lot Size','0.50')}${I('strat','Strategy (otomatis masuk ke menu Strategies)','mis. London Sweep + FVG','text').replace('autocomplete="off"','list="sl" autocomplete="off"')}<datalist id="sl">${groups().map(g=>`<option value="${esc(g.n)}">`).join('')}</datalist></div></div>
<div class="f"><label>Trading Session</label>${C('sess',['Asia','London','New York','Outside Session'])}</div><div class="f"><label>Emotion</label>${C('emo',['Disciplined','Calm','Confident','Greedy','Fearful','Revenge Trading','Gambling','Other'])}</div>
<div class="f"><label>Confluence (ketik lalu Enter)</label><input placeholder="mis. FVG, SMT, Order Block" autocomplete="off" onkeydown="if(event.key=='Enter'){addTag(this.value);this.value=''}"><div class="tags" id="tags"></div><div class="tags">${['FVG','IFVG','SMT','Liquidity Sweep','CISD','Order Block','BOS','CHOCH'].map(x=>`<span class="tag sug" onclick="addTag('${x}')">+ ${x}</span>`).join('')}</div></div>
<div class="f"><label>Screenshot</label></div>
<div class="f"><label>Notes</label><textarea rows="3" oninput="S.form.notes=this.value">${esc(f.notes)}</textarea></div><div class="row"><button class="btn y" onclick="saveTrade()">${S.edit?'Update Trade':'Save Trade'}</button><button class="btn sec" onclick="S.edit=null;S.form=nf();S.tags=[];go('journal')">Cancel</button></div></div>`},
calendar(){const[Y,M]=S.cm,d={};T().forEach(x=>{(d[x.date]=d[x.date]||[]).push(x)});
const first=new Date(Y,M,1).getDay(),dim=new Date(Y,M+1,0).getDate();let cells='',ws=0,wd=0,wn=1,mt=0,md=0,wins=0,c=0;
const flush=()=>{cells+=`<div class="wk"><span class="lab">${L('Minggu','Week')} ${wn}</span><b class="${wd?cls(ws):''}">${wd?fm(ws):'–'}</b><span class="sm">${wd} ${L('hari','days')}</span></div>`;ws=0;wd=0;wn++;c=0};
for(let i=0;i<first;i++){cells+='<div class="td o"></div>';c++}
for(let i=1;i<=dim;i++){const k=`${Y}-${pad(M+1)}-${pad(i)}`,a=d[k],p=a?sum(a.map(x=>x.pnl)):0;if(a){ws+=p;wd++;mt+=p;md++;if(p>0)wins++}
cells+=`<div class="td ${a?(p>=0?'p':'n'):''} ${k==TODAY?'t':''} ${S.sel==k?'sel':''}" onclick="S.sel='${k}';render()"><span><span class="dn">${i}</span></span>${a?`<div><div class="v ${cls(p)}">${fm(p)}</div><div class="c">${a.length} trade${a.length>1?'s':''}</div></div>`:'<span></span>'}</div>`;c++;if(c==7)flush()}
if(c){while(c<7){cells+='<div class="td o"></div>';c++}flush()}
const k=S.sel,s=d[k]||[],sp=sum(s.map(x=>x.pnl));
return`<div class="grid g4" style="margin-bottom:14px">${card('Monthly P&L',fm(mt),cls(mt))}${card('Trading Days',md)}${card('Winning Days',wins+' / '+md)}${card('Weekly P&L (terbaru)',fm(wk()),cls(wk()))}</div>
<div class="grid g2"><div class="card"><div class="row sp" style="margin-bottom:12px"><button class="ib" onclick="calNav(-1)">‹</button><b>${MN()[M]} ${Y}</b><span class="row"><button class="ib" onclick="S.cm=[+TODAY.slice(0,4),+TODAY.slice(5,7)-1];S.sel=TODAY;render()">Hari ini</button><button class="ib" onclick="calNav(1)">›</button></span></div><div class="tsc">${WD().map(x=>`<div class="h">${x}</div>`).join('')}${cells}</div></div>
<div class="card"><b>${k}</b>${s.length?`<p>Daily P&amp;L <b class="${cls(sp)}">${fm(sp)}</b> · ${s.length} trade · Win ${s.filter(x=>x.pnl>0).length} / Loss ${s.filter(x=>x.pnl<0).length}</p>${s.map(x=>`<div class="row sp" style="padding:10px 0;border-top:1px solid var(--bd);cursor:pointer" onclick="detail(${x.id})"><span class="slr">${slogo(x.sym)}<span>${x.sym} ${x.dir} <span class="sm">${esc(x.strat)}</span></span></span><b class="${cls(x.pnl)}">${fm(x.pnl)}</b></div>`).join('')}`:'<p class="sm">Tidak ada trade di tanggal ini.</p>'}</div></div>`}};


/* =====================================================================
   45-page-dashboard.js
   ===================================================================== */

V.dashboard=()=>{const s=st(T());if(!s.n)return empty('Belum ada trade di akun ini.');const A=ACC[S.acc];
const wr=gauge('Win Rate',s.wr,'var(--gn)',s.wr+'%',s.w+'W · '+s.l+'L · '+s.n+' trades'),
wm=wr.replace('class="card gcard"','class="card gcard wrm"'),wd=wr.replace('class="card gcard"','class="card gcard wrd"');
return`<div class="row sp" style="margin-bottom:14px"><div><b style="font-size:16px">${esc(S.acc)}</b> <span class="sm">· ${A.type} · Balance awal ${fa(A.bal)}</span></div></div>${bn()}${riskCards(wm)}<div class="grid g4">${card('Current Equity',fa(s.eq))}${card('Total P&L',fm(s.tot),cls(s.tot))}${card('Weekly P&L',fm(wk()),cls(wk()))}${card('Monthly P&L',fm(mo()),cls(mo()))}${card('Total Pair',new Set(T().map(x=>x.sym)).size)}${card('Profit Factor',s.pf)}${card('Average RR',s.rr)}<div class="card"><div class="lab">Max Drawdown / Limit</div><div class="big rd">${fa(s.dd)} <span class="sm">/ ${fa(A.dd)}</span></div><div class="bar" style="margin-top:10px"><i style="width:${Math.min(100,A.dd?s.dd/A.dd*100:0)}%;background:var(--rd)"></i></div></div>${card('Total Trades',s.n)}${card('Winning / Losing',s.w+' / '+s.l)}${card('Biggest Win',fm(s.bw),'gn')}${card('Biggest Loss',fm(s.bl),'rd')}</div>
<div class="grid g2" style="margin-top:14px"><div class="card"><div class="row sp"><b>Equity Curve</b><div class="seg">${['week','month','all'].map(r=>`<button class="${S.rng==r?'on':''}" onclick="S.rng='${r}';render()">${r=='all'?'All Time':r=='week'?'Weekly':'Monthly'}</button>`).join('')}</div></div>${curve()}</div>${wd}</div>`};


/* =====================================================================
   50-shell.js  —  render(), navigasi, modal, hapus/detail trade, akun, export/import, toast, tema
   ===================================================================== */

const RENDER_HOOKS=[];
const onRender=fn=>RENDER_HOOKS.push(fn);
function render(){save();$('#view').innerHTML=V[S.page]();$('#ttl').textContent=NAV.find(n=>n[0]==S.page)[1];$('#nav').innerHTML=NAV.map(n=>`<button class="${n[0]=='add'?'add':n[0]==S.page?'on':''}" onclick="${n[0]=='add'?'newTrade()':`go('${n[0]}')`}">${ic(n[0])}<span class="lb">${n[1]}</span></button>`).join('');if(S.page=='add')drawTags();RENDER_HOOKS.forEach(fn=>fn())}
function go(p){if(p=='settings'&&(S.page!='settings'||!S.pf)){pfNew();S.cd=false}S.page=p;if(p!='strategies')S.strat=null;setMenu(false);render();$('#view').scrollTop=0}
function newTrade(){if(S.page!='add'||S.edit){S.edit=null;S.form=nf();S.tags=[]}go('add')}
function drawTags(){const e=$('#tags');if(e)e.innerHTML=S.tags.map((x,i)=>`<span class="tag">${esc(x)}<b onclick="S.tags.splice(${i},1);drawTags()">✕</b></span>`).join('')}
function addTag(v){v=v.trim();if(v&&!S.tags.includes(v))S.tags.push(v);drawTags()}
document.addEventListener('paste',e=>{if(S.page!='add')return;const it=[...(e.clipboardData?e.clipboardData.items:[])].find(i=>i.type.startsWith('image'));if(it){setShot(S.zone||'shot',it.getAsFile())}});
function del(id){const x=T().find(y=>y.id==id);if(!x)return;
modal(`<div class="row sp" style="margin-bottom:10px"><b style="font-size:17px">⚠️ ${L('Hapus catatan transaksi?','Delete this trade record?')}</b></div><p class="sm" style="margin:0 0 16px">${esc(x.sym)} · ${x.date} · <b class="${cls(x.pnl)}">${fm2(x.pnl)}</b><br>${L('Data yang dihapus tidak bisa dikembalikan. Yakin ingin melanjutkan?','Deleted data cannot be restored. Are you sure you want to continue?')}</p><div class="row"><button class="btn sec" onclick="closeM()">${L('Batal','Cancel')}</button><button class="btn dg" onclick="delNow(${id})">OK</button></div>`)}
function delNow(id){ACC[S.acc].t=T().filter(x=>x.id!=id);const was=S.edit==id;if(was){S.edit=null;S.form=nf();S.tags=[]}closeM();if(was)go('journal');else render();toast(L('Trade dihapus','Trade deleted'))}
function modal(h,w){$('#mb').className='mb'+(w?' w':'');$('#mb').innerHTML=h;$('#md').classList.add('on')}
function closeM(){$('#md').classList.remove('on')}
$('#md').onclick=e=>{if(e.target.id=='md')closeM()};
function lbT(id){const x=T().find(y=>y.id==id);if(!x||!x.shot)return;modal(`<div class="row sp" style="margin-bottom:12px"><b>${x.sym} · ${x.date}</b><button class="ib" onclick="closeM()">✕</button></div><img src="${x.shot}" style="width:100%;border-radius:12px;display:block"><div class="row sp" style="margin-top:14px"><b class="${cls(x.pnl)}">${fm(x.pnl)}</b><button class="btn sec" onclick="detail(${id})">Open trade</button></div>`,1)}
function detail(id){const x=T().find(y=>y.id==id);modal(`<div class="row sp"><span class="slr" style="gap:10px">${slogo(x.sym)}<b style="font-size:18px">${x.sym} · ${x.dir}</b></span><button class="ib" onclick="closeM()">✕</button></div><div class="big ${cls(x.pnl)}">${fm(x.pnl)}</div><div class="grid ge" style="margin:16px 0">${[['Date',x.date],['Strategy',esc(x.strat)],['Entry',x.entry],['Exit',x.exit],['Stop Loss',x.sl],['Take Profit',x.tp],['RR',x.rr],['Lot Size',x.lot],['Session',x.sess],['Emotion',x.emo]].map(a=>`<div><div class="lab">${a[0]}</div>${a[1]}</div>`).join('')}</div><div class="tags" style="margin:0 0 14px">${x.conf.map(c=>`<span class="tag sug">${c}</span>`).join('')}</div>${x.note?`<p class="sm">${esc(x.note)}</p>`:''}${x.shot?`<img src="${x.shot}" style="width:100%;border-radius:12px;cursor:zoom-in;margin-bottom:14px" onclick="lbT(${id})">`:'<div class="card sm" style="text-align:center;margin-bottom:14px">No screenshot</div>'}<div class="row"><button class="btn" onclick="cert(${id})">Print Certificate</button><button class="btn sec" onclick="editTrade(${id})">Edit</button><button class="btn dg" onclick="del(${id})">Delete</button></div>`)}

/* util gambar (sertifikat) */
const CI={};
const ldI=(s,cors)=>CI[s]?Promise.resolve(CI[s]):new Promise(ok=>{const i=new Image();if(cors)i.crossOrigin='anonymous';i.onload=()=>ok(CI[s]=i);i.onerror=()=>ok(null);i.src=s});

function resetM(){modal(`<b style="font-size:17px">Reset data ${esc(S.acc)}?</b><p class="sm">Hanya trade akun ini yang dihapus. Akun lain aman.</p><div class="row"><button class="btn dg" onclick="ACC[S.acc].t=[];closeM();render();toast('Data akun direset')">Ya, reset</button><button class="btn sec" onclick="closeM()">Batal</button></div>`)}
function accSel(){$('#accSel').innerHTML=Object.keys(ACC).map(a=>`<option value="${esc(a)}" ${a==S.acc?'selected':''}>${esc(a)}</option>`).join('')}
function accM(n){const a=n?ACC[n]:{bal:10000,dd:1000,type:'Personal Account',ddType:'static',target:0},dt=a.ddType||'static';modal(`<div class="row sp" style="margin-bottom:14px"><b style="font-size:17px">${n?'Edit':'Tambah'} Akun</b><button class="ib" onclick="closeM()">✕</button></div><div class="f"><label>Nama Akun</label><input id="an" value="${esc(n||'')}" placeholder="mis. Apex 50K"></div><div class="grid ge"><div class="f"><label>Balance Awal</label><input id="ab" inputmode="decimal" value="${a.bal}"></div><div class="f"><label>Max Drawdown (limit)</label><input id="ad" inputmode="decimal" value="${a.dd}"></div></div><div class="grid ge"><div class="f"><label>Tipe Drawdown</label><select id="adt"><option value="static" ${dt=='static'?'selected':''}>Static (tetap dari balance awal)</option><option value="trailing" ${dt=='trailing'?'selected':''}>Trailing (ikut equity tertinggi)</option></select></div><div class="f"><label>Target Profit</label><input id="atg" inputmode="decimal" value="${a.target||0}" placeholder="0 = tanpa target"></div></div><div class="f"><label>Daily Drawdown (limit harian)</label><input id="ads" inputmode="decimal" value="${a.ddd||0}" placeholder="0 = tanpa limit"></div><div class="f"><label>Tipe Akun</label><select id="at">${TYPES.map(t=>`<option ${t==a.type?'selected':''}>${t}</option>`).join('')}</select></div><div class="row"><button class="btn y" data-o="${esc(n||'')}" onclick="saveAcc(this.dataset.o)">Simpan</button>${n?`<button class="btn dg" data-o="${esc(n)}" onclick="delAcc(this.dataset.o)">Hapus Akun</button>`:''}<button class="btn sec" onclick="closeM()">Batal</button></div>`)}
function saveAcc(o){const nm=$('#an').value.trim(),b=parseFloat($('#ab').value),dd=parseFloat($('#ad').value),ty=$('#at').value,ddt=$('#adt').value,tg=parseFloat($('#atg').value)||0,ds=parseFloat(($('#ads')||{}).value)||0;if(!nm)return toast('Nama akun wajib diisi');if(isNaN(b)||b<0||isNaN(dd)||dd<0||tg<0||ds<0)return toast('Balance, drawdown, dan target harus angka');if(nm!=o&&ACC[nm])return toast('Nama akun sudah dipakai');
if(o){const a=ACC[o];a.bal=b;a.dd=dd;a.type=ty;a.ddType=ddt;a.target=tg;a.ddd=ds;if(nm!=o){const n2={};Object.keys(ACC).forEach(k=>n2[k==o?nm:k]=ACC[k]);Object.keys(ACC).forEach(k=>delete ACC[k]);Object.assign(ACC,n2);if(S.acc==o)S.acc=nm}}else{ACC[nm]={bal:b,dd,type:ty,ddType:ddt,target:tg,ddd:ds,t:[]};S.acc=nm}
closeM();accSel();render();toast('Akun disimpan');setTimeout(notify,2400)}
function delAcc(n){if(Object.keys(ACC).length<2)return toast('Minimal harus ada 1 akun');if(!confirm(L('Hapus akun "'+n+'" beserta semua trade-nya?','Delete account "'+n+'" and all its trades?')))return;delete ACC[n];if(S.acc==n)S.acc=Object.keys(ACC)[0];S.strat=null;S.pg=0;closeM();accSel();render();toast('Akun dihapus')}
function dl(name,o){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:'application/json'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1e3)}
function expA(all){dl(all?'rtj-all.json':'rtj-'+S.acc.replace(/\W+/g,'_')+'.json',all?{acc:ACC,notes:S.notes,rules:S.rules}:{name:S.acc,data:ACC[S.acc]});toast('File diexport')}
function rd(f,cb){if(!f)return;const r=new FileReader();r.onload=()=>{try{cb(JSON.parse(r.result))}catch(e){toast('File JSON tidak valid')}};r.readAsText(f)}
$('#imp').onchange=e=>{rd(e.target.files[0],j=>{if(j.acc){Object.assign(ACC,j.acc);if(j.notes)S.notes=j.notes;if(j.rules)Object.assign(S.rules,j.rules)}else if(j.name&&j.data)ACC[j.name]=j.data;else return toast('Format tidak dikenali');accSel();render();toast('Import berhasil')});e.target.value=''};
function toast(m,k){const box=$('#ts'),e=document.createElement('div'),sp=document.createElement('span'),bad=k=='err'||/^(Isi |Gagal|Nama akun|Balance|File |Format|Minimal|Gambar|Penyimpanan)/.test(m);e.className='tt'+(bad?' er':'');sp.textContent=m;e.appendChild(sp);box.appendChild(e);while(box.children.length>3)box.firstChild.remove();requestAnimationFrame(()=>e.classList.add('on'));setTimeout(()=>{e.classList.remove('on');setTimeout(()=>e.remove(),260)},m.length>80?4500:2200)}
function theme(m){document.documentElement.dataset.theme=m;S.theme=m;if(S.pf)S.pf.theme=m;save()}
$('#th').onclick=()=>{theme(document.documentElement.dataset.theme=='dark'?'light':'dark');if(S.page=='settings')render()};
$('#col').onclick=()=>$('#sb').classList.toggle('mini');
function setMenu(o){const sb=$('#sb'),b=$('#menu');if(!sb||!b)return;sb.classList.toggle('open',!!o);b.classList.toggle('on',!!o);b.setAttribute('aria-expanded',o?'true':'false');document.body.classList.toggle('menu-open',!!o)}
$('#menu').onclick=()=>setMenu(!$('#sb').classList.contains('open'));
document.addEventListener('click',e=>{if($('#sb').classList.contains('open')&&!e.target.closest('#sb')&&!e.target.closest('#menu'))setMenu(false)});
addEventListener('keydown',e=>{if(e.key=='Escape')setMenu(false)});
addEventListener('resize',()=>{if(innerWidth>820)setMenu(false)});
$('#accSel').onchange=e=>{S.acc=e.target.value;S.sel=TODAY;S.strat=null;S.pg=0;render();toast('Akun: '+S.acc)};
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}


/* =====================================================================
   55-prefs-i18n.js  —  Pengaturan (negara, tema, bahasa) dan terjemahan ID/EN
   ===================================================================== */

const CC='AD AE AF AG AI AL AM AO AR AT AU AZ BA BB BD BE BF BG BH BI BJ BN BO BR BS BT BW BY BZ CA CD CF CG CH CI CL CM CN CO CR CU CV CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FR GA GB GD GE GH GM GN GQ GR GT GW GY HK HN HR HT HU ID IE IL IN IQ IR IS IT JM JO JP KE KG KH KI KM KN KP KR KW KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MK ML MM MN MO MR MT MU MV MW MX MY MZ NA NE NG NI NL NO NP NR NZ OM PA PE PG PH PK PL PS PT PW PY QA RO RS RU RW SA SB SC SD SE SG SI SK SL SM SN SO SR SS ST SV SY SZ TD TG TH TJ TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VN VU WS YE ZA ZM ZW'.split(' ');
const DN={},cn=c=>{try{return(DN[S.lang]=DN[S.lang]||new Intl.DisplayNames([S.lang],{type:'region'})).of(c)||c}catch(e){return c}};
const fl=c=>`<img class="fl" src="https://flagcdn.com/h20/${c.toLowerCase()}.png" srcset="https://flagcdn.com/h40/${c.toLowerCase()}.png 2x" alt="${c}" loading="lazy" onerror="this.style.display='none'">`;
function pfNew(){S.pf={cur:S.cur,theme:S.theme,lang:S.lang,country:S.country,name:S.prof.name||'',user:S.prof.user||''}}
function pfSet(k,v){S.pf[k]=v;if(k=='country')S.cd=false;render()}
function pfDirty(){const p=S.pf;return p.cur!=S.cur||p.theme!=S.theme||p.lang!=S.lang||p.country!=S.country||p.name!=(S.prof.name||'')||p.user!=(S.prof.user||'')}
function svBar(){const d=pfDirty();return`<span class="sm">${d?L('● Ada perubahan yang belum disimpan','● You have unsaved changes'):L('✓ Semua perubahan tersimpan','✓ All changes saved')}</span><span class="row"><button class="btn sec" ${d?'':'disabled'} onclick="pfNew();S.cd=false;render()">${L('Batalkan','Discard')}</button><button class="btn y" onclick="savePrefs()">${L('Simpan Pengaturan','Save Settings')}</button></span>`}
function svUpd(){const b=$('#sv');if(b)b.innerHTML=svBar()}
function savePrefs(){const p=S.pf,lc=p.lang!=S.lang;S.cur=p.cur;S.country=p.country;S.prof={name:p.name.trim(),user:p.user.trim()};theme(p.theme);S.lang=p.lang;if(lc)setLang(S.lang);S.cd=false;pfNew();render();toast(L('Pengaturan disimpan','Settings saved'))}
function cdTog(){S.cd=!S.cd;S.cq='';render();if(S.cd){const q=$('.csq');q&&q.focus()}}
function cdList(){const q=S.cq.trim().toLowerCase(),a=CC.map(c=>[c,cn(c)]).filter(x=>!q||x[1].toLowerCase().includes(q)||x[0].toLowerCase()==q).sort((x,y)=>x[1].localeCompare(y[1],S.lang));return a.length?a.map(x=>`<button type="button" class="cso ${x[0]==S.pf.country?'on':''}" onclick="pfSet('country','${x[0]}')">${fl(x[0])}<span>${esc(x[1])}</span></button>`).join(''):`<div class="sm" style="padding:8px">${L('Negara tidak ditemukan','No country found')}</div>`}
function cdq(){const l=$('#cdl');if(l)l.innerHTML=cdList()}
document.addEventListener('click',e=>{if(S.cd&&!e.target.closest('.cs')){S.cd=false;if(S.page=='settings')render()}});
const EXD=[
['Analytics','Analitik',0],['Journal','Jurnal',0],['Add Trade','Tambah Trade',0],['Strategies','Strategi',0],['Notes','Catatan',0],['P&L Calendar','Kalender P&L',0],['Settings','Pengaturan',0],
['Account','Akun',0],['Accounts','Akun',0],['Collapse','Ciutkan',0],['+ Add Trade','+ Tambah Trade',0],['Toggle theme','Ganti tema',0],['Hari ini',0,'Today'],
['Belum ada trade di akun ini.',0,'No trades in this account yet.'],['Analytics muncul setelah ada trade.',0,'Analytics will appear once you add trades.'],['Strategi muncul otomatis dari data Journal.',0,'Strategies appear automatically from your Journal data.'],['+ Add your first trade','+ Tambah trade pertamamu',0],['Tidak ada trade yang cocok.',0,'No matching trades.'],
['Current Equity','Equity Saat Ini',0],['Weekly P&L','P&L Mingguan',0],['Monthly P&L','P&L Bulanan',0],['Average RR','Rata-rata RR',0],['Total Trades','Total Trade',0],['Winning / Losing','Menang / Kalah',0],['Biggest Win','Profit Terbesar',0],['Biggest Loss','Loss Terbesar',0],['Equity Curve','Kurva Equity',0],['Weekly','Mingguan',0],['Monthly','Bulanan',0],['All Time','Sepanjang Waktu',0],['Trade Terakhir',0,'Recent Trades'],
['Arahkan kursor atau sentuh grafik untuk melihat detail harian.',0,'Hover or touch the chart to see daily details.'],
['Average Win','Rata-rata Win',0],['Average Loss','Rata-rata Loss',0],['Best Session','Sesi Terbaik',0],['Worst Session','Sesi Terburuk',0],['Performance by Session','Performa per Sesi',0],['Performance by Symbol','Performa per Simbol',0],['Performance by Confluence','Performa per Konfluensi',0],['Performance by Emotion','Performa per Emosi',0],
['Outside Session','Di Luar Sesi',0],['Disciplined','Disiplin',0],['Calm','Tenang',0],['Confident','Percaya Diri',0],['Greedy','Serakah',0],['Fearful','Takut',0],['Gambling','Berjudi',0],['Other','Lainnya',0],
['Search symbol, strategy…','Cari simbol, strategi…',0],['All','Semua',0],['All sessions','Semua sesi',0],['Date','Tanggal',0],['Symbol','Simbol',0],['Dir','Arah',0],['Session','Sesi',0],['Strategy','Strategi',0],['Shot','Gambar',0],['Result','Hasil',0],['Action','Aksi',0],['Delete','Hapus',0],['‹ Prev','‹ Sebelumnya',0],['Next ›','Selanjutnya ›',0],
['Basic Mode','Mode Dasar',0],['Pro Mode','Mode Pro',0],['Trading Pair / Symbol','Pair Trading / Simbol',0],['Date (YYYY-MM-DD)','Tanggal (YYYY-MM-DD)',0],['Entry Price','Harga Entry',0],['Exit Price','Harga Exit',0],['Lot Size','Ukuran Lot',0],
['Strategy (otomatis masuk ke menu Strategies)','Strategi (otomatis masuk ke menu Strategi)','Strategy (automatically added to the Strategies menu)'],
['Trading Session','Sesi Trading',0],['Emotion','Emosi',0],['Confluence (ketik lalu Enter)','Konfluensi (ketik lalu Enter)','Confluence (type, then press Enter)'],['Remove','Hapus',0],
['Save Trade','Simpan Trade',0],['Update Trade','Perbarui Trade',0],['Cancel','Batal',0],
['mis. 1515 atau -200',0,'e.g. 1515 or -200'],['mis. 2.4',0,'e.g. 2.4'],['mis. London Sweep + FVG',0,'e.g. London Sweep + FVG'],['mis. FVG, SMT, Order Block',0,'e.g. FVG, SMT, Order Block'],
['← Semua strategi',0,'← All strategies'],['Trades','Trade',0],['Net P&L','P&L Bersih',0],['Avg RR','Rata-rata RR',0],['No screenshot','Tanpa screenshot',0],
['Tulis catatan baru…',0,'Write a new note…'],['Add Note','Tambah Catatan',0],['Pin','Sematkan',0],['Unpin','Lepas',0],
['Trading Days','Hari Trading',0],['Winning Days','Hari Profit',0],['Weekly P&L (terbaru)','P&L Mingguan (terbaru)','Weekly P&L (latest)'],['Tidak ada trade di tanggal ini.',0,'No trades on this date.'],
['Print Certificate','Cetak Sertifikat',0],['Open trade','Buka trade',0],
['Edit Akun',0,'Edit Account'],['Tambah Akun',0,'Add Account'],['Nama Akun',0,'Account Name'],['Balance Awal',0,'Starting Balance'],['Tipe Drawdown',0,'Drawdown Type'],['Static (tetap dari balance awal)',0,'Static (fixed from starting balance)'],['Trailing (ikut equity tertinggi)',0,'Trailing (follows highest equity)'],['Tipe Akun',0,'Account Type'],['Simpan',0,'Save'],['Hapus Akun',0,'Delete Account'],['mis. Apex 50K',0,'e.g. Apex 50K'],['0 = tanpa target',0,'0 = no target'],
['Hanya trade akun ini yang dihapus. Akun lain aman.',0,"Only this account's trades are deleted. Other accounts are safe."],['Ya, reset',0,'Yes, reset'],['Batal',0,'Cancel'],
['Penyimpanan penuh, export data kamu',0,'Storage full, export your data'],['File harus berupa gambar',0,'File must be an image'],['Gambar tidak bisa dibaca',0,'Image could not be read'],['Isi Symbol dulu',0,'Enter a symbol first'],['Trade dihapus',0,'Trade deleted'],['Menyiapkan sertifikat…',0,'Preparing certificate…'],['Sertifikat diunduh',0,'Certificate downloaded'],['Data akun direset',0,'Account data reset'],['Nama akun wajib diisi',0,'Account name is required'],['Balance, drawdown, dan target harus angka',0,'Balance, drawdown, and target must be numbers'],['Nama akun sudah dipakai',0,'Account name already in use'],['Akun disimpan',0,'Account saved'],['Minimal harus ada 1 akun',0,'At least 1 account is required'],['Akun dihapus',0,'Account deleted'],['File diexport',0,'File exported'],['File JSON tidak valid',0,'Invalid JSON file'],['Format tidak dikenali',0,'Unrecognized format'],['Import berhasil',0,'Import successful'],['Daily Drawdown (limit harian)',0,'Daily Drawdown (daily limit)'],['0 = tanpa limit',0,'0 = no limit']
];
const SBD=[
['Balance awal',0,'Starting balance'],['Starting balance','Saldo awal',0],['Daily P&L','P&L Harian',0],['Sisa ruang:',0,'Remaining room:'],['Sisa:',0,'Remaining:'],['Belum diatur',0,'Not set'],['Target tercapai',0,'Target reached'],['Atur di Settings → Accounts','Atur di Pengaturan → Akun','Set in Settings → Accounts'],
['halaman',0,'page'],['Editing trade #','Mengedit trade #',0],['Akun:',0,'Account:'],['Data tetap tersimpan saat pindah mode',0,'Data is kept when switching modes']
].sort((a,b)=>b[0].length-a[0].length);
const TRX=new Map(EXD.map(r=>[r[0],r])),ORG=new WeakMap(),SKIP='.cw,script,style';
function cv(s){const m=/^(\s*)([\s\S]*?)(\s*)$/.exec(s),b=m[2];if(!b)return s;const k=S.lang=='en'?1:0,pk=r=>r[k+1]===0?r[0]:r[k+1];let r=TRX.get(b),x='';
if(!r){const q=/^(.+?)(\s[↑↓])$/.exec(b);if(q&&TRX.has(q[1])){r=TRX.get(q[1]);x=q[2]}}
if(r)return m[1]+pk(r)+x+m[3];let o=b;for(const r2 of SBD)if(o.includes(r2[0]))o=o.split(r2[0]).join(pk(r2));return m[1]+o+m[3]}
function tn(n){const p=n.parentElement;if(!p||p.closest(SKIP+',textarea'))return;if(!ORG.has(n))ORG.set(n,n.nodeValue);const o=cv(ORG.get(n));if(o!==n.nodeValue)n.nodeValue=o}
function ta(el){['placeholder','title'].forEach(a=>{if(el.hasAttribute&&el.hasAttribute(a)){if(!el._o)el._o={};if(!(a in el._o))el._o[a]=el.getAttribute(a);const o=cv(el._o[a]);if(o!==el.getAttribute(a))el.setAttribute(a,o)}})}
function walk(n){if(n.nodeType==3)return tn(n);if(n.nodeType!=1)return;if(n.closest&&n.closest(SKIP))return;ta(n);const w=document.createTreeWalker(n,5);let c;while(c=w.nextNode())c.nodeType==3?tn(c):ta(c)}
function setLang(l){S.lang=l;document.documentElement.lang=l;walk(document.body)}
function i18nStart(){document.documentElement.lang=S.lang;new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(walk))).observe(document.body,{childList:true,subtree:true});walk(document.body)}


/* ===== Form trade (Basic/Pro), gambar, simpan/edit, halaman Strategies ===== */
(()=>{
const CK=KEY+'_cust',
D={ex:['Target hit','Stop loss','Break even','Time stop','Manual exit'],pb:['Reversal','Continuation','Retracement','Manipulation'],lq:['Liquidity sweep','Equal highs','Equal lows','Session liquidity','Major high','Major low'],cf:['FVG','Order block','Breaker','Equilibrium','Imbalance','Liquidity sweep'],cm:['iFVG','Market structure shift','Retest','Rejection'],bn:['SMT','CISD','Displacement'],ps:['Patient','Disciplined','Focused','Calm','Confident','Rule-Following','Selective','Prepared'],ng:['Fomo','Revenge','Overconfident','Impatient','Fearful','Greedy','Distracted','Frustrated','Anxious']};
let C={};try{C=JSON.parse(localStorage.getItem(CK)||'{}')}catch(e){}
const cu=k=>C[k]||(C[k]=[]),opts=k=>D[k].concat(cu(k)),svC=()=>{try{localStorage.setItem(CK,JSON.stringify(C))}catch(e){}},
A=k=>S.form[k]||(S.form[k]=[]),IM=x=>x.imgs&&x.imgs.length?x.imgs:(x.shot?[x.shot]:[]);

/* gambar (banyak) */
const cmp=(f,cb)=>{if(!f||!f.type.startsWith('image/'))return toast('File harus berupa gambar');const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,1100/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.75))};im.onerror=()=>toast('Gambar tidak bisa dibaca');im.src=r.result};r.readAsDataURL(f)};
window.setShot=(k,f)=>cmp(f,u=>{A('imgs').push(u);render()});
window.addImgs=fl=>[...fl].forEach(f=>setShot(0,f));
window.addLink=()=>{const v=$('#lk').value.trim();if(!/^https?:\/\//.test(v))return toast('Isi link gambar yang valid (https://…)');A('imgs').push(v);S.pt='up';render()};
window.rmImg=i=>{A('imgs').splice(i,1);render()};
window.lbI=src=>modal(`<div class="row sp" style="margin-bottom:12px"><span></span><button class="ib" onclick="closeM()">✕</button></div><img src="${esc(src)}" style="width:100%;border-radius:12px;display:block">`,1);
const pics=()=>{const a=A('imgs'),lk=S.pt=='link';return`<div class="f"><label>Pictures</label><div class="seg" style="margin-bottom:10px"><button type="button" class="${lk?'':'on'}" onclick="S.pt='up';render()">Upload</button><button type="button" class="${lk?'on':''}" onclick="S.pt='link';render()">Paste a link</button></div>${lk?`<div class="row"><input id="lk" placeholder="https://…" style="flex:1;background:var(--sf2);border:1px solid var(--bd);border-radius:12px;padding:11px 12px;outline:0"><button type="button" class="btn" onclick="addLink()">Add</button></div>`:`<div class="drop" ondragover="event.preventDefault();this.classList.add('ov')" ondragleave="this.classList.remove('ov')" ondrop="event.preventDefault();addImgs(event.dataTransfer.files)" onclick="this.querySelector('input').click()">${ic('up')}<div>Drop screenshots, or <b>choose files</b> · Ctrl/Cmd+V</div><input type="file" accept="image/*" multiple hidden onchange="addImgs(this.files);this.value=''"></div>`}${a.length?`<div class="thm">${a.map((s,i)=>`<div><img src="${esc(s)}"><button type="button" class="ib" onclick="rmImg(${i})">✕</button></div>`).join('')}</div>`:''}</div>`};

/* komponen form */
window.pick=(k,v,m)=>{if(m){const a=A(k),i=a.indexOf(v);i<0?a.push(v):a.splice(i,1)}else S.form[k]=S.form[k]==v?'':v;render()};
window.addC=(k,ck,m)=>{const v=$('#ad_'+k).value.trim();if(!v)return;if(!opts(ck).includes(v)){cu(ck).push(v);svC()}if(m){if(!A(k).includes(v))A(k).push(v)}else S.form[k]=v;render()};
const cp=(k,v,on,m)=>`<button type="button" class="chip ${on?'on':''}" data-v="${esc(v)}" onclick="pick('${k}',this.dataset.v,${m})">${esc(v)}</button>`,
chs=(k,ck,m)=>`<div class="chips">${opts(ck).map(v=>cp(k,v,m?A(k).includes(v):S.form[k]==v,m)).join('')}</div>`,
addr=(k,ck,m,ph)=>`<div class="adr"><input id="ad_${k}" placeholder="${ph}" autocomplete="off" onkeydown="if(event.key=='Enter')addC('${k}','${ck}',${m})"><button type="button" class="ib" onclick="addC('${k}','${ck}',${m})">Add</button></div>`,
I=(n,l,p,m='decimal',t='')=>`<div class="f"><label>${l}</label><input ${t} inputmode="${m}" autocomplete="off" placeholder="${p}" value="${esc(S.form[n])}" oninput="S.form.${n}=this.value"></div>`,
sl=(k,o,l)=>`<div class="f"><label>${l}</label><select onchange="S.form.${k}=this.value">${o.map(v=>`<option ${(S.form[k]||o[0])==v?'selected':''}>${v}</option>`).join('')}</select></div>`,
lst=(k,l)=>`${A(k).map((v,i)=>`<div class="adr"><input value="${esc(v)}" placeholder="price / size" oninput="S.form.${k}[${i}]=this.value"><button type="button" class="ib" onclick="S.form.${k}.splice(${i},1);render()">✕</button></div>`).join('')}<button type="button" class="chip add" style="margin-top:8px" onclick="S.form.${k}.push('');render()">+ ${l}</button>`,
sec=(t,b,adv)=>`<div class="card" style="margin-top:14px"><div class="sct">${t}${adv?'<span class="adv">ADVANCED</span>':''}</div>${b}</div>`,
GRADES=['A+','A','B','C','D','E'],
GDESC={'A+':['Setup sempurna: semua rules terpenuhi, eksekusi bersih.','Perfect setup: every rule met, clean execution.'],'A':['Setup sangat bagus, hanya kekurangan minor.','Very good setup, only minor flaws.'],'B':['Setup bagus, ada beberapa konfirmasi yang kurang.','Good setup, a few confirmations missing.'],'C':['Setup cukup / rata-rata, masih bisa diterima.','Average setup, still acceptable.'],'D':['Setup lemah, melanggar sebagian rules.','Weak setup, broke some of your rules.'],'E':['Setup buruk / tidak sesuai plan, hindari di masa depan.','Poor setup / off plan, avoid in the future.'],'F':['Grade lama (F), pilih A+ sampai E.','Legacy grade (F), pick A+ to E.']},
gradeUI=()=>{const f=S.form,g=f.gr,all=g=='F'?GRADES.concat('F'):GRADES;return`<div class="f gsw"><label>${L('Performa Trade (Setup Grade)','Trade Performance (Setup Grade)')}</label><div class="gsel" role="group">${all.map(v=>`<button type="button" data-g="${v}" data-v="${v}" class="${g==v?'on':''}" onclick="pick('gr',this.dataset.v,0)">${v}</button>`).join('')}</div><div class="tip gdesc">${g&&GDESC[g]?`<b>${g}</b> · ${L(GDESC[g][0],GDESC[g][1])}`:L('Pilih grade setup: A+ (terbaik) sampai E (terburuk).','Pick a setup grade: A+ (best) to E (worst).')}</div></div>`},
tog=()=>`<div class="row sp" style="margin-bottom:14px"><div class="seg"><button class="${S.mode!='pro'?'on':''}" onclick="S.mode='basic';render()">Basic Mode</button><button class="${S.mode=='pro'?'on':''}" onclick="S.mode='pro';render()">Pro Mode</button></div><span class="sm">${S.edit?'Editing trade #'+S.edit:''}</span></div>`;

const pro=()=>{const f=S.form;return tog()+
sec('Trade Info',`${symField()}${I('strat','Strategy (otomatis masuk ke menu Strategies)','mis. London Sweep + FVG','text','list="sl"')}<datalist id="sl">${groups().map(g=>`<option value="${esc(g.n)}">`).join('')}</datalist>${I('date','Date (YYYY-MM-DD)','','text')}<div class="grid ge">${sl('ac',['Futures','Forex','Indices','Stocks','Crypto','Commodities'],'Asset Class')}${sl('tt',['Scalp','Day Trade','Swing'],'Trade Type')}</div><div class="f"><label>Direction</label><div class="seg" style="display:flex">${[['Buy','↑ Long'],['Sell','↓ Short']].map(r=>`<button type="button" style="flex:1;justify-content:center" class="${f.dir==r[0]?'on':''}" onclick="S.form.dir='${r[0]}';render()">${r[1]}</button>`).join('')}</div></div><div class="f"><label>Session</label><div class="chips">${['Asia','London','NY AM','NY PM','No session'].map(v=>cp('sess',v,f.sess==v,0)).join('')}</div></div><div class="f"><label>Followed my plan</label><div class="chips">${['Yes','No'].map(v=>cp('plan',v,f.plan==v,0)).join('')}</div></div><div class="sm">Account: <b>${esc(S.acc)}</b> · <a href="#" onclick="accM(S.acc);return false">Manage</a></div>`)+
sec('Execution',`<div class="grid ge">${I('entry','Entry Price','0.00')}${I('exit','Exit Price','0.00')}${I('pnl','P&L','+500 or -200')}${I('lot','Size / Qty','1')}${I('prr','Planned R:R','e.g. 2.0')}${I('rr','Realized R:R','e.g. 2.5')}${I('et','Entry Time','HH:MM:SS','text')}${I('xt','Exit / Close Time','HH:MM:SS','text')}${I('sl','Stop Loss','0.00')}${I('tp','Target','0.00')}</div><div class="grid ge"><div class="f"><label>Partials</label>${lst('par','Add partial')}</div><div class="f"><label>Add-ons</label>${lst('add','Add add-on')}</div></div><div class="grid ge">${I('mae','MAE (max adverse, optional)','Against you, in $')}${I('mfe','MFE (max favorable, optional)','In your favour, in $')}</div><div class="f"><label>Exit Reason</label>${chs('xr','ex',0)}${addr('xr','ex',0,'Add your own exit reason…')}</div>`)+
sec('Playbook',chs('pb','pb',0)+addr('pb','pb',0,'Add your own playbook…'),1)+
sec('Liquidity Target',`<p class="sm" style="margin:0 0 10px">What were you targeting? The magnet this trade was built to reach.</p>${chs('lq','lq',1)}${addr('lq','lq',1,'Add a target…')}`,1)+
sec('Breakdown',[['Confluences','cf','#b48be0'],['Confirmations','cm','#7cc4ea'],['Bonus','bn','#e8b863']].map(r=>`<div class="bh" style="color:${r[2]}">${r[0].toUpperCase()}</div>${chs(r[1],r[1],1)}${addr(r[1],r[1],1,'+ Add')}`).join(''),1)+
sec('Post-loss Entry',sl('pl',['No revenge trade','Revenge trade','Re-entry (planned)'],'Post-loss entry (revenge trade?)'),1)+
sec('Emotions & Psychology',`<div class="bh">POSITIVE, WHAT KEPT YOU DISCIPLINED?</div>${chs('ps','ps',1)}${addr('ps','ps',1,'Add your own…')}<div class="bh" style="margin-top:18px">NEGATIVE, WHAT HURT THIS TRADE?</div>${chs('ng','ng',1)}${addr('ng','ng',1,'Add your own…')}`,1)+
sec('Performance',gradeUI())+
sec('Pictures',pics())+
sec('Notes',`<textarea rows="5" style="width:100%;background:var(--sf2);border:1px solid var(--bd);border-radius:12px;padding:11px;outline:0" placeholder="Explain your trade, entry, and insights. What happened? What did you do well? What would you do differently?" oninput="S.form.notes=this.value">${esc(f.notes)}</textarea>`)+
`<div class="row" style="margin-top:14px"><button class="btn y" style="flex:1" onclick="saveTrade()">${S.edit?'Update Trade':'Save Trade'}</button>${S.edit?'<button class="btn dg" onclick="del(S.edit)">Delete</button>':''}<button class="btn sec" onclick="S.edit=null;S.form=nf();S.tags=[];go('journal')">Cancel</button></div>`};

const _add=V.add;
V.add=()=>{if(S.mode=='pro')return pro();const h=_add(),i=h.indexOf('<div class="f"><label>Screenshot</label>'),j=h.indexOf('<div class="f"><label>Notes</label>');return i>0&&j>i?h.slice(0,i)+gradeUI()+pics()+h.slice(j):h};

/* simpan / edit */
window.saveTrade=()=>{const f=S.form;if(!f.sym)return toast('Isi Symbol dulu');
const n=v=>{const x=parseFloat(String(v||'').replace(',','.'));return isNaN(x)?0:x},t=T(),p=S.mode=='pro',im=A('imgs').slice(),cf=p?[...A('cf'),...A('cm'),...A('bn')]:[],
o={sym:f.sym.toUpperCase(),dir:f.dir,date:f.date||TODAY,entry:f.entry||'–',exit:f.exit||'–',sl:f.sl||'–',tp:f.tp||'–',pnl:n(f.pnl),rr:n(f.rr),lot:n(f.lot),sess:f.sess,emo:p?(A('ng')[0]||A('ps')[0]||'Disciplined'):f.emo,conf:cf.length?cf:S.tags.slice(),strat:f.strat||'Unassigned',note:f.notes||'',imgs:im,shot:im[0]||null,f:{...f,imgs:undefined}};
if(S.edit)Object.assign(t.find(x=>x.id==S.edit),o);else t.push({id:Math.max(0,...t.map(x=>x.id))+1,...o});
S.cm=[+o.date.slice(0,4)||+TODAY.slice(0,4),(+o.date.slice(5,7)||+TODAY.slice(5,7))-1];S.sel=o.date;const was=S.edit;S.edit=null;S.form=nf();S.tags=[];toast(was?L('Trade diperbarui','Trade updated'):L('Trade ditambahkan','Trade added'));if(o.pnl>0&&window.fxConfetti)fxConfetti(.5);go('journal');setTimeout(notify,2400)};
window.editTrade=id=>{const x=T().find(y=>y.id==id);S.form={sym:x.sym,dir:x.dir,date:x.date,entry:x.entry,exit:x.exit,sl:x.sl,tp:x.tp,pnl:String(x.pnl),rr:String(x.rr),lot:String(x.lot),sess:x.sess,emo:x.emo,strat:x.strat,notes:x.note,...(x.f||{}),imgs:IM(x).slice()};S.tags=x.conf.slice();S.edit=id;closeM();go('add')};
const _d=window.detail;
window.detail=id=>{_d(id);const x=T().find(y=>y.id==id),a=IM(x),f=x.f||{},mb=$('#mb'),tg=[f.pb,...(f.lq||[]),f.gr&&'Grade '+f.gr,f.plan&&'Plan: '+f.plan,f.tt,f.ac].filter(Boolean);
if(!tg.length&&a.length<2)return;[...mb.children].pop().insertAdjacentHTML('beforebegin',`<div class="tags" style="margin:0 0 14px">${tg.map(c=>`<span class="tag sug">${esc(c)}</span>`).join('')}</div>${a.length>1?`<div class="thm" style="margin:0 0 14px">${a.slice(1).map(s=>`<img src="${esc(s)}" onclick="lbI(this.src)">`).join('')}</div>`:''}`)};

/* halaman Strategies */
const all=s=>s.a.flatMap(x=>IM(x).map(src=>({src,x}))),
top=(a,k)=>{const m={};a.forEach(x=>m[x[k]]=(m[x[k]]||0)+1);return Object.entries(m).sort((p,q)=>q[1]-p[1])[0][0]},
dS=s=>{const im=all(s),i=Math.min(S.si||0,Math.max(0,im.length-1)),c=im[i];
return`<button class="ib" onclick="S.strat=null;render()" style="margin-bottom:14px">← Semua strategi</button><div class="eb">STRATEGY</div><h2 class="hx" style="font-size:clamp(28px,4vw,40px)">${esc(s.n)}</h2><div class="row" style="margin-bottom:14px">${s.cf.map(c=>`<span class="tag sug">${esc(c)}</span>`).join('')}</div>
<div class="grid g4">${card('Trades',s.s.n)}${card('Win Rate',s.s.wr+'%')}${card('Net P&L',fm(s.s.tot),cls(s.s.tot))}${card('Avg RR',s.s.rr)}</div>
<div class="grid g2" style="margin-top:14px"><div class="card">${c?`<img src="${esc(c.src)}" class="hero" onclick="lbI(this.src)"><div class="row sp"><span class="sm">${esc(c.x.sym)} · ${c.x.date}</span><b class="${cls(c.x.pnl)}">${fm(c.x.pnl)}</b></div><div class="thm">${im.map((m,k)=>`<img class="${k==i?'on':''}" src="${esc(m.src)}" onclick="S.si=${k};render()">`).join('')}</div>`:'<div class="empty">No screenshot</div>'}</div>
<div class="card"><div class="lab" style="margin-bottom:8px">${L('Penjelasan / Rules strategi','Explanation / Strategy rules')}</div><textarea style="width:100%;background:var(--sf2);border:1px solid var(--bd);border-radius:12px;padding:11px;outline:0" rows="6" placeholder="Tulis aturan entry, risk, dan konfirmasi…" oninput="S.rules[S.strat]=this.value;save()">${esc(S.rules[s.n])}</textarea><div class="lab" style="margin:18px 0 6px">Trades</div>${s.a.slice().reverse().map(x=>`<div class="row sp" style="padding:9px 0;border-top:1px solid var(--bd);cursor:pointer" onclick="detail(${x.id})"><span class="slr">${slogo(x.sym)}<span>${esc(x.sym)} <span class="sm">${x.date.slice(5)} · ${x.dir}</span></span></span><b class="${cls(x.pnl)}">${fm(x.pnl)}</b></div>`).join('')}</div></div>`};
V.strategies=()=>{const g=groups();if(!g.length)return empty('Strategi muncul otomatis dari data Journal.');
if(S.strat){const s=g.find(x=>x.n==S.strat);if(s)return dS(s);S.strat=null}
return`<div class="eb">STRATEGIES</div><h2 class="hx">${L('Setup favoritku.','My favorite setups.')}</h2><p class="sub">${L('Setup trading yang sering saya pakai. Klik kartu untuk melihat chart dan penjelasannya.','Trading setups I use often. Click a card to see the chart and its explanation.')}</p><div class="sg">${g.map((s,i)=>{const im=all(s),cv=im.length?im[im.length-1].src:'',d=top(s.a,'dir');
return`<div class="sc2" onclick="S.strat=groups()[${i}].n;S.si=0;render()"><div class="simg">${cv?`<img src="${esc(cv)}" loading="lazy">`:'<div class="no">No screenshot</div>'}</div><div class="sbd"><h3>${esc(s.n)} · ${esc(top(s.a,'sym'))}</h3><div class="stgs"><span class="stg ${d=='Buy'?'buy':'sell'}">${d.toUpperCase()}</span><span class="stg">${esc(top(s.a,'sess'))}</span>${+s.s.rr?`<span class="stg">+${s.s.rr}R</span>`:''}</div><div class="sm" style="margin-top:12px">${s.s.n} trade · WR ${s.s.wr}% · <b class="${cls(s.s.tot)}">${fm(s.s.tot)}</b></div></div></div>`}).join('')}</div>`};
})();


/* ===== ACCOUNT PAGE + TAUTKAN BROKER ===== */
const BKS=[['MT5','M5','#2f6fbf','mt','API'],['MT4','M4','#2f6fbf','mt','API'],['cTrader','cT','#c9302c','mt','API'],['TradingView','TV','#2b2b33','csv','CSV'],['MatchTrader','MT','#0e8a8a','mt','API'],['TradeLocker','TL','#2b2b33','mt','API'],['Binance','Bn','#b8901a','api','API'],['Bybit','By','#444','api','API'],['Coinbase','Cb','#1652f0','api','API'],['Kraken','Kr','#5741d9','api','API'],['Interactive Brokers','IB','#b31b1b','api','API'],['Bitunix','Bx','#5a9a1a','api','API']];
const ATABS=[['all','Semua akun'],['broker','Tautkan broker'],['manual','Akun manual'],['log','Log sinkronisasi']];
S.at='broker';
const BM={p:0,s:null};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const bacc=()=>Object.keys(ACC).filter(k=>ACC[k].br),macc=()=>Object.keys(ACC).filter(k=>!ACC[k].br);
const agoT=t=>{if(!t)return '–';const m=Math.round((Date.now()-t)/6e4);return m<1?'Baru saja':m<60?m+' menit lalu':m<1440?Math.round(m/60)+' jam lalu':Math.round(m/1440)+' hari lalu'};
function blog(n,m){const b=ACC[n].br;b.log=b.log||[];b.log.unshift({t:Date.now(),m});b.log.length=Math.min(b.log.length,30)}
function atab(t){S.at=t;render()}

const accRow=a=>{const x=ACC[a],b=x.br;return`<div class="row sp" style="padding:11px 0;border-bottom:1px solid var(--bd)"><span>${esc(a)} ${b?`<span class="pill w">${esc(b.name)}${b.demo?' · Demo':''}</span>`:''} <span class="sm">${fa(x.bal)} · ${x.type} · DD ${fa(x.dd)} ${x.ddType=='trailing'?'Trailing':'Static'}${x.ddd?' · Daily DD '+fa(x.ddd):''}${x.target?' · Target '+fa(x.target):''} · ${x.t.length} trade</span></span><button class="ib" data-a="${esc(a)}" onclick="accM(this.dataset.a)">Edit</button></div>`};

const brCard=n=>{const a=ACC[n],b=a.br,k=esc(n);return`<div class="card" style="margin-bottom:12px"><div class="row sp"><div class="row"><span class="bi" style="background:${b.c}">${b.ab}</span><div><b>${k}</b> ${b.demo?'<span class="pill l">Demo</span>':''}<div class="sm">${esc(b.name)} · ${b.login?'Login '+esc(b.login)+' · ':''}${fa(a.bal)}</div></div></div><span class="sm ${b.err?'rd':'gn'}">● ${b.err?'Gagal sinkron':'Tersinkron'}</span></div>
<div class="row sp" style="margin:14px 0;padding-top:12px;border-top:1px solid var(--bd)"><span class="sm">Sinkron terakhir: ${agoT(b.last)} · ${a.t.length} trade</span><span class="row sm">Sinkron otomatis <button class="tgl ${b.auto?'on':''}" data-a="${k}" onclick="bAuto(this.dataset.a)"></button></span></div>
<div class="row"><button class="btn sec" data-a="${k}" onclick="bSync(this.dataset.a).then(()=>toast('Sinkronisasi selesai'))">Sync sekarang</button><button class="btn sec" data-a="${k}" onclick="bCsv(this.dataset.a)">Impor CSV</button><button class="btn sec" data-a="${k}" onclick="closeM();S.acc=this.dataset.a;accSel();go('journal')">Lihat di Journal</button><button class="btn dg" data-a="${k}" onclick="bUnlink(this.dataset.a)">Putuskan</button></div></div>`};

const SP={i:0};
const spN=()=>Math.max(1,SPONSORS.length);
function spGo(d){SP.i=(SP.i+d+spN())%spN();const t=$('#spt');if(!t)return;t.style.transform='translateX(-'+SP.i*100+'%)';document.querySelectorAll('#spd i').forEach((e,i)=>e.classList.toggle('on',i==SP.i));const n=$('#spn');if(n)n.textContent=(SPONSORS[SP.i]||{}).title||''}
function spSet(i){SP.i=i-1;spGo(1)}
setInterval(()=>{if(S.page=='account'&&SPONSORS.length>1&&!document.hidden&&!window.SPH)spGo(1)},5000);
const spn=()=>{const a=SPONSORS.length?SPONSORS:[{ph:1}];if(SP.i>=a.length)SP.i=0;
return`<div class="spc" onmouseenter="window.SPH=1" onmouseleave="window.SPH=0"><div class="spt" id="spt" style="transform:translateX(-${SP.i*100}%)">${a.map(s=>s.ph?`<div class="sps ph"><div><b>${L('Ruang Sponsor','Sponsor Space')}</b><span>${L('Pasang banner sponsor kamu di sini','Your sponsor banner goes here')}</span></div></div>`:`<a class="sps" ${s.url?`href="${esc(s.url)}" target="_blank" rel="noopener"`:''}><img src="${esc(s.img)}" alt="${esc(s.title||'')}" loading="lazy"></a>`).join('')}</div>${a.length>1?`<button type="button" class="spa l" onclick="spGo(-1)">‹</button><button type="button" class="spa r" onclick="spGo(1)">›</button>`:''}${a[SP.i].title?`<div class="spn" id="spn">${esc(a[SP.i].title)}</div>`:'<div class="spn" id="spn"></div>'}${a.length>1?`<div class="spd" id="spd">${a.map((_,i)=>`<i class="${i==SP.i?'on':''}" onclick="spSet(${i})"></i>`).join('')}</div>`:''}</div>`};
function accSt(a){const A=ACC[a],t=A.t.slice().sort((x,y)=>x.date.localeCompare(y.date)),pnl=sum(t.map(x=>x.pnl));let eq=A.bal,pk=eq;t.forEach(x=>{eq+=x.pnl;pk=Math.max(pk,eq)});
const fl=A.ddType=='trailing'?Math.min(pk-A.dd,A.bal):A.bal-A.dd,st=A.br&&A.br.err?'ERROR':(A.dd&&eq<=fl)?'BREACH':(A.target&&pnl>=A.target)?'PASSED':'ACTIVE';
let sd='–';if(t.length){const d=new Date(t[0].date+'T00:00:00');sd=isNaN(d)?t[0].date:d.toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})}
return{A,eq,pnl,st,sd}}
function accCards(){const q=(S.aq||'').toLowerCase(),f=S.af||'all',names=Object.keys(ACC).filter(n=>{const A=ACC[n];return(!q||n.toLowerCase().includes(q)||(A.br&&A.br.name.toLowerCase().includes(q)))&&(f=='all'||(f=='broker'?!!A.br:f=='manual'?!A.br:A.type==f))});
if(!names.length)return`<div class="card empty" style="grid-column:1/-1"><p>${L('Tidak ada akun yang cocok.','No matching accounts.')}</p></div>`;
return names.map((n,i)=>{const o=accSt(n),A=o.A,k=esc(n);
return`<div class="axc ${o.st}"><div class="row sp" style="align-items:flex-start;flex-wrap:nowrap"><div class="axh"><span class="axu"><svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg></span><b>${k}</b></div><div class="axb"><span class="axp">${A.br?esc(A.br.name).toUpperCase():'MANUAL'}</span><span class="axs ${o.st}">${o.st}</span></div></div>
<div class="axm">🏆 ${L('Tipe','Type')}: <b>${esc(A.type)}</b></div><div class="axm">📅 ${L('Dimulai','Started')}: <b>${o.sd}</b></div>
<div class="axg"><div><span>STARTING BALANCE</span><b>${fa(A.bal)}</b></div><div><span>EQUITY</span><b>${fa(Math.round(o.eq*100)/100)}</b></div><div><span>TOTAL P&amp;L</span><b class="${cls(o.pnl)}">${fm2(o.pnl)}</b></div></div>
<div class="axa"><button type="button" class="btn sec" data-a="${k}" onclick="accAct(this.dataset.a)">${A.br?L('DETAIL KONEKSI','CONNECTION'):L('EDIT AKUN','EDIT ACCOUNT')}</button><button type="button" class="btn axv" data-a="${k}" onclick="accDash(this.dataset.a)">👁 ${L('BUKA DASHBOARD','VIEW DASHBOARD')}</button></div></div>`}).join('')}
function accDash(n){S.acc=n;S.sel=TODAY;S.strat=null;S.pg=0;accSel();go('dashboard')}
function accAct(n){if(ACC[n].br)modal(`<div class="row sp" style="margin-bottom:12px"><b style="font-size:17px">${esc(n)}</b><button class="ib" onclick="closeM()">✕</button></div>${brCard(n)}`);else accM(n)}
function accLog(){const B=bacc(),lg=B.flatMap(n=>(ACC[n].br.log||[]).map(l=>({...l,n}))).sort((a,b)=>b.t-a.t);
modal(`<div class="row sp" style="margin-bottom:12px"><b style="font-size:17px">${L('Riwayat sinkronisasi','Sync history')}</b><button class="ib" onclick="closeM()">✕</button></div>${lg.length?lg.map(l=>`<div class="row sp" style="padding:9px 0;border-bottom:1px solid var(--bd)"><span><span class="gn">●</span> ${esc(l.n)} · ${esc(l.m)}</span><span class="sm">${new Date(l.t).toLocaleString(S.lang=='en'?'en-US':'id-ID')}</span></div>`).join(''):`<p class="sm">${L('Belum ada aktivitas. Tautkan broker untuk memulai.','No activity yet. Link a broker to get started.')}</p>`}`,1)}
V.account=()=>{S.aq=S.aq||'';S.af=S.af||'all';
const names=Object.keys(ACC),tot=sum(names.map(n=>sum(ACC[n].t.map(x=>x.pnl)))),passed=names.filter(n=>accSt(n).st=='PASSED').length,funded=names.filter(n=>ACC[n].type=='Funded Account').length,nm=S.prof.name||S.prof.user||'Trader';
return`<div class="row sp" style="margin-bottom:18px"><h2 class="axw">${L('Selamat datang kembali, ','Welcome back, ')}${esc(nm)}</h2><button type="button" class="btn axn" onclick="brOpen()">+ ${L('Tambah Akun','Add Account')}</button></div>
<div class="axtop"><div class="axst">${card('Total P&L',fm2(tot),cls(tot))}${card(L('Jumlah Akun','Number of Accounts'),names.length)}${card(L('Akun Lulus','Accounts Passed'),passed)}${card(L('Akun Funded','Funded Accounts'),funded)}</div>${spn()}</div>
<div class="row sp axfl"><div class="axs2"><svg class="i" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input id="aq" autocomplete="off" placeholder="${L('Cari akun','Search account')}" value="${esc(S.aq)}" oninput="S.aq=this.value;$('#acl').innerHTML=accCards()"></div><select class="axsel" onchange="S.af=this.value;$('#acl').innerHTML=accCards()">${[['all',L('Semua','View All')],['broker','Broker'],['manual','Manual']].concat(TYPES.map(t=>[t,t])).map(o=>`<option value="${esc(o[0])}" ${S.af==o[0]?'selected':''}>${esc(o[1])}</option>`).join('')}</select></div>
<div class="grid ge" id="acl">${accCards()}</div>
<div style="margin-top:14px"><button type="button" class="ib" onclick="accLog()">${L('Riwayat sinkronisasi','Sync history')}</button></div>`};

/* modal: pilih platform */
function brOpen(){BM.p=0;BM.s=null;brPick()}
function brPick(){const PER=12,pg=Math.max(1,Math.ceil(BKS.length/PER));BM.p=Math.min(BM.p||0,pg-1);const s=BM.p*PER,l=BKS.slice(s,s+PER);
modal(`<div class="row sp" style="margin-bottom:14px"><b style="font-size:18px">${L('Pilih platform trading','Choose trading platform')}</b><button class="ib" onclick="closeM()">✕</button></div>
<div class="bpg">${l.map((b,i)=>`<button class="bk bk2" onclick="brForm(${s+i})"><span class="bi big" style="background:${b[2]}">${b[1]}</span><span class="bkt"><b class="bkn">${b[0]}</b><span class="bkm"><span class="bd2">${b[4]}</span><span class="live"><i></i>LIVE</span></span></span><span class="bkc">›</span></button>`).join('')}</div>
<button class="bk" style="width:100%;margin-top:10px" onclick="closeM();S.at='manual';go('account');accM()"><span class="bi big" style="background:var(--sf)">＋</span><span style="flex:1"><b>${L('Tambah akun manual','Add account manually')}</b><br><span class="sm">${L('Catat trade tanpa menautkan broker','Track trades without connecting a broker')}</span></span>›</button>
${pg>1?`<div class="row sp" style="margin-top:12px"><span class="sm">${L('Halaman '+(BM.p+1)+' dari '+pg,'Page '+(BM.p+1)+' of '+pg)}</span><span class="row"><button class="ib" onclick="BM.p=Math.max(0,BM.p-1);brPick()">‹</button><button class="ib" onclick="BM.p=Math.min(${pg-1},BM.p+1);brPick()">›</button></span></div>`:''}`);$('#mb').classList.add('bw')}

/* modal: form per tipe platform */
function brForm(i){const b=BKS[i],t=b[3];BM.s=b;
modal(`<div class="row sp" style="margin-bottom:14px"><span class="row"><button class="ib" onclick="brPick()">‹</button><span class="bi" style="background:${b[2]}">${b[1]}</span><b style="font-size:17px">Tautkan ${b[0]}</b></span><button class="ib" onclick="closeM()">✕</button></div>
${t=='mt'?`<div class="grid ge"><div class="f"><label>Server broker</label><input id="bsv" placeholder="Exness-MT5Real"></div><div class="f"><label>Nomor login</label><input id="blg" inputmode="numeric" placeholder="12345678"></div></div><div class="f"><label>Password investor (read-only)</label><input id="bpw" type="password" autocomplete="off"></div>`:''}
${t=='api'?`<div class="f"><label>API key (read-only)</label><input id="bk" autocomplete="off"></div><div class="f"><label>API secret</label><input id="bsc" type="password" autocomplete="off"></div>`:''}
${t=='csv'?`<p class="sm">Akun dibuat dulu, lalu impor file CSV lewat tombol Impor CSV di kartu akun.</p>`:''}
<div class="grid ge"><div class="f"><label>Nama akun di jurnal</label><input id="bnm" placeholder="${b[0]} Live"></div><div class="f"><label>Tipe akun</label><select id="bty">${TYPES.map(x=>`<option>${x}</option>`).join('')}</select></div></div>
<div class="grid ge"><div class="f"><label>Balance awal</label><input id="bbal" inputmode="decimal" placeholder="10000"></div><div class="f"><label>Impor riwayat</label><select id="bimp"><option value="30">30 hari terakhir</option><option value="90">90 hari terakhir</option><option value="0">Semua riwayat</option></select></div></div>
<div class="f"><label>Sinkron otomatis</label><select id="bau"><option value="1">Aktif</option><option value="0">Nonaktif</option></select></div>
<p class="sm">Hanya akses baca. Password dan secret dikirim sekali ke server saat koneksi dan tidak disimpan di browser.</p>
<button class="btn y" style="width:100%" onclick="brConn()">Hubungkan akun</button>`)}

function brProg(s,err){const st=['Menghubungkan ke '+BM.s[0],'Memverifikasi akses baca','Mengimpor riwayat trade','Menyelaraskan dengan Journal'];
modal(`<b style="font-size:17px">Menautkan akun</b><div style="margin:14px 0">${st.map((x,i)=>`<div class="bst ${s>i?'ok':''}">${s>i?'✓':s==i&&!err?'…':'○'} ${x}</div>`).join('')}</div>${err?`<p class="rd sm">${esc(err)}</p><button class="btn sec" onclick="brForm(${BKS.indexOf(BM.s)})">Kembali</button>`:''}`)}

async function brConn(){
const b=BM.s,v=id=>($('#'+id)||{}).value||'',nm=v('bnm').trim()||b[0]+' Live';
if(b[3]=='mt'&&!v('blg').trim())return toast('Isi nomor login dulu');
if(b[3]=='api'&&!v('bk').trim())return toast('Isi API key dulu');
if(ACC[nm])return toast('Nama akun sudah dipakai');
const bal=parseFloat(v('bbal'))||10000,days=+v('bimp'),ty=v('bty');
const cfg={name:b[0],ab:b[1],c:b[2],type:b[3],login:v('blg').trim(),server:v('bsv').trim(),auto:v('bau')=='1',demo:!BROKER_API,last:0,log:[]};
const pw=v('bpw'),key=v('bk'),sec=v('bsc');
try{
brProg(0);
if(BROKER_API){const r=await fetch(BROKER_API+'/connect',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({platform:b[0],server:cfg.server,login:cfg.login,password:pw,apiKey:key,apiSecret:sec})});if(!r.ok)throw Error('Server menolak koneksi ('+r.status+')');cfg.rid=(await r.json()).id}else await sleep(700);
brProg(1);await sleep(600);
brProg(2);const raw=b[3]=='csv'?[]:await brFetch(cfg,days);
brProg(3);await sleep(500);
ACC[nm]={bal,dd:Math.round(bal*.1),type:ty,ddType:'static',target:0,t:[],br:cfg};
const n=brAdd(nm,raw);cfg.last=Date.now();blog(nm,'Tersambung, '+n+' trade diimpor');
S.acc=nm;S.at='broker';accSel();render();brDone(nm,n);
}catch(e){brProg(2,e.message||'Gagal terhubung')}}

function brDone(nm,n){modal(`<div style="text-align:center;padding:8px 0"><div style="font-size:34px" class="gn">✓</div><b style="font-size:17px">Broker berhasil tertaut</b><p class="sm" style="margin:6px 0 16px">${n} trade masuk ke Journal akun ${esc(nm)}. Trade baru akan masuk lewat sinkronisasi.</p><div class="row" style="justify-content:center"><button class="btn y" onclick="closeM();go('journal')">Lihat di Journal</button><button class="btn sec" onclick="closeM()">Selesai</button></div></div>`)}

/* data trade */
const demoT=()=>[['XAUUSD','buy',.2,212.5,4],['GBPJPY','sell',.3,96.8,3],['EURUSD','buy',.5,-48,2],['NAS100','buy',1,164.3,1],['USDJPY','sell',.4,-72.1,0]].map((x,i)=>({ticket:'D'+Date.now()+i,symbol:x[0],type:x[1],volume:x[2],profit:x[3],time:new Date(Date.now()-x[4]*864e5).toISOString().slice(0,10)+'T09:30'}));
async function brFetch(cfg,days){
if(BROKER_API){const r=await fetch(`${BROKER_API}/trades?id=${encodeURIComponent(cfg.rid)}&since=${days?new Date(Date.now()-days*864e5).toISOString():''}`);if(!r.ok)throw Error('Gagal mengambil trade ('+r.status+')');return await r.json()}
await sleep(900);return demoT()}
function mapT(r){const buy=/buy|long/i.test(r.type),e=+r.entry||0,x=+r.exit||0,sl=+r.sl||0,tp=+r.tp||0,risk=Math.abs(e-sl),rr=risk&&tp?+(Math.abs(tp-e)/risk).toFixed(1):0,t=String(r.time||''),d=t.slice(0,10),h=+t.slice(11,13)||12;
return{id:Date.now()+Math.floor(Math.random()*1e6),bid:String(r.ticket),src:'broker',sym:String(r.symbol||'').toUpperCase(),dir:buy?'Buy':'Sell',date:/^\d{4}-\d\d-\d\d$/.test(d)?d:TODAY,entry:e||'–',exit:x||'–',sl:sl||'–',tp:tp||'–',pnl:+r.profit||0,rr,lot:+r.volume||0,sess:h<7?'Asia':h<12?'London':'New York',emo:'Disciplined',conf:[],strat:'Unassigned',note:'',imgs:[],shot:null,f:{}}}
function brAdd(nm,raw){const a=ACC[nm],have=new Set(a.t.map(x=>x.bid).filter(Boolean));let n=0;raw.forEach(r=>{const id=String(r.ticket);if(have.has(id))return;have.add(id);a.t.push(mapT(r));n++});return n}

/* sync, toggle, putuskan */
async function bSync(nm){const a=ACC[nm];if(!a||!a.br)return;const b=a.br;
try{const raw=BROKER_API?await brFetch(b,b.last?Math.ceil((Date.now()-b.last)/864e5)+1:30):demoT().slice(0,1);const n=brAdd(nm,raw);b.last=Date.now();b.err=0;blog(nm,n?n+' trade baru masuk ke Journal':'Tidak ada trade baru')}
catch(e){b.err=1;blog(nm,'Gagal sinkron: '+e.message)}
if(S.page=='account')render();else save()}
function bAuto(nm){const b=ACC[nm].br;b.auto=!b.auto;render();toast('Sinkron otomatis '+(b.auto?'aktif':'nonaktif'))}
function bUnlink(nm){if(!confirm('Putuskan broker dari "'+nm+'"? Trade lama tetap tersimpan di Journal.'))return;const b=ACC[nm].br;if(BROKER_API&&b.rid)fetch(BROKER_API+'/connect/'+b.rid,{method:'DELETE'}).catch(()=>{});delete ACC[nm].br;closeM();render();toast('Broker diputus')}
setInterval(()=>{if(BROKER_API)bacc().forEach(n=>ACC[n].br.auto&&bSync(n))},60000);

/* impor CSV */
function parseCsv(t){
const rows=t.replace(/\r/g,'').split('\n').filter(x=>x.trim()).map(l=>l.split(/[;,\t]/).map(c=>c.replace(/^"|"$/g,'').trim()));
if(rows.length<2)return[];const h=rows[0].map(x=>x.toLowerCase()),ix=re=>h.findIndex(x=>re.test(x)),n=x=>parseFloat(String(x).replace(/\s/g,''))||0;
const ct=ix(/close.*time|time.*close/),c={ticket:ix(/ticket|position|deal|order/),time:ct>=0?ct:ix(/time|date/),sym:ix(/symbol|pair|instrument/),type:ix(/type|side|direction/),vol:ix(/volume|lot|size|qty/),pr:ix(/^profit|pnl|p&l|realized/),en:ix(/open.*price|entry/),ex:ix(/close.*price|exit/),sl:ix(/^s\/l|stop/),tp:ix(/^t\/p|take/)};
if(c.sym<0||c.pr<0||c.type<0)return[];
return rows.slice(1).map((r,i)=>{const g=k=>c[k]>=0?(r[c[k]]||''):'',tm=g('time').replace(/\./g,'-').replace(' ','T');return{ticket:g('ticket')||tm+g('sym')+g('pr')+i,time:tm,symbol:g('sym'),type:g('type'),volume:n(g('vol')),profit:n(g('pr')),entry:n(g('en')),exit:n(g('ex')),sl:n(g('sl')),tp:n(g('tp'))}}).filter(x=>/buy|sell|long|short/i.test(x.type))}
function bCsv(nm){const i=document.createElement('input');i.type='file';i.accept='.csv,text/csv';
i.onchange=()=>{const f=i.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const raw=parseCsv(r.result);if(!raw.length)return toast('Format CSV tidak dikenali');const n=brAdd(nm,raw);if(ACC[nm].br){ACC[nm].br.last=Date.now();blog(nm,'Impor CSV: '+n+' trade')}render();toast(n+' trade diimpor')}catch(e){toast('Gagal membaca CSV')}};r.readAsText(f)};i.click()}

/* ===== logo broker + terjemahan halaman Account ===== */
(()=>{
const slug=n=>n.toLowerCase().replace(/[^a-z0-9]/g,'');
const DOM={mt5:'metatrader5.com',mt4:'metatrader4.com',ctrader:'ctrader.com',tradingview:'tradingview.com',matchtrader:'match-trader.com',tradelocker:'tradelocker.com',binance:'binance.com',bybit:'bybit.com',coinbase:'coinbase.com',kraken:'kraken.com',interactivebrokers:'interactivebrokers.com',bitunix:'bitunix.com'};
const srcs=b=>{const d=DOM[slug(b[0])];return['logos/'+slug(b[0])+'.png'].concat(d?['https://www.google.com/s2/favicons?domain='+d+'&sz=128']:[])};
function deco(root){if(!root||!root.querySelectorAll)return;root.querySelectorAll('.bi:not([data-l])').forEach(el=>{el.dataset.l=1;const b=BKS.find(x=>x[1]==el.textContent.trim());if(!b)return;
const list=srcs(b);let k=0;const im=new Image();im.alt=b[0];im.className='bli';im.onload=()=>el.classList.add('hasl');im.onerror=()=>{k++;if(k<list.length)im.src=list[k];else im.remove()};im.src=list[0];el.appendChild(im)})}
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType!=1)return;deco(n.matches&&n.matches('.bi')?n.parentNode:n)}))).observe(document.body,{childList:true,subtree:true});
deco(document.body);

const EXA=[
['Semua akun','All accounts'],['Tautkan broker','Link broker'],['Akun manual','Manual accounts'],['Log sinkronisasi','Sync log'],
['Total akun','Total accounts'],['Terhubung broker','Broker-linked'],['+ Akun manual','+ Manual account'],
['Akun terhubung broker','Broker-linked accounts'],['Trade dari broker masuk otomatis ke Journal.','Trades from your broker flow into the Journal automatically.'],['+ Tautkan broker','+ Link broker'],
['Belum ada broker terhubung.','No broker linked yet.'],['Akun','Accounts'],['Belum ada akun manual.','No manual accounts yet.'],['+ Tambah Akun','+ Add Account'],
['Riwayat sinkronisasi','Sync history'],['Belum ada aktivitas. Tautkan broker untuk memulai.','No activity yet. Link a broker to get started.'],
['● Gagal sinkron','● Sync failed'],['● Tersinkron','● Synced'],['Sinkron otomatis','Auto sync'],['Sync sekarang','Sync now'],['Impor CSV','Import CSV'],['Lihat di Journal','View in Journal'],['Putuskan','Disconnect'],
['Sinkronisasi selesai','Sync complete'],['Sinkron otomatis aktif','Auto sync on'],['Sinkron otomatis nonaktif','Auto sync off'],['Broker diputus','Broker disconnected'],
['Isi nomor login dulu','Enter the login number first'],['Isi API key dulu','Enter the API key first'],['Format CSV tidak dikenali','CSV format not recognized'],['Gagal membaca CSV','Failed to read CSV'],
['Server broker','Broker server'],['Nomor login','Login number'],['Password investor (read-only)','Investor password (read-only)'],
['Akun dibuat dulu, lalu impor file CSV lewat tombol Impor CSV di kartu akun.','The account is created first, then import the CSV file with the Import CSV button on the account card.'],
['Nama akun di jurnal','Account name in journal'],['Tipe akun','Account type'],['Impor riwayat','Import history'],['30 hari terakhir','Last 30 days'],['90 hari terakhir','Last 90 days'],['Semua riwayat','All history'],['Aktif','On'],['Nonaktif','Off'],
['Hanya akses baca. Password dan secret dikirim sekali ke server saat koneksi dan tidak disimpan di browser.','Read-only access. Password and secret are sent once to the server when connecting and are not stored in the browser.'],
['Hubungkan akun','Connect account'],['Menautkan akun','Linking account'],['Memverifikasi akses baca','Verifying read access'],['Mengimpor riwayat trade','Importing trade history'],['Menyelaraskan dengan Journal','Syncing with the Journal'],['Kembali','Back'],['Gagal terhubung','Failed to connect'],['Broker berhasil tertaut','Broker linked successfully'],['Selesai','Done']
];
const SBA=[
['Mode demo: backend belum diatur (','Demo mode: backend not configured ('],
['kosong), jadi trade yang masuk hanya data contoh. Untuk data asli, pakai tombol Impor CSV di kartu akun.','is empty), so incoming trades are sample data only. For real data, use the Import CSV button on the account card.'],
['Sinkron terakhir: ','Last sync: '],['Baru saja','Just now'],[' menit lalu',' min ago'],[' jam lalu',' h ago'],[' hari lalu',' days ago'],
['Tersambung, ','Connected, '],[' trade diimpor',' trades imported'],[' trade baru masuk ke Journal',' new trades added to the Journal'],['Tidak ada trade baru','No new trades'],['Gagal sinkron: ','Sync failed: '],['Impor CSV: ','CSV import: '],
['Menghubungkan ke ','Connecting to '],['Server menolak koneksi (','Server rejected the connection ('],['Gagal mengambil trade (','Failed to fetch trades ('],
[' trade masuk ke Journal akun ',' trades added to the Journal for account '],['. Trade baru akan masuk lewat sinkronisasi.','. New trades will arrive via sync.'],
['Tautkan ','Link '],['Putuskan broker dari ','Disconnect broker from '],['? Trade lama tetap tersimpan di Journal.','? Existing trades stay in the Journal.']
];
EXA.forEach(r=>{if(!TRX.has(r[0]))TRX.set(r[0],[r[0],0,r[1]])});
SBA.forEach(r=>SBD.push([r[0],0,r[1]]));SBD.sort((a,b)=>b[0].length-a[0].length);
const _cf=window.confirm;window.confirm=m=>_cf.call(window,S.lang=='en'?cv(String(m)):m);
})();


/* ===================================================================
   SERTIFIKAT "NET P&L" (dengan animasi gerak)
   BG_DIR: isi jika gambar & video ada di folder, mis. 'bg/'.
   =================================================================== */
(()=>{
const IMGS=['gambar1.png','gambar2.png','gambar3.png','gambar4.png'].map((f,i)=>({id:'i'+i,t:'img',u:BG_DIR+f,n:f}));
const VIDS=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22].map(i=>({id:'v'+i,t:'vid',u:BG_DIR+'video'+i+'.mp4',n:'video'+i+'.mp4'}));
const KS=KEY+'_cert2';
const jget=(k,f)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?f:v}catch(e){return f}};
const jset=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return 1}catch(e){return 0}};
let YOURS=jget(KS+'_yours',[]);
const ALL=()=>IMGS.concat(VIDS,YOURS);
const DEF={look:'horizon',bg:IMGS[0].id,dim:30,blur:0,zoom:100,px:0,py:0,show:'usd',style:'none',stats:'div',border:0,round:1,size:'land',q:1,cap:'',snd:1};
const SZ=[['land','Lanskap','Landscape',1800,947,'Cocok untuk X dan Discord','Best for X, Discord'],['port','Potret','Portrait',1080,1920,'Cocok untuk Story dan TikTok','Best for Stories and TikTok'],['w169','16:9','16:9',1920,1080,'Cocok untuk YouTube','Best for YouTube'],['sq','Persegi','Square',1254,1254,'Cocok untuk feed','Best for feeds'],['f45','4:5','4:5',1080,1350,'Cocok untuk Instagram','Best for Instagram']];
const NUMK=['border','round','q','snd'];
const NAMES={MNQ:'Nasdaq Micro Futures',NQ:'Nasdaq 100 Futures',MES:'S&P 500 Micro Futures',ES:'S&P 500 Futures',MYM:'Dow Micro Futures',YM:'Dow Futures',M2K:'Russell 2000 Micro Futures',RTY:'Russell 2000 Futures',MGC:'Micro Gold Futures',GC:'Gold Futures',MCL:'Micro Crude Oil Futures',CL:'Crude Oil Futures',XAUUSD:'Gold vs US Dollar',EURUSD:'Euro vs US Dollar',GBPUSD:'British Pound vs US Dollar',USDJPY:'US Dollar vs Japanese Yen',AUDUSD:'Australian Dollar vs US Dollar',USDCAD:'US Dollar vs Canadian Dollar',USDCHF:'US Dollar vs Swiss Franc',NZDUSD:'New Zealand Dollar vs US Dollar',GBPJPY:'British Pound vs Japanese Yen',EURJPY:'Euro vs Japanese Yen',BTCUSD:'Bitcoin vs US Dollar',ETHUSD:'Ethereum vs US Dollar'};
let H=null;
const dims=()=>{const s=SZ.find(x=>x[0]==H.o.size)||SZ[0];return{w:s[3],h:s[4]}};
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
const isVid=u=>/\.(mp4|webm|mov|m4v|ogv)(\?|#|$)/i.test(u);
const nameOf=u=>{try{const x=new URL(u,location.href);return decodeURIComponent(x.pathname.split('/').filter(Boolean).pop()||x.hostname).slice(0,24)}catch(e){return String(u).slice(0,24)}};

/* data: selalu dari trade yang sedang dibuka */
function data(){
const x=T().find(y=>y.id==H.id),o=H.o,w=x.pnl>=0,bal=ACC[S.acc].bal||1,r=Math.abs(+x.rr||0);
let amt=fm2(x.pnl);
if(o.show=='pct'){const v=x.pnl/bal*100;amt=(v<0?'-':'+')+Math.abs(v).toFixed(2)+'%'}
else if(o.show=='r'&&r)amt=(w?'+':'-')+r.toFixed(2)+'R';
const nm=v=>{const n=parseFloat(v);return isNaN(n)?'–':n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:5})};
const dt=new Date(x.date+'T00:00:00');
const all=T().slice().sort((a,b)=>a.date.localeCompare(b.date)||a.id-b.id),i=all.findIndex(y=>y.id==x.id);let e=0;
const eq=all.slice(0,i+1).map(y=>e+=y.pnl).slice(-24);
let sp0=null;try{sp0=SYM.infer?SYM.infer(x.sym):null}catch(er){}
let bs=String(x.sym||'').toUpperCase();try{if(SYM.base)bs=String(SYM.base(x.sym)||bs).toUpperCase()}catch(er){}
const name=(sp0&&(sp0.name||sp0.nm))||NAMES[bs]||NAMES[String(x.sym||'').toUpperCase()]||'';
const un=/futures/i.test(name)?' pts':'';
const cc=/^[A-Za-z]{3,4}$/.test(S.cur||'')?String(S.cur).toUpperCase():'USD';
return{sym:x.sym,name,cc,long:x.dir=='Buy',w,amt,eq,
date:isNaN(dt)?x.date:dt.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}),
ret:r?(w?'+':'-')+r.toFixed(2)+'R return':'',
st:[['ENTRY',nm(x.entry),un,'#8b8b95'],['EXIT',nm(x.exit),un,'#8b8b95'],['SIZE',String(+x.lot||0),' lots','#fff']],
user:(S.prof.user||S.prof.name||'Trader').trim()}}

/* ikon pair */
async function loadIcon(sp,sym){const u=sp.t=='fx'?[symFlag(SYM.CF[sp.a],80),symFlag(SYM.CF[sp.b],80)]:sp.t=='f'?[symFlag(sp.cc,80)]:sp.t=='i'?[sp.u]:[];
return{sp,imgs:await Promise.all(u.map(x=>ldI(x,1))),cu:(await ldI('logos/pair/'+SYM.base(sym)+'.png'))||(LG[SYM.base(sym)]?await ldI(LG[SYM.base(sym)]):null)}}
function icon(g,cx,cy,r,ic){const sp=ic.sp;
const one=(x,img)=>{g.save();g.beginPath();g.arc(x,cy,r,0,6.2832);g.clip();
if(img){const s=Math.max(2*r/img.width,2*r/img.height);g.drawImage(img,x-img.width*s/2,cy-img.height*s/2,img.width*s,img.height*s)}
else{const c=sp.c||['#444','#111'],q=g.createLinearGradient(x-r,cy-r,x+r,cy+r);q.addColorStop(0,c[0]);q.addColorStop(1,c[1]);g.fillStyle=q;g.fillRect(x-r,cy-r,2*r,2*r);
if(sp.l){g.fillStyle=sp.k||'#fff';g.font='800 '+(r*.85)+'px Inter,sans-serif';g.textAlign='center';g.textBaseline='middle';if('letterSpacing' in g)g.letterSpacing='0px';g.fillText(sp.l,x,cy+.5)}}
g.restore();g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=1;g.beginPath();g.arc(x,cy,r,0,6.2832);g.stroke()};
if(ic.cu){one(cx,ic.cu);return r*2}
if(sp.t=='fx'){one(cx,ic.imgs[0]);one(cx+r*.95,ic.imgs[1]);return r*2+r*.95}
one(cx,ic.imgs[0]);return r*2}

/* menggambar kartu. paint.ap = waktu animasi; 99 = hasil akhir. paint.ly = '' | 'bg' | 'fg' */
function paint(cv,W,Hp,med){
const k=W/593,hu0=Hp/k,rA=hu0/593,c=rA<=.6?1:Math.min(1.8,1+(rA-.6)*.7),W0=593/c,hu=hu0/c,wide=W0>=480,d=data(),o=H.o,m=med===undefined?H.med:med,ap=paint.ap!=null?paint.ap:(H.ap==null?99:H.ap),sg=(a,b)=>{const x=Math.max(0,Math.min(1,(ap-a)/(b-a)));return 1-Math.pow(1-x,3)},cnt=(s,p)=>p>=1?s:s.replace(/\d[\d,]*\.?\d*/,n=>{const dc=(n.split('.')[1]||'').length;return(parseFloat(n.replace(/,/g,''))*p).toLocaleString('en-US',{minimumFractionDigits:dc,maximumFractionDigits:dc})});
const LY=paint.ly||'';if(cv.width!=W||cv.height!=Hp){cv.width=W;cv.height=Hp}const g=cv.getContext('2d');g.clearRect(0,0,W,Hp);
if(LY!='fg'){g.save();if(o.round){rr(g,0,0,W,Hp,18*k*c);g.clip()}
g.fillStyle='#050505';g.fillRect(0,0,W,Hp);
const hor=o.look=='horizon';
if(hor&&m){
const mw=m.t=='img'?m.el.naturalWidth:m.el.videoWidth,mh=m.t=='img'?m.el.naturalHeight:m.el.videoHeight;
if((m.t=='img'||m.el.readyState>=2)&&mw&&mh){
const sc=Math.max(W/mw,Hp/mh)*o.zoom/100,dw=mw*sc,dh=mh*sc,x=(W-dw)/2+o.px*(dw-W)/2,y=(Hp-dh)/2+o.py*(dh-Hp)/2;
if(cv===H.cv)H.geo={dw,dh,W,Hp};
if(o.blur>0&&paint.fast){const f=Math.max(2,Math.round(o.blur*W/720/2)),sw=Math.max(8,Math.round(dw/f)),sh=Math.max(8,Math.round(dh/f)),oc=paint.oc||(paint.oc=document.createElement('canvas'));if(oc.width!=sw||oc.height!=sh){oc.width=sw;oc.height=sh}oc.getContext('2d').drawImage(m.el,0,0,sw,sh);g.save();g.imageSmoothingEnabled=true;if('imageSmoothingQuality' in g)g.imageSmoothingQuality='high';g.drawImage(oc,x,y,dw,dh);g.restore()}
else{g.save();if(o.blur>0&&'filter' in g)g.filter='blur('+(o.blur*W/720).toFixed(1)+'px)';g.drawImage(m.el,x,y,dw,dh);g.restore()}}
g.fillStyle='rgba(0,0,0,'+o.dim/100+')';g.fillRect(0,0,W,Hp);
const gr=g.createLinearGradient(0,0,W*.64,0);gr.addColorStop(0,'rgba(0,0,0,.85)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,W,Hp)}
else if(!hor){
const q=g.createRadialGradient(W*.92,0,0,W*.92,0,W*.75);q.addColorStop(0,'rgba(19,248,161,.16)');q.addColorStop(1,'rgba(19,248,161,0)');g.fillStyle=q;g.fillRect(0,0,W,Hp);
const q2=g.createRadialGradient(0,Hp,0,0,Hp,W*.6);q2.addColorStop(0,'rgba(19,248,161,.09)');q2.addColorStop(1,'rgba(19,248,161,0)');g.fillStyle=q2;g.fillRect(0,0,W,Hp)}
g.restore()}

if(LY!='bg'){g.save();g.scale(k*c,k*c);
const FF='Inter,Poppins,system-ui,sans-serif';
const t=(s,x,y,sz,wt,col,ls,al)=>{g.font=wt+' '+sz+'px '+FF;g.fillStyle=col;g.textAlign=al||'left';g.textBaseline='alphabetic';if('letterSpacing' in g)g.letterSpacing=(ls||0)+'px';g.fillText(s,x,y);const w=g.measureText(s).width;if('letterSpacing' in g)g.letterSpacing='0px';return w};
const mw=(s,sz,wt,ls)=>{g.font=wt+' '+sz+'px '+FF;if('letterSpacing' in g)g.letterSpacing=(ls||0)+'px';const w=g.measureText(s).width;if('letterSpacing' in g)g.letterSpacing='0px';return w};
const X0=40,XR=W0-40,dy=Math.max(0,(hu-312)*.45),pl=o.style=='pl',GC=d.w?'#fff':'#ff5a64',hasCap=!!(o.cap&&o.cap.trim());
const ly=hu-(hasCap?100:82),lineY=hu-44,fy=hu-22;
if(o.round){rr(g,.5,.5,W0-1,hu-1,18)}else g.rect(.5,.5,W0-1,hu-1);
g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=1;g.stroke();

/* pill tanggal */
{const dtx=d.date.toUpperCase(),dtw=mw(dtx,10,600,.6),pw=10+13+7+dtw+11,pxp=W0-30-pw,pyp=22;
rr(g,pxp,pyp,pw,22,11);g.fillStyle='rgba(40,48,66,.55)';g.fill();
const cx=pxp+10,cy=pyp+5;g.save();g.strokeStyle='#e4e4e7';g.fillStyle='#e4e4e7';g.lineWidth=1.2;
rr(g,cx,cy+1.5,13,11.5,2.5);g.stroke();
g.beginPath();g.moveTo(cx,cy+5.5);g.lineTo(cx+13,cy+5.5);g.moveTo(cx+3.5,cy);g.lineTo(cx+3.5,cy+3);g.moveTo(cx+9.5,cy);g.lineTo(cx+9.5,cy+3);g.stroke();
[[3,8.2],[6.5,8.2],[10,8.2],[3,10.9],[6.5,10.9]].forEach(p=>g.fillRect(cx+p[0]-.65,cy+p[1]-.65,1.3,1.3));g.restore();
t(dtx,pxp+10+13+7,pyp+15,10,600,'#e4e4e7',.6)}

/* header */
const hy=80+dy,fr=13,iw=H.icon?icon(g,X0+fr,hy-8,fr,H.icon):fr*2;
const sx=X0+iw+10,sw=t(d.sym,sx,hy,21,700,'#fff',-.2),lb=d.long?'LONG':'SHORT',lw=mw(lb,9,600,.8)+18,lx=sx+sw+10;
rr(g,lx,hy-17,lw,19,9.5);g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=1;g.stroke();
t(lb,lx+lw/2+.4,hy-4,9,600,'#e4e4e7',.8,'center');
if(d.name)t(d.name,sx,hy+17,11,500,'#a1a1aa',0);

/* net p&l */
const ay=pl?hu/2+14:168+dy;
const suf=(o.show=='usd')?d.cc:'',sufw=suf?mw(suf,14,600,.6)+9:0;
let sz=pl?(wide?56:66):(wide?42:48);const maxw=(o.style=='line'?(wide?270:W0-80):(pl?W0-80:(wide?360:W0-80)))-sufw;
const aw0=mw(d.amt,sz,700,-1);if(aw0>maxw)sz=sz*maxw/aw0;
const aw=mw(d.amt,sz,700,-1);
t('NET P&L',X0,pl?ay-sz*.75-8:ay-40,9,600,'#a1a1aa',1.4);
if(o.border){rr(g,X0-7,ay-sz*.86,aw+14+sufw,sz*1.12,10);g.strokeStyle=d.w?'rgba(19,248,161,.75)':'rgba(255,90,100,.75)';g.lineWidth=1.3;g.stroke()}
const pa=sg(0,1.2);g.save();g.globalAlpha=Math.min(1,pa*2);t(cnt(d.amt,pa),X0,ay,sz,700,GC,-1);
if(suf)t(suf,X0+aw+9,ay-3,14,600,'#a1a1aa',.6);g.restore();
if(d.ret)t(d.ret,X0,ay+(pl?sz*.45:20),12.5,500,'#a1a1aa',0);

/* grafik garis */
if(o.style=='line'){const cx0=wide?330:X0,cx1=XR,y0=wide?ay-52:ay+46,y1=wide?ay+22:Math.min(ly-26,y0+110);
if(y1-y0>=36){g.save();g.beginPath();g.rect(cx0-4,0,(cx1-cx0+8)*sg(.4,2.2),hu);g.clip();let e=d.eq.slice();if(e.length<2)e=[0,e[0]||0];
const mn=Math.min(...e),mx=Math.max(...e),rg=(mx-mn)||1,
pts=e.map((v,i)=>[cx0+i/(e.length-1)*(cx1-cx0),y1-(v-mn)/rg*(y1-y0)]),lc=e[e.length-1]>=e[0]?'#13F8A1':'#ff5a64';
const gf=g.createLinearGradient(0,y0,0,y1);gf.addColorStop(0,lc+'55');gf.addColorStop(1,lc+'00');
g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.lineTo(cx1,y1);g.lineTo(cx0,y1);g.closePath();g.fillStyle=gf;g.fill();
g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.strokeStyle=lc;g.lineWidth=1.8;g.lineJoin='round';g.stroke();
const lp=pts[pts.length-1];g.fillStyle=lc;g.beginPath();g.arc(lp[0],lp[1],2.6,0,6.2832);g.fill();g.restore()}}

/* entry / exit / size */
if(!pl){const mode=o.stats,stp=Math.min(135,(W0-80)/3),dv=mode=='div';
d.st.forEach((a,i)=>{const x=X0+i*stp,q=sg(.5+i*.25,1.3+i*.25);g.save();g.globalAlpha=q;g.translate(0,(1-q)*16);
if(mode=='box'){rr(g,x-8,ly-14,stp-6,42,8);g.fillStyle='rgba(255,255,255,.04)';g.fill();g.strokeStyle='rgba(255,255,255,.1)';g.lineWidth=1;g.stroke()}
if(dv&&i>0){g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=1;g.beginPath();g.moveTo(x-28,ly-10);g.lineTo(x-28,ly+20);g.stroke()}
const tx=mode=='box'?x+2:x;t(a[0],tx,ly,8.5,600,'#a1a1aa',1.1);
const lim=stp-(dv?36:18);let vs=13.5;const tot=mw(a[1],vs,600,0)+(a[2]?mw(a[2],vs,500,0):0);if(tot>lim)vs=vs*lim/tot;
const w1=mw(a[1],vs,600,0);t(cnt(a[1],q),tx,ly+17,vs,600,'#fff',0);if(a[2])t(a[2],tx+w1,ly+17,vs,500,a[3],0);
g.restore()})}

/* caption */
if(hasCap){g.font='italic 400 11.5px '+FF;const ws=('“'+o.cap.trim()+'”').split(/\s+/),mxw=W0-80,ls=[];let cur='';ws.forEach(w=>{const tr=cur?cur+' '+w:w;if(g.measureText(tr).width>mxw&&cur){ls.push(cur);cur=w}else cur=tr});if(cur)ls.push(cur);const l3=ls.slice(0,3);l3.forEach((ln,i)=>t(ln,X0,lineY-9-(l3.length-1-i)*15,11.5,'italic 400','#e4e4e7',0))}

/* footer */
const lg=g.createLinearGradient(X0,0,XR,0);lg.addColorStop(0,'rgba(212,175,90,.9)');lg.addColorStop(.3,'rgba(255,255,255,.55)');lg.addColorStop(1,'rgba(255,255,255,.2)');
g.strokeStyle=lg;g.lineWidth=1;g.beginPath();g.moveTo(X0,lineY);g.lineTo(XR,lineY);g.stroke();
g.save();rr(g,X0,fy-15,20,20,5);g.clip();g.fillStyle='#000';g.fillRect(X0,fy-15,20,20);
if(H.logo){const b=20/40,iw2=65*b,ih=iw2*(H.logo.naturalHeight/H.logo.naturalWidth);g.drawImage(H.logo,X0-12.7*b,fy-15-11*b,iw2,ih)}g.restore();
g.strokeStyle='#c9a24a';g.lineWidth=1.2;g.beginPath();g.moveTo(X0+30,fy-13);g.lineTo(X0+30,fy+3);g.stroke();
const bw2=t('Road To Journal',X0+40,fy,10,600,'#fff',1.4);
const uw=mw(d.user,10.5,500,0),ux=XR-uw-17;
if(ux>X0+40+bw2+20){
t(d.user,XR,fy,10.5,500,'#e4e4e7',0,'right');
g.fillStyle='#e4e4e7';g.beginPath();g.arc(ux,fy-8.5,3.2,0,6.2832);g.fill();
g.beginPath();g.moveTo(ux-5.5,fy+1);g.quadraticCurveTo(ux-5.5,fy-4.5,ux,fy-4.5);g.quadraticCurveTo(ux+5.5,fy-4.5,ux+5.5,fy+1);g.closePath();g.fill()}
g.restore()}}

const pv=()=>{if(!H||!H.cv)return;const{w,h}=dims(),s=720/Math.max(w,h);paint(H.cv,Math.round(w*s),Math.round(h*s));H.cv.classList.toggle('drag',H.o.look=='horizon'&&!!H.med)};

/* background: gambar / video */
function useBg(it){const tok=H.tok=(H.tok||0)+1,ok=()=>H&&H.tok==tok;
if(H.med&&H.med.t=='vid')H.med.el.pause();
H.med=null;H.tainted=0;if(!it){pv();btns();return}
const warn=()=>{H.tainted=1;toast(L('Link ini tidak mengizinkan CORS: pratinjau tampil, tetapi unduhan akan ditolak browser.','This link blocks CORS: the preview works, but downloads will be rejected by the browser.'),'err')},
bad=()=>{if(ok())toast(L('Gagal memuat '+it.n+'. Pastikan file ada di folder yang benar.','Failed to load '+it.n+'. Make sure the file is in the right folder.'),'err')};
const web=/^https?:/i.test(it.u);
if(it.t=='img'){const load=c=>{const im=new Image();if(c)im.crossOrigin='anonymous';
im.onload=()=>{if(!ok())return;if(web&&!c)warn();H.med={t:'img',el:im};pv();btns()};im.onerror=()=>{if(!ok())return;c?load(0):bad()};im.src=it.u};load(web)}
else{const load=c=>{const v=document.createElement('video');if(c)v.crossOrigin='anonymous';v.muted=H.mute;v.loop=true;v.playsInline=true;v.autoplay=true;v.preload='auto';
v.onloadeddata=()=>{if(!ok())return;if(web&&!c)warn();H.med={t:'vid',el:v,src:it.u,cors:c};v.play().catch(()=>{});pv();btns()};v.onerror=()=>{if(!ok())return;c?load(0):bad()};v.src=it.u};load(web)}}
/* loop preview */
function tick(){if(!H||!H.on||!document.body.contains(H.cv))return;
H.ap=((performance.now()-H.t0)/1000)%5.5;
const m=H.med;if(!H.rec&&(H.ap<2.4||(m&&m.t=='vid'&&!m.el.paused&&m.el.readyState>=2)))pv();H.raf=requestAnimationFrame(tick)}
function stop(){if(!H)return;H.on=0;cancelAnimationFrame(H.raf);if(H.med&&H.med.t=='vid')H.med.el.pause()}
const _cm=window.closeM;window.closeM=()=>{stop();_cm()};

/* panel */
const O=()=>H.o;
const seg=(k,opts)=>`<div class="seg" style="display:flex;width:100%">${opts.map(a=>`<button type="button" style="flex:1;justify-content:center" class="${String(O()[k])===String(a[0])?'on':''}" onclick="CERT2.set('${k}','${a[0]}')">${a[1]}</button>`).join('')}</div>`;
const items=()=>H.src=='vid'?VIDS:H.src=='yours'?YOURS:IMGS;
const thumb=it=>it.t=='vid'?`<video class="sh-th" muted preload="metadata" src="${esc(it.u)}#t=0.5"></video>`:`<img class="sh-th" loading="lazy" src="${esc(it.u)}" alt="">`;
const grid=()=>{const l=items();if(!l.length)return`<div class="sh-emp">${L('Belum ada. Tempel link atau unggah file di atas.','Nothing yet. Paste a link or upload a file above.')}</div>`;
return l.map(it=>`<button type="button" class="sh-it ${O().bg==it.id?'on':''}" data-id="${esc(it.id)}" onclick="CERT2.pick(this.dataset.id)">${thumb(it)}<span class="sh-nm">${esc(it.n)}</span>${H.src=='yours'?`<span class="sh-rm" data-id="${esc(it.id)}" onclick="event.stopPropagation();CERT2.del(this.dataset.id)">✕</span>`:''}${O().bg==it.id?'<span class="sh-ck">✓</span>':''}</button>`).join('')};
function pBg(){if(O().look!='horizon')return`<div class="sm" style="padding:6px 2px">${L('Look “Origin” tidak memakai background. Pilih “Horizon” untuk gambar atau video.','Look “Origin” has no background. Choose “Horizon” for images or videos.')}</div>`;
return`<div class="sh-srcs"><div class="seg">${[['img',L('Gambar','Images')],['vid','Video'],['yours','Yours']].map(s=>`<button type="button" class="${H.src==s[0]?'on':''}" onclick="CERT2.src('${s[0]}')">${s[1]}</button>`).join('')}</div></div>
${H.src=='yours'?`<div class="sh-add"><input id="shlk" placeholder="https://… (${L('link gambar atau video','image or video link')})" onkeydown="if(event.key=='Enter')CERT2.link()"><button type="button" class="btn y" onclick="CERT2.link()">${L('Tambah','Add')}</button></div><button type="button" class="btn sec" style="width:100%;margin-bottom:10px" onclick="$('#shfile').click()">${L('Unggah gambar / video','Upload image / video')}</button><input id="shfile" type="file" accept="image/*,video/*" multiple hidden onchange="CERT2.upload(this.files);this.value=''">`:''}
<div class="chips"><button type="button" class="chip" onclick="CERT2.none()">${L('Tanpa background','No background')}</button></div>
<div class="sh-grid" id="shgrid">${grid()}</div>`}
const sld=(k,l,min,max,u)=>`<div class="sh-sl"><div class="row sp"><span class="sm">${l}</span><b>${O()[k]}${u}</b></div><input type="range" min="${min}" max="${max}" value="${O()[k]}" oninput="CERT2.slide('${k}',+this.value,this,'${u}')"></div>`;
function pAdj(){const vid=H.med&&H.med.t=='vid';
return`${O().look!='horizon'?`<div class="sm" style="margin-bottom:8px">${L('Pilih Look Horizon agar background tampil.','Choose the Horizon look to show the background.')}</div>`:''}
${sld('dim',L('Redupkan','Dim'),0,90,'%')}${sld('blur','Blur',0,20,'px')}${sld('zoom','Zoom',100,250,'%')}
<div class="row sp" style="margin:4px 0 10px"><span class="sm">${L('Geser pratinjau untuk memindahkan background.','Drag the preview to move the background.')}</span><button type="button" class="ib" onclick="CERT2.center()">${L('Tengah','Center')}</button></div>
<div class="sh-r"><span class="lab">${L('Suara video','Video sound')}</span>${seg('snd',[[1,L('Ikut diunduh','Include')],[0,L('Tanpa suara','Mute')]])}</div>
<div class="sm" style="font-size:12px">${vid?L('Suara diambil dari file video background dan ikut tersimpan di video yang diunduh.','Sound comes from the background video file and is kept in the downloaded video.'):L('Pilih background video untuk memakai suara.','Pick a video background to use sound.')}</div>`}
function pFmt(){const o=O(),cu=CUR[S.cur]||'$',cur=SZ.find(x=>x[0]==o.size)||SZ[0];
return`<div class="sh-r"><span class="lab">${L('Tampilkan','Show')}</span>${seg('show',[['usd',cu],['pct','%'],['r','R']])}</div>
<div class="sh-r"><span class="lab">${L('Gaya','Style')}</span>${seg('style',[['line','Line'],['none','No chart'],['pl','P&L only']])}</div>
<div class="sh-r"><span class="lab">${L('Statistik','Stats')}</span>${seg('stats',[['div',L('Pemisah','Divider')],['box',L('Berkotak','Boxed')],['plain',L('Polos','Plain')]])}</div>
<div class="sh-r"><span class="lab">P&amp;L</span>${seg('border',[[1,L('Berbingkai','Border')],[0,L('Tanpa bingkai','No border')]])}</div>
<div class="sh-r"><span class="lab">${L('Sudut','Corners')}</span>${seg('round',[[1,L('Membulat','Rounded')],[0,L('Tajam','Straight')]])}</div>
<div class="sh-r" style="align-items:start"><span class="lab" style="padding-top:8px">${L('Ukuran','Size')}</span><div><div class="sh-sz">${SZ.map(s=>{const q=22/Math.max(s[3],s[4]);return`<button type="button" class="${o.size==s[0]?'on':''}" onclick="CERT2.set('size','${s[0]}')"><span class="sh-ic" style="width:${Math.round(s[3]*q)}px;height:${Math.round(s[4]*q)}px"></span>${L(s[1],s[2])}</button>`}).join('')}</div><div class="sm" style="font-size:12px;margin-top:8px">${L(cur[5],cur[6])} · ${cur[3]}×${cur[4]}px</div></div></div>
<div class="sh-r"><span class="lab">${L('Kualitas','Quality')}</span>${seg('q',[[1,L('Standar','Standard')],[2,L('Tinggi 2×','High 2×')]])}</div>
<button type="button" class="btn sec" style="width:100%;margin-top:10px" onclick="CERT2.def()">${L('Simpan sebagai default','Save as my default')}</button>`}
function pTxt(){const o=O();return`<textarea rows="3" maxlength="120" placeholder="${L('Tulis sesuatu tentang trade ini','Say something about this trade')}" oninput="CERT2.cap(this)">${esc(o.cap)}</textarea><div class="row sp" style="margin-top:8px"><button type="button" class="ib" onclick="CERT2.clearCap()">${L('Hapus','Clear')}</button><span class="sm" id="shcnt">${o.cap.length}/120</span></div>`}
const TABS=[['bg','Background','Background'],['adj','Penyesuaian','Adjust'],['fmt','Format','Format'],['txt','Teks','Text']];
const tabsHtml=()=>{$('#shtabs').innerHTML=TABS.map(t=>`<button type="button" class="${H.tab==t[0]?'on':''}" onclick="CERT2.tab('${t[0]}')">${L(t[1],t[2])}</button>`).join('')};
const lookHtml=()=>{$('#shlook').innerHTML=[['origin','Origin'],['horizon','Horizon']].map(l=>`<button type="button" class="${O().look==l[0]?'on':''}" onclick="CERT2.look('${l[0]}')">${l[1]}</button>`).join('')};
const panel=()=>{$('#shpan').innerHTML=({bg:pBg,adj:pAdj,fmt:pFmt,txt:pTxt})[H.tab]()};
function btns(){const vid=O().look=='horizon'&&H.med&&H.med.t=='vid',s=$('#shsnd'),b=$('#shvb');
if(s){s.style.display=vid?'':'none';s.textContent=H.mute?'🔇':'🔊'}
if(b){b.disabled=!vid;b.title=vid?'':L('Pilih background video untuk mengunduh video','Pick a video background to download video')}}
const saveY=()=>{if(!jset(KS+'_yours',YOURS.filter(x=>!x.tmp)))toast(L('Penyimpanan penuh, hapus beberapa background','Storage full, remove some backgrounds'),'err')};
let capT=0;
window.CERT2={
tab(t){H.tab=t;tabsHtml();panel()},
look(v){O().look=v;lookHtml();pv();btns();panel()},
src(s){H.src=s;panel()},
pick(id){const it=ALL().find(x=>x.id==id);if(!it)return;O().bg=id;O().look='horizon';lookHtml();H.src=it.t=='vid'?'vid':H.src=='yours'?'yours':'img';useBg(it);panel()},
none(){O().bg=null;useBg(null);panel()},
del(id){const i=YOURS.findIndex(x=>x.id==id);if(i<0)return;const was=O().bg==id;YOURS.splice(i,1);saveY();if(was)CERT2.none();else panel()},
link(){const v=($('#shlk').value||'').trim();if(!/^https?:\/\//i.test(v))return toast(L('Isi link gambar atau video yang valid (https://…)','Enter a valid image or video link (https://…)'),'err');
let it=YOURS.find(x=>x.u==v);if(!it){it={id:'y'+Date.now().toString(36),n:nameOf(v),t:isVid(v)?'vid':'img',u:v};YOURS.unshift(it);saveY()}CERT2.pick(it.id)},
upload(fl){[...fl].forEach(f=>{const id='y'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
if(f.type.startsWith('video/')){const it={id,n:f.name.slice(0,24),t:'vid',u:URL.createObjectURL(f),tmp:1};YOURS.unshift(it);CERT2.pick(id);toast(L('Video hanya tersimpan selama halaman terbuka','The video is only kept while the page stays open'))}
else if(f.type.startsWith('image/')){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,1600/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);
const it={id,n:f.name.slice(0,24),t:'img',u:c.toDataURL('image/jpeg',.85)};YOURS.unshift(it);saveY();CERT2.pick(id)};im.src=r.result};r.readAsDataURL(f)}})},
set(k,v){O()[k]=NUMK.includes(k)?+v:v;panel();pv()},
slide(k,v,el,u){O()[k]=v;el.parentNode.querySelector('b').textContent=v+u;pv()},
center(){O().px=0;O().py=0;pv()},
cap(el){O().cap=el.value;$('#shcnt').textContent=el.value.length+'/120';clearTimeout(capT);capT=setTimeout(pv,120)},
clearCap(){O().cap='';panel();pv()},
snd(){H.mute=!H.mute;if(H.med&&H.med.t=='vid'){H.med.el.muted=H.mute;H.med.el.play().catch(()=>{})}btns()},
def(){const o={...O(),cap:''};if(jset(KS+'_def',o))toast(L('Disimpan sebagai default','Saved as your default'));else toast(L('Penyimpanan penuh','Storage full'),'err')}};

/* unduh PNG / cetak / salin */
const mk=()=>{const{w,h}=dims(),q=O().q,c=document.createElement('canvas');paint.ap=99;paint(c,w*q,h*q);paint.ap=null;return new Promise((ok,er)=>{try{c.toBlob(b=>b?ok(b):er(new Error('blob')),'image/png')}catch(e){er(e)}})};
async function getBlob(){try{return await mk()}catch(e){toast(L('Gagal mengekspor: background diblokir browser. Buka aplikasi lewat server (http://localhost atau hosting), bukan file://.','Export failed: the background was blocked by the browser. Open the app through a server (http://localhost or hosting), not file://.'),'err');return null}}
const busy=()=>toast(L('Menyiapkan sertifikat…','Preparing certificate…'));
const save=(b,ext)=>{const x=T().find(y=>y.id==H.id),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download='RTJ-certificate-'+x.sym+'-'+x.date+'.'+ext;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2e3)};
window.shDown=async()=>{busy();const b=await getBlob();if(!b)return;save(b,'png');toast(L('Sertifikat diunduh','Certificate downloaded'))};
window.shCopy=async()=>{if(!navigator.clipboard||!window.ClipboardItem)return toast(L('Browser ini tidak mendukung salin gambar','This browser does not support copying images'),'err');
busy();const b=await getBlob();if(!b)return;
try{await navigator.clipboard.write([new ClipboardItem({'image/png':b})]);toast(L('Gambar disalin','Image copied'))}catch(e){toast(L('Gagal menyalin gambar','Failed to copy the image'),'err')}};
window.shPrint=async()=>{busy();const b=await getBlob();if(!b)return;
const u=URL.createObjectURL(b);let im=$('#rtjPrint');if(!im){im=document.createElement('img');im.id='rtjPrint';document.body.appendChild(im)}
im.src=u;try{await im.decode()}catch(e){}
const done=()=>{document.body.classList.remove('rtjp');URL.revokeObjectURL(u)};
document.body.classList.add('rtjp');addEventListener('afterprint',done,{once:true});setTimeout(done,3e4);window.print()};

/* ---------- unduh VIDEO: utuh sampai akhir, halus (sinkron per frame video) ---------- */
window.shVideo=async()=>{
const m=H.med;
if(O().look!='horizon'||!m||m.t!='vid')return toast(L('Pilih background video dulu (Look: Horizon)','Pick a video background first (Look: Horizon)'),'err');
if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream)return toast(L('Browser ini tidak mendukung rekam video. Pakai Chrome, Edge, atau Firefox terbaru.','This browser cannot record video. Use a recent Chrome, Edge, or Firefox.'),'err');
if(H.rec)return;
if(H.tainted)return toast(L('Link video ini memblokir akses (CORS), jadi tidak bisa direkam. Pakai file di server yang sama.','This video link blocks access (CORS), so it cannot be recorded. Use a file on the same server.'),'err');
H.rec=1;
const o=O(),{w,h}=dims(),s=Math.min(1,1920/Math.max(w,h)),W=Math.round(w*s)&~1,Hp=Math.round(h*s)&~1,st=$('#shst'),say=t=>{if(st)st.textContent=t},FPS=60;
let ac=null;try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}
try{m.el.pause()}catch(e){}
const v=document.createElement('video');if(m.cors)v.crossOrigin='anonymous';
v.playsInline=true;v.preload='auto';v.loop=false;v.muted=!o.snd;v.volume=1;v.playbackRate=1;v.src=m.src;
try{
say(L('Menyiapkan video…','Preparing video…'));
await new Promise((ok,er)=>{v.onloadeddata=ok;v.onerror=()=>er(new Error('load'));v.load()});
/* tunggu buffer cukup supaya awal video tidak patah */
await new Promise(r=>{v.oncanplaythrough=r;setTimeout(r,5000)});
const dur=isFinite(v.duration)&&v.duration>0?v.duration:0;
const cv=document.createElement('canvas'),fc=document.createElement('canvas');cv.width=W;cv.height=Hp;
const cx=cv.getContext('2d',{alpha:false});
cx.imageSmoothingEnabled=true;if('imageSmoothingQuality' in cx)cx.imageSmoothingQuality='high';
const stream=cv.captureStream(FPS);
let hasA=false;
if(o.snd&&ac){try{await ac.resume();const sr=ac.createMediaElementSource(v),ds=ac.createMediaStreamDestination();sr.connect(ds);ds.stream.getAudioTracks().forEach(t=>{stream.addTrack(t);hasA=true})}catch(e){}}
const mt=['video/mp4;codecs=avc1.640028,mp4a.40.2','video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'].find(x=>MediaRecorder.isTypeSupported(x))||'';
const rec=new MediaRecorder(stream,mt?{mimeType:mt,videoBitsPerSecond:20e6,audioBitsPerSecond:256e3}:{videoBitsPerSecond:20e6}),chunks=[];
rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
const stopped=new Promise(ok=>rec.onstop=ok);
let fgDone=0;
const frame=()=>{const ap=v.currentTime;
paint.fast=1;paint.ap=ap;paint.ly='bg';paint(cv,W,Hp,{t:'vid',el:v});
if(ap<2.8){paint.ly='fg';paint(fc,W,Hp)}else if(!fgDone){paint.ap=99;paint.ly='fg';paint(fc,W,Hp);fgDone=1}
cx.drawImage(fc,0,0);paint.ap=null;paint.ly='';paint.fast=0};
v.currentTime=0;frame();
rec.start();
try{await v.play()}catch(e){v.muted=true;hasA=false;await v.play()}
/* rekam sampai video benar-benar selesai (tanpa batas durasi) */
await new Promise(ok=>{let fin=0,lt=0;const end=()=>{if(!fin){fin=1;ok()}};
v.onended=end;v.onerror=end;
const useV='requestVideoFrameCallback' in v,
sched=()=>useV?v.requestVideoFrameCallback(loop):requestAnimationFrame(loop),
loop=()=>{if(fin)return;frame();
const now=performance.now();
if(now-lt>400){lt=now;say(L('Merekam video… ','Recording video… ')+(dur?Math.min(99,Math.round(v.currentTime/dur*100))+'%':Math.round(v.currentTime)+'s')+' · '+L('jangan tutup atau pindah tab','do not close or switch tabs'))}
if(v.ended)return end();
sched()};
sched()});
frame();
await sleep(600);
try{rec.requestData()}catch(e){}
v.pause();rec.stop();await stopped;
const ext=/mp4/.test(rec.mimeType||mt)?'mp4':'webm';
save(new Blob(chunks,{type:rec.mimeType||mt||'video/webm'}),ext);
say('');toast(o.snd&&!hasA?L('Video diunduh, tetapi suara tidak bisa diambil dari file ini.','Video downloaded, but sound could not be captured from this file.'):L('Video diunduh','Video downloaded'),o.snd&&!hasA?'err':undefined)
}catch(e){say('');toast(L('Gagal membuat video. Pastikan file video ada di server yang sama.','Failed to create the video. Make sure the video file is on the same server.'),'err')}
finally{H.rec=0;paint.ap=null;paint.ly='';paint.fast=0;try{v.pause()}catch(e){}try{m.el.play()}catch(e){}if(ac)ac.close().catch(()=>{})}};

/* buka menu sertifikat */
window.cert=async id=>{
const x=T().find(y=>y.id==id);if(!x)return;busy();stop();
try{await Promise.all([400,500,600,700].map(w=>document.fonts.load(w+' 20px Inter')).concat(document.fonts.load('italic 400 12px Inter')))}catch(e){}
const[logo,icn]=await Promise.all([ldI('RTJ.jpeg'),loadIcon(SYM.infer(x.sym),x.sym)]);
const o={...DEF,...jget(KS+'_def',{})};if(o.bg&&!ALL().some(z=>z.id==o.bg))o.bg=IMGS[0].id;
H={id,o,tab:'bg',src:'img',logo,icon:icn,on:1,med:null,tok:0,mute:true,ap:0,t0:performance.now()};
const cur=ALL().find(z=>z.id==o.bg);if(cur)H.src=cur.t=='vid'?'vid':String(cur.id).startsWith('y')?'yours':'img';
modal(`<div class="sh"><div class="row sp sh-h"><b>${L('Cetak sertifikat','Print certificate')}</b><button class="ib" onclick="closeM()">✕</button></div>
<div class="sm">${esc(x.sym)} · ${esc(x.date)} · ${esc(fm2(x.pnl))}</div>
<div class="sh-pv"><canvas id="shcv"></canvas><button type="button" class="sh-snd" id="shsnd" onclick="CERT2.snd()" style="display:none">🔇</button></div>
<div class="sh-look"><span class="sm">Look</span><div class="seg" id="shlook"></div></div>
<div class="sh-tabs" id="shtabs"></div><div class="sh-pan" id="shpan"></div>
<div class="sm" id="shst" style="min-height:18px;text-align:center;margin-bottom:6px"></div>
<div class="sh-two"><button type="button" class="btn y sh-main" onclick="shDown()">${L('Unduh PNG','Download PNG')}</button><button type="button" class="btn y sh-main" id="shvb" onclick="shVideo()">${L('Unduh Video','Download Video')}</button></div>
<div class="sh-act"><button type="button" class="btn sec" onclick="shPrint()">${L('Cetak','Print')}</button><button type="button" class="btn sec" onclick="shCopy()">${L('Salin gambar','Copy image')}</button></div></div>`,1);
$('#mb').classList.add('shr');H.cv=$('#shcv');lookHtml();tabsHtml();panel();btns();
const cv=H.cv;
cv.onpointerdown=e=>{if(O().look!='horizon'||!H.med)return;H.dr={x:e.clientX,y:e.clientY,px:O().px,py:O().py};cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!H.dr||!H.geo)return;const r=cv.getBoundingClientRect(),q=cv.width/r.width,g=H.geo,rx=(g.dw-g.W)/2,ry=(g.dh-g.Hp)/2,cl=(v,a,b)=>Math.min(b,Math.max(a,v));
if(rx>1)O().px=cl(H.dr.px+(e.clientX-H.dr.x)*q/rx,-1,1);if(ry>1)O().py=cl(H.dr.py+(e.clientY-H.dr.y)*q/ry,-1,1);pv()};
cv.onpointerup=cv.onpointercancel=()=>{H.dr=null};
if(O().look=='horizon'&&cur)useBg(cur);else pv();
tick()};
})();


/* ===== Halaman Journal (Score Index) + animasi hitung angka ===== */
(()=>{
const GR={'A+':92,'A':84,'B':70,'C':40,'D':30,'E':20,'F':20},lbl=s=>s>=90?'Elite':s>=75?'Solid':s>=55?'Okay':'Sloppy';
const fd=(s,o)=>new Date(s+'T00:00:00').toLocaleDateString('en-US',o);

/* ---------- Score Index: 7 sumbu, dihitung dari trade di Journal ---------- */
function scoreIdx(t){
const A=ACC[S.acc],bal=A.bal||1,n=t.length,cp=v=>Math.max(0,Math.min(100,isFinite(v)?v:0)),s=st(t);
const days={};t.forEach(x=>days[x.date]=(days[x.date]||0)+x.pnl);
const dv=Object.values(days),dn=dv.length||1;
const winDays=dv.filter(v=>v>0).length/dn*100;              /* Consistency: % hari profit */
const ret=s.tot/bal*100,ddp=s.dd/bal*100;
const calmar=s.dd>0?ret/ddp:(ret>0?3:0);                    /* Calmar: return / max drawdown */
const wr=n?t.filter(x=>x.pnl>0).length/n*100:0;             /* Win rate */
const rrs=t.filter(x=>x.pnl>0&&+x.rr).map(x=>Math.abs(+x.rr));
const avgRR=rrs.length?sum(rrs)/rrs.length:0;               /* RR rata-rata trade menang */
const slN=t.filter(x=>{const v=parseFloat(x.sl);return !isNaN(v)&&v!==0}).length; /* trade yang pakai SL */
const dr=sum(dv)/dn/bal*100;                                /* rata-rata return harian (%) */
const ax=[
['Consistency',cp(winDays),winDays.toFixed(0)+'% hari profit'],
['Calmar Ratio',cp(calmar/3*100),calmar.toFixed(2)],
['Trades',cp(n/50*100),n+' / 50'],
['SL usage',cp(n?slN/n*100:0),slN+' / '+n+' trade'],
['WR',cp(wr),wr.toFixed(0)+'%'],
['RR',cp(avgRR/3*100),avgRR.toFixed(2)+'R'],
['Daily Return',cp(dr/0.5*100),(dr>=0?'+':'')+dr.toFixed(2)+'%/hari']];
return{ax,tot:sum(ax.map(a=>a[1]))/ax.length}}

function radar(ax){
const cx=260,cy=170,R=120,N=ax.length,ang=i=>-Math.PI/2+i*2*Math.PI/N,
pt=(i,r)=>[cx+r*Math.cos(ang(i)),cy+r*Math.sin(ang(i))],
f=p=>p[0].toFixed(1)+','+p[1].toFixed(1),
poly=r=>ax.map((_,i)=>f(pt(i,r))).join(' ');
const rings=[.25,.5,.75,1].map(k=>`<polygon points="${poly(R*k)}" fill="none" stroke="var(--bd)" stroke-width="${k==1?1.2:.7}" opacity="${k==1?1:.6}"/>`).join('');
const spokes=ax.map((_,i)=>{const p=pt(i,R);return`<line x1="${cx}" y1="${cy}" x2="${p[0].toFixed(1)}" y2="${p[1].toFixed(1)}" stroke="var(--bd)" stroke-width=".8"/>`}).join('');
const dp=ax.map((a,i)=>pt(i,R*a[1]/100));
const labels=ax.map((a,i)=>{const p=pt(i,R+18),c=Math.cos(ang(i)),s=Math.sin(ang(i));
return`<text x="${p[0].toFixed(1)}" y="${(p[1]+(s<-.5?-2:s>.5?12:4)).toFixed(1)}" text-anchor="${c>.3?'start':c<-.3?'end':'middle'}">${a[0]}</text>`}).join('');
const dots=dp.map((p,i)=>`<circle class="sxdot" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4.5"><title>${ax[i][0]}: ${ax[i][1].toFixed(0)}/100 (${ax[i][2]})</title></circle>`).join('');
return`<svg class="sxsvg" viewBox="0 0 520 340">${rings}${spokes}<polygon class="sxpoly" points="${dp.map(f).join(' ')}"/>${dots}${labels}</svg>`}

function scoreCard(t){const o=scoreIdx(t);
return`<div class="card sxc"><div class="row sp"><span class="lab">Score Index</span><button class="ib" onclick="S.hp^=1;render()">${S.hp?'Show':'Hide'} P&amp;L</button></div>
<div class="sxr"><span class="big ${o.tot>=60?'gn':''}">${o.tot.toFixed(2)}</span><span class="sm">/ 100</span></div>
${radar(o.ax)}
<div class="sxl">${o.ax.map(a=>`<div><span>${a[0]}</span><b>${a[2]}</b></div>`).join('')}</div></div>`}

/* ---------- Journal ---------- */
const filt=()=>{const q=S.q.toLowerCase();
return T().filter(x=>(x.sym+x.sess+x.dir+(x.strat||'')).toLowerCase().includes(q)&&(S.res=='all'||(S.res=='w')==(x.pnl>0))&&(S.ses=='all'||x.sess==S.ses)).sort((a,b)=>b.date.localeCompare(a.date)||b.id-a.id)};
const row=(x,i)=>{const f=x.f||{},g=f.gr,s=GR[g],et=(f.et||'').slice(0,5);
return`<div class="jr ${x.pnl<0?'ls':''}" style="animation-delay:${Math.min(i,12)*45}ms" onclick="detail(${x.id})"><span class="gb ${g=='C'||g=='D'?'c':g=='E'||g=='F'?'f':''}">${g||'–'}</span><span class="slr js">${slogo(x.sym)}<b>${esc(x.sym)}</b></span><span class="dp ${x.dir=='Buy'?'lg':'sh'}">${x.dir=='Buy'?'LONG':'SHORT'}</span><span class="ses">◷ ${esc(x.sess)}</span><span class="stt">${x.strat&&x.strat!='Unassigned'?esc(x.strat):'—'}</span><span class="scr">${s?`<span class="sbr"><i style="width:${s}%;animation-delay:${i*45}ms"></i></span><b>${s} · ${lbl(s)}</b>`:''}</span><b class="pn ${cls(x.pnl)}">${fm2(x.pnl)}</b><span class="rrt">${x.rr?(x.pnl<0?'-':'+')+Math.abs(x.rr)+'R':''}</span><span class="tm">${et}</span><span class="dtx">${fd(x.date,{month:'short',day:'numeric',year:'numeric'})}</span><button class="ib" onclick="event.stopPropagation();del(${x.id})">✕</button></div>`};
window.jlist=()=>{const t=filt(),v=S.jv||'trades';if(!t.length)return'<div class="empty">Tidak ada trade yang cocok.</div>';
const g={};
if(v=='trades'){t.forEach(x=>(g[x.date]=g[x.date]||[]).push(x));
return Object.keys(g).sort().reverse().map(d=>`<div class="jh"><span>${fd(d,{weekday:'long',year:'numeric',month:'long',day:'numeric'})}</span><small>${g[d].length} trade</small><hr></div>${g[d].map(row).join('')}`).join('')}
t.forEach(x=>{let k=x.date;if(v=='weekly'){const d=new Date(x.date+'T00:00:00');d.setDate(d.getDate()-(d.getDay()+6)%7);k=d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}(g[k]=g[k]||[]).push(x)});
return Object.keys(g).sort().reverse().map((k,i)=>{const a=g[k],p=sum(a.map(x=>x.pnl)),w=a.filter(x=>x.pnl>0).length;
return`<div class="jr jd" style="animation-delay:${Math.min(i,12)*45}ms"><b>${v=='weekly'?'Minggu '+fd(k,{month:'short',day:'numeric'}):fd(k,{weekday:'short',month:'short',day:'numeric',year:'numeric'})}</b><span class="sm">${a.length} trade · WR ${Math.round(w/a.length*100)}%</span><b class="pn ${cls(p)}">${fm2(p)}</b></div>`}).join('')};
window.jCsv=()=>{const r=[['date','symbol','direction','pnl','rr','lot','session','strategy']].concat(T().map(x=>[x.date,x.sym,x.dir,x.pnl,x.rr,x.lot,x.sess,x.strat]));
const b=new Blob([r.map(l=>l.map(v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"').join(',')).join('\n')],{type:'text/csv'}),a=document.createElement('a');
a.href=URL.createObjectURL(b);a.download='journal-'+S.acc.replace(/\W+/g,'_')+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1e3)};

V.journal=()=>{const t=T();if(!t.length)return empty('Belum ada trade di akun ini.');
const v=S.jv||'trades';
return`<div class="${S.hp?'hp':''}">
<div class="row sp" style="margin-bottom:18px"><div><b style="font-size:20px">Trade Journal</b><div class="sm">${t.length} trades logged</div></div>
<div class="seg">${[['trades','Trades'],['daily','Daily'],['weekly','Weekly']].map(a=>`<button class="${v==a[0]?'on':''}" onclick="S.jv='${a[0]}';render()">${a[1]}</button>`).join('')}</div>
</div>
${scoreCard(t)}
<div class="row tb jtb" style="margin:14px 0"><div class="seg">${[['all','All'],['w','Profit'],['l','Loss']].map(r=>`<button class="${S.res==r[0]?'on':''}" onclick="S.res='${r[0]}';render()">${r[1]}</button>`).join('')}</div>
<select style="width:auto" onchange="S.ses=this.value;render()">${['all','Asia','London','New York','NY AM','NY PM','No session','Outside Session'].map(o=>`<option ${S.ses==o?'selected':''} value="${o}">${o=='all'?'All sessions':o}</option>`).join('')}</select>
<span style="flex:1"></span><button class="btn sec" onclick="jCsv()">CSV</button><input style="width:220px" placeholder="Search symbol, setup…" value="${esc(S.q)}" oninput="S.q=this.value;$('#jt').innerHTML=jlist()"></div>
<div class="jw" id="jt">${jlist()}</div></div>`};

/* animasi hitung angka + gate per halaman */
const RX=/^([+-]?)(Rp|[$€£¥])?([+-]?)([\d,]+(?:\.\d+)?)(%?)$/;
function cnt(e){if(e.children.length)return;const m=RX.exec(e.textContent.trim());if(!m)return;
const to=parseFloat(m[4].replace(/,/g,'')),dc=(m[4].split('.')[1]||'').length,t0=performance.now();
const f=n=>{const p=Math.min(1,(n-t0)/900),v=to*(1-Math.pow(1-p,3));
e.textContent=m[1]+(m[2]||'')+m[3]+v.toLocaleString('en-US',{minimumFractionDigits:dc,maximumFractionDigits:dc})+m[5];if(p<1)requestAnimationFrame(f)};
requestAnimationFrame(f)}
let fk='';const FXP=['dashboard','analytics','journal'];
onRender(function(){const v=$('#view'),k=S.page+'|'+S.acc,ch=k!=fk&&FXP.includes(S.page);fk=k;
v.classList.toggle('fxo',ch);if(ch)v.querySelectorAll('.big').forEach(cnt)});
})();


/* ===== addon: Catatan gaya forum ===== */
(()=>{
const TK=KEY+'_ntags',DT=[['TP','✅'],['SL','❌'],['BE','🛡️'],['REVIEW','📝']];
let CT=[];try{CT=JSON.parse(localStorage.getItem(TK)||'[]')}catch(e){}
const svT=()=>{try{localStorage.setItem(TK,JSON.stringify(CT))}catch(e){}},
tags=()=>DT.map(x=>x[0]).concat(CT),emo=t=>(DT.find(x=>x[0]==t)||[0,'🏷️'])[1],
chip=t=>`<span class="ntg">${emo(t)} ${esc(t)}</span>`,
S0={nq:'',nsort:'active',nview:'list',nmatch:'some',ntags:[],nmenu:0,nform:null};
Object.keys(S0).forEach(k=>{if(!(k in S))S[k]=S0[k]});
const norm=()=>{const seen=new Set();S.notes=S.notes.map((n,i)=>{if(n.title===undefined){const t=String(n.t||'');n={id:Date.now()+i,title:t.slice(0,80),body:t.length>80?t:'',tags:[],imgs:[],ts:Date.now()-i,up:Date.now()-i,pin:n.pin?1:0,cm:[]}}
n.tags=n.tags||[];n.imgs=n.imgs||[];n.cm=n.cm||[];n.ts=n.ts||Date.now();n.up=n.up||n.ts;n.pin=n.pin?1:0;while(seen.has(n.id))n.id++;seen.add(n.id);return n})},
ago=ts=>{const m=Math.round((Date.now()-ts)/6e4);return m<1?L('baru saja','just now'):m<60?m+L(' mnt lalu',' min ago'):m<1440?Math.round(m/60)+L(' jam lalu',' h ago'):Math.round(m/1440)+L(' hari lalu',' d ago')},
zip=(f,cb)=>{if(!f||!f.type.startsWith('image/'))return toast(L('File harus berupa gambar','File must be an image'),'err');const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,1100/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.72))};im.onerror=()=>toast(L('Gambar tidak bisa dibaca','Image could not be read'),'err');im.src=r.result};r.readAsDataURL(f)},
rc=()=>{const w=$('#ncw');if(w)w.innerHTML=comp()};

const row=n=>{const im=n.imgs[0];
return`<div class="npost" onclick="NT.open(${n.id})"><div class="nmain"><div class="ntags">${n.pin?'<span class="ntg">📌</span>':''}${n.tags.map(chip).join('')}</div><div class="ntt">${esc(n.title||L('Tanpa judul','Untitled'))}</div>${n.body?`<div class="nbd">${esc(n.body.slice(0,220))}</div>`:''}<div class="nmt">💬 ${n.cm.length} · ${ago(n.ts)}${n.up>n.ts+1000?' · '+L('diperbarui','updated'):''}</div></div>${im?`<img class="nth" src="${esc(im)}" loading="lazy">`:''}</div>`},
gcard=n=>{const im=n.imgs[0];
return`<div class="ngc" onclick="NT.open(${n.id})">${im?`<img class="ngi" src="${esc(im)}" loading="lazy">`:'<div class="ngi no">📝</div>'}<div class="ngb"><div class="ntags">${n.pin?'<span class="ntg">📌</span>':''}${n.tags.map(chip).join('')}</div><div class="ntt">${esc(n.title||L('Tanpa judul','Untitled'))}</div><div class="nmt">💬 ${n.cm.length} · ${ago(n.ts)}</div></div></div>`},
list=()=>{let a=S.notes.slice();const q=S.nq.trim().toLowerCase();
if(q)a=a.filter(n=>(n.title+' '+n.body+' '+n.tags.join(' ')).toLowerCase().includes(q));
if(S.ntags.length)a=a.filter(n=>S.nmatch=='all'?S.ntags.every(t=>n.tags.includes(t)):S.ntags.some(t=>n.tags.includes(t)));
const k=S.nsort=='date'?'ts':'up';a.sort((x,y)=>(y.pin-x.pin)||(y[k]-x[k]));
if(!a.length)return`<div class="empty">${L('Belum ada catatan. Klik “Catatan Baru” untuk membuat.','No notes yet. Click “New Note” to create one.')}</div>`;
return S.nview=='gallery'?`<div class="ngal">${a.map(gcard).join('')}</div>`:a.map(row).join('')},
comp=()=>{const f=S.nform;if(!f)return'';
return`<div class="ncomp card"><div class="row" style="align-items:flex-start;flex-wrap:nowrap;gap:12px"><button type="button" class="ib" onclick="NT.close()">✕</button><div style="flex:1;min-width:0"><input class="nti" id="nt_t" maxlength="100" placeholder="${L('Judul','Title')}" value="${esc(f.title)}" oninput="S.nform.title=this.value"><textarea class="ntx" id="nt_b" rows="4" placeholder="${L('Tulis catatan…','Write a note…')}" oninput="S.nform.body=this.value">${esc(f.body)}</textarea></div>${f.imgs.length?`<div class="nimg"><img src="${esc(f.imgs[0])}"><span class="nbg">${f.imgs.length}</span></div>`:''}</div>
${f.imgs.length>1?`<div class="thm">${f.imgs.map((s,i)=>`<div><img src="${esc(s)}"><button type="button" class="ib" onclick="NT.rmImg(${i})">✕</button></div>`).join('')}</div>`:''}
<div class="ntags" style="margin-top:14px"><span>🏷️</span>${tags().map(t=>`<button type="button" class="ntc ${f.tags.includes(t)?'on':''}" data-t="${esc(t)}" onclick="NT.tag(this.dataset.t)">${emo(t)} ${esc(t)}</button>`).join('')}<input class="ntn" id="nt_n" placeholder="+ ${L('tag baru','new tag')}" onkeydown="if(event.key=='Enter'){NT.newTag(this.value);this.value=''}"></div>
<div class="row sp" style="margin-top:14px"><button type="button" class="ib" onclick="$('#nt_f').click()">🖼️ ${L('Lampirkan gambar','Attach images')}</button><input id="nt_f" type="file" accept="image/*" multiple hidden onchange="NT.files(this.files);this.value=''"><button type="button" class="btn nnew" onclick="NT.post()">💬 ${f.id?L('Simpan','Save'):'Post'}</button></div></div>`},
rad=(on,label,call)=>`<button type="button" class="nmo" onclick="${call}"><span>${label}</span><i class="${on?'on':''}"></i></button>`,
menu=()=>`<div class="nmenu"><div class="nml">${L('Urutkan','Sort by')}</div>${rad(S.nsort=='active',L('Terakhir aktif','Recently Active'),"NT.set('nsort','active')")}${rad(S.nsort=='date',L('Tanggal dibuat','Date Posted'),"NT.set('nsort','date')")}<hr><div class="nml">${L('Tampilan','View as')}</div>${rad(S.nview=='list','List',"NT.set('nview','list')")}${rad(S.nview=='gallery','Gallery',"NT.set('nview','gallery')")}<hr><div class="nml">${L('Pencocokan tag','Tag Matching')}</div>${rad(S.nmatch=='some',L('Cocok sebagian','Match Some'),"NT.set('nmatch','some')")}${rad(S.nmatch=='all',L('Cocok semua','Match All'),"NT.set('nmatch','all')")}<hr><button type="button" class="nmo" onclick="NT.reset()"><b>${L('Atur ulang','Reset to default')}</b></button></div>`;

V.notes=()=>{norm();const n=S.ntags.length;
return`<div class="nbar"><svg class="nsi" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input id="nsq" autocomplete="off" placeholder="${L('Cari atau buat catatan…','Search or create a note…')}" value="${esc(S.nq)}" oninput="NT.q(this.value)" onkeydown="if(event.key=='Enter')NT.enter()"><button type="button" class="btn nnew" onclick="NT.new()">💬 ${L('Catatan Baru','New Note')}</button></div>
<div id="ncw">${comp()}</div>
<div class="nflt">${tags().map(t=>`<button type="button" class="ntc ${S.ntags.includes(t)?'on':''}" data-t="${esc(t)}" onclick="NT.ftag(this.dataset.t)">${emo(t)} ${esc(t)}</button>`).join('')}<button type="button" class="ncb" onclick="NT.clear()">${n?n+' tag ✕':L('Semua','All')}</button></div>
<div id="nlist">${list()}</div>`};

window.NT={
q(v){S.nq=v;const e=$('#nlist');if(e)e.innerHTML=list()},
enter(){if(!S.nform)NT.new(S.nq.trim())},
new(t){S.nform={id:0,title:t||'',body:'',tags:[],imgs:[]};S.nmenu=0;render();setTimeout(()=>{const e=$('#nt_t');if(e)e.focus()},30)},
close(){S.nform=null;render()},
tag(t){const a=S.nform.tags,i=a.indexOf(t);i<0?a.push(t):a.splice(i,1);rc()},
newTag(v){v=v.trim().slice(0,20);if(!v)return;let t=tags().find(x=>x.toLowerCase()==v.toLowerCase());if(!t){CT.push(v);svT();t=v}if(!S.nform.tags.includes(t))S.nform.tags.push(t);rc()},
files(fl){[...fl].forEach(f=>zip(f,u=>{S.nform.imgs.push(u);rc()}))},
rmImg(i){S.nform.imgs.splice(i,1);rc()},
post(){const f=S.nform,body=f.body.trim();let title=f.title.trim();if(!title&&!body&&!f.imgs.length)return toast(L('Isi judul atau catatan dulu','Write a title or note first'),'err');if(!title)title=body.slice(0,60)||L('Catatan gambar','Image note');
if(f.id){const n=S.notes.find(x=>x.id==f.id);if(n)Object.assign(n,{title,body,tags:f.tags.slice(),imgs:f.imgs.slice(),up:Date.now()})}
else S.notes.push({id:Date.now(),title,body,tags:f.tags.slice(),imgs:f.imgs.slice(),ts:Date.now(),up:Date.now(),pin:0,cm:[]});
S.nform=null;S.nq='';render();toast(f.id?L('Catatan diperbarui','Note updated'):L('Catatan ditambahkan','Note added'))},
open(id){const n=S.notes.find(x=>x.id==id);if(!n)return;
modal(`<div class="row sp" style="margin-bottom:10px;flex-wrap:nowrap"><div class="ntags" style="margin:0">${n.pin?'<span class="ntg">📌</span>':''}${n.tags.map(chip).join('')}</div><button type="button" class="ib" onclick="closeM()">✕</button></div><h2 class="ndt">${esc(n.title)}</h2><div class="sm" style="margin-bottom:12px">${new Date(n.ts).toLocaleString(S.lang=='en'?'en-US':'id-ID')}</div>${n.body?`<div class="ndb">${esc(n.body)}</div>`:''}${n.imgs.length?`<div class="ndi">${n.imgs.map(s=>`<img src="${esc(s)}" onclick="lbI(this.src)">`).join('')}</div>`:''}
<div class="row" style="margin:16px 0"><button type="button" class="btn sec" onclick="NT.edit(${id})">Edit</button><button type="button" class="btn sec" onclick="NT.pin(${id})">${n.pin?L('Lepas sematan','Unpin'):L('Sematkan','Pin')}</button><button type="button" class="btn dg" onclick="NT.ask(${id})">${L('Hapus','Delete')}</button></div>
<div class="lab" style="margin-bottom:8px">${L('Balasan','Replies')} · ${n.cm.length}</div>${n.cm.map((c,i)=>`<div class="ncm"><div>${esc(c.t)}</div><div class="row sp"><span class="sm">${ago(c.ts)}</span><button type="button" class="ib" onclick="NT.rmCm(${id},${i})">✕</button></div></div>`).join('')}
<div class="row" style="flex-wrap:nowrap;margin-top:8px"><input id="ncin" class="ntn" style="flex:1;width:auto" placeholder="${L('Tulis balasan…','Write a reply…')}" onkeydown="if(event.key=='Enter')NT.reply(${id})"><button type="button" class="btn" onclick="NT.reply(${id})">${L('Kirim','Send')}</button></div>`,1)},
reply(id){const e=$('#ncin'),v=e?e.value.trim():'',n=S.notes.find(x=>x.id==id);if(!n||!v)return;n.cm.push({t:v,ts:Date.now()});n.up=Date.now();render();NT.open(id);setTimeout(()=>{const x=$('#ncin');if(x)x.focus()},30)},
rmCm(id,i){const n=S.notes.find(x=>x.id==id);if(!n)return;n.cm.splice(i,1);render();NT.open(id)},
edit(id){const n=S.notes.find(x=>x.id==id);if(!n)return;S.nform={id,title:n.title,body:n.body,tags:n.tags.slice(),imgs:n.imgs.slice()};closeM();render();setTimeout(()=>{const e=$('#nt_t');if(e)e.focus()},30)},
pin(id){const n=S.notes.find(x=>x.id==id);if(!n)return;n.pin^=1;closeM();render()},
ask(id){const n=S.notes.find(x=>x.id==id);if(!n)return;
modal(`<div class="row sp" style="margin-bottom:10px"><b style="font-size:17px">⚠️ ${L('Hapus catatan ini?','Delete this note?')}</b></div><p class="sm" style="margin:0 0 16px"><b>${esc(n.title)}</b><br>${L('Data yang dihapus tidak bisa dikembalikan. Yakin ingin melanjutkan?','Deleted data cannot be restored. Are you sure you want to continue?')}</p><div class="row"><button type="button" class="btn sec" onclick="closeM()">${L('Batal','Cancel')}</button><button type="button" class="btn dg" onclick="NT.del(${id})">OK</button></div>`)},
del(id){S.notes=S.notes.filter(x=>x.id!=id);closeM();render();toast(L('Catatan dihapus','Note deleted'))},
menu(){S.nmenu=S.nmenu?0:1;render()},
set(k,v){S[k]=v;render()},
ftag(t){const a=S.ntags,i=a.indexOf(t);i<0?a.push(t):a.splice(i,1);render()},
clear(){S.ntags=[];render()},
reset(){S.nsort='active';S.nview='list';S.nmatch='some';S.ntags=[];render()}};
document.addEventListener('click',e=>{if(S.nmenu&&!e.target.closest('.nsv')){S.nmenu=0;if(S.page=='notes')render()}});
document.addEventListener('paste',e=>{if(S.page!='notes'||!S.nform)return;const it=[...(e.clipboardData?e.clipboardData.items:[])].find(i=>i.type.startsWith('image'));if(it)zip(it.getAsFile(),u=>{S.nform.imgs.push(u);rc()})});
})();


/* =====================================================================
   88-render-hooks.js  —  Warna Win Rate lembut, overlay banner sponsor
   ===================================================================== */

/* warna Win Rate dinamis (merah → kuning → hijau, versi pastel) */
(()=>{
const wc=p=>'hsl('+Math.round(Math.max(0,Math.min(100,p))*1.35)+',58%,62%)';
onRender(function(){
document.querySelectorAll('#view .gcard').forEach(c=>{
const lb=c.querySelector('.lab');if(!lb||lb.textContent.trim()!='Win Rate')return;
const tx=c.querySelector('.gtx'),fl=c.querySelector('.gfl');if(!tx||!fl)return;
const col=wc(parseFloat(tx.textContent)||0);
fl.style.stroke=col;fl.style.filter='drop-shadow(0 0 4px '+col+')';tx.style.fill=col;
c.style.borderColor='color-mix(in srgb,'+col+' 28%,var(--bd))'});
document.querySelectorAll('#view .wlb i').forEach(i=>{const col=wc(parseFloat(i.style.width)||0);
i.style.background='linear-gradient(90deg,color-mix(in srgb,'+col+' 18%,transparent),color-mix(in srgb,'+col+' 55%,transparent))'})});
})();

/* banner sponsor: tempel overlay teks */
(()=>{
onRender(function(){
if(S.page!='account')return;
document.querySelectorAll('#spt .sps').forEach((el,i)=>{const s=SPONSORS[i];if(!s||el.querySelector('.spo'))return;
el.style.setProperty('--c',s.c||'#3ecf8e');
el.insertAdjacentHTML('beforeend',`<div class="spo">${s.logo?`<img class="spl" src="${esc(s.logo)}" alt="" onerror="this.remove()">`:''}<div class="spx"><small>${esc(s.tag||'')}</small><b>${esc(s.h||'')}</b><span>${esc(s.sub||'')}</span><i style="color:${esc(s.ink||'#04120b')}">${esc(s.btn||'')} →</i></div></div>`)})});
})();

/* sembunyikan gambar sponsor yang gagal dimuat */
(()=>{
onRender(function(){
document.querySelectorAll('#spt .sps>img').forEach(im=>{
const hide=()=>{im.style.display='none'};
if(im.complete&&!im.naturalWidth)hide();else im.addEventListener('error',hide,{once:true})})});
})();


/* =====================================================================
   90-effects.js  —  Efek visual interaktif (versi lembut)
   ===================================================================== */
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;

  /* spotlight kursor global */
  const spot = document.createElement('div');
  spot.id = 'fxCursor';
  document.body.appendChild(spot);

  /* spotlight kartu + tilt 3D ringan */
  const TILT = '.sc2, .ngc, .axc';
  const GLOW = '.card, .sc2, .axc';
  addEventListener('pointermove', e => {
    if (!fine || calm) return;
    spot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    spot.classList.add('on');
    const g = e.target.closest && e.target.closest(GLOW);
    if (g) {
      const r = g.getBoundingClientRect();
      g.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      g.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }
    const t = e.target.closest && e.target.closest(TILT);
    if (t) {
      const r = t.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - .5;
      const py = (e.clientY - r.top) / r.height - .5;
      t.style.transform = `perspective(900px) rotateY(${px * 4}deg) rotateX(${-py * 4}deg) translateY(-3px)`;
    }
  }, { passive: true });
  addEventListener('pointerout', e => {
    const t = e.target.closest && e.target.closest(TILT);
    if (t && !t.contains(e.relatedTarget)) t.style.transform = '';
  });
  document.addEventListener('mouseleave', () => spot.classList.remove('on'));

  /* ripple tombol */
  addEventListener('pointerdown', e => {
    if (calm) return;
    const b = e.target.closest && e.target.closest('.btn, .ib, .chip, .seg button, .ntc');
    if (!b) return;
    const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2;
    const s = document.createElement('span');
    s.className = 'rpl';
    s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    b.appendChild(s);
    setTimeout(() => s.remove(), 700);
  }, { passive: true });

  /* animasi masuk halaman */
  let lastKey = '';
  onRender(() => {
    const v = $('#view'), key = S.page + '|' + S.acc;
    if (key === lastKey || calm) { lastKey = key; return; }
    lastKey = key;
    let n = 0;
    v.querySelectorAll('.card, .sc2, .axc, .npost, .ngc, .alr, .spc').forEach(el => el.style.setProperty('--n', Math.min(n++, 14)));
    v.classList.remove('enter');
    void v.offsetWidth;
    v.classList.add('enter');
    clearTimeout(v._fx);
    v._fx = setTimeout(() => v.classList.remove('enter'), 1600);
  });

  /* confetti pastel */
  let cv, cx, parts = [], raf = 0;
  const COL = ['#6fcf9f', '#f3d77a', '#7cc4ea', '#b48be0', '#e58a87', '#f1f3f6'];
  function loop() {
    cx.clearRect(0, 0, cv.width, cv.height);
    parts.forEach(p => {
      p.vy += .16; p.vx *= .992; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life -= .008;
      cx.save(); cx.globalAlpha = Math.max(0, Math.min(1, p.life));
      cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c;
      cx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .6); cx.restore();
    });
    parts = parts.filter(p => p.life > 0 && p.y < cv.height + 40);
    raf = parts.length ? requestAnimationFrame(loop) : (cx.clearRect(0, 0, cv.width, cv.height), 0);
  }
  window.fxConfetti = (power = .6) => {
    if (calm) return;
    if (!cv) {
      cv = document.createElement('canvas'); cv.id = 'fxConfetti';
      document.body.appendChild(cv); cx = cv.getContext('2d');
    }
    cv.width = innerWidth; cv.height = innerHeight;
    const n = Math.round(90 * power + 40);
    [.25, .75].forEach(ox => {
      for (let i = 0; i < n / 2; i++) {
        const a = -Math.PI / 2 + (Math.random() - .5) * 1.5, v = 7 + Math.random() * 9 * power;
        parts.push({ x: innerWidth * ox, y: innerHeight * .85, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
          s: 6 + Math.random() * 7, r: Math.random() * 6, vr: (Math.random() - .5) * .35,
          c: COL[(Math.random() * COL.length) | 0], life: 1.2 + Math.random() * .5 });
      }
    });
    if (!raf) raf = requestAnimationFrame(loop);
  };
})();


/* =====================================================================
   60-settings.js  —  Menu Settings berbasis registry (SETS)
   ===================================================================== */
(()=>{
/* ---------- ikon tambahan ---------- */
IC.user='<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>';
IC.bell='<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 21a2 2 0 0 0 4 0"/>';
IC.db='<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>';
IC.card='<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/>';

/* ---------- paket & trial ---------- */
const TRIAL_DAYS=30,RANK={free:0,plus:1,pro:2};
/* isi link pembayaran (Lynk.id, Trakteer, Midtrans, dll). Kosong = tombol hanya menampilkan toast */
const PAY={plus:{month:'',year:''},pro:{month:'',year:'',life:''}};
if(!SET.since){SET.since=Date.now();saveSet()}
const trialLeft=()=>Math.max(0,Math.ceil(TRIAL_DAYS-(Date.now()-SET.since)/864e5));
/* hasPlan('plus') -> true jika paket aktif >= plus ATAU masih masa trial. Pakai ini untuk gate fitur lain */
window.hasPlan=min=>Math.max(RANK[SET.plan]||0,trialLeft()>0?2:0)>=(RANK[min||'free']||0);
const planName=()=>({free:'Free',plus:'Plus',pro:'Pro'})[SET.plan]+(SET.plan=='free'&&trialLeft()>0?' · Trial '+trialLeft()+L(' hari',' days'):'');

const PLANS=[
{id:'free',n:'Free',h:['Jurnal untuk semua','Journal for everyone'],s:['Trial 1 bulan semua fitur, lalu tetap gratis.','1-month trial with all features, then free forever.'],
 f:['1 akun, catat trade tanpa batas (Basic Mode)','Dashboard, equity curve, alert drawdown dan target','Journal + Score Index lengkap','Analytics inti: per sesi dan per simbol','P&L Calendar bulan berjalan','5 strategi dan catatan teks','Sertifikat PNG dengan 4 background bawaan','Export CSV / JSON, data selalu milikmu'],
 ft:['Ada banner sponsor di halaman Account.','Sponsor banners appear on the Account page.']},
{id:'plus',n:'Plus',h:['Jurnal serius','Serious journaling'],s:['Lebih banyak akun dan analisis lengkap.','More accounts and full analysis.'],
 pr:{month:24999,year:199000},nt:{year:['Setara Rp16.600 per bulan','About Rp16,600 per month']},
 f:['Hingga 3 akun','Pro Mode di Add Trade','P&L Calendar semua riwayat','Analytics lengkap: konfluensi, emosi, distribusi pair','Strategi tanpa batas, catatan dengan gambar dan tag','Sertifikat PNG HD 2×, semua ukuran, background sendiri','Impor CSV dari broker','Tanpa banner sponsor'],
 ft:['Batalkan kapan saja. Data tidak pernah dihapus.','Cancel anytime. Your data is never deleted.'],pre:'Semua di Free, ditambah:'},
{id:'pro',n:'Pro',h:['Trader profesional','Professional trader'],s:['Otomatis dan konten tanpa batas.','Automation and unlimited content.'],
 pr:{month:49999,year:399000,life:999000},nt:{month:['Tanpa komitmen','No commitment'],year:['Hemat 33% dari Rp599.988','Save 33% vs Rp599,988'],life:['Founder Rp699.000 untuk 100 pembeli pertama','Founder Rp699,000 for the first 100 buyers']},
 f:['Akun tanpa batas','Sambung broker otomatis (MT4, MT5, cTrader, dll.)','Sertifikat video MP4 dengan suara, 22 video background','Akses awal fitur baru','Dukungan prioritas'],
 ft:['Batalkan kapan saja.','Cancel anytime.'],pre:'Semua di Plus, ditambah:'}];

/* ---------- komponen UI ---------- */
const rw=(t,d,c)=>`<div class="str"><div class="stx"><b>${t}</b>${d?`<div class="sm">${d}</div>`:''}</div><div class="stctl">${c}</div></div>`;
const bx=h=>`<div class="card stg">${h}</div>`;
const sgm=(cur,list,key,fn)=>`<div class="seg">${list.map(x=>`<button type="button" class="${String(cur)==String(x[0])?'on':''}" onclick="${fn}('${key}','${x[0]}')">${x[1]}</button>`).join('')}</div>`;
const tg=k=>`<button type="button" class="tgl ${SET.nt[k]?'on':''}" onclick="SETUI.nt('${k}')"></button>`;
const rr=()=>{const v=$('#view'),y=v.scrollTop;render();v.scrollTop=y};

/* ---------- override fungsi profil lama supaya mendukung email, foto, zona waktu ---------- */
pfNew=function(){S.pf={cur:S.cur,theme:S.theme,lang:S.lang,country:S.country,name:S.prof.name||'',user:S.prof.user||'',email:S.prof.email||'',av:S.prof.av||'',tz:SET.tz,df:SET.df}};
pfSet=function(k,v){S.pf[k]=v;if(k=='country')S.cd=false;rr()};
pfDirty=function(){const p=S.pf,o=S.prof;return p.cur!=S.cur||p.theme!=S.theme||p.lang!=S.lang||p.country!=S.country||p.name!=(o.name||'')||p.user!=(o.user||'')||p.email!=(o.email||'')||p.av!=(o.av||'')||p.tz!=SET.tz||p.df!=SET.df};
savePrefs=function(){const p=S.pf,lc=p.lang!=S.lang;S.cur=p.cur;S.country=p.country;S.prof={name:p.name.trim(),user:p.user.trim(),email:(p.email||'').trim(),av:p.av||''};SET.tz=p.tz;SET.df=p.df;saveSet();theme(p.theme);S.lang=p.lang;if(lc)setLang(S.lang);S.cd=false;pfNew();render();toast(L('Pengaturan disimpan','Settings saved'))};

/* ---------- notifikasi benar-benar mengikuti toggle ---------- */
const _al=alerts;
alerts=function(){return _al().filter(a=>a[0]=='gn'?SET.nt.tg:SET.nt.dd)};
const _fc=window.fxConfetti;
window.fxConfetti=function(p){if(SET.nt.cf&&_fc)_fc(p)};

/* ---------- isi tiap tab ---------- */
const TZ=[['Asia/Jakarta','WIB (Asia/Jakarta)'],['Asia/Makassar','WITA (Asia/Makassar)'],['Asia/Jayapura','WIT (Asia/Jayapura)'],['UTC','UTC'],['Europe/London','London'],['America/New_York','New York']],DF=['DD/MM/YYYY','MM/DD/YYYY','YYYY-MM-DD'];

const tGen=()=>{const p=S.pf;
return bx(
rw(L('Bahasa','Language'),L('Bahasa untuk menu dan kontrol','Language for menus and controls'),`<div class="seg">${[['id','Indonesia','ID'],['en','English','GB']].map(x=>`<button type="button" class="${p.lang==x[0]?'on':''}" onclick="pfSet('lang','${x[0]}')">${fl(x[2])}${x[1]}</button>`).join('')}</div>`)+
rw(L('Tema','Theme'),L('Terang atau gelap','Light or dark'),sgm(p.theme,[['light',L('Terang','Light')],['dark',L('Gelap','Dark')]],'theme','pfSet'))+
rw(L('Mata Uang','Currency'),L('Simbol untuk semua nominal','Symbol used for all amounts'),`<select onchange="pfSet('cur',this.value)">${Object.keys(CUR).map(c=>`<option ${c==p.cur?'selected':''}>${c}</option>`).join('')}</select>`)+
rw(L('Negara','Country'),'',`<div class="cs"><button type="button" class="csb" onclick="cdTog()">${fl(p.country)}<span>${esc(cn(p.country))}</span><i>▾</i></button>${S.cd?`<div class="csl"><input class="csq" placeholder="${L('Cari negara…','Search country…')}" value="${esc(S.cq)}" oninput="S.cq=this.value;cdq()" autocomplete="off"><div id="cdl">${cdList()}</div></div>`:''}</div>`)+
rw(L('Zona Waktu','Timezone'),'',`<select onchange="pfSet('tz',this.value)">${TZ.map(z=>`<option value="${z[0]}" ${p.tz==z[0]?'selected':''}>${z[1]}</option>`).join('')}</select>`)+
rw(L('Format Tanggal','Date Format'),'',`<select onchange="pfSet('df',this.value)">${DF.map(z=>`<option ${p.df==z?'selected':''}>${z}</option>`).join('')}</select>`))};

const tAcc=()=>{const p=S.pf,ini=esc((p.name||p.user||'T').trim().charAt(0).toUpperCase());
return bx(
rw(L('Foto Profil','Profile Picture'),L('Dipakai di profil kamu','Shown on your profile'),`<div class="row" style="flex-wrap:nowrap"><span class="sta">${p.av?`<img src="${esc(p.av)}" alt="">`:ini}</span><button type="button" class="btn sec" onclick="$('#stav').click()">${L('Ganti','Change')}</button>${p.av?`<button type="button" class="ib" onclick="S.pf.av='';SETUI.upd()">✕</button>`:''}<input id="stav" type="file" accept="image/*" hidden onchange="SETUI.av(this.files);this.value=''"></div>`)+
rw(L('Nama Lengkap','Full Name'),L('Nama yang tampil di akunmu','The name shown on your account'),`<input class="sti" value="${esc(p.name)}" placeholder="${L('Nama lengkap','Full name')}" oninput="S.pf.name=this.value;svUpd()">`)+
rw('Username',L('Handle unik, tampil di sertifikat','Your unique handle, shown on certificates'),`<input class="sti" value="${esc(p.user)}" placeholder="Username" oninput="S.pf.user=this.value;svUpd()">`)+
rw('Email',L('Alamat email untuk akunmu','The email address for your account'),`<input class="sti" type="email" value="${esc(p.email)}" placeholder="nama@email.com" oninput="S.pf.email=this.value;svUpd()">`)+
rw(L('Paket','Plan'),L('Paket untuk akunmu saat ini','Your current plan'),`<div class="row"><b>${planName()}</b><button type="button" class="btn sec" onclick="SETUI.tab('plan')">${L('Lihat paket','View plans')}</button></div>`)+
rw(L('Akun Trading','Trading Accounts'),L('Kelola akun dan tautan broker','Manage accounts and broker links'),`<button type="button" class="btn sec" onclick="go('account')">${L('Buka menu Account','Open Account menu')}</button>`))};

const tNot=()=>bx(
rw(L('Peringatan drawdown','Drawdown alerts'),L('Banner dan notifikasi saat drawdown terpakai 50%, 80%, atau breach.','Banner and notification when drawdown is 50%, 80% used, or breached.'),tg('dd'))+
rw(L('Peringatan target profit','Profit target alerts'),L('Banner dan notifikasi saat target 50%, 90%, atau tercapai.','Banner and notification at 50%, 90% or when the target is reached.'),tg('tg'))+
rw(L('Konfeti','Confetti'),L('Animasi perayaan saat trade profit atau target tercapai.','Celebration animation on winning trades or reaching the target.'),tg('cf')));

const tTrd=()=>bx(
rw(L('Halaman awal','Start page'),L('Halaman yang dibuka saat aplikasi dimulai','The page opened when the app starts'),`<select onchange="SETUI.set('start',this.value)">${NAV.filter(n=>!['add','settings'].includes(n[0])).map(n=>`<option value="${n[0]}" ${SET.start==n[0]?'selected':''}>${n[1]}</option>`).join('')}</select>`)+
rw(L('Arah default','Default direction'),L('Terisi otomatis di Add Trade','Pre-filled in Add Trade'),sgm(SET.dir,[['Buy','Buy'],['Sell','Sell']],'dir','SETUI.set'))+
rw(L('Sesi default','Default session'),'',sgm(SET.sess,[['Asia','Asia'],['London','London'],['New York','New York']],'sess','SETUI.set'))+
rw(L('Emosi default','Default emotion'),'',`<select onchange="SETUI.set('emo',this.value)">${['Disciplined','Calm','Confident','Greedy','Fearful','Revenge Trading','Gambling','Other'].map(x=>`<option ${SET.emo==x?'selected':''}>${x}</option>`).join('')}</select>`)+
rw(L('Sembunyikan P&L di Journal','Hide P&L in Journal'),L('Nominal diburamkan saat Journal dibuka (privasi).','Amounts are blurred when the Journal opens (privacy).'),`<button type="button" class="tgl ${SET.hide?'on':''}" onclick="SETUI.set('hide',${SET.hide?0:1})"></button>`));

const kb=()=>Math.round(Object.keys(localStorage).filter(k=>k.startsWith(KEY)).reduce((n,k)=>n+(k.length+localStorage.getItem(k).length)*2,0)/1024);
const tDat=()=>bx(
rw(L('Ekspor akun ini','Export this account'),esc(S.acc),`<button type="button" class="btn sec" onclick="expA(0)">JSON</button>`)+
rw(L('Ekspor semua','Export everything'),L('Semua akun, catatan, dan rules strategi','All accounts, notes and strategy rules'),`<button type="button" class="btn sec" onclick="expA(1)">JSON</button>`)+
rw(L('Impor data','Import data'),L('Dari file JSON hasil ekspor','From an exported JSON file'),`<button type="button" class="btn sec" onclick="$('#imp').click()">${L('Impor JSON','Import JSON')}</button>`)+
rw(L('Penyimpanan browser','Browser storage'),L('Perkiraan data yang dipakai aplikasi ini','Estimated data used by this app'),`<b>${kb()} KB</b>`)+
rw(L('Atur ulang pengaturan','Reset settings'),L('Mengembalikan default, data trade aman.','Restores defaults, trade data stays safe.'),`<button type="button" class="btn sec" onclick="SETUI.resetSet()">${L('Atur ulang','Reset')}</button>`)+
rw('Reset '+esc(S.acc),L('Hanya menghapus trade akun ini.','Only deletes trades of this account.'),`<button type="button" class="btn dg" onclick="resetM()">Reset</button>`)+
rw(`<span class="rd">${L('Hapus semua data','Delete all data')}</span>`,L('Semua akun, trade, catatan, dan rules dihapus permanen.','All accounts, trades, notes and rules are deleted permanently.'),`<button type="button" class="btn dg" onclick="SETUI.wipe()">${L('Hapus semua','Delete all')}</button>`));

const pcard=p=>{const bl=SET.bill,b=(p.id=='plus'&&bl=='life')?'year':bl,free=p.id=='free',pr=free?0:p.pr[b],cur=SET.plan==p.id,
unit=free?L('/ selamanya','/ forever'):b=='month'?L('/ bulan','/ month'):b=='year'?L('/ tahun','/ year'):L('sekali bayar','one-time'),
nt=p.nt&&p.nt[b]?`<div class="gn sm" style="font-weight:600">${L(p.nt[b][0],p.nt[b][1])}</div>`:'';
return`<div class="card stpc ${cur?'cur':''} ${p.id=='plus'?'hl':''}"><div class="row sp"><b>${p.n}</b>${cur?`<span class="pill w">${L('Aktif','Active')}</span>`:''}</div>
<h3 class="stph">${L(p.h[0],p.h[1])}</h3><p class="sm" style="margin:0 0 14px">${L(p.s[0],p.s[1])}</p>
${free?`<button type="button" class="btn sec" disabled>${L('Paket setelah trial','Plan after trial')}</button>`:cur?`<button type="button" class="btn sec" disabled>${L('Paket aktif','Current plan')}</button>`:`<button type="button" class="btn y" onclick="SETUI.buy('${p.id}')">${L('Upgrade ke ','Upgrade to ')}${p.n}</button>`}
<div class="stpp"><small>Rp</small><b>${pr.toLocaleString('id-ID')}</b><span class="sm"> ${unit}</span></div>${nt}
${p.pre?`<div class="lab" style="margin:14px 0 4px">${p.pre}</div>`:'<div style="height:14px"></div>'}
<ul class="stf">${p.f.map(x=>`<li>${x}</li>`).join('')}</ul><p class="sm" style="margin:auto 0 0;font-size:12px;padding-top:14px">${L(p.ft[0],p.ft[1])}</p></div>`};
const tPlan=()=>{const tl=trialLeft();
return`${tl>0&&SET.plan=='free'?`<div class="alr gn">🎁 ${L('Trial aktif: '+tl+' hari lagi dengan semua fitur.','Trial active: '+tl+' days left with all features.')}</div>`:''}
<div class="row" style="margin-bottom:14px">${sgm(SET.bill,[['month',L('Bulanan','Monthly')],['year',L('Tahunan','Yearly')],['life','Lifetime']],'bill','SETUI.set')}</div>
<div class="stp">${PLANS.map(pcard).join('')}</div>`};

/* ---------- REGISTRY: tambah / hapus / sembunyikan tab cukup di sini ----------
   id    : kunci unik          ic  : nama ikon di IC
   t / d : [Indonesia, English] judul & deskripsi
   min   : paket minimum untuk menampilkan tab ('free' | 'plus' | 'pro')
   show  : fungsi opsional, return false untuk menyembunyikan
   pf    : 1 = tab memakai tombol "Simpan Pengaturan" (S.pf), 0 = langsung tersimpan
   view  : fungsi yang mengembalikan HTML */
const SETS=[
{id:'general',ic:'settings',t:['Umum','General'],d:['Bahasa, tema, mata uang, zona waktu.','Language, theme, currency, timezone.'],min:'free',pf:1,view:tGen},
{id:'account',ic:'user',t:['Akun','Account'],d:['Detail profil dan paketmu.','Your profile and plan details.'],min:'free',pf:1,view:tAcc},
{id:'notif',ic:'bell',t:['Notifikasi','Notifications'],d:['Pilih peringatan yang ingin kamu terima.','Choose which alerts you get.'],min:'free',pf:0,view:tNot},
{id:'trading',ic:'analytics',t:['Trading','Trading'],d:['Default untuk trade baru dan tampilan awal.','Defaults for new trades and the start view.'],min:'free',pf:0,view:tTrd},
{id:'data',ic:'db',t:['Data','Data'],d:['Ekspor, impor, dan reset data.','Export, import, and reset your data.'],min:'free',pf:0,view:tDat},
{id:'plan',ic:'card',t:['Paket','Plans'],d:['Bandingkan paket dan upgrade kapan saja.','Compare plans and upgrade anytime.'],min:'free',pf:0,view:tPlan}
/* contoh tab yang hanya muncul untuk Pro:
,{id:'broker',ic:'up',t:['Broker','Broker'],d:['...','...'],min:'pro',pf:0,view:()=>bx('...')} */
];
const vis=s=>(s.show?s.show():true)&&hasPlan(s.min||'free');
S.stab=S.stab||'general';

V.settings=()=>{if(!S.pf)pfNew();
const tabs=SETS.filter(vis);if(!tabs.some(x=>x.id==S.stab))S.stab=tabs[0].id;const cur=tabs.find(x=>x.id==S.stab);
return`<div class="stw"><nav class="stn">${tabs.map(t=>`<button type="button" class="${t.id==S.stab?'on':''}" onclick="SETUI.tab('${t.id}')">${ic(t.ic)}<span>${L(t.t[0],t.t[1])}</span></button>`).join('')}</nav>
<div class="stc"><h2 class="sth">${L(cur.t[0],cur.t[1])}</h2><p class="sm" style="margin:0 0 14px">${L(cur.d[0],cur.d[1])}</p>${cur.view()}${cur.pf?`<div class="svb" id="sv">${svBar()}</div>`:''}</div></div>`};

/* ---------- aksi ---------- */
window.SETUI={
tab(t){S.stab=t;S.cd=false;render();$('#view').scrollTop=0},
upd(){rr()},
set(k,v){if(k=='hide'){v=+v;S.hp=v}SET[k]=v;saveSet();rr()},
nt(k){SET.nt[k]=SET.nt[k]?0:1;saveSet();rr()},
av(fl){const f=fl[0];if(!f||!f.type.startsWith('image/'))return toast(L('File harus berupa gambar','File must be an image'),'err');
const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,256/Math.min(im.width,im.height)),w=Math.round(im.width*s),h=Math.round(im.height*s),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);S.pf.av=c.toDataURL('image/jpeg',.8);rr()};im.onerror=()=>toast(L('Gambar tidak bisa dibaca','Image could not be read'),'err');im.src=r.result};r.readAsDataURL(f)},
buy(id){const b=(id=='plus'&&SET.bill=='life')?'year':SET.bill,u=(PAY[id]||{})[b];
u?window.open(u,'_blank','noopener'):toast(L('Pembayaran belum diaktifkan. Isi link di objek PAY.','Payments are not enabled yet. Fill in the link in the PAY object.'))},
resetSet(){const keep={plan:SET.plan,bill:SET.bill,since:SET.since};Object.assign(SET,JSON.parse(JSON.stringify(SD)),keep);S.hp=0;saveSet();pfNew();rr();toast(L('Pengaturan direset','Settings reset'))},
wipe(){modal(`<b style="font-size:17px">⚠️ ${L('Hapus SEMUA data?','Delete ALL data?')}</b><p class="sm" style="margin:10px 0 16px">${L('Semua akun, trade, catatan, dan rules strategi dihapus permanen dan tidak bisa dikembalikan. Ekspor dulu jika perlu.','All accounts, trades, notes and strategy rules are deleted permanently and cannot be restored. Export first if needed.')}</p><div class="row"><button type="button" class="btn sec" onclick="closeM()">${L('Batal','Cancel')}</button><button type="button" class="btn dg" onclick="SETUI.wipeNow()">${L('Ya, hapus semua','Yes, delete all')}</button></div>`)},
wipeNow(){Object.keys(ACC).forEach(k=>delete ACC[k]);ACC['My Account']={bal:10000,dd:1000,type:'Personal Account',ddType:'static',target:0,t:[]};S.acc='My Account';S.notes=[];S.rules={};S.strat=null;S.pg=0;closeM();accSel();render();toast(L('Semua data dihapus','All data deleted'))}
};
})();

/* =====================================================================
   70-share-cert.js  —  Tombol Bagikan + sertifikat Score Index & P&L Calendar
   TEMPEL di script.js, PALING AKHIR, tepat SEBELUM blok "99-init.js".
   (harus setelah 60-settings.js supaya hasPlan() sudah ada)
   ===================================================================== */
(()=>{
const FF='Inter,Poppins,system-ui,sans-serif',SK=KEY+'_shr',G='#13F8A1';
const BGS=['gambar1.png','gambar2.png','gambar3.png','gambar4.png'].map((f,i)=>({id:'b'+i,u:BG_DIR+f,n:f}));
const YOURS=[];
const jget=(k,f)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?f:v}catch(e){return f}};
const jset=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const DEF={bg:'b0',dim:35,size:'orig',hide:0,q:1};
const ORIG={score:[1200,1166],cal:[1800,1086]};
const SZ=[['orig','Asli','Original'],['port','Potret','Portrait',1080,1920],['sq','Persegi','Square',1254,1254],['f45','4:5','4:5',1080,1350],['w169','16:9','16:9',1920,1080]];
const OK={score:['orig','sq','f45','port'],cal:['orig','w169','sq','f45','port']};
const SHARE_SVG='<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/></svg>';
let X=null;

/* ---------- util gambar ---------- */
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
const mkT=g=>({
t:(s,x,y,sz,wt,col,al,ls)=>{g.font=wt+' '+sz+'px '+FF;g.fillStyle=col;g.textAlign=al||'left';g.textBaseline='alphabetic';if('letterSpacing' in g)g.letterSpacing=(ls||0)+'px';g.fillText(s,x,y);if('letterSpacing' in g)g.letterSpacing='0px'},
w:(s,sz,wt)=>{g.font=wt+' '+sz+'px '+FF;return g.measureText(s).width}});
const fit=(T,s,sz,wt,maxw)=>{const w=T.w(s,sz,wt);return w>maxw?sz*maxw/w:sz};
const glass=(g,x,y,w,h,r,fill)=>{rr(g,x,y,w,h,r);g.fillStyle=fill||'rgba(8,16,18,.58)';g.fill();g.strokeStyle='rgba(19,248,161,.26)';g.lineWidth=1.5;g.stroke()};
const user=()=>(S.prof.user||S.prof.name||'Trader').trim().slice(0,18);

function brand(g,x,y,sz){
g.save();rr(g,x,y,sz,sz,sz*.22);g.clip();g.fillStyle='#000';g.fillRect(x,y,sz,sz);
if(X.logo){const b=sz/40,w=65*b,h=w*X.logo.naturalHeight/X.logo.naturalWidth;g.drawImage(X.logo,x-12.7*b,y-11*b,w,h)}
g.restore()}
function pill(g,T,xr,y,h,name){
const fs=h*.44,tw=T.w(name,fs,'600'),w=h+tw+30,x=xr-w;
rr(g,x,y,w,h,h/2);g.fillStyle='rgba(8,14,16,.62)';g.fill();g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=1.5;g.stroke();
const cx=x+h/2+4,cy=y+h/2,r=h*.34;
g.beginPath();g.arc(cx,cy,r,0,6.2832);g.fillStyle='rgba(19,248,161,.14)';g.fill();g.strokeStyle=G;g.lineWidth=2;g.stroke();
g.fillStyle=G;g.beginPath();g.arc(cx,cy-r*.22,r*.3,0,6.2832);g.fill();
g.beginPath();g.moveTo(cx-r*.55,cy+r*.62);g.quadraticCurveTo(cx-r*.55,cy+r*.12,cx,cy+r*.12);g.quadraticCurveTo(cx+r*.55,cy+r*.12,cx+r*.55,cy+r*.62);g.closePath();g.fill();
T.t(name,x+h+8,y+h/2+fs*.35,fs,'600','#fff')}

function bg(g,W,H,s){
g.save();rr(g,0,0,W,H,30*s);g.clip();
g.fillStyle='#050a0c';g.fillRect(0,0,W,H);
const im=X.img;
if(im){const sc=Math.max(W/im.width,H/im.height),dw=im.width*sc,dh=im.height*sc;g.drawImage(im,(W-dw)/2,(H-dh)/2,dw,dh)}
g.fillStyle='rgba(0,0,0,'+X.o.dim/100+')';g.fillRect(0,0,W,H);
const q=g.createRadialGradient(W*.9,H,0,W*.9,H,W*.7);q.addColorStop(0,'rgba(19,248,161,.18)');q.addColorStop(1,'rgba(19,248,161,0)');g.fillStyle=q;g.fillRect(0,0,W,H);
g.restore();
g.save();rr(g,1.5*s,1.5*s,W-3*s,H-3*s,30*s);g.strokeStyle='rgba(19,248,161,.35)';g.lineWidth=2*s;g.stroke();g.restore()}

/* ---------- data Score Index (salinan dari halaman Journal) ---------- */
function scoreData(){
const t=T(),A=ACC[S.acc],bal=A.bal||1,n=t.length,cp=v=>Math.max(0,Math.min(100,isFinite(v)?v:0)),s=st(t);
const days={};t.forEach(x=>days[x.date]=(days[x.date]||0)+x.pnl);
const dv=Object.values(days),dn=dv.length||1;
const winDays=dv.filter(v=>v>0).length/dn*100;
const ret=s.tot/bal*100,ddp=s.dd/bal*100;
const calmar=s.dd>0?ret/ddp:(ret>0?3:0);
const wr=n?t.filter(x=>x.pnl>0).length/n*100:0;
const rrs=t.filter(x=>x.pnl>0&&+x.rr).map(x=>Math.abs(+x.rr));
const avgRR=rrs.length?sum(rrs)/rrs.length:0;
const slN=t.filter(x=>{const v=parseFloat(x.sl);return !isNaN(v)&&v!==0}).length;
const dr=sum(dv)/dn/bal*100;
const ax=[
['Consistency',cp(winDays),winDays.toFixed(0)+'% hari profit'],
['Calmar Ratio',cp(calmar/3*100),calmar.toFixed(2)],
['Trade',cp(n/50*100),n+' / 50'],
['SL usage',cp(n?slN/n*100:0),slN+' / '+n+' trade'],
['WR',cp(wr),wr.toFixed(0)+'%'],
['RR',cp(avgRR/3*100),avgRR.toFixed(2)+'R'],
['Daily Return',cp(dr/0.5*100),(dr>=0?'+':'')+dr.toFixed(2)+'%/hari']];
return{ax,tot:sum(ax.map(a=>a[1]))/ax.length}}

function drawScore(g,W0,H0,d){
const m=40,T=mkT(g),ax=d.ax;
brand(g,m,30,60);
T.t('Road To Journal',m+78,62,32,'800','#fff');
T.t('Trade. Track. Grow.',m+78,92,19,'500','#a1a1aa');
pill(g,T,W0-m,32,56,user());
/* kotak skor */
glass(g,m,126,480,140,22);
T.t('SCORE INDEX',m+30,168,19,'700','#d4d4d8','left',2);
const sc=d.tot.toFixed(2);
T.t(sc,m+30,246,92,'800','#fff');
T.t('/ 100',m+30+T.w(sc,92,'800')+14,246,30,'500','#a1a1aa');
/* kotak statistik bawah */
const th=86,tg=14,tilesTop=H0-m-(th*2+tg),tw=(W0-2*m-2*tg)/3;
[0,1,2,3,4,5].forEach((ai,i)=>{const x=m+(i%3)*(tw+tg),y=tilesTop+Math.floor(i/3)*(th+tg),a=ax[ai];
glass(g,x,y,tw,th,18);
g.fillStyle=G;g.beginPath();g.arc(x+26,y+th/2,7,0,6.2832);g.fill();
T.t(a[0],x+50,y+36,19,'500','#d4d4d8');
T.t(a[2],x+50,y+66,fit(T,a[2],27,'700',tw-70),'700','#fff')});
/* radar */
const top=290,bot=tilesTop-18,space=bot-top;
let R=Math.max(90,Math.min((space-170)/1.9,W0*.26));
const spare=Math.max(0,(space-1.9*R-170)/2),cx=W0/2,cy=top+spare+R+87,N=ax.length;
const ang=i=>-Math.PI/2+i*2*Math.PI/N,pt=(i,r)=>[cx+r*Math.cos(ang(i)),cy+r*Math.sin(ang(i))];
[.25,.5,.75,1].forEach(k=>{g.beginPath();ax.forEach((_,i)=>{const p=pt(i,R*k);i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.closePath();g.strokeStyle='rgba(255,255,255,'+(k==1?.3:.14)+')';g.lineWidth=k==1?2:1.2;g.stroke()});
ax.forEach((_,i)=>{const p=pt(i,R);g.beginPath();g.moveTo(cx,cy);g.lineTo(p[0],p[1]);g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=1.2;g.stroke()});
const dp=ax.map((a,i)=>pt(i,R*a[1]/100));
g.beginPath();dp.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();
g.fillStyle='rgba(19,248,161,.26)';g.fill();g.strokeStyle=G;g.lineWidth=4;g.lineJoin='round';g.stroke();
dp.forEach(p=>{g.beginPath();g.arc(p[0],p[1],8,0,6.2832);g.fillStyle=G;g.fill();g.strokeStyle='#06130d';g.lineWidth=3;g.stroke()});
ax.forEach((a,i)=>{const c=Math.cos(ang(i)),sn=Math.sin(ang(i)),p=pt(i,R+30),al=c>.25?'left':c<-.25?'right':'center',top2=p[1]+sn*30-27,v=i==0?a[2].replace(' hari profit',''):a[2];
T.t(a[0],p[0],top2+20,22,'500','#e4e4e7',al);
T.t(v,p[0],top2+48,26,'700','#fff',al)})}

/* ---------- data P&L Calendar ---------- */
function calData(){
const[Y,M]=S.cm,mp={};T().forEach(x=>{(mp[x.date]=mp[x.date]||[]).push(x)});
const first=new Date(Y,M,1).getDay(),dim=new Date(Y,M+1,0).getDate(),rows=[];let row=[],ws=0,wd=0;
const flush=()=>{rows.push({cells:row,ws,wd});row=[];ws=0;wd=0};
for(let i=0;i<first;i++)row.push({day:0});
for(let i=1;i<=dim;i++){const k=Y+'-'+pad(M+1)+'-'+pad(i),a=mp[k],p=a?sum(a.map(x=>x.pnl)):0;row.push({day:i,k,n:a?a.length:0,p});if(a){ws+=p;wd++}if(row.length==7)flush()}
if(row.length)flush();
return{title:MN()[M]+' '+Y,rows,Y,M}}

function drawCal(g,W0,H0,d){
const m=36,T=mkT(g),hide=X.o.hide,gp=12,totW=176,dayW=(W0-2*m-gp*7-totW)/7,colX=i=>m+i*(dayW+gp);
brand(g,m,24,64);
T.t('Road To Journal',m+82,56,34,'800','#fff');
T.t('TRADE. RECORD. GROW.',m+82,86,17,'500','#a1a1aa','left',3);
T.t(d.title,W0/2,92,Math.min(68,fit(T,d.title,68,'800',W0*.4)),'800','#fff','center');
pill(g,T,W0-m,26,64,user());
WD().forEach((w,i)=>T.t(w.toUpperCase(),i<7?colX(i)+dayW/2:colX(7)+totW/2,172,24,'700','#fff','center',1));
const nw=d.rows.length,top0=196,availH=H0-top0-m,cellH=Math.min(230,(availH-gp*(nw-1))/nw),cy0=top0+Math.max(0,(availH-(cellH*nw+gp*(nw-1)))/2);
const amt=v=>hide?'••••':fm2(v);
d.rows.forEach((r,ri)=>{const y=cy0+ri*(cellH+gp);
r.cells.forEach((c,ci)=>{const x=colX(ci),has=c.day&&c.n>0,win=c.p>=0,col=win?G:'#ff5a64';
g.save();
if(has){g.shadowColor=win?'rgba(19,248,161,.55)':'rgba(255,90,100,.5)';g.shadowBlur=24}
rr(g,x,y,dayW,cellH,18);
g.fillStyle=has?(win?'rgba(19,248,161,.17)':'rgba(255,90,100,.16)'):'rgba(255,255,255,.05)';g.fill();
g.shadowBlur=0;g.strokeStyle=has?col:'rgba(255,255,255,.22)';g.lineWidth=has?1.8:1.3;g.stroke();
g.restore();
if(!c.day)return;
if(c.k==TODAY){g.beginPath();g.arc(x+28,y+27,15,0,6.2832);g.fillStyle='#facc15';g.fill();T.t(String(c.day),x+28,y+34,20,'800','#1a1400','center')}
else T.t(String(c.day),x+16,y+34,24,'700','#fff');
if(has){const sz=fit(T,amt(c.p),Math.min(38,cellH*.27),'800',dayW-20);
T.t(amt(c.p),x+dayW/2,y+cellH*.6,sz,'800',col,'center');
T.t(c.n+' trade'+(c.n>1?'s':''),x+dayW/2,y+cellH*.83,Math.min(21,cellH*.16),'600','#e4e4e7','center')}});
const x=colX(7);
rr(g,x,y,totW,cellH,18);g.fillStyle='rgba(8,12,14,.64)';g.fill();g.strokeStyle='rgba(255,255,255,.14)';g.lineWidth=1.3;g.stroke();
T.t(L('MINGGU','WEEK')+' '+(ri+1),x+totW/2,y+cellH*.28,Math.min(21,cellH*.17),'700','#fff','center');
if(r.wd){const a=amt(r.ws);T.t(a,x+totW/2,y+cellH*.6,fit(T,a,Math.min(36,cellH*.26),'800',totW-20),'800',r.ws>=0?G:'#ff5a64','center')}
else T.t('–',x+totW/2,y+cellH*.6,30,'700','#a1a1aa','center');
T.t(r.wd+' '+L('hari','days'),x+totW/2,y+cellH*.83,Math.min(21,cellH*.16),'600','#e4e4e7','center')})}

/* ---------- gambar utama ---------- */
const dims=()=>{const s=SZ.find(a=>a[0]==X.o.size);return!s||s[0]=='orig'?{w:ORIG[X.k][0],h:ORIG[X.k][1]}:{w:s[3],h:s[4]}};
function paint(cv,W,H){
cv.width=W;cv.height=H;const g=cv.getContext('2d'),W0=X.k=='score'?1000:1600,s=W/W0;
g.clearRect(0,0,W,H);bg(g,W,H,s);
g.save();g.scale(s,s);
if(X.k=='score')drawScore(g,W0,H/s,scoreData());else drawCal(g,W0,H/s,calData());
g.restore()}
const pv=()=>{if(!X||!X.cv)return;const{w,h}=dims(),q=720/Math.max(w,h);paint(X.cv,Math.round(w*q),Math.round(h*q))};
const sv=()=>jset(SK,{...X.o,bg:String(X.o.bg||'').startsWith('y')?DEF.bg:X.o.bg});
const loadBg=async()=>{const t=++X.tok,it=BGS.concat(YOURS).find(a=>a.id==X.o.bg),im=it?await ldI(it.u):null;if(!X||t!=X.tok)return;X.img=im};

/* ---------- panel pengaturan ---------- */
const seg=(k,opts)=>`<div class="seg" style="display:flex;width:100%">${opts.map(a=>`<button type="button" style="flex:1;justify-content:center" class="${String(X.o[k])===String(a[0])?'on':''}" onclick="SHR.set('${k}','${a[0]}')">${a[1]}</button>`).join('')}</div>`;
function panel(){
const o=X.o,cal=X.k=='cal',cur=SZ.find(a=>a[0]==o.size)||SZ[0],d=dims(),list=SZ.filter(a=>OK[X.k].includes(a[0]));
const grid=BGS.concat(YOURS).map(it=>`<button type="button" class="sh-it ${o.bg==it.id?'on':''}" data-id="${esc(it.id)}" onclick="SHR.bg(this.dataset.id)"><img class="sh-th" src="${esc(it.u)}" alt=""><span class="sh-nm">${esc(it.n)}</span>${o.bg==it.id?'<span class="sh-ck">✓</span>':''}</button>`).join('');
$('#sxpan').innerHTML=`<div class="lab">Background</div>
<div class="row" style="margin-bottom:10px"><button type="button" class="chip ${o.bg?'':'on'}" onclick="SHR.none()">${L('Tanpa background','No background')}</button><button type="button" class="chip" onclick="$('#sxfile').click()">${L('Unggah gambar','Upload image')}</button><input id="sxfile" type="file" accept="image/*" multiple hidden onchange="SHR.up(this.files);this.value=''"></div>
<div class="sh-grid">${grid}</div>
<div class="sh-sl" style="margin-top:12px"><div class="row sp"><span class="sm">${L('Redupkan','Dim')}</span><b>${o.dim}%</b></div><input type="range" min="0" max="90" value="${o.dim}" oninput="SHR.dim(+this.value,this)"></div>
<div class="lab">${L('Ukuran','Size')}</div>
<div class="sh-sz" style="grid-template-columns:repeat(${list.length},1fr)">${list.map(s=>{const w=s[0]=='orig'?ORIG[X.k][0]:s[3],h=s[0]=='orig'?ORIG[X.k][1]:s[4],q=22/Math.max(w,h);return`<button type="button" class="${o.size==s[0]?'on':''}" onclick="SHR.set('size','${s[0]}')"><span class="sh-ic" style="width:${Math.round(w*q)}px;height:${Math.round(h*q)}px"></span>${L(s[1],s[2])}</button>`}).join('')}</div>
<div class="sm" style="font-size:12px;margin:8px 0 6px">${d.w}×${d.h}px</div>
${cal?`<div class="lab">${L('Nominal P&L','P&L amounts')}</div>${seg('hide',[[0,L('Tampilkan','Show')],[1,L('Sembunyikan','Hide')]])}`:''}
<div class="lab">${L('Kualitas','Quality')}</div>${seg('q',[[1,L('Standar','Standard')],[2,L('Tinggi 2×','High 2×')]])}`}

/* ---------- unduh / cetak / salin ---------- */
const busy=()=>toast(L('Menyiapkan sertifikat…','Preparing certificate…'));
const mk=()=>{const{w,h}=dims(),q=+X.o.q,c=document.createElement('canvas');paint(c,w*q,h*q);return new Promise((ok,er)=>{try{c.toBlob(b=>b?ok(b):er(new Error('blob')),'image/png')}catch(e){er(e)}})};
async function blob(){try{return await mk()}catch(e){toast(L('Gagal mengekspor: gambar background diblokir browser. Buka aplikasi lewat server (http://localhost atau hosting), bukan file://.','Export failed: the background image was blocked by the browser. Open the app through a server (http://localhost or hosting), not file://.'),'err');return null}}
const fname=()=>X.k=='score'?'RTJ-score-index-'+S.acc.replace(/\W+/g,'_')+'.png':'RTJ-pnl-calendar-'+S.cm[0]+'-'+pad(S.cm[1]+1)+'.png';

window.SHR={
async open(k){
busy();
const o={...DEF,...jget(SK,{})};
try{await Promise.all([400,500,600,700,800].map(w=>document.fonts.load(w+' 20px Inter')))}catch(e){}
const logo=await ldI('RTJ.jpeg');
X={k,o,logo,img:null,tok:0};
if(!OK[k].includes(o.size))o.size='orig';
if(!BGS.concat(YOURS).some(a=>a.id==o.bg)&&o.bg)o.bg=DEF.bg;
const ttl=k=='score'?'Score Index':L('Kalender P&L','P&L Calendar')+' · '+calData().title;
modal(`<div class="sh"><div class="row sp sh-h"><b>${L('Cetak sertifikat','Print certificate')}</b><button class="ib" onclick="closeM()">✕</button></div>
<div class="sm">${esc(ttl)} · ${esc(S.acc)}</div>
<div class="sh-pv"><canvas id="sxcv" class="sxv"></canvas></div>
<div class="sxp" id="sxpan"></div>
<div class="sh-two"><button type="button" class="btn y sh-main" onclick="SHR.down()">${L('Unduh PNG','Download PNG')}</button><button type="button" class="btn sec sh-main" onclick="SHR.copy()">${L('Salin gambar','Copy image')}</button></div>
<div class="sh-act" style="grid-template-columns:1fr"><button type="button" class="btn sec" onclick="SHR.print()">${L('Cetak','Print')}</button></div></div>`,1);
$('#mb').classList.add('shr');X.cv=$('#sxcv');panel();pv();
await loadBg();pv()},
bg(id){X.o.bg=id;sv();loadBg().then(()=>{panel();pv()})},
none(){X.o.bg=null;X.img=null;X.tok++;sv();panel();pv()},
set(k,v){
if(k=='q'&&+v==2&&window.hasPlan&&!hasPlan('plus'))return toast(L('Kualitas Tinggi 2× tersedia di paket Plus.','High 2× quality is available on the Plus plan.'),'err');
X.o[k]=(k=='hide'||k=='q')?+v:v;sv();panel();pv()},
dim(v,el){X.o.dim=v;el.parentNode.querySelector('b').textContent=v+'%';sv();pv()},
up(fl){
if(window.hasPlan&&!hasPlan('plus'))return toast(L('Unggah background sendiri tersedia di paket Plus.','Uploading your own background is available on the Plus plan.'),'err');
[...fl].forEach(f=>{if(!f.type.startsWith('image/'))return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,1800/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);
const it={id:'y'+Date.now().toString(36),n:f.name.slice(0,22),u:c.toDataURL('image/jpeg',.85)};YOURS.unshift(it);SHR.bg(it.id)};im.src=r.result};r.readAsDataURL(f)})},
async down(){busy();const b=await blob();if(!b)return;const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=fname();document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2e3);toast(L('Sertifikat diunduh','Certificate downloaded'))},
async copy(){if(!navigator.clipboard||!window.ClipboardItem)return toast(L('Browser ini tidak mendukung salin gambar','This browser does not support copying images'),'err');
busy();const b=await blob();if(!b)return;
try{await navigator.clipboard.write([new ClipboardItem({'image/png':b})]);toast(L('Gambar disalin','Image copied'))}catch(e){toast(L('Gagal menyalin gambar','Failed to copy the image'),'err')}},
async print(){busy();const b=await blob();if(!b)return;
const u=URL.createObjectURL(b);let im=$('#rtjPrint');if(!im){im=document.createElement('img');im.id='rtjPrint';document.body.appendChild(im)}
im.src=u;try{await im.decode()}catch(e){}
const done=()=>{document.body.classList.remove('rtjp');URL.revokeObjectURL(u)};
document.body.classList.add('rtjp');addEventListener('afterprint',done,{once:true});setTimeout(done,3e4);window.print()}};

/* ---------- pasang tombol Bagikan di Journal (Score Index) dan P&L Calendar ---------- */
const mkBtn=k=>{const b=document.createElement('button');b.type='button';b.className='shbtn';b.title=L('Bagikan / unduh sertifikat','Share / download certificate');b.setAttribute('aria-label',b.title);b.innerHTML=SHARE_SVG;b.onclick=()=>SHR.open(k);return b};
onRender(()=>{
if(S.page=='journal'){
const r=document.querySelector('#view .sxc>.row.sp');
if(r&&!r.querySelector('.shbtn')){const hb=r.querySelector('button'),w=document.createElement('span');w.className='row';r.appendChild(w);w.appendChild(mkBtn('score'));if(hb)w.appendChild(hb)}}
if(S.page=='calendar'){
const r=document.querySelector('#view .g2 .card .row.sp>span.row');
if(r&&!r.querySelector('.shbtn'))r.insertBefore(mkBtn('cal'),r.firstChild)}});
})();

/* =====================================================================
   80-liquid-ui.js  —  salam Dashboard + bar tinggi di P&L Calendar
   ===================================================================== */
(()=>{
const hello=()=>{const h=new Date().getHours();return h<11?L('Selamat pagi','Good morning'):h<15?L('Selamat siang','Good afternoon'):h<19?L('Selamat sore','Good evening'):L('Selamat malam','Good evening')};

onRender(()=>{
  const v=$('#view');if(!v)return;

  /* salam di atas Dashboard */
  if(S.page=='dashboard'&&!v.querySelector('.lqg')){
    const nm=(S.prof.name||S.prof.user||'Trader').trim().split(/\s+/)[0];
    v.insertAdjacentHTML('afterbegin',`<div class="lqg"><small>${L('Selamat datang kembali','Welcome back')}</small><h2>${hello()}, <em>${esc(nm)}</em></h2></div>`);
  }

  /* panjang bar tiap hari di P&L Calendar, relatif ke hari terbesar */
  if(S.page=='calendar'){
    const cells=[...v.querySelectorAll('.td.p,.td.n')];
    const vals=cells.map(c=>Math.abs(parseFloat(((c.querySelector('.v')||{}).textContent||'0').replace(/[^0-9.\-]/g,''))||0));
    const mx=Math.max(1,...vals);
    cells.forEach((c,i)=>c.style.setProperty('--h',Math.max(12,vals[i]/mx*100).toFixed(0)));
  }
});
})();


/* =====================================================================
   99-init.js  —  Start aplikasi (harus paling akhir)
   ===================================================================== */
load();theme(S.theme);S.hp=SET.hide?1:0;S.page=(SET.start&&V[SET.start]&&SET.start!='add'&&SET.start!='settings')?SET.start:'dashboard';i18nStart();accSel();render();