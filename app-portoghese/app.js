'use strict';
let vista='';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');

/* dati: TZ tutte le zone, vocaboli e verbi */
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,' ').replace(/\s+/g,' ').trim();
const TZ=[...ZONE,...VERBI];VERBI.forEach(z=>z.verbi=true);
const slug=s=>s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-|-$/g,'');
const voci_=x=>x.it.split(/[,;]/).map(norm);
for(const z of TZ){z.gr=[];z.all=[];
  for(const r of z.v.trim().split('\n')){
    if(r.startsWith('# ')){z.gr.push({h:r.slice(2),w:[]});continue}
    const [pt,it,no]=r.split('|'),w={k:z.id+':'+slug(pt),pt,it,no,z,g:z.gr.at(-1)};z.all.push(w);w.g.w.push(w)}}
/* lo stesso verbo in due posti, con lo stesso significato, ha un solo conteggio */
{const primi=new Map();for(const w of TZ.flatMap(z=>z.all)){const l=primi.get(w.pt)||[],u=l.find(x=>voci_(x).some(v=>voci_(w).includes(v)));if(u)w.k=u.k;else primi.set(w.pt,[...l,w])}}
const LEZ=GRAMMATICA.flatMap(g=>g.l);LEZ.forEach(l=>l.k='lezione:'+l.id);

/* progressi: solo in questo browser */
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
let ok=store.get('pt-ok',{}),volte=store.get('pt-volte',{});const VOLTE=7,aperte=new Set();
const imparata=k=>(volte[k]||0)>=VOLTE,fatte=l=>l.filter(w=>imparata(w.k)).length;
/* un punto in più se la parola è giusta (fino a VOLTE), ERRORE in meno se è sbagliata, anche sotto zero */
const ERRORE=2;
function punto(k,d){if(d>0&&imparata(k))return;volte[k]=(volte[k]||0)+d;store.set('pt-volte',volte);aggiorna()}
function segna(k){if(ok[k])delete ok[k];else ok[k]=true;store.set('pt-ok',ok);aggiorna()}

/* voce del dispositivo: prima quella del Portogallo, poi la brasiliana */
const syn=window.speechSynthesis;let voci=[],lento=store.get('pt-lento',false),giro=0,attivi=[];
const lang=v=>v.lang.replace('_','-').toLowerCase();
const leggiVoci=()=>{try{voci=(syn?.getVoices()||[]).filter(v=>lang(v).startsWith('pt'))}catch{}stato();annuncia()};
const voce=()=>voci.find(v=>lang(v)==='pt-pt')||voci[0]||null;
let attesaVoce=true;setTimeout(()=>{attesaVoce=false;stato()},6000);
function stato(){const v=voce();document.body.classList.toggle('muto',!v);
  $$('.voce').forEach(e=>{e.textContent=!v?attesaVoce?'':'Su questo dispositivo manca una voce portoghese.':lang(v)!=='pt-pt'?'Voce brasiliana: su questo dispositivo manca quella del Portogallo.':'';e.hidden=!e.textContent})}
const luce=e=>{$$('.on',$('#main')).forEach(x=>x.matches('.row,.w1,.frase')&&x.classList.remove('on'));if(e){(e.closest('.row')||e).classList.add('on')}};
function ferma(){giro++;attivi=[];try{if(syn?.speaking||syn?.pending)syn.cancel()}catch{}luce();tutto(false)}
const tutto=on=>{const b=$('#tutto');if(b){b.textContent=on?'Ferma':b.dataset.l;b.setAttribute('aria-pressed',on)}};
function parla(lista,serie){const v=voce();ferma();if(!v||!lista.length)return;const io=giro;tutto(!!serie);
  const fine=()=>{if(io===giro){luce();tutto(false)}};
  const avanti=i=>{luce(lista[i].el);if(serie)lista[i].el.scrollIntoView({block:'nearest'})};
  const passo=i=>{if(io!==giro)return;if(i>=lista.length)return fine();const u=new SpeechSynthesisUtterance(lista[i].t);attivi=[u];u.voice=v;u.lang=v.lang;u.rate=lento?.6:.92;
    avanti(i);u.onend=()=>setTimeout(passo,serie?450:0,i+1);u.onerror=()=>fine();syn.speak(u)};passo(0)}
leggiVoci();try{syn?.addEventListener('voiceschanged',leggiVoci)}catch{}

/* il primo tocco sblocca la voce del dispositivo, che altrimenti alcuni browser rifiutano */
addEventListener('click',()=>{try{const u=new SpeechSynthesisUtterance('');u.volume=0;if(!syn.speaking)syn.speak(u)}catch{}},{once:true,capture:true});

/* pezzi di pagina */
const audio=`<i>${UI.audio}</i>`;
const tick=(k,che)=>`<button class="tick" data-k="${esc(k)}" aria-pressed="${!!ok[k]}" aria-label="Segna come imparata: ${esc(che)}">${UI.vuoto}${UI.fatto}</button>`;
const contoHtml=(k,l)=>{const n=volte[k]||0;const t=String(n).replace('-','−');return n>=VOLTE?UI.fatto+(l||''):l?`${t} di ${VOLTE}`:n?`${t}/${VOLTE}`:''};
const conto=(k,l='')=>`<span class="cont${imparata(k)?' fatta':volte[k]<0?' meno':''}" data-w="${esc(k)}"${l?` data-l="${l}"`:''}>${contoHtml(k,l)}</span>`;
const riga=(w,da)=>`<li class="row"><button class="say">${audio}<span lang="pt">${esc(w.pt)}</span><span>${esc(w.it)}</span>${w.no||da?`<small>${esc([da&&(w.z.verbi?'Verbi, '+w.z.n.toLowerCase():w.z.n),w.no].filter(Boolean).join(' · '))}</small>`:''}</button>${conto(w.k)}</li>`;
const md=s=>esc(s).replace(/\*([^*]+)\*/g,'<button class="w1" lang="pt">$1</button>');
const tab=(r,conj)=>{const [h,...b]=r.map(x=>x.split('|'));return `<div class="scroll"><table${conj?' class="conj"':''}><thead><tr>${h.map(x=>`<th scope="col">${md(x)}</th>`).join('')}</tr></thead><tbody>${b.map(c=>`<tr>${c.map((x,i)=>i?`<td>${conj?md('*'+x+'*'):md(x)}</td>`:`<th scope="row">${md(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`};
const blocco=b=>typeof b==='string'?`<p>${md(b)}</p>`:b.h?`<h3>${md(b.h)}</h3>`:b.n?`<p class="nota">${md(b.n)}</p>`:b.t?tab(b.t):b.c?tab(b.c,1):`<ul>${b.e.split('\n').map(x=>{const [pt,it]=x.split('|');return `<li class="row long"><button class="say">${audio}<span lang="pt">${esc(pt)}</span><span>${esc(it)}</span></button></li>`}).join('')}</ul>`;
const quota=z=>fatte(z.all)/z.all.length*100+'%';
const giri=(l,i,p)=>`<div class="ends">${[l[i-1],l[i+1]].map((x,n)=>x?`<a class="btn" href="#${p}-${x.id}">${n?'':UI.indietro}${esc(x.n||x.t)}${n?UI.avanti:''}</a>`:'<span></span>').join('')}</div>`;
const lentoBtn=()=>`<button class="btn" id="lento" aria-pressed="${lento}">Lento</button>`;

/* quiz di scrittura: una borsa di parole mescolate che si riempie da sola. Le imparate tornano ogni tanto, le sbagliate presto e più spesso */
let Q=null;const sbagli=store.get('pt-sbagli',{});
function pesca(){if(!Q.borsa.some(w=>w!==Q.w)){Q.e={};const t=Q.z.all,da=t.filter(w=>!imparata(w.k)),gia=mischia(t.filter(w=>imparata(w.k)));
    Q.borsa=mischia([...da.flatMap(w=>Array(1+Math.min(2,sbagli[w.k]||0)).fill(w)),...(da.length?gia.slice(0,Math.ceil(da.length/6)):gia)])}
  Object.assign(Q,{w:Q.borsa.splice(Q.borsa.findIndex(w=>w!==Q.w),1)[0],fatto:false,detta:false,nota:''})}
const ACCENTI=[...'áàâãéêíóôõúç'];
const indizio=w=>w.no&&!/^Brasile|^a Porto|^a Lisbona|«|^(eu|ele) /.test(w.no)&&w.z.all.some(x=>x!==w&&voci_(w).every(v=>voci_(x).includes(v)));
function carta(){const {w,fatto,eco}=Q;
  return `<div class="su"><span>${Q.t?`${Q.g} giuste su ${Q.t}${Q.s>1?` · ${Q.s} di fila`:''}`:'Come si dice in portoghese?'}</span>${conto(w.k,w.z.verbi?'Imparato':'Imparata')}</div>
  <p class="eco" role="status">${eco&&!fatto?`${UI.fatto}<span><b lang="pt">${esc(eco.pt)}</b>${eco.nota?' · '+esc(eco.nota):''}</span>`:''}</p>
  <div class="domanda"><span class="prima">${esc(w.it)}${fatto?'':`<button id="ridici" aria-label="Ascolta la parola in portoghese">${UI.audio}</button>`}</span>${fatto?`<button class="w1 poi" lang="pt">${esc(w.pt)}<i>${UI.audio}</i></button>`:indizio(w)?`<span class="poi">${esc(w.no)}</span>`:''}</div>
  <input id="risp" lang="pt" type="text" placeholder="Scrivi in portoghese" aria-label="Risposta in portoghese" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="done">${tasti()}
  <div class="esito">${fatto?`<p role="status">${Q.nota||esc(w.no||'')}</p><button class="btn" id="avanti">Avanti</button>`:'<button class="btn" id="nonso">Non la so</button><button class="btn pr" id="controlla">Controlla</button>'}</div>`}
/* pronuncia la parola della domanda appena compare; se la voce non è ancora pronta, lo fa quando arriva */
function annuncia(){if(vista!=='quiz'||!Q||Q.fatto||Q.detta||!voce())return;Q.detta=true;ridici()}
const ridici=()=>parla([{t:Q.w.pt,el:$('#ridici')}]);
const dice=x=>`<b lang="pt">${esc(x.pt)}</b> vuol dire «${esc(x.it)}»`;
/* aggiorna la scheda senza ricreare il campo di testo, così la tastiera del telefono resta aperta */
function ridisegna(){const c=$('#carta'),t=document.createElement('template');t.innerHTML=carta();
  for(const k of ['.su','.eco','.domanda','.esito']){const n=$(k,t.content);if(n)$(k,c).replaceWith(n)}
  const x=$('#risp');x.className=Q.fatto?'no':'';if(!Q.fatto)x.value='';stato()}
/* contano accenti e articolo; l'articolo e la preposizione finale (gostar de) si possono omettere, non sbagliare */
const pulita=t=>t.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]+/gu,' ').trim(),piana=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const senzArt=t=>t.replace(/^(o|a|os|as|um|uma) (?=.)/,''),forme=x=>[x.pt,...(x.pt.includes(',')?x.pt.split(','):[])].map(pulita);
const prep=/ (de|a|em)$/,senzaPrep=t=>t.replace(prep,'');
function giudica(testo,w){const t=pulita(testo),tutte=w.z.all,uguale=x=>forme(x).includes(t),corta=f=>x=>forme(x).some(y=>y!==f(y)&&f(y)===t);
  const pari=tutte.filter(x=>x===w||voci_(w).every(v=>voci_(x).includes(v)));
  if(uguale(w))return {ok:true,x:w,nota:''};
  const p=pari.find(uguale);if(p)return {ok:true,x:p,nota:''};
  const q=[w,...pari].find(corta(senzArt));if(q)return {ok:true,x:q,nota:'ricorda l’articolo'};
  const d=[w,...pari].find(corta(senzaPrep));if(d)return {ok:true,x:d,nota:`ricorda «${pulita(d.pt).match(prep)[1]}»`};
  const altra=tutte.find(uguale);if(altra)return {ok:false,nota:dice(altra)};
  const br=w.no?.match(/^Brasile: (.+)$/);if(br&&[pulita(br[1]),senzArt(pulita(br[1]))].includes(t))return {ok:false,nota:'È la forma brasiliana.'};
  if(pari.some(x=>forme(x).some(f=>/ se$/.test(f)&&piana(f)===piana(t)+' se')))return {ok:false,nota:'Quasi: manca «-se».'};
  if(pari.some(x=>forme(x).some(f=>[piana(f),piana(senzArt(f))].includes(piana(t)))))return {ok:false,nota:'Quasi: controlla gli accenti.'};
  if(pari.some(x=>forme(x).some(f=>senzArt(f)===senzArt(t))))return {ok:false,nota:'Quasi: l’articolo è sbagliato.'};
  return {ok:false,nota:''}}
function controlla(arreso){const x=$('#risp'),w=Q?.w;if(!Q||Q.fatto)return;if(!arreso&&!pulita(x.value)){x.focus();return}
  const g=arreso?{ok:false,nota:''}:giudica(x.value,w);Q.t++;
  if(g.ok){Q.g++;Q.s++;if(sbagli[w.k]>1)sbagli[w.k]--;else delete sbagli[w.k];store.set('pt-sbagli',sbagli);
    const gia=imparata(g.x.k);punto(g.x.k,1);Q.eco={pt:g.x.pt,nota:g.nota||(!gia&&imparata(g.x.k)?w.z.verbi?'imparato':'imparata':'')};return prossima()}
  Q.s=0;Object.assign(Q,{fatto:true,nota:g.nota,eco:null});punto(w.k,-ERRORE);sbagli[w.k]=(sbagli[w.k]||0)+1;const n=Q.e[w.k]=(Q.e[w.k]||0)+1;if(n<3)Q.borsa.splice(Math.min(4*n,Q.borsa.length),0,w);
  store.set('pt-sbagli',sbagli);ferma();ridisegna()}
function lettera(c){const x=$('#risp')||$('#tradu');if(x.id==='risp'&&Q.fatto)return;x.focus({preventScroll:true});x.setRangeText(c,x.selectionStart,x.selectionEnd,'end');if(x.id==='tradu'){L.b=x.value;salvaL()}}
const tasti=()=>`<div class="tasti" role="group" aria-label="Lettere accentate">${ACCENTI.map(c=>`<button data-car="${c}" lang="pt">${c}</button>`).join('')}</div>`;
function prossima(){if(vista!=='quiz')return;pesca();ridisegna();annuncia()}
const sezione=id=>{const l=VERBI.some(z=>z.id===id)?VERBI:ZONE,i=l.findIndex(z=>z.id===id);return [l,i,l[i]]};
function vistaQuiz(id){const [l,i,z]=sezione(id);if(!z)return V.vocabolario();if(Q?.z!==z)Q={z,borsa:[],e:{},g:0,t:0,s:0};Q.eco=null;if(!Q.w||Q.fatto)pesca();Q.detta=false;
  return `<div class="in page">${testaZona(z,1)}<section class="foglio quiz" id="carta">${carta()}</section><div class="sotto centro">${lentoBtn()}</div><p class="voce" hidden></p>${giri(l,i,'quiz')}</div>`}
const testaZona=(z,q)=>`<a class="back" href="#${z.verbi?'verbi':'vocabolario'}">${UI.indietro}${z.verbi?'Tutti i verbi':'Tutte le zone'}</a><div class="testa"><div class="chi">${ICONE[z.id]||''}<div><h2>${esc(z.n)}</h2><p lang="pt">${esc(z.p)}</p></div></div><div class="seg">${[['zona',z.verbi?'Verbi':'Parole'],['quiz','Quiz']].map(([p,t])=>`<a href="#${p}-${z.id}"${p===(q?'quiz':'zona')?' aria-current="page"':''}>${t}</a>`).join('')}</div></div><div id="prog" data-z="${z.id}"><div class="barra"><i></i></div><p class="num"></p></div>`;

/* storie: fr sono i paragrafi, ciascuno con le sue frasi */
const conta=t=>String(t??'').trim().split(/\s+/).filter(x=>/[\p{L}\p{N}]/u.test(x)).length;
const TUTTE=[...new Map(TZ.flatMap(z=>z.all).map(w=>[w.k,w]).reverse()).values()].reverse();
const mischia=l=>{l=[...l];for(let i=l.length;i>1;){const j=Math.floor(Math.random()*i--);[l[i],l[j]]=[l[j],l[i]]}return l};
for(const s of STORIE){s.fr=s.x.trim().split(/\n\s*\n/).map(p=>p.split('\n').map(r=>{const [pt,it]=r.split('|');return {pt,it}}));s.parole=conta(s.fr.flat().map(f=>f.pt).join(' '));s.nuove=s.n.split('; ').map(x=>x.split('='))}
/* a capo a ogni battuta di dialogo, e di nuovo quando dopo una battuta con inciso riprende il racconto */
const battuta=t=>/^[—–«“"]|^- /.test(t),conInciso=t=>/^[—–-].*\s[—–-]\s/.test(t);
function righe(p){const o=[];p.forEach((f,i)=>{const prima=p[i-1]?.pt;if(!i||battuta(f.pt)||conInciso(prima))o.push([f]);else o.at(-1).push(f)});return o}
function pagine(e){let n=0,dialogo=false;return e.fr.map(p=>{const l=righe(p),stretta=dialogo&&battuta(l[0][0].pt);dialogo=battuta(l.at(-1)[0].pt);
  return `<p class="testo${stretta?' stretta':''}" lang="pt">${l.map(r=>`<span class="riga">${r.map(f=>`<span class="fr"><span class="frase" data-f="${n}">${esc(f.pt).replace(/:\s+(?=[—–])/g,':<br>')}</span><span class="tra" lang="it"${aperte.has(n++)?'':' hidden'}><button aria-label="Ascolta la frase">${UI.audio}</button><span>${esc(f.it)}</span></span></span>`).join(' ')}</span>`).join('')}</p>`}).join('')}
function mostraTra(){const l=$$('.frase');l.forEach(x=>x.nextElementSibling.hidden=!aperte.has(+x.dataset.f));const b=$('#trad'),t=l.length&&aperte.size===l.length;if(b){b.textContent=t?'Nascondi traduzioni':'Mostra traduzioni';b.setAttribute('aria-pressed',!!t)}}

/* traduzione: le frasi escono da una borsa mescolata che si riempie da sola. L.it la frase aperta, b la bozza, c il confronto, v soluzione mostrata */
let L={borsa:[],it:'',b:'',c:null,v:false,...store.get('pt-frasi',{})};const salvaL=()=>store.set('pt-frasi',L);
const frase=()=>FRASI.find(f=>f.it===L.it);
function pescaFrase(){L.borsa=L.borsa.filter(t=>FRASI.some(f=>f.it===t));if(!L.borsa.length)L.borsa=mischia(FRASI.map(f=>f.it).filter(t=>t!==L.it));
  L={borsa:L.borsa.slice(1),it:L.borsa[0],b:'',c:null,v:false};salvaL()}
/* (a/b) nel testo portoghese sono varianti tutte giuste: la prima è quella mostrata */
const varianti=t=>{const m=t.match(/\(([^()]*\/[^()]*)\)/);return m?m[1].split('/').flatMap(a=>varianti(t.replace(m[0],()=>a))):[t.replace(/\s+/g,' ').replace(/ ([,.?!])/g,'$1').trim()]};
const maiuscola=t=>t[0].toUpperCase()+t.slice(1),soluzione=f=>maiuscola(varianti(f.pt)[0]);
function prossimaFrase(){ferma();pescaFrase();rendiL();scrollTo(0,0);if(matchMedia('(hover:hover)').matches)$('#tradu')?.focus({preventScroll:true})}
function correggiFrase(){const u=L.b.trim(),f=frase();if(L.c||L.v)return;if(!pulita(u)){$('#tradu').focus();return}
  const l=varianti(f.pt),uguale=l.find(t=>pulita(t)===pulita(u));
  if(uguale)L.c={u,t:maiuscola(uguale),ok:true,acc:[]};
  else{const a=u.split(/\s+/),t=l.map(t=>[comuni(a,t.split(/\s+/)).at(0)[0]/t.split(/\s+/).length,t]).reduce((x,y)=>y[0]>x[0]?y:x)[1],mie=new Set(a.map(pulita)),sue=pulita(t).split(' ');
    const acc=[...new Set(a.map(pulita))].filter(x=>x&&!sue.includes(x)).map(x=>[x,sue.find(y=>!mie.has(y)&&piana(y)===piana(x))]).filter(x=>x[1]);
    L.c={u,t:maiuscola(t),ok:false,acc,quasi:piana(pulita(t))===piana(pulita(u))}}
  ferma();salvaL();rendiL();$('#tavanti').focus({preventScroll:true})}
/* confronto parola per parola tra la frase scritta e la soluzione più vicina */
const pari=(x,y)=>x===y||!!pulita(x)&&pulita(x)===pulita(y);
function comuni(a,b){const n=a.length,m=b.length,T=Array.from({length:n+1},()=>new Uint16Array(m+1));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)T[i][j]=pari(a[i],b[j])?T[i+1][j+1]+1:Math.max(T[i+1][j],T[i][j+1]);return T}
function confronto(a,b){a=a.split(/\s+/);b=b.split(/\s+/);const n=a.length,m=b.length,T=comuni(a,b);
  const o=[],met=(t,w)=>o.at(-1)?.t===t?o.at(-1).w.push(w):o.push({t,w:[w]});let i=0,j=0;
  while(i<n||j<m)if(i<n&&j<m&&pari(a[i],b[j])){met('',b[j++]);i++}else if(i<n&&(j>=m||T[i+1][j]>=T[i][j+1]))met('del',a[i++]);else met('ins',b[j++]);
  return o.map(x=>{const w=esc(x.w.join(' '));return x.t?`<${x.t}>${w}</${x.t}>`:w}).join(' ')}
function traduzione(){if(!frase())pescaFrase();const f=frase(),c=L.c;
  let h=`<section class="foglio quiz"><div class="su"><label for="tradu">Traduci in portoghese</label><span>${conta(f.it)} parole</span></div><p class="periodo" lang="it">${esc(f.it)}</p>`;
  if(!c&&!L.v)return h+`${f.n.length?`<ul class="aiuti">${f.n.map(([pt,it])=>`<li><b lang="pt">${esc(pt)}</b> <span>${esc(it)}</span></li>`).join('')}</ul>`:''}<textarea id="tradu" lang="pt" rows="3" placeholder="Scrivi in portoghese" autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false" enterkeyhint="done">${esc(L.b)}</textarea>${tasti()}<div class="esito"><button class="btn" id="tsvela">Mostra soluzione</button><button class="btn pr" id="tcorreggi">Correggi</button></div></section>`;
  const ripassa=f.g.map(id=>LEZ.find(l=>l.id===id)).filter(Boolean).map(l=>`<a href="#lezione-${l.id}">${esc(l.t)}</a>`).join(', ');
  if(c)h+=`<div class="corr"><h3>${c.ok?UI.fatto+'Giusta':c.quasi?'Quasi: controlla gli accenti':'Confronto con la soluzione'}</h3><p class="testo" lang="pt">${c.ok?esc(c.t):confronto(c.u,c.t)}</p><ul class="note">${c.acc.map(([x,y])=>`<li><del lang="pt">${esc(x)}</del> <b lang="pt">${esc(y)}</b></li>`).join('')}${c.ok||c.quasi?'':'<li>Le parole evidenziate sono quelle della soluzione. Una frase diversa può essere giusta lo stesso.</li>'}${c.ok?'':`<li>Da ripassare: ${ripassa}</li>`}</ul></div>`;
  else h+=`${L.b.trim()?`<div class="corr"><h3>Hai scritto</h3><p class="testo" lang="pt">${esc(L.b)}</p></div>`:''}<div class="corr"><h3>Soluzione</h3><p class="testo" lang="pt">${esc(soluzione(f))}</p><ul class="note"><li>Da ripassare: ${ripassa}</li></ul></div>`;
  return h+'<div class="esito"><button class="btn" id="tascolta">Ascolta</button><button class="btn pr" id="tavanti">Prossima frase</button></div><p class="voce" hidden></p></section>'}
function rendiL(){const b=$('#frasi-v');if(b){b.innerHTML=traduzione();stato()}}

/* viste */
const muro=l=>`<div class="in zone">${l.map(z=>`<a href="#zona-${z.id}" data-z="${z.id}">${ICONE[z.id]||''}<span><b>${esc(z.n)}</b><small></small></span></a>`).join('')}</div>`;
const V={
traduzione:()=>'<div class="in trad" id="frasi-v">'+traduzione()+'</div>',
storie:()=>`<div class="in zone soli">${STORIE.map(s=>`<a href="#storia-${s.id}"><span><b lang="pt">${esc(s.t)}</b><small>${esc(s.i)}</small></span></a>`).join('')}</div>`,
storia:id=>{const i=STORIE.findIndex(s=>s.id===id),s=STORIE[i];if(!s)return V.storie();
  return `<div class="in page storie"><a class="back" href="#storie">${UI.indietro}Tutte le storie</a><div class="lettura"><article class="foglio"><h2 lang="pt">${esc(s.t)}</h2><p class="meta">${s.parole} parole · tocca una frase per tradurla</p><div class="tools"><button class="btn" id="tutto" data-l="Ascolta" aria-pressed="false">Ascolta</button>${lentoBtn()}<button class="btn" id="trad" aria-pressed="false">Mostra traduzioni</button></div><p class="voce" hidden></p>${pagine(s)}</article><aside class="lato"><h3>Parole nuove</h3><ul>${s.nuove.map(([pt,it])=>`<li><b lang="pt">${esc(pt)}</b> <span>${esc(it)}</span></li>`).join('')}</ul><h3>Grammatica usata</h3><ul>${s.g.map(id=>LEZ.find(l=>l.id===id)).map(l=>`<li><a href="#lezione-${l.id}">${esc(l.t)}</a></li>`).join('')}</ul></aside></div>${giri(STORIE,i,'storia')}</div>`},
vocabolario:()=>muro(ZONE),
verbi:()=>muro(VERBI),
grammatica:()=>`<div class="in idx">${GRAMMATICA.map(g=>`<section class="grp"><h3>${esc(g.g)}</h3><ul>${g.l.map(l=>`<li class="row"><a href="#lezione-${l.id}"><b>${esc(l.t)}</b><span lang="pt">${esc(l.s)}</span></a>${tick(l.k,l.t)}</li>`).join('')}</ul></section>`).join('')}</div>`,
zona:id=>{const [l,i,z]=sezione(id);if(!z)return V.vocabolario();
  return `<div class="in page">${testaZona(z)}<div class="sotto"><button class="btn" id="tutto" data-l="Ascolta tutto" aria-pressed="false">Ascolta tutto</button>${lentoBtn()}<button class="btn" id="via" aria-pressed="false">Nascondi ${z.verbi?'imparati':'imparate'}</button></div><p class="voce" hidden></p>
  <div class="groups" id="groups">${z.gr.map(g=>`<section class="grp"><h3>${esc(g.h)}</h3><ul>${g.w.map(w=>riga(w)).join('')}</ul></section>`).join('')}</div>${giri(l,i,'zona')}</div>`},
quiz:id=>vistaQuiz(id),
lezione:id=>{const i=LEZ.findIndex(l=>l.id===id),l=LEZ[i];if(!l)return V.grammatica();
  return `<div class="in page"><a class="back" href="#grammatica">${UI.indietro}Tutte le lezioni</a><div class="duo"><div class="menu">${GRAMMATICA.map(g=>`<h3>${esc(g.g)}</h3>${g.l.map(x=>`<a href="#lezione-${x.id}"${x===l?' aria-current="page"':''}>${esc(x.t)}</a>`).join('')}`).join('')}</div>
  <article class="les"><h2>${esc(l.t)}</h2><p class="pt" lang="pt">${esc(l.s)}</p><div class="tools">${lentoBtn()}<button class="btn" id="letta" data-k="${l.k}" aria-pressed="${!!ok[l.k]}">Imparata</button></div><p class="voce" hidden></p>${l.b.map(blocco).join('')}${giri(LEZ,i,'lezione')}</article></div></div>`},
cerca:t=>{const n=norm(t),peso=w=>{const p=norm(w.pt),i=norm(w.it),np=p.replace(/^(o|a|os|as) /,''),ni=i.replace(/^(il|lo|la|i|gli|le|l) /,'');return np===n||ni===n?0:np.startsWith(n)||ni.startsWith(n)?1:(' '+p+' '+i).includes(' '+n)?2:p.includes(n)||i.includes(n)?3:9};
  const w=TUTTE.map(x=>[peso(x),x]).filter(x=>x[0]<9).sort((a,b)=>a[0]-b[0]).slice(0,60).map(x=>x[1]);
  const l=LEZ.filter(x=>norm(x.t+' '+x.s).includes(n));
  return `<div class="in res">${w.length||l.length?`${l.length?`<section class="grp"><h3>Lezioni</h3><ul>${l.map(x=>`<li class="row idx1"><a class="say" style="display:block" href="#lezione-${x.id}">${esc(x.t)} <span lang="pt">${esc(x.s)}</span></a><span></span></li>`).join('')}</ul></section>`:''}${w.length?`<section class="grp"><h3>Parole</h3><ul class="groups">${w.map(x=>riga(x,1)).join('')}</ul></section>`:''}`:`<p class="empty">Nessuna parola trovata per «${esc(t)}».</p>`}</div>`}};

function mostra(su=true){ferma();aperte.clear();const t=$('#q').value.trim(),h=location.hash.slice(1)||store.get('pt-tab','vocabolario');
  let [,tipo,id]=h.match(/^(zona|lezione|quiz|storia)-(.+)$/)||[,h];if(!V[tipo]||tipo==='cerca')tipo='vocabolario';
  const gram=tipo==='grammatica'||tipo==='lezione';const tab=gram?'grammatica':tipo==='storia'?'storie':['storie','verbi','traduzione'].includes(tipo)?tipo:id&&sezione(id)[0]===VERBI?'verbi':'vocabolario';store.set('pt-tab',tab);
  for(const [e,on] of [['#tg',gram],['#tv',tab==='vocabolario'],['#tw',tab==='verbi'],['#tt',tab==='storie'],['#tf',tab==='traduzione']])on&&!t?$(e).setAttribute('aria-current','page'):$(e).removeAttribute('aria-current');
  $('#main').innerHTML=t?V.cerca(t):V[tipo](id);vista=t?'cerca':tipo;aggiorna();stato();if(vista==='storia')mostraTra();if(su)scrollTo(0,0);if(vista==='quiz'&&matchMedia('(hover:hover)').matches)$('#risp').focus({preventScroll:true});annuncia()}
function aggiorna(){$$('[data-k]').forEach(b=>b.setAttribute('aria-pressed',!!ok[b.dataset.k]));
  $$('[data-w]').forEach(e=>{const k=e.dataset.w;e.innerHTML=contoHtml(k,e.dataset.l);e.classList.toggle('fatta',imparata(k));e.classList.toggle('meno',volte[k]<0)});
  $$('[data-z]').forEach(e=>{const z=TZ.find(z=>z.id===e.dataset.z),n=fatte(z.all),t=z.all.length;e.style.setProperty('--p',quota(z));$('small,.num',e).textContent=n?`${n} di ${t} ${z.verbi?'imparati':'imparate'}`:`${t} ${z.verbi?'verbi':'parole'}`})}
const testo=e=>({t:e.innerText.replace(/\s+/g,' ').replace(/\s*\/\s*/g,', '),el:e});
document.addEventListener('click',e=>{
  const fr=e.target.closest('.frase');if(fr&&!String(getSelection())){const n=+fr.dataset.f;aperte.has(n)?aperte.delete(n):aperte.add(n);return mostraTra()}
  const b=e.target.closest('button,a');if(!b)return;
  if(b.matches('a')){if($('#q').value){$('#q').value='';if(b.hash===location.hash)mostra()}return}
  if(b.dataset.k)return segna(b.dataset.k);
  if(b.id==='tutto')return b.getAttribute('aria-pressed')==='true'?ferma():parla($$(vista==='storia'?'.frase':'.row .say [lang=pt]').filter(x=>x.offsetParent).map(testo),1);
  if(b.dataset.car)return lettera(b.dataset.car);
  if(b.id==='controlla'||b.id==='nonso')return controlla(b.id==='nonso');
  if(b.id==='tavanti')return prossimaFrase();
  if(b.id==='tcorreggi')return correggiFrase();
  if(b.id==='tsvela'){L.v=true;ferma();salvaL();rendiL();return $('#tavanti').focus({preventScroll:true})}
  if(b.id==='tascolta')return parla([{t:L.c?L.c.t:soluzione(frase()),el:b}]);
  if(b.id==='ridici')return ridici();
  if(b.id==='avanti')return prossima();
  if(b.id==='trad'){const n=$$('.frase').length,t=aperte.size===n;aperte.clear();if(!t)for(let i=0;i<n;i++)aperte.add(i);return mostraTra()}
  if(b.closest('.tra'))return parla([testo(b.closest('.fr').firstElementChild)]);
  if(b.id==='lento'){lento=!lento;store.set('pt-lento',lento);b.setAttribute('aria-pressed',lento);return}
  if(b.id==='via'){const on=$('#groups').classList.toggle('via');b.setAttribute('aria-pressed',on);return}
  if(b.matches('.w1'))return parla([testo(b)]);
  if(b.matches('.say'))parla([testo($('[lang=pt]',b))])});
document.addEventListener('input',e=>{if(e.target.id==='tradu'){L.b=e.target.value;salvaL()}});
let attesa;$('#q').addEventListener('input',()=>{clearTimeout(attesa);attesa=setTimeout(mostra,120)});
$('#q').addEventListener('keydown',e=>{if(e.key==='Escape'&&e.target.value){e.preventDefault();e.target.value='';mostra()}});
document.addEventListener('mousedown',e=>{if(e.target.closest('#carta button,[data-car]'))e.preventDefault()});
document.addEventListener('beforeinput',e=>{if(e.target.id==='risp'&&Q?.fatto)e.preventDefault()});
document.addEventListener('keydown',e=>{if(e.target.id==='risp'&&e.key==='Enter'&&!e.isComposing&&!e.repeat){e.preventDefault();Q.fatto?prossima():controlla()}
  if(e.target.id==='tradu'&&e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&!e.repeat){e.preventDefault();correggiFrase()}});
addEventListener('hashchange',()=>{$('#q').value='';mostra()});
mostra();

/* installabile e utilizzabile senza rete */
if('serviceWorker'in navigator&&isSecureContext)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(e=>console.warn('sw:',e.message)));
