{
'use strict';
/* ═════════ utilidades ═════════ */
const $=s=>document.querySelector(s);
function h(tag,a,...kids){
  const e=document.createElement(tag);
  if(a)for(const [k,v] of Object.entries(a)){
    if(v==null||v===false)continue;
    if(k==='class')e.className=v;
    else if(k==='style')e.style.cssText=v;
    else if(k.startsWith('on')&&typeof v==='function')e.addEventListener(k.slice(2),v);
    else if(k==='html')e.innerHTML=v;
    else if(k.startsWith('aria-')||k.startsWith('data-')||k==='for'||k==='role'||k==='list')e.setAttribute(k,v);
    else if(k in e){try{e[k]=v;}catch(_){e.setAttribute(k,v);}}
    else e.setAttribute(k,v);
  }
  kids.flat(9).forEach(c=>{if(c==null||c===false)return;e.append(c instanceof Node?c:String(c));});
  return e;
}
const ICONS={
  moon:'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>',
  heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  dumbbell:'<path d="M6.5 7v10M3.5 9.5v5M17.5 7v10M20.5 9.5v5M6.5 12h11"/>',
  book:'<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19"/>',
  cap:'<path d="M2.5 9.5L12 5l9.5 4.5L12 14z"/><path d="M6.5 11.5v4.5c3 2 8 2 11 0v-4.5"/>',
  phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M4 4l16 16"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"/>',
  case:'<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12.5h18"/>',
  pulse:'<path d="M3 12h4l2.5-6 4 12 2.5-6H21"/>',
  wallet:'<rect x="3" y="6" width="18" height="14" rx="2.5"/><path d="M3 10h18M16 15h2"/>',
  chart:'<path d="M4 20V11M10 20V5M16 20v-7M21 20H3"/>',
  check:'<path d="M4.5 12.5l5 5L19.5 7"/>'
};
const I=(n,w)=>`<svg viewBox="0 0 24 24" ${w?`width="${w}" height="${w}"`:''} fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]}</svg>`;
const ck=()=>h('span',{class:'chk',html:`<svg viewBox="0 0 24 24" fill="none" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${ICONS.check}</svg>`});
const pad=n=>String(n).padStart(2,'0');
const key=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const parse=k=>{const[y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d);};
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x;};
const diffD=(a,b)=>Math.round((parse(a)-parse(b))/86400000);
const MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const MESC=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const SEM=['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'];
const DS=['dom','seg','ter','qua','qui','sex','sáb'];
const brl=v=>v==null||isNaN(v)?'–':v.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});
const brl2=v=>v==null||isNaN(v)?'–':v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const fmtH=x=>x==null||isNaN(x)?'–':x.toFixed(1).replace('.',',')+'h';
const fmtMin=m=>!m?'0 min':m>=60?`${Math.floor(m/60)}h${m%60?pad(m%60):''}`:m+' min';
const ddmm=k=>{const[,m,d]=k.split('-');return `${d}/${m}`;};
const uid=()=>Math.random().toString(36).slice(2,9);
const clone=o=>{try{return JSON.parse(JSON.stringify(o));}catch(e){return o;}};
const cap1=s=>s.charAt(0).toUpperCase()+s.slice(1);
function lsGet(k){try{const v=localStorage.getItem(k);return v?JSON.parse(v):null;}catch(e){return null;}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),2600);}
function chip(){const c=$('#chip');c.classList.add('on');clearTimeout(c._t);c._t=setTimeout(()=>c.classList.remove('on'),1400);}
function ap(el,...k){k.flat(9).forEach(c=>{if(c!=null&&c!==false)el.append(c instanceof Node?c:String(c));});return el;}
const xBtn=(label,fn)=>h('button',{class:'x',type:'button','aria-label':label,onclick:e=>{e.stopPropagation();fn();}},'×');
function focusLater(id){setTimeout(()=>{const n=document.getElementById(id);if(n)n.focus();},40);}

/* ═════════ datas ═════════ */
const TODAY=key(new Date());
let SEL=TODAY;
const selD=()=>parse(SEL);
const segunda=d=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());return addD(x,-((x.getDay()+6)%7));};
const semanaDe=d=>{const s=segunda(d);return [...Array(7)].map((_,i)=>addD(s,i));};
function isoWeek(d){const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const n=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-n);const y=new Date(Date.UTC(t.getUTCFullYear(),0,1));return t.getUTCFullYear()+'-W'+pad(Math.ceil(((t-y)/86400000+1)/7));}
const decorridosAte=d=>{const s=segunda(d),hoje=parse(TODAY);if(addD(s,6)<hoje)return 7;return Math.max(1,Math.min(7,diffD(TODAY,key(s))+1));};
const ultimos=(n,ref)=>[...Array(n)].map((_,i)=>addD(ref||selD(),i-n+1));
const lab=d=>key(d)===TODAY?'hoje':pad(d.getDate());
const isFut=d=>key(d)>TODAY;

/* ═════════ dados ═════════ */
const HABITOS=[
  {id:'sono',nome:'Sono no horário',curto:'Sono',ic:'moon',c:'var(--indigo)'},
  {id:'devocional',nome:'Devocional',curto:'Devocional',ic:'heart',c:'var(--plum)'},
  {id:'academia',nome:'Treino',curto:'Treino',ic:'dumbbell',c:'var(--sage)'},
  {id:'leitura',nome:'Leitura',curto:'Leitura',ic:'book',c:'var(--amber)'},
  {id:'estudo',nome:'Estudo',curto:'Estudo',ic:'cap',c:'var(--teal)'},
  {id:'semTela',nome:'Tela fora à noite',curto:'Sem tela',ic:'phone',c:'var(--clay)'}];
const DEF={
  metas:{metaAguaMl:3000,lembreteAgua:true,intervaloLembrete:60,metaTreinosSemana:3,metaCardioMin:30,metaSonoHoras:7,metaTelaHoras:4,metaLeituraMin:15,metaEstudoMin:60,metaEstudoDias:3,metaDevocionalSemana:5,metaKcal:1430},
  financas:{atual:null,meta:15000,movimentos:[],planejados:[],tetos:{'Lanches e delivery':60,'Lazer':400}},
  leitura:{livros:[]},
  carreira:{sessoes:[],mba:{nome:'MBA em Inteligência Artificial',inst:'Faculdade Líbano',inicio:'2026-12',fim:'2027-04',modulos:[],notas:''}},
  saude:{pesos:[]},
  treinos:{cargas:{},atual:null,logs:[],descanso:90,sel:'A'},
  trabalho:{inbox:[],demandas:[],processos:[],cobrancas:[],ideias:[]}
};
let cfg=clone(DEF),dias={},semanas={},meses={},plano={};
const M=()=>cfg.metas;
function mergeCfg(n,v){const base=clone(DEF[n]);const out=Object.assign(base,v||{});
  if(n==='carreira')out.mba=Object.assign(clone(DEF.carreira.mba),(v&&v.mba)||{});
  if(n==='trabalho')['inbox','demandas','processos','cobrancas','ideias'].forEach(k=>{if(!Array.isArray(out[k]))out[k]=[];});
  if(n==='metas')Object.keys(DEF.metas).forEach(k=>{if(out[k]==null)out[k]=DEF.metas[k];});
  return out;}
function norm(r){
  r=r&&typeof r==='object'?clone(r):{};
  r.habitos=r.habitos||{};r.sono=r.sono||{};r.cardio=r.cardio||{};
  ['bom','ruim','nota','porMim'].forEach(k=>{if(typeof r[k]!=='string')r[k]='';});
  ['energia','humor','leituraMin','agua','sonoQual'].forEach(k=>{if(typeof r[k]!=='number')r[k]=0;});
  if(!r.tarefas||typeof r.tarefas!=='object')r.tarefas={};
  if(!Array.isArray(r.tarefas.extras))r.tarefas.extras=[];
  r.tarefas.eventos=r.tarefas.eventos||{};r.tarefas._nomes=r.tarefas._nomes||{};
  if(typeof r.tela!=='number')r.tela=null;
  r.dieta=r.dieta||{};['comi','opc','ok'].forEach(k=>{r.dieta[k]=r.dieta[k]||{};});
  return r;
}

/* ═════════ sincronização com o GitHub ═════════ */
const REPO='olimpiathamyres02-collab/painel-da-vida-dados';
const b64e=s=>{const by=new TextEncoder().encode(s);let bin='';for(let i=0;i<by.length;i+=8192)bin+=String.fromCharCode.apply(null,by.subarray(i,i+8192));return btoa(bin);};
const b64d=s=>{const bin=atob(s.replace(/\s/g,''));const by=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)by[i]=bin.charCodeAt(i);return new TextDecoder().decode(by);};
let syncStatus='';
function setStatus(t){syncStatus=t;const s=$('#saud');if(s)s.textContent='Painel da Vida'+(t?' · '+t:'');const c=$('#syncSt');if(c)c.textContent=t||'—';}
const Sync={
  tok:lsGet('gh_token'),shas:lsGet('gh_shas')||{},dirty:new Set(lsGet('gh_dirty')||[]),busy:false,ultimoPull:0,
  path(col,id){return col==='dias'?`dias/${id.slice(0,7)}.json`:`${col}.json`;},
  put(col,id,obj){if(obj&&typeof obj==='object')obj._t=Date.now();this.dirty.add(this.path(col,id));lsSet('gh_dirty',[...this.dirty]);clearTimeout(this.t);this.t=setTimeout(()=>this.flush(),1500);},
  api(p,opt={}){return fetch(`https://api.github.com/repos/${REPO}/contents/${p}`,Object.assign({cache:'no-store'},opt,{headers:Object.assign({Authorization:'Bearer '+this.tok,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'},opt.headers||{})}));},
  docsFor(p){if(p.startsWith('dias/')){const m=p.slice(5,12),o={};Object.keys(dias).sort().forEach(k=>{if(k.startsWith(m))o[k]=dias[k];});return o;}
    return p==='config.json'?cfg:p==='semanas.json'?semanas:p==='meses.json'?meses:p==='plano.json'?plano:{};},
  async pull(p){const r=await this.api(p);if(r.status===404){delete this.shas[p];return;}if(r.status===401||r.status===403)throw new Error('auth');if(!r.ok)throw new Error('http');
    const j=await r.json();this.shas[p]=j.sha;mergeFile(p,JSON.parse(b64d(j.content||'')||'{}'));},
  async pullAll(){if(!this.tok){setStatus('sem sincronização');return;}if(!navigator.onLine){setStatus('offline');return;}
    this.ultimoPull=Date.now();setStatus('sincronizando…');
    try{const files=['config.json','semanas.json','meses.json','plano.json'];const r=await this.api('dias');
      if(r.status===401||r.status===403)throw new Error('auth');if(r.ok){(await r.json()).forEach(f=>{if(f.name.endsWith('.json'))files.push('dias/'+f.name);});}
      for(const f of files)await this.pull(f);lsSet('gh_shas',this.shas);persistirLocal();render();setStatus('sincronizado');if(this.dirty.size)this.flush();}
    catch(e){setStatus(e.message==='auth'?'chave inválida':'sem conexão · salvo no aparelho');}},
  async flush(){if(!this.tok||this.busy||!this.dirty.size)return;if(!navigator.onLine){setStatus('offline · salvo no aparelho');return;}
    this.busy=true;setStatus('salvando…');
    try{for(const p of [...this.dirty]){let ok=false;
        for(let t=0;t<3&&!ok;t++){const body={message:'painel: '+p,content:b64e(JSON.stringify(this.docsFor(p)))};if(this.shas[p])body.sha=this.shas[p];
          const r=await this.api(p,{method:'PUT',body:JSON.stringify(body)});
          if(r.ok){this.shas[p]=(await r.json()).content.sha;ok=true;}
          else if(r.status===409||r.status===422){await this.pull(p);}
          else if(r.status===401||r.status===403)throw new Error('auth');else throw new Error('http');}
        if(ok)this.dirty.delete(p);}
      lsSet('gh_shas',this.shas);lsSet('gh_dirty',[...this.dirty]);setStatus(this.dirty.size?'pendente':'sincronizado');}
    catch(e){setStatus(e.message==='auth'?'chave inválida':'sem conexão · salvo no aparelho');}
    finally{this.busy=false;}}
};
function maisNovo(a,b){return (b&&b._t||0)>(a&&a._t||0);}
function mergeFile(p,rem){if(!rem||typeof rem!=='object')return;
  if(p.startsWith('dias/')){Object.keys(rem).forEach(k=>{if(!dias[k]||maisNovo(dias[k],rem[k]))dias[k]=norm(rem[k]);});}
  else if(p==='config.json'){Object.keys(rem).forEach(n=>{if(DEF[n]&&(!cfg[n]._t||maisNovo(cfg[n],rem[n])))cfg[n]=mergeCfg(n,rem[n]);});}
  else if(p==='semanas.json'){Object.keys(rem).forEach(k=>{if(!semanas[k]||maisNovo(semanas[k],rem[k]))semanas[k]=rem[k];});}
  else if(p==='plano.json'){Object.keys(rem).forEach(k=>{if(!plano[k]||maisNovo(plano[k],rem[k]))plano[k]=rem[k];});}
  else if(p==='meses.json'){Object.keys(rem).forEach(k=>{if(!meses[k]||maisNovo(meses[k],rem[k]))meses[k]=rem[k];});}}
function persistirLocal(){Object.keys(dias).forEach(k=>lsSet('dia_'+k,dias[k]));Object.keys(cfg).forEach(n=>lsSet('cfg_'+n,cfg[n]));Object.keys(semanas).forEach(k=>lsSet('sem_'+k,semanas[k]));Object.keys(meses).forEach(k=>lsSet('mes_'+k,meses[k]));Object.keys(plano).forEach(k=>lsSet('pla_'+k,plano[k]));}
const dia=k=>{if(!dias[k])dias[k]=norm();return dias[k];};
const hab=(k,id)=>!!(dias[k]&&dias[k].habitos&&dias[k].habitos[id]);
const timers={};
function salvarDia(k,semRender){
  clearTimeout(timers['d'+k]);
  timers['d'+k]=setTimeout(()=>{lsSet('dia_'+k,dias[k]);chip();Sync.put('dias',k,dias[k]);lsSet('dia_'+k,dias[k]);},500);
  if(!semRender)render();
}
function salvarCfg(n,semRender){
  clearTimeout(timers['c'+n]);
  timers['c'+n]=setTimeout(()=>{lsSet('cfg_'+n,cfg[n]);chip();Sync.put('config',n,cfg[n]);lsSet('cfg_'+n,cfg[n]);},450);
  if(!semRender)render();
}
function salvarSemana(wk,semRender){
  clearTimeout(timers['w'+wk]);
  timers['w'+wk]=setTimeout(()=>{lsSet('sem_'+wk,semanas[wk]);chip();Sync.put('semanas',wk,semanas[wk]);lsSet('sem_'+wk,semanas[wk]);},500);
  if(!semRender)render();
}
function salvarPlano(k){chip();Sync.put('plano',k,plano[k]);lsSet('pla_'+k,plano[k]);render();}
function salvarMes(k){lsSet('mes_'+k,meses[k]);chip();Sync.put('meses',k,meses[k]);lsSet('mes_'+k,meses[k]);render();}

/* ═════════ cálculos ═════════ */
function horasSono(d,a){if(!d||!a)return null;const[dh,dm]=d.split(':').map(Number),[ah,am]=a.split(':').map(Number);let m=(ah*60+am)-(dh*60+dm);if(m<=0)m+=1440;return m/60;}
const sonoH=k=>{const r=dias[k];return r&&r.sono?horasSono(r.sono.dormiu,r.sono.acordou):null;};
const contaSem=(id,ini)=>{let n=0;for(let i=0;i<7;i++)if(hab(key(addD(ini,i)),id))n++;return n;};
function seq(id,ref){let n=0,d=ref?parse(ref):selD();if(!hab(key(d),id))d=addD(d,-1);while(hab(key(d),id)){n++;d=addD(d,-1);}return n;}
const metaHab=id=>{const m=M();return id==='academia'?m.metaTreinosSemana:id==='estudo'?m.metaEstudoDias:id==='devocional'?m.metaDevocionalSemana:7;};
const media=a=>{const v=a.filter(x=>x!=null&&!isNaN(x));return v.length?v.reduce((s,x)=>s+x,0)/v.length:null;};
const minLeitura=k=>{const x=dias[k];if(!x)return null;if(x.leituraMin)return x.leituraMin;return x.habitos&&x.habitos.leitura?M().metaLeituraMin:null;};
const sessoesDia=k=>cfg.carreira.sessoes.filter(s=>s.data===k).reduce((a,s)=>a+(s.min||0),0);
function alvoAte(id,ini){const m=metaHab(id),dec=decorridosAte(ini);return dec>=7?m:Math.max(1,Math.ceil(m*dec/7));}
function scoreSemana(ini){let f=0,t=0;HABITOS.forEach(x=>{const a=alvoAte(x.id,ini);t+=a;f+=Math.min(a,contaSem(x.id,ini));});return t?Math.round(f/t*100):0;}
const atrasada=d=>d.status!=='concluida'&&d.prazo&&d.prazo<TODAY;
const venceHoje=d=>d.status!=='concluida'&&d.prazo===TODAY;

/* ═════════ componentes visuais ═════════ */
function ring(pct,{size=76,stroke=8,color='var(--ink)',track='var(--surface2)',label,sub}={}){
  const r=(size-stroke)/2,C=2*Math.PI*r,p=Math.max(0,Math.min(100,pct||0));
  const w=h('div',{class:'ring',style:`width:${size}px;height:${size}px`});
  w.innerHTML=`<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${track}" stroke-width="${stroke}"/><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C-C*p/100}"/></svg>`;
  const t=h('div',{class:'rt'},h('div',null,h('b',{style:size<60?'font-size:.8rem':''},label!=null?label:Math.round(p)+'%'),sub?h('small',null,sub):null));
  ap(w,t);return w;
}
function barras(vals,{max,goal,cor,labels,dimAbove,dimBelow,height=96}){
  const box=h('div',{class:'bars',style:`height:${height}px;--c:${cor}`});
  const plot=height-18;
  vals.forEach((v,i)=>{const b=h('div',{class:'b'});
    if(v==null||v===0){b.classList.add('empty');b.style.height='3px';}
    else{b.style.height=Math.max(4,Math.min(v,max)/max*plot)+'px';if((dimBelow!=null&&v<dimBelow)||(dimAbove!=null&&v>dimAbove))b.classList.add('dim');}
    b.title=labels[i]+': '+(v==null?'sem registro':String(v).replace('.',','));
    ap(box,h('div',{class:'col'},b,h('span',{class:'lx'},labels[i])));});
  if(goal!=null)ap(box,h('div',{class:'goal',style:`top:${plot-Math.min(goal,max)/max*plot}px`}));
  return box;
}
const PAL=['var(--teal)','var(--amber)','var(--plum)','var(--sage)','var(--indigo)','var(--clay)','var(--brown)','var(--olive)'];
function donut(itens,{size=120,stroke=18,centro,centroSub}={}){
  const tot=itens.reduce((a,x)=>a+x.v,0),r=(size-stroke)/2,C=2*Math.PI*r;
  let off=0,arcs='';
  itens.forEach((x,i)=>{const len=tot?x.v/tot*C:0;arcs+=`<circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${x.c||PAL[i%PAL.length]}" stroke-width="${stroke}" stroke-dasharray="${Math.max(0,len-1.5)} ${C}" stroke-dashoffset="${-off}"/>`;off+=len;});
  const w=h('div',{class:'ring',style:`width:${size}px;height:${size}px`});
  w.innerHTML=`<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--surface2)" stroke-width="${stroke}"/>${arcs}</svg>`;
  ap(w,h('div',{class:'rt'},h('div',null,h('b',null,centro!=null?centro:String(tot)),centroSub?h('small',null,centroSub):null)));
  const lg=h('div',{class:'legend'},itens.map((x,i)=>h('div',null,h('i',{style:`background:${x.c||PAL[i%PAL.length]}`}),h('span',null,x.n),h('b',null,x.fmt?x.fmt(x.v):String(x.v)))));
  return h('div',{class:'donut'},w,lg);
}
function kpi(t,v,{d,dCls,ringPct,c}={}){
  return h('div',{class:'k'},ringPct!=null?ring(ringPct,{size:42,stroke:5,color:c||'var(--ink)',label:''}):null,
    h('div',{style:'min-width:0'},h('div',{class:'t'},t),h('div',{class:'v'},v),d?h('div',{class:'d '+(dCls||'')},d):null));
}
function diasRow(dataset,id,cor,{onToggle,selKey}={}){
  return h('div',{class:'days'},dataset.map(d=>{const k=key(d),on=hab(k,id);
    return h('button',{type:'button',class:'day'+(on?' on':'')+(isFut(d)?' fut':'')+(k===(selKey||SEL)?' sel':''),style:`--c:${cor}`,'aria-pressed':String(on),title:ddmm(k),disabled:isFut(d),
      onclick:()=>{const r=dia(k);r.habitos[id]=!r.habitos[id];if(onToggle)onToggle(k,r.habitos[id]);salvarDia(k);}},
      k===TODAY?'hoje':DS[d.getDay()],h('i'));}));
}
function seg(nome,opts){
  const cur=sub[nome];
  return h('div',{class:'seg',role:'tablist'},opts.map(([id,t])=>h('button',{type:'button',role:'tab','aria-selected':String(cur===id),class:cur===id?'on':'',onclick:()=>{sub[nome]=id;lsSet('sub',sub);render();}},t)));
}
function dots(n,val,cor,onset,label){
  return h('div',{class:'dots',style:`--c:${cor}`},[...Array(n)].map((_,i)=>h('button',{type:'button',class:val>i?'sel':'','aria-label':`${label} ${i+1} de ${n}`,onclick:()=>onset(val===i+1?0:i+1)})));
}
function stepper(id,valTxt,menos,mais){
  return h('div',{class:'stepper'},h('button',{type:'button','aria-label':'Diminuir',onclick:menos},'−'),h('span',{class:'v',id},valTxt),h('button',{type:'button','aria-label':'Aumentar',onclick:mais},'+'));
}

/* ═════════ navegação ═════════ */
const TABS=[['hoje','Hoje','sun'],['trabalho','Trabalho','case'],['saude','Saúde','pulse'],['carreira','Carreira','cap'],['financas','Finanças','wallet'],['progresso','Progresso','chart']];
const ALIAS={treinos:'saude',dieta:'saude',sono:'saude',mente:'hoje',leitura:'carreira',config:'hoje'};
let aba='hoje';
let sub=Object.assign({trab:'demandas',saude:'treino',carr:'mba',cal:'semana',metas:'mes',metaArea:'saude'},lsGet('sub')||{});
TABS.forEach(([id,n,ic])=>ap($('#nav'),h('button',{type:'button','data-t':id,html:I(ic)+`<span>${n}</span>`,onclick:()=>{abre(id);window.scrollTo({top:0});}})));
function abre(id){id=ALIAS[id]||id;if(!TABS.some(t=>t[0]===id))id='hoje';aba=id;if(id!=='hoje'&&SEL>TODAY)SEL=TODAY;lsSet('aba',id);
  document.querySelectorAll('.nav button').forEach(b=>{const on=b.dataset.t===id;b.classList.toggle('on',on);b.setAttribute('aria-current',on?'page':'false');});
  document.querySelectorAll('.view').forEach(v=>v.classList.toggle('on',v.id==='v-'+id));render();}
function irPara(k){SEL=k>TODAY&&aba!=='hoje'?TODAY:k;tarEdit=null;render();}
$('#dPrev').onclick=()=>irPara(key(addD(selD(),-1)));
$('#dNext').onclick=()=>irPara(key(addD(selD(),1)));
$('#dLabel').onclick=()=>irPara(TODAY);
$('#dLabel').onkeydown=e=>{if(e.key==='Enter')irPara(TODAY);};
function renderTopo(){
  const d=selD(),hr=new Date().getHours();
  $('#saud').textContent='Painel da Vida'+(syncStatus?' · '+syncStatus:'');
  $('#dLabel').textContent=SEL===TODAY?'Hoje':`${DS[d.getDay()]}, ${d.getDate()} ${MESC[d.getMonth()]}`;
  $('#dNext').disabled=aba!=='hoje'&&SEL>=TODAY;
}

/* ═════════ HOJE: planner, hábitos e metas ═════════ */
const AREAS=[['prof','Profissional','var(--teal)'],['saude','Saúde','var(--sage)'],['pessoal','Pessoal','var(--amber)'],['rel','Relacionamentos','var(--plum)'],['fin','Financeiro','var(--clay)']];
const areaDe=id=>AREAS.find(a=>a[0]===id);
const corArea=id=>(areaDe(id)||[0,0,'var(--ink3)'])[2];
const tarefasDe=k=>dias[k]?dias[k].tarefas.extras:[];
const demandasDe=k=>cfg.trabalho.demandas.filter(x=>x.status!=='concluida'&&(k===TODAY?(atrasada(x)||venceHoje(x)):x.prazo===k));
let tarEdit=null,novaArea=lsGet('novaArea')||'pessoal';
const opArea=()=>AREAS.map(([id,n])=>h('option',{value:id},n));

function renderPlanner(){
  const d=selD(),k0=SEL,modo=sub.cal,card=h('div',{class:'card'}),mes=modo==='mes';
  const lista=mes?(()=>{const p=segunda(new Date(d.getFullYear(),d.getMonth(),1)),u=new Date(d.getFullYear(),d.getMonth()+1,0),n=Math.ceil((diffD(key(u),key(p))+1)/7)*7;return [...Array(n)].map((_,i)=>addD(p,i));})():semanaDe(d);
  const mover=n=>{if(mes){const x=new Date(d.getFullYear(),d.getMonth()+n,1),u=new Date(x.getFullYear(),x.getMonth()+1,0).getDate();irPara(key(new Date(x.getFullYear(),x.getMonth(),Math.min(d.getDate(),u))));}else irPara(key(addD(d,7*n)));};
  const a=lista[0],b=lista[6],faixa=mes?`${cap1(MES[d.getMonth()])} ${d.getFullYear()}`:a.getMonth()===b.getMonth()?`${a.getDate()} a ${b.getDate()} de ${MES[b.getMonth()]}`:`${a.getDate()} ${MESC[a.getMonth()]} a ${b.getDate()} ${MESC[b.getMonth()]}`;
  ap(card,h('div',{class:'ch plh'},h('h2',null,'Meu planner'),seg('cal',[['semana','Semana'],['mes','Mês']])),
    h('div',{class:'plnav'},h('button',{type:'button','aria-label':mes?'Mês anterior':'Semana anterior',onclick:()=>mover(-1)},'‹'),h('b',null,faixa),h('button',{type:'button','aria-label':mes?'Próximo mês':'Próxima semana',onclick:()=>mover(1)},'›')));
  if(!mes){const wk=isoWeek(d),w=semanas[wk]||{};
    ap(card,h('input',{type:'text',id:'focoSem',class:'foco',placeholder:'Qual é o foco da semana?',maxLength:120,'aria-label':'Foco da semana',value:w.foco||'',oninput:e=>{const s=semanas[wk]=semanas[wk]||{};s.foco=e.target.value;salvarSemana(wk,true);}}));}
  else ap(card,h('div',{class:'calh'},[1,2,3,4,5,6,0].map(i=>h('span',null,DS[i]))));
  ap(card,h('div',{class:mes?'cal mes':'cal'},lista.map(x=>{const k=key(x),ts=tarefasDe(k),dm=demandasDe(k),f=ts.filter(t=>t.feito).length;
    return h('button',{type:'button',class:'cd'+(k===k0?' sel':'')+(k===TODAY?' hj':'')+(mes&&x.getMonth()!==d.getMonth()?' fora':''),'aria-pressed':String(k===k0),'aria-label':`${SEM[x.getDay()]}, ${x.getDate()} de ${MES[x.getMonth()]}: ${ts.length?`${f} de ${ts.length} tarefas feitas`:'sem tarefas'}`,onclick:()=>irPara(k,true)},
      mes?null:h('small',null,DS[x.getDay()]),h('b',null,String(x.getDate())),
      h('span',{class:'pts'},[...ts.map(t=>h('i',{class:t.feito?'f':'',style:`--c:${corArea(t.area)}`})),...dm.map(()=>h('i',{style:'--c:var(--teal)'}))].slice(0,4)),
      mes?null:h('span',{class:'prev'},ts.slice(0,3).map(t=>h('em',{class:t.feito?'f':'',style:`--c:${corArea(t.area)}`},t.texto))));})));
  // dia escolhido
  const r=dia(k0),tar=r.tarefas.extras,feitas=tar.filter(x=>x.feito).length;
  ap(card,h('div',{class:'ch',style:'margin:16px 0 8px'},h('h2',null,k0===TODAY?'Hoje':`${cap1(SEM[d.getDay()])}, ${d.getDate()} de ${MES[d.getMonth()]}`),h('span',null,tar.length?`${feitas} de ${tar.length} feitas`:'')));
  const inp=h('input',{type:'text',id:'novaTarefa',placeholder:'Nova tarefa…',maxLength:120,'aria-label':'Nova tarefa'});
  const sa=h('select',{'aria-label':'Área da tarefa',onchange:e=>{novaArea=e.target.value;lsSet('novaArea',novaArea);}},opArea());sa.value=novaArea;
  const hr=h('input',{type:'time','aria-label':'Horário (opcional)'});
  const add=()=>{const t=inp.value.trim();if(!t){inp.focus();return;}const o={texto:t,feito:false,area:sa.value};if(hr.value)o.hora=hr.value;tar.push(o);salvarDia(k0);focusLater('novaTarefa');};
  inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();add();}};
  ap(card,h('div',{class:'addrow'},inp,h('button',{type:'button',class:'btn',onclick:add},'Adicionar')),h('div',{class:'addx'},h('label',{class:'lb'},'Área',sa),h('label',{class:'lb'},'Horário (opcional)',hr)));
  if(k0===TODAY)for(let i=1;i<=7;i++){const k=key(addD(d,-i)),x=dias[k];if(!x)continue;const pend=x.tarefas.extras.filter(t=>!t.feito&&!t.adiada);
    if(pend.length){ap(card,h('div',{class:'banner'},h('span',null,`${pend.length} pendente${pend.length>1?'s':''} de ${DS[parse(k).getDay()]}, ${ddmm(k)}`),
      h('div',{class:'row'},h('button',{type:'button',class:'mini',onclick:()=>{pend.forEach(t=>t.adiada=true);salvarDia(k);}},'dispensar'),
        h('button',{type:'button',class:'mini on',onclick:()=>{pend.forEach(t=>{t.adiada=true;if(!tar.some(z=>z.texto===t.texto)){const n=Object.assign({},t,{feito:false});delete n.adiada;tar.push(n);}});salvarDia(k,true);salvarDia(TODAY);toast('Pendências trazidas para hoje');}},'trazer para hoje'))));}
    break;}
  if(!tar.length)ap(card,h('div',{class:'empty'},k0<TODAY?'Nenhuma tarefa registrada neste dia.':'Nada marcado ainda. Até três coisas já fazem um bom dia.'));
  tar.map((t,i)=>({t,i})).sort((a,b)=>(a.t.feito?1:0)-(b.t.feito?1:0)||(a.t.hora||'99').localeCompare(b.t.hora||'99')).forEach(({t,i})=>{
    const eid=k0+'#'+i,ar=areaDe(t.area),vira=()=>{t.feito=!t.feito;salvarDia(k0);};
    ap(card,h('div',{class:'task round'+(t.feito?' done':''),role:'checkbox','aria-checked':String(!!t.feito),tabIndex:0,onclick:vira,onkeydown:e=>{if(e.target===e.currentTarget&&(e.key==='Enter'||e.key===' ')){e.preventDefault();vira();}}},
      ck(),h('span',{class:'tx'},t.hora?h('b',{class:'hrt'},t.hora):null,t.texto),ar?h('span',{class:'ar',style:`--c:${ar[2]}`},ar[1]):null,
      h('button',{type:'button',class:'x','aria-label':'Editar tarefa','aria-expanded':String(tarEdit===eid),onclick:e=>{e.stopPropagation();tarEdit=tarEdit===eid?null:eid;render();}},'⋯')));
    if(tarEdit===eid){const tx=h('input',{type:'text',value:t.texto,maxLength:120,'aria-label':'Texto da tarefa'}),s2=h('select',{'aria-label':'Área'},h('option',{value:''},'Sem área'),opArea()),h2=h('input',{type:'time',value:t.hora||'','aria-label':'Horário'}),dt=h('input',{type:'date',value:k0,'aria-label':'Dia'});s2.value=t.area||'';
      ap(card,h('div',{class:'edt'},tx,h('div',{class:'edg'},s2,h2,dt),h('div',{class:'row'},
        h('button',{type:'button',class:'btn sm',onclick:()=>{t.texto=tx.value.trim()||t.texto;t.area=s2.value;t.hora=h2.value;tarEdit=null;
          if(dt.value&&dt.value!==k0){tar.splice(i,1);dia(dt.value).tarefas.extras.push(t);salvarDia(dt.value,true);toast('Tarefa movida para '+ddmm(dt.value));}salvarDia(k0);}},'Salvar'),
        h('button',{type:'button',class:'btn sm ghost',onclick:()=>{tar.splice(i,1);tarEdit=null;salvarDia(k0);}},'Excluir'))));}
  });
  const urg=demandasDe(k0);
  if(urg.length){ap(card,h('div',{class:'grp'},'Do trabalho'));
    urg.forEach(x=>{const n=diffD(TODAY,x.prazo);ap(card,h('div',{class:'task',role:'button',tabIndex:0,onclick:()=>{abre('trabalho');window.scrollTo({top:0});}},
      h('button',{type:'button',class:'chk','aria-label':'Concluir demanda',html:`<svg viewBox="0 0 24 24" fill="none" stroke-width="3.2" stroke-linecap="round">${ICONS.check}</svg>`,onclick:e=>{e.stopPropagation();x.status='concluida';x.concluida=TODAY;salvarCfg('trabalho');toast('Demanda concluída');}}),
      h('span',{class:'tx'},x.titulo),h('span',{class:'badge '+(n>0?'b-late':n===0?'b-today':'b-soon')},n>0?`atrasada ${n}d`:n===0?'vence hoje':'prazo')));});}
  return card;
}

function renderHabitos(){
  const m=M(),fut=SEL>TODAY,ref=fut?TODAY:SEL,r=dia(ref),sem=semanaDe(parse(ref)),ini=sem[0];
  const g=h('div',{class:'hg'},h('span'),sem.map(d=>h('span',{class:'hd'+(key(d)===ref?' hj':'')},DS[d.getDay()].charAt(0).toUpperCase())),h('span'));
  HABITOS.forEach(x=>{const c=contaSem(x.id,ini),mt=metaHab(x.id);
    ap(g,h('span',{class:'hn',style:`--c:${x.c}`},h('i',{html:I(x.ic,16)}),h('span',null,x.curto)),
      sem.map(d=>{const k=key(d),on=hab(k,x.id);return h('button',{type:'button',class:'hc'+(on?' on':'')+(k===ref?' hj':''),style:`--c:${x.c}`,disabled:isFut(d),'aria-pressed':String(on),'aria-label':`${x.nome}, ${ddmm(k)}`,
        onclick:()=>{const y=dia(k);y.habitos[x.id]=!y.habitos[x.id];if(y.habitos[x.id]&&x.id==='devocional')toast('Devocional registrado. Que bom.');salvarDia(k);}},h('i',{html:I('check',14)}));}),
      h('span',{class:'hm',style:c>=mt?'color:var(--good)':''},`${c}/${mt}`));});
  const card=h('div',{class:'card'},h('div',{class:'ch'},h('h2',null,'Meus hábitos'),h('span',null,'feito / meta da semana')),g);
  if(!fut){const n=Math.max(1,Math.round(m.metaAguaMl/250));
    ap(card,h('div',{class:'mrow',style:'margin-top:14px'},h('span',null,ref===TODAY?'Água de hoje':'Água do dia'),h('b',null,`${r.agua.toLocaleString('pt-BR')} / ${m.metaAguaMl.toLocaleString('pt-BR')} ml`)),
      h('div',{class:'agua'},h('div',{class:'cups',style:`grid-template-columns:repeat(${Math.min(12,n)},minmax(0,1fr))`},[...Array(n)].map((_,i)=>h('button',{type:'button',class:'cup'+(r.agua>=(i+1)*250?' on':''),'aria-label':`${(i+1)*250} ml`,onclick:()=>{r.agua=(r.agua===(i+1)*250)?i*250:(i+1)*250;salvarDia(ref);}})))));}
  return card;
}

/* metas: cada uma é um registro próprio em plano.json (repositório privado) */
let metaPer={},metaEdit=null;
const triDe=k=>k.slice(0,4)+'-T'+Math.ceil(+k.slice(5,7)/3);
function perAtual(esc){const k=TODAY<'2027-01-01'?'2027-01-01':TODAY;return esc==='mes'?k.slice(0,7):esc==='tri'?triDe(k):k.slice(0,4);}
function perSoma(esc,p,n){const y=+p.slice(0,4);if(esc==='ano')return String(y+n);if(esc==='tri'){const t=y*4+(+p.slice(6))-1+n;return Math.floor(t/4)+'-T'+(t%4+1);}const t=y*12+(+p.slice(5))-1+n;return Math.floor(t/12)+'-'+pad(t%12+1);}
const perNome=(esc,p)=>esc==='mes'?`${cap1(MES[+p.slice(5)-1])} ${p.slice(0,4)}`:esc==='tri'?`${p.slice(6)}º trimestre de ${p.slice(0,4)}`:p;
const metasDe=(esc,p)=>Object.entries(plano).filter(([,m])=>m&&!m.del&&m.esc===esc&&m.per===p).map(([id,m])=>({id,m})).sort((a,b)=>(a.m.ord||0)-(b.m.ord||0));
function noPeriodo(k,m){return m.esc==='mes'?k.startsWith(m.per):m.esc==='tri'?triDe(k)===m.per:k.startsWith(m.per);}
function metaVal(m){
  if(!m.auto)return m.feito||0;
  if(m.auto==='reserva')return cfg.financas.atual||0;
  if(m.auto==='peso'){const p=[...cfg.saude.pesos].sort((a,b)=>a.data.localeCompare(b.data)).pop();return p?p.kg:null;}
  return Object.keys(dias).filter(k=>noPeriodo(k,m)&&hab(k,m.auto)).length;
}
function metaPct(m){const v=metaVal(m);if(v==null)return 0;const p=m.auto==='peso'?(m.base-v)/(m.base-m.alvo):v/(m.alvo||1);return Math.max(0,Math.min(100,p*100));}
const metaOk=m=>metaPct(m)>=100;
function metaTxt(m){const v=metaVal(m),f=x=>x==null?'–':x.toLocaleString('pt-BR',{maximumFractionDigits:1});return m.un==='R$'?`${brl(v)} de ${brl(m.alvo)}`:m.auto==='peso'?`${f(v)} kg · meta ${f(m.alvo)} kg`:`${f(v)} de ${f(m.alvo)} ${m.un||''}`.trim();}
function formMeta(id,m,esc,per,area){
  const nova=!m;m=m||{area:area||'prof',texto:'',alvo:1,un:'',esc,per};
  const tx=h('input',{type:'text',id:'metaTx',value:m.texto,placeholder:'Escreva a meta',maxLength:140,'aria-label':'Meta'}),ar=h('select',{'aria-label':'Área'},opArea()),al=h('input',{type:'number',min:0,step:'any',value:m.alvo,'aria-label':'Quantidade a alcançar'}),un=h('input',{type:'text',value:m.un||'',placeholder:'livros, dias, R$','aria-label':'Unidade'}),fe=h('input',{type:'number',min:0,step:'any',value:m.feito||0,'aria-label':'Quanto já fiz'});ar.value=m.area;
  return h('div',{class:'edt'},tx,h('div',{class:'edg'},h('div',null,h('label',{class:'lb'},'Área'),ar),h('div',null,h('label',{class:'lb'},'Quantidade'),al),h('div',null,h('label',{class:'lb'},'Unidade'),un),nova||m.auto?null:h('div',null,h('label',{class:'lb'},'Já fiz'),fe)),
    h('div',{class:'note',style:'margin:0'},m.auto?'O andamento desta meta vem dos seus registros no painel.':'Quantidade 1 vira uma meta de marcar como feita.'),
    h('div',{class:'row'},h('button',{type:'button',class:'btn sm',onclick:()=>{const t=tx.value.trim();if(!t){toast('Escreva a meta.');return;}const i=id||'m_'+uid();
        plano[i]=Object.assign({},m,{texto:t,area:ar.value,alvo:parseFloat(al.value)>0?parseFloat(al.value):1,un:un.value.trim()});if(!nova&&!m.auto)plano[i].feito=Math.max(0,parseFloat(fe.value)||0);if(nova)plano[i].ord=Date.now();metaEdit=null;salvarPlano(i);}},'Salvar'),
      h('button',{type:'button',class:'btn sm ghost',onclick:()=>{metaEdit=null;render();}},'Cancelar'),
      nova?null:h('button',{type:'button',class:'btn sm ghost',onclick:()=>{m.del=true;metaEdit=null;salvarPlano(id);toast('Meta excluída');}},'Excluir')));
}
const AREA_IC={prof:'case',saude:'pulse',pessoal:'sun',rel:'heart',fin:'wallet'};
const AREA_CURTO={prof:'Profissional',saude:'Saúde',pessoal:'Pessoal',rel:'Relações',fin:'Finanças'};
const autoIc=m=>m.auto==='reserva'?'wallet':m.auto==='peso'?'pulse':(HABITOS.find(x=>x.id===m.auto)||{ic:'check'}).ic;
const autoOnde=m=>m.auto==='reserva'?'quando você atualiza a reserva em Finanças':m.auto==='peso'?'quando você registra o peso em Saúde':`quando você marca ${(HABITOS.find(x=>x.id===m.auto)||{curto:''}).curto} nos hábitos`;
function anel(pct,cor,size,stroke,miolo){const w=ring(pct,{size,stroke,color:pct?cor:'transparent',track:`color-mix(in srgb,${cor} 20%,var(--surface))`,label:''});w.querySelector('.rt').replaceChildren(miolo);return w;}
function renderMetas(){
  const esc=sub.metas,p=metaPer[esc]||perAtual(esc),ms=metasDe(esc,p),ok=ms.filter(x=>metaOk(x.m)).length;
  const de=id=>ms.filter(x=>x.m.area===id),sel=areaDe(sub.metaArea)?sub.metaArea:'prof',[,an,c]=areaDe(sel),xs=de(sel);
  const muda=n=>{metaPer[esc]=perSoma(esc,p,n);metaEdit=null;render();};
  const card=h('div',{class:'card'},h('div',{class:'ch plh'},h('h2',null,'Minhas metas'),seg('metas',[['mes','Mês'],['tri','Trimestre'],['ano','Ano']])),
    h('div',{class:'plnav'},h('button',{type:'button','aria-label':'Período anterior',onclick:()=>muda(-1)},'‹'),h('div',{class:'pnm'},h('b',null,perNome(esc,p)),h('small',null,ms.length?`${ok} de ${ms.length} alcançadas`:'nenhuma meta ainda')),h('button',{type:'button','aria-label':'Próximo período',onclick:()=>muda(1)},'›')));
  // visão geral: um anel por área; tocar escolhe a área
  ap(card,h('div',{class:'mar',role:'tablist','aria-label':'Áreas'},AREAS.map(([id,n,cor])=>{const g=de(id),f=g.filter(x=>metaOk(x.m)).length,pc=g.length?g.reduce((s,x)=>s+metaPct(x.m),0)/g.length:0;
    return h('button',{type:'button',role:'tab',class:id===sel?'on':'',style:`--c:${cor}`,'aria-selected':String(id===sel),'aria-label':`${n}: ${f} de ${g.length} metas alcançadas`,onclick:()=>{sub.metaArea=id;lsSet('sub',sub);metaEdit=null;render();}},
      anel(pc,cor,46,5,h('i',{html:I(AREA_IC[id],18)})),h('span',null,AREA_CURTO[id]),h('small',null,g.length?`${f}/${g.length}`:'–'));})));
  const box=h('div',{class:'mbox',style:`--c:${c}`},h('div',{class:'mtt'},an));
  if(!xs.length&&metaEdit!=='nova')ap(box,h('div',{class:'empty'},Object.keys(plano).length?'Nenhuma meta desta área neste período.':'Suas metas aparecem aqui depois da sincronização. Se não aparecerem, confira a chave em Metas e ajustes.'));
  xs.forEach(({id,m})=>{
    if(metaEdit===id){ap(box,formMeta(id,m));return;}
    const feita=metaOk(m),marca=!m.auto&&m.alvo===1,passo=m.passo||1;
    const toca=()=>{if(m.auto){toast('Avança sozinha '+autoOnde(m)+'.');return;}
      m.feito=feita?Math.max(0,m.alvo-passo):Math.min(m.alvo,(m.feito||0)+passo);salvarPlano(id);toast(metaOk(m)?'Meta alcançada!':marca?'Meta reaberta':metaTxt(m));};
    ap(box,h('div',{class:'mm'+(feita?' done':'')},
      h('button',{type:'button',class:'mk'+(feita?' ok':''),'aria-label':`${m.auto?'Automática':marca?'Marcar como feita':'Somar'}: ${m.texto}`,onclick:toca},anel(metaPct(m),c,44,4,h('i',feita?{html:I('check',18)}:m.auto?{html:I(autoIc(m),17)}:marca?null:{class:'mais'},feita||m.auto||marca?null:'+'))),
      h('button',{type:'button',class:'mt',title:'Editar meta',onclick:()=>{metaEdit=id;render();focusLater('metaTx');}},h('span',null,m.texto),marca?null:h('small',null,metaTxt(m)))));});
  ap(box,metaEdit==='nova'?formMeta(null,null,esc,p,sel):h('button',{type:'button',class:'link',onclick:()=>{metaEdit='nova';render();focusLater('metaTx');}},'Adicionar meta'));
  return ap(card,box);
}

function renderHoje(v){
  const r=dia(SEL),d=selD(),hr=new Date().getHours(),fut=SEL>TODAY;
  const tar=r.tarefas.extras,feitas=tar.filter(x=>x.feito).length,rit=HABITOS.filter(x=>r.habitos[x.id]).length;
  const pct=Math.round((feitas+rit)/(tar.length+6)*100),pm=perAtual('mes'),mm=metasDe('mes',pm);
  ap(v,h('div',{class:'hero'},
    h('div',null,
      h('div',{class:'hi'},SEL===TODAY?`${hr<12?'Bom dia':hr<18?'Boa tarde':'Boa noite'}, `:`${cap1(SEM[d.getDay()])}, `,h('i',null,SEL===TODAY?'Olimpia':`${d.getDate()} de ${MES[d.getMonth()]}`)),
      h('div',{class:'sub'},SEL===TODAY?`${cap1(SEM[d.getDay()])}, ${d.getDate()} de ${MES[d.getMonth()]}`:fut?'Planejando um dia que vem':'Registrando um dia anterior'),
      h('div',{class:'stats'},h('div',null,h('b',null,`${feitas}/${tar.length}`),'tarefas'),fut?null:h('div',null,h('b',null,`${rit}/6`),'hábitos'),mm.length?h('div',null,h('b',null,`${mm.filter(x=>metaOk(x.m)).length}/${mm.length}`),'metas de '+MES[+pm.slice(5)-1]):null)),
    fut?null:ring(pct,{size:96,stroke:9,color:'var(--heroInk)',track:'rgba(255,255,255,.14)',sub:'do dia'})));
  ap(v,renderPlanner(),renderHabitos(),renderMetas());
  if(fut)return;
  // como você está
  ap(v,h('div',{class:'card'},h('div',{class:'ch'},h('h2',null,'Como você está'),h('span',null,'1 a 5')),
    h('div',{class:'mood'},h('span',null,'Energia'),dots(5,r.energia,'var(--amber)',x=>{r.energia=x;salvarDia(SEL);},'Energia')),
    h('div',{class:'mood'},h('span',null,'Humor'),dots(5,r.humor,'var(--plum)',x=>{r.humor=x;salvarDia(SEL);},'Humor'))));
  // fechamento
  const temTxt=r.porMim||r.bom||r.ruim||r.nota;
  const det=h('details',{class:'card fold',open:(SEL===TODAY&&hr>=18)||!!temTxt},h('summary',null,h('h2',{style:'font-size:1rem'},'Fechar o dia'),h('span',{class:'muted',style:'margin-left:auto'},'sem culpa, só registro')));
  [['porMim','O que fiz por mim','Um cuidado, uma pausa, uma escolha que foi para você.'],['bom','O que foi bom','Algo pequeno que valeu o dia.'],['ruim','O que posso melhorar','O que atrapalhou? O plano era realista?'],['nota','Nota livre','Qualquer coisa que queira lembrar.']].forEach(([c,l,p])=>{
    const ta=h('textarea',{id:'tx_'+c,placeholder:p,value:r[c]||'',oninput:e=>{r[c]=e.target.value;salvarDia(SEL,true);}});
    ap(det,h('div',{class:'fld'},h('label',{class:'lb',for:'tx_'+c},l),ta));});
  ap(v,det);
}

/* ═════════ TRABALHO ═════════ */
const STATUS=[['nova','Não iniciada'],['andamento','Em andamento'],['aguardando','Aguardando terceiro'],['concluida','Concluída']];
const ORIGENS=['Própria','Gestoras','Gabinete','Superintendência','AGES','Outra secretaria'];
const ESTAGIOS=[['ideia','Ideia','var(--amber)'],['amadurecendo','Amadurecendo','var(--plum)'],['execucao','Em execução','var(--teal)'],['implementada','Feita','var(--good)']];
let demFiltro='ativas',demEdit=null,ideiaFiltro='todas',ideiaEdit=null;const abertas=new Set();
function prazoBadge(d){
  if(d.status==='concluida')return h('span',{class:'badge b-ok'},'concluída');
  if(!d.prazo)return null;const n=diffD(d.prazo,TODAY);
  if(n<0)return h('span',{class:'badge b-late'},`atrasada ${-n}d`);
  if(n===0)return h('span',{class:'badge b-today'},'vence hoje');
  if(n<=3)return h('span',{class:'badge b-soon'},`vence em ${n}d`);
  return h('span',{class:'badge b-soon'},'prazo '+ddmm(d.prazo));
}
function notasBloco(obj,idBase,salvar,placeholder){
  obj.notas=Array.isArray(obj.notas)?obj.notas:[];
  const box=h('div');
  if(abertas.has(idBase)){
    obj.notas.slice().reverse().forEach(n=>ap(box,h('div',{class:'nt'},h('span',null,h('b',null,ddmm(n.data)),n.texto),xBtn('Apagar nota',()=>{obj.notas=obj.notas.filter(x=>x!==n);salvar();}))));
    const ni=h('input',{type:'text',id:'nota_'+idBase,placeholder,'aria-label':'Nova nota'});
    const add=()=>{const t=ni.value.trim();if(!t)return;obj.notas.push({data:TODAY,texto:t});salvar();focusLater('nota_'+idBase);};
    ni.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();add();}};
    ap(box,h('div',{class:'row',style:'margin-top:8px'},ni,h('button',{type:'button',class:'btn sm',onclick:add},'anotar')));
  } else if(obj.notas.length){const u=obj.notas[obj.notas.length-1];ap(box,h('div',{class:'nt'},h('span',null,h('b',null,ddmm(u.data)),u.texto)));}
  return box;
}
function notasBtn(obj,idBase){const n=(obj.notas||[]).length;return h('button',{type:'button',class:'mini'+(abertas.has(idBase)?' on':''),'aria-expanded':String(abertas.has(idBase)),onclick:()=>{abertas.has(idBase)?abertas.delete(idBase):abertas.add(idBase);render();}},n?`notas (${n})`:'+ nota');}
function tituloEditavel(obj,idBase,editVar,setEdit,salvar,cls){
  if(editVar===idBase){const t=h('input',{type:'text',id:'edt_'+idBase,value:obj.titulo,'aria-label':'Editar título'});
    const ok=()=>{const v=t.value.trim();if(v)obj.titulo=v;setEdit(null);salvar();};
    t.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();ok();}if(e.key==='Escape'){setEdit(null);render();}};focusLater('edt_'+idBase);
    return h('div',{class:'row'},t,h('button',{type:'button',class:'btn sm',onclick:ok},'salvar'));}
  return h('div',{class:cls||'tt',title:'Toque para editar',onclick:()=>{setEdit(idBase);render();}},obj.titulo);
}
function renderTrabalho(v){
  const T=cfg.trabalho,ds=T.demandas,ativas=ds.filter(d=>d.status!=='concluida'),atr=ds.filter(atrasada);
  ap(v,h('div',{class:'vh'},h('h1',null,'Trabalho'),h('p',null,'Capture primeiro, organize depois. O que chega no meio do dia vira demanda; o que você quer criar vira ideia.')));
  ap(v,h('div',{class:'kp'},kpi('Ativas',String(ativas.length),{d:`${ds.filter(venceHoje).length} vencem hoje`}),kpi('Atrasadas',String(atr.length),{d:atr.length?'resolver primeiro':'nenhuma',dCls:atr.length?'down':'up'}),
    kpi('Na caixa',String(T.inbox.length),{d:T.inbox.length?'para triar':'tudo triado'}),kpi('Ideias',String(T.ideias.filter(i=>i.estagio!=='implementada').length),{d:`${T.ideias.filter(i=>i.estagio==='implementada').length} feitas`})));
  ap(v,seg('trab',[['demandas','Demandas'],['ideias','Ideias'],['sei','Processos e cobranças']]));
  if(sub.trab==='ideias')return renderIdeias(v);
  if(sub.trab==='sei')return renderSei(v);
  const card=h('div',{class:'card'});
  const ii=h('input',{type:'text',id:'inboxIn',placeholder:'Chegou algo agora? Capture sem classificar','aria-label':'Capturar'});
  const cap=()=>{const t=ii.value.trim();if(!t)return;T.inbox.push({id:uid(),texto:t,data:TODAY});salvarCfg('trabalho');focusLater('inboxIn');};
  ii.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();cap();}};
  ap(card,h('div',{class:'ch'},h('h2',null,'Caixa de entrada'),h('span',null,'triagem depois')),h('div',{class:'addrow'},ii,h('button',{type:'button',class:'btn',onclick:cap},'Capturar')));
  T.inbox.forEach((it,i)=>ap(card,h('div',{class:'task'},h('span',{class:'tx'},it.texto),
    h('button',{type:'button',class:'mini',onclick:()=>{ds.unshift({id:uid(),titulo:it.texto,origem:'Própria',status:'nova',prazo:'',criada:TODAY,notas:[]});T.inbox.splice(i,1);salvarCfg('trabalho');toast('Virou demanda');}},'demanda'),
    h('button',{type:'button',class:'mini',onclick:()=>{T.ideias.unshift({id:uid(),titulo:it.texto,desc:'',estagio:'ideia',criada:TODAY,notas:[]});T.inbox.splice(i,1);salvarCfg('trabalho');toast('Guardado em Ideias');}},'ideia'),
    xBtn('Descartar',()=>{T.inbox.splice(i,1);salvarCfg('trabalho');}))));
  ap(v,card);
  const lc=h('div',{class:'card'});
  const F=[['ativas','Ativas',ativas.length],['atrasadas','Atrasadas',atr.length],['aguardando','Aguardando',ds.filter(d=>d.status==='aguardando').length],['concluidas','Concluídas',ds.length-ativas.length]];
  ap(lc,h('div',{class:'ch'},h('h2',null,'Demandas'),h('span',null,`${ativas.length} ativas · ${ds.length-ativas.length} concluídas`)),
    h('div',{class:'pills',style:'margin-bottom:6px'},F.map(([id,n,c])=>h('button',{type:'button',class:'mini'+(demFiltro===id?' on':''),onclick:()=>{demFiltro=id;render();}},`${n} ${c}`))));
  const filt={ativas:d=>d.status!=='concluida',atrasadas:atrasada,aguardando:d=>d.status==='aguardando',concluidas:d=>d.status==='concluida'}[demFiltro];
  const lista=ds.filter(filt).sort((a,b)=>demFiltro==='concluidas'?(b.concluida||'').localeCompare(a.concluida||''):(a.prazo||'9999').localeCompare(b.prazo||'9999'));
  if(!lista.length)ap(lc,h('div',{class:'empty'},demFiltro==='ativas'?'Nenhuma demanda ativa. Respire.':'Nada aqui.'));
  lista.slice(0,demFiltro==='concluidas'?20:99).forEach(d=>{
    const o=h('select',{'aria-label':'Origem',onchange:e=>{d.origem=e.target.value;salvarCfg('trabalho');}},ORIGENS.concat(d.origem&&!ORIGENS.includes(d.origem)?[d.origem]:[]).map(x=>h('option',{value:x,selected:x===(d.origem||'Própria')},x)));
    const s=h('select',{'aria-label':'Status',onchange:e=>{d.status=e.target.value;if(d.status==='concluida')d.concluida=TODAY;else delete d.concluida;salvarCfg('trabalho');}},STATUS.map(([vv,t])=>h('option',{value:vv,selected:vv===d.status},t)));
    const p=h('input',{type:'date',value:d.prazo||'','aria-label':'Prazo',onchange:e=>{d.prazo=e.target.value;salvarCfg('trabalho');}});
    ap(lc,h('div',{class:'dem'+(d.status==='concluida'?' done':'')},
      h('button',{type:'button',class:'chk'+(d.status==='concluida'?' on':''),'aria-label':'Concluir',html:`<svg viewBox="0 0 24 24" fill="none" stroke-width="3.2" stroke-linecap="round">${ICONS.check}</svg>`,
        onclick:()=>{if(d.status==='concluida'){d.status='andamento';delete d.concluida;}else{d.status='concluida';d.concluida=TODAY;toast('Demanda concluída');}salvarCfg('trabalho');}}),
      h('div',null,tituloEditavel(d,'d'+d.id,demEdit,x=>demEdit=x,()=>salvarCfg('trabalho')),h('div',{class:'meta'},o,s,p,prazoBadge(d),notasBtn(d,'d'+d.id)),notasBloco(d,'d'+d.id,()=>salvarCfg('trabalho'),'Como está o andamento?')),
      xBtn('Excluir demanda',()=>{T.demandas=ds.filter(x=>x!==d);salvarCfg('trabalho');})));
  });
  const nt=h('input',{type:'text',id:'dmTit',placeholder:'O que precisa ser feito'}),no=h('select',{'aria-label':'Origem'},ORIGENS.map(x=>h('option',{value:x},x))),np=h('input',{type:'date','aria-label':'Prazo'});
  ap(lc,h('details',{class:'fold',style:'margin-top:12px'},h('summary',null,h('span',{class:'link'},'Nova demanda')),
    h('div',{class:'fld'},nt),h('div',{class:'row wrap'},no,np,h('button',{type:'button',class:'btn',onclick:()=>{const t=nt.value.trim();if(!t){toast('Escreva o que precisa ser feito.');return;}
      ds.unshift({id:uid(),titulo:t,origem:no.value,status:'nova',prazo:np.value,criada:TODAY,notas:[]});salvarCfg('trabalho');toast('Demanda adicionada');}},'Adicionar'))));
  ap(v,lc);
}
function renderIdeias(v){
  const T=cfg.trabalho;
  const ti=h('input',{type:'text',id:'idTit',placeholder:'Qual é a ideia? Ex.: painel de prazos das superintendências'}),de=h('textarea',{id:'idDesc',placeholder:'Por que ela importa, para quem, primeiro passo (opcional)',style:'min-height:60px'});
  ap(v,h('div',{class:'card'},h('div',{class:'ch'},h('h2',null,'Banco de ideias'),h('span',null,'o que você quer lançar ou implementar')),
    h('div',{class:'fld'},ti),h('div',{class:'fld'},de),
    h('button',{type:'button',class:'btn',onclick:()=>{const t=ti.value.trim();if(!t){toast('Escreva a ideia.');return;}T.ideias.unshift({id:uid(),titulo:t,desc:de.value.trim(),estagio:'ideia',criada:TODAY,notas:[]});salvarCfg('trabalho');toast('Ideia guardada');}},'Guardar ideia')));
  const cnt=id=>T.ideias.filter(i=>id==='todas'||i.estagio===id).length;
  const lc=h('div',{class:'card'},h('div',{class:'pills',style:'margin-bottom:12px'},[['todas','Todas'],...ESTAGIOS.map(e=>[e[0],e[1]])].map(([id,n])=>h('button',{type:'button',class:'mini'+(ideiaFiltro===id?' on':''),onclick:()=>{ideiaFiltro=id;render();}},`${n} ${cnt(id)}`))));
  const lista=T.ideias.filter(i=>ideiaFiltro==='todas'||i.estagio===ideiaFiltro);
  if(!lista.length)ap(lc,h('div',{class:'empty'},'Nenhuma ideia aqui ainda. Anote sem filtro: o valor está em não perder o que surge.'));
  const g=h('div',{class:'ideas'});
  lista.forEach(it=>{const est=ESTAGIOS.find(e=>e[0]===it.estagio)||ESTAGIOS[0];
    ap(g,h('div',{class:'idea'},
      h('div',{class:'row',style:'align-items:flex-start'},h('div',{style:'flex:1'},tituloEditavel(it,'i'+it.id,ideiaEdit,x=>ideiaEdit=x,()=>salvarCfg('trabalho'))),xBtn('Excluir ideia',()=>{T.ideias=T.ideias.filter(x=>x!==it);salvarCfg('trabalho');})),
      it.desc?h('p',null,it.desc):null,
      h('div',{class:'stage'},ESTAGIOS.map(([id,n,c])=>h('button',{type:'button',class:it.estagio===id?'on':'',style:`--c:${c}`,'aria-pressed':String(it.estagio===id),onclick:()=>{it.estagio=id;if(id==='implementada')toast('Ideia implementada. Registre isso no fechamento da semana.');salvarCfg('trabalho');}},n))),
      h('div',{class:'row wrap'},h('span',{class:'muted'},'desde '+ddmm(it.criada)),h('span',{style:'flex:1'}),notasBtn(it,'i'+it.id),
        h('button',{type:'button',class:'mini',onclick:()=>{T.demandas.unshift({id:uid(),titulo:it.titulo,origem:'Própria',status:'nova',prazo:'',criada:TODAY,notas:[]});if(it.estagio==='ideia'||it.estagio==='amadurecendo')it.estagio='execucao';salvarCfg('trabalho');toast('Virou demanda');}},'virar demanda')),
      notasBloco(it,'i'+it.id,()=>salvarCfg('trabalho'),'Próximo passo, contato, referência…')));});
  ap(lc,g);ap(v,lc);
}
function renderSei(v){
  const T=cfg.trabalho;
  const pc=h('div',{class:'card'},h('div',{class:'ch'},h('h2',null,'Processos SEI'),h('span',null,T.processos.length?T.processos.length+' acompanhados':'')));
  if(!T.processos.length)ap(pc,h('div',{class:'empty'},'Cadastre os processos que você acompanha para não perder o fio da movimentação.'));
  T.processos.forEach(p=>{const n=p.ultima?diffD(TODAY,p.ultima):null;
    ap(pc,h('div',{class:'dem',style:'grid-template-columns:minmax(0,1fr) 30px'},h('div',null,h('div',{class:'tt'},p.numero),p.assunto?h('div',{class:'muted'},p.assunto):null,
      h('div',{class:'meta'},h('select',{'aria-label':'Status',onchange:e=>{p.status=e.target.value;salvarCfg('trabalho');}},STATUS.map(([vv,t])=>h('option',{value:vv,selected:vv===(p.status||'andamento')},t))),
        h('input',{type:'date',value:p.ultima||'','aria-label':'Última movimentação',onchange:e=>{p.ultima=e.target.value;salvarCfg('trabalho');}}),n!=null?h('span',{class:'badge '+(n>10?'b-late':'b-soon')},n+'d parado'):null)),
      xBtn('Excluir processo',()=>{T.processos=T.processos.filter(x=>x!==p);salvarCfg('trabalho');})));});
  const pn=h('input',{type:'text',placeholder:'Nº do processo','aria-label':'Número do processo'}),pa=h('input',{type:'text',placeholder:'Assunto','aria-label':'Assunto'});
  ap(pc,h('div',{class:'row wrap',style:'margin-top:12px'},pn,pa,h('button',{type:'button',class:'btn',onclick:()=>{const n=pn.value.trim();if(!n){toast('Informe o número do processo.');return;}T.processos.push({id:uid(),numero:n,assunto:pa.value.trim(),status:'andamento',ultima:TODAY});salvarCfg('trabalho');}},'Adicionar')));
  ap(v,pc);
  const cc=h('div',{class:'card'},h('div',{class:'ch'},h('h2',null,'Cobranças'),h('span',null,'dias sem retorno')));
  if(!T.cobrancas.length)ap(cc,h('div',{class:'empty'},'Registre o que você cobrou e de quem. O contador de dias é a sua evidência.'));
  [...T.cobrancas].sort((a,b)=>(a.respondida?1:0)-(b.respondida?1:0)).forEach(c=>{const n=diffD(TODAY,c.data);
    ap(cc,h('div',{class:'dem'+(c.respondida?' done':'')},h('button',{type:'button',class:'chk'+(c.respondida?' on':''),'aria-label':'Respondida',html:`<svg viewBox="0 0 24 24" fill="none" stroke-width="3.2" stroke-linecap="round">${ICONS.check}</svg>`,onclick:()=>{c.respondida=!c.respondida;salvarCfg('trabalho');}}),
      h('div',null,h('div',{class:'tt'},c.oque),h('div',{class:'meta'},h('span',{class:'badge b-soon'},c.quem),h('span',{class:'muted'},'cobrado em '+ddmm(c.data)),
        !c.respondida?h('span',{class:'badge '+(n>=5?'b-late':n>=2?'b-today':'b-soon')},`${n}d sem retorno`):null,
        !c.respondida?h('button',{type:'button',class:'mini',onclick:()=>{c.data=TODAY;c.vezes=(c.vezes||1)+1;salvarCfg('trabalho');}},'cobrei de novo'):null,c.vezes>1?h('span',{class:'muted'},`${c.vezes}ª cobrança`):null)),
      xBtn('Excluir cobrança',()=>{T.cobrancas=T.cobrancas.filter(x=>x!==c);salvarCfg('trabalho');})));});
  const cq=h('input',{type:'text',placeholder:'Quem (AGES, SUPROG…)','aria-label':'Quem'}),co=h('input',{type:'text',placeholder:'O que foi cobrado','aria-label':'O que'});
  ap(cc,h('div',{class:'row wrap',style:'margin-top:12px'},cq,co,h('button',{type:'button',class:'btn',onclick:()=>{if(!cq.value.trim()||!co.value.trim()){toast('Preencha quem e o que foi cobrado.');return;}T.cobrancas.push({id:uid(),quem:cq.value.trim(),oque:co.value.trim(),data:TODAY,vezes:1,respondida:false});salvarCfg('trabalho');}},'Registrar')));
  ap(v,cc);
}

/* ═════════ SAÚDE ═════════ */
const TREINOS={
 A:{nome:'Quadríceps + abdutores',warm:'5 min de bike ou esteira + 1 série leve do primeiro exercício.',ex:[
  ['smith','Agachamento no Smith',4,'8–10','Bi-set com agachamento frontal: faça a série do Smith e, sem descansar, a do frontal. Desça até 90° ou pouco abaixo.'],
  ['frontal','Agachamento frontal',4,'8–10','Bi-set com o Smith. Barra à frente dos ombros, cotovelos altos, tronco ereto.'],
  ['legpress','Leg press 45°',3,'10–12','Pés na altura média da plataforma; não trave os joelhos no topo.'],
  ['pantsent','Panturrilha sentada',3,'15–20','Amplitude completa, pausa de 1s na contração; desça em 2s.'],
  ['extensora','Cadeira extensora',3,'12–15','Segure 1s no topo e desça em 2–3s.'],
  ['extuni','Cadeira extensora unilateral',3,'10–12 por perna','Uma perna por vez; comece pela mais fraca.'],
  ['abdA','Cadeira abdutora',3,'15–20','Tronco firme, pausa curta na abertura máxima.']]},
 B:{nome:'Costas',warm:'5 min de bike + 2 séries leves de puxada.',ex:[
  ['barra','Barra fixa (ou puxada alta)',4,'6–10','Peito estufado, cotovelos em direção ao bolso; desça controlado.'],
  ['remcurv','Remada curvada com barra',4,'8–10','Tronco a ~45°, costas retas; leve a barra à cintura.'],
  ['puxada','Puxada frontal (pulley)',3,'10–12','Pegada média, leve ao peito, encolha as escápulas.'],
  ['rembaixa','Remada baixa (triângulo)',3,'10–12','Cotovelos colados ao corpo, pausa de 1s.'],
  ['facepull','Face pull',3,'15–20','Cotovelos altos, abra a corda em direção ao rosto.'],
  ['rosca','Rosca direta com barra',3,'10–12','Cotovelos fixos, sem balançar; sobe 1s, desce 2s.']]},
 C:{nome:'Glúteo + posterior',warm:'5 min de esteira + ativação de glúteo (abdução e ponte).',ex:[
  ['hip','Hip thrust',4,'8–12','Barra no osso do quadril; suba ao máximo e segure 1s.'],
  ['stiff','Stiff com halteres',4,'10–12','Pernas quase esticadas, quadril para trás.'],
  ['abdC','Cadeira abdutora',3,'15–20','Tronco levemente inclinado à frente para enfatizar o glúteo.'],
  ['bulgaro','Afundo búlgaro',3,'10–12 por perna','Peito erguido, joelho de trás quase no chão.'],
  ['flexora','Mesa flexora',3,'12–15','Controle a descida em 2s.'],
  ['pantpe','Panturrilha em pé',4,'15–20','Amplitude completa, pausa de 1s no topo.']]},
 D:{nome:'Ombro + tríceps',warm:'5 min de bike + rotação de ombro com elástico.',ex:[
  ['desenv','Desenvolvimento com halteres',4,'8–12','Não arqueie a lombar.'],
  ['latl','Elevação lateral',4,'12–15','Cotovelos levemente flexionados, até a altura do ombro.'],
  ['front','Elevação frontal',3,'12–15','Até a linha dos olhos.'],
  ['crucinv','Crucifixo invertido',3,'12–15','Abra os cotovelos contraindo o deltoide posterior.'],
  ['testa','Tríceps testa',3,'10–12','Cotovelos para o teto.'],
  ['corda','Tríceps na corda',3,'12–15','Abra a corda no final; cotovelos fixos.']]}
};
/* plano alimentar: opção 0 é a base do plano; 1 a 4 são substituições de valor parecido (estimativas) */
const REFEICOES=[
 {id:'cafe',nome:'Café da manhã',hora:'após o treino',ops:[
  ['2 ovos mexidos + 1 pão francês com 1 col. (chá) de requeijão light + 1 xícara de café com leite desnatado',330,22],
  ['2 ovos cozidos + 4 col. (sopa) de cuscuz + 1 xícara de café com leite desnatado',320,20],
  ['Panqueca de banana: 1 banana + 2 ovos + 1 col. (sopa) de aveia + café preto',300,15],
  ['1 pão francês com 1 fatia de queijo coalho grelhado + 1 ovo mexido + café preto',315,17],
  ['Tapioca (2 col. de goma) com 1 ovo mexido e 1 fatia fina de mussarela + café com leite desnatado',330,16]]},
 {id:'lancheManha',nome:'Lanche da manhã',hora:'~10h30',ops:[
  ['4 col. (sopa) de cuscuz + 1 ovo cozido',190,9],
  ['1 iogurte natural desnatado + 1 banana pequena + 1 col. (sopa) de aveia',195,10],
  ['1 fatia de pão integral + 1 fatia de queijo coalho',165,10],
  ['1 maçã ou pera + 1 col. (sopa) de pasta de amendoim',170,4],
  ['2 ovos cozidos + 1 fruta pequena (se não comeu ovos no café)',200,12]]},
 {id:'almoco',nome:'Almoço',hora:'~13h',ops:[
  ['Regra do prato: metade salada, proteína do tamanho da palma, 3 col. (sopa) de arroz + 1 concha pequena de feijão, 1 col. (chá) de azeite',430,33],
  ['Frango grelhado (palma) + 3 col. (sopa) de macarrão no lugar do arroz + salada à vontade, sem feijão',420,32],
  ['Carne magra ou moída (palma) + 1 batata média cozida ou 3 col. de purê + salada e legumes',430,30],
  ['Peixe (palma) + 3 col. (sopa) de arroz + 1 concha pequena de feijão + salada',400,32],
  ['Prato feito: deixe 1/3 do arroz, troque fritura por grelhado, salada primeiro, sem farofa',450,30]]},
 {id:'lancheTarde',nome:'Lanche da tarde',hora:'~16h',ops:[
  ['Iogurte proteico + 1 laranja',180,13],
  ['Panqueca pequena: 1/2 banana + 1 ovo + 1 col. (sopa) de aveia + café preto',180,8],
  ['200 ml de leite desnatado batido com 1 banana pequena, canela e 1 col. (sopa) de aveia',195,10],
  ['1 fatia de pão integral + 2 col. (sopa) de frango desfiado + 1 col. (sopa) de requeijão light',150,13],
  ['1 ovo cozido + 1 fruta + café com leite desnatado',200,13]]},
 {id:'jantar',nome:'Jantar',hora:'~20h',ops:[
  ['Tapioca de frango com queijo: 2 col. de goma + 3 col. de frango + 1 fatia fina de mussarela',300,25],
  ['Omelete de 2 ovos com tomate, cebola e 2 col. de frango desfiado + salada + 1 fatia de pão integral',310,25],
  ['Crepioca (1 ovo + 2 col. de goma) com 3 col. de frango e folhas',285,23],
  ['Caldo de legumes com frango desfiado: 1 concha grande + 4 col. de frango',280,25],
  ['Repetir o almoço em porção menor: proteína (palma) + salada + 2 col. de arroz, sem feijão',320,28]]}
];
const CARDIO=['Caminhada','Corrida','Dança','Muay Thai','Bike','Outro'];
let cdAtv='Caminhada',cdMin=null,dietaRef=null,dietaDia=null;
function treinoAtual(){
  const T=cfg.treinos,s=T.sel||'A';
  if(!T.atual||T.atual.treino!==s||T.atual.data!==SEL){const series={};TREINOS[s].ex.forEach(([id,,n])=>{const u=T.cargas[id]||[];series[id]=[...Array(n)].map((_,i)=>({c:u[i]?u[i].c:'',r:u[i]?u[i].r:'',f:false}));});T.atual={data:SEL,treino:s,series};}
  return T.atual;
}
let restT=null,restFim=0;
function descanso(){restFim=Date.now()+(cfg.treinos.descanso||90)*1000;$('#timer').hidden=false;clearInterval(restT);tick();restT=setInterval(tick,250);}
function tick(){const r=Math.max(0,Math.round((restFim-Date.now())/1000));$('#timerV').textContent=`${Math.floor(r/60)}:${pad(r%60)}`;if(r<=0){clearInterval(restT);$('#timer').hidden=true;toast('Descanso encerrado. Próxima série.');}}
$('#timerX').onclick=()=>{clearInterval(restT);$('#timer').hidden=true;};
function dietaDoDia(k){const r=dias[k];if(!r||!r.dieta)return{kcal:0,marcadas:0};let kcal=0,n=0;REFEICOES.forEach(m=>{if(r.dieta.ok&&r.dieta.ok[m.id]){n++;kcal+=m.ops[(r.dieta.opc&&r.dieta.opc[m.id])||0][1];}});return{kcal,marcadas:n};}
function renderSaude(v){
  const m=M(),ini=segunda(selD()),dec=decorridosAte(selD());
  const tr=contaSem('academia',ini),sem=semanaDe(selD());
  const sonoMed=media(sem.map(d=>sonoH(key(d)))),telaMed=media(sem.map(d=>{const x=dias[key(d)];return x&&typeof x.tela==='number'?x.tela:null;}));
  const dietaDias=sem.filter(d=>dietaDoDia(key(d)).marcadas>0).length;
  ap(v,h('div',{class:'vh'},h('h1',null,'Saúde'),h('p',null,'Treino, alimentação e sono no mesmo lugar. O resumo mostra a semana; as abas abaixo, o detalhe.')));
  ap(v,h('div',{class:'kp'},
    kpi('Treinos',`${tr} de ${m.metaTreinosSemana}`,{ringPct:tr/m.metaTreinosSemana*100,c:'var(--sage)',d:'nesta semana'}),
    kpi('Sono',fmtH(sonoMed),{ringPct:sonoMed?sonoMed/m.metaSonoHoras*100:0,c:'var(--indigo)',d:`meta ${fmtH(m.metaSonoHoras)}`}),
    kpi('Tela',fmtH(telaMed),{ringPct:telaMed?Math.min(100,telaMed/m.metaTelaHoras*100):0,c:telaMed>m.metaTelaHoras?'var(--bad)':'var(--clay)',d:telaMed>m.metaTelaHoras?'acima do limite':`limite ${fmtH(m.metaTelaHoras)}`,dCls:telaMed>m.metaTelaHoras?'down':''}),
    kpi('Dieta',`${dietaDias} de ${dec} dias`,{ringPct:dietaDias/dec*100,c:'var(--olive)',d:'com registro'})));
  // peso compacto
  const ps=[...cfg.saude.pesos].sort((a,b)=>a.data<b.data?-1:1),at=ps.length?ps[ps.length-1].kg:null,ant=ps.length>1?ps[ps.length-2].kg:null;
  const pi=h('input',{type:'number',step:'0.1',min:30,max:200,placeholder:'kg','aria-label':'Peso em kg',id:'pesoIn'});
  const spark=h('div',{class:'spark'});
  if(ps.length>1){const vals=ps.slice(-10).map(p=>p.kg),mn=Math.min(...vals),mx=Math.max(...vals),W=120,H=30;
    const pts=vals.map((x,i)=>`${(i/(vals.length-1)*W).toFixed(1)},${(H-3-(mx===mn?.5:(x-mn)/(mx-mn))*(H-6)).toFixed(1)}`).join(' ');
    spark.innerHTML=`<svg viewBox="0 0 ${W} ${H}" width="100%" height="30" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="var(--ink2)" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg>`;}
  ap(v,h('div',{class:'card',style:'padding:12px 16px'},h('div',{class:'peso'},h('span',{class:'muted',style:'font-weight:600'},'Peso'),
    h('span',{class:'v'},at==null?'–':at.toLocaleString('pt-BR',{maximumFractionDigits:1})+' kg'),
    ant!=null?h('span',{class:'muted'},`${at-ant>0?'+':''}${(at-ant).toLocaleString('pt-BR',{maximumFractionDigits:1})} desde ${ddmm(ps[ps.length-2].data)}`):h('span',{class:'muted'},'meta 60 kg'),
    spark,h('div',{class:'row'},pi,h('button',{type:'button',class:'btn sm',onclick:()=>{const x=parseFloat(pi.value);if(!x||x<30||x>200){toast('Informe o peso em kg.');return;}
      cfg.saude.pesos=cfg.saude.pesos.filter(p=>p.data!==SEL);cfg.saude.pesos.push({data:SEL,kg:x});salvarCfg('saude');toast('Peso registrado');}},'Registrar')))));
  ap(v,seg('saude',[['treino','Treino'],['dieta','Dieta'],['sono','Sono e tela']]));
  if(sub.saude==='dieta')return renderDieta(v);
  if(sub.saude==='sono')return renderSono(v);
  // semana + cardio
  if(cdMin==null)cdMin=m.metaCardioMin;
  const r=dia(SEL);
  const vals=[],labs=[];for(let i=5;i>=0;i--){const s=addD(ini,-7*i);vals.push(contaSem('academia',s));labs.push(i===0?'esta':ddmm(key(s)));}
  ap(v,h('div',{class:'card'},h('div',{class:'ch'},h('h2',null,'Semana de treino'),h('span',null,`meta ${m.metaTreinosSemana}`)),
    diasRow(sem,'academia','var(--sage)'),
    h('div',{class:'grid2',style:'margin-top:14px;align-items:end'},
      h('div',null,h('div',{class:'mrow',style:'margin-top:0'},h('span',null,'Cardio do dia'),h('b',null,r.cardio&&r.cardio.min?`${r.cardio.atv} · ${r.cardio.min} min`:'—')),
        h('div',{class:'row wrap'},h('select',{'aria-label':'Atividade',style:'flex:1 1 120px',onchange:e=>{cdAtv=e.target.value;}},CARDIO.map(x=>h('option',{value:x,selected:x===cdAtv},x))),
          stepper('cdMin',cdMin+' min',()=>{cdMin=Math.max(5,cdMin-5);$('#cdMin').textContent=cdMin+' min';},()=>{cdMin+=5;$('#cdMin').textContent=cdMin+' min';}),
          h('button',{type:'button',class:'btn sm',onclick:()=>{r.cardio={atv:cdAtv.toLowerCase(),min:cdMin};r.habitos.academia=true;salvarDia(SEL);toast(`Cardio registrado: ${cdAtv}, ${cdMin} min`);}},'Registrar'))),
      h('div',null,h('div',{class:'cm'},h('span',null,'Últimas 6 semanas'),h('span',null,'recorde ',h('b',null,String(Math.max(...vals))))),barras(vals,{max:7,goal:m.metaTreinosSemana,cor:'var(--sage)',labels:labs,dimBelow:m.metaTreinosSemana,height:70})))));
  // treino ABCD
  const T=cfg.treinos,sel=T.sel||'A',def=TREINOS[sel],at2=treinoAtual();
  let tot=0,f=0;Object.values(at2.series).forEach(a=>a.forEach(s=>{tot++;if(s.f)f++;}));
  const tc=h('div',{class:'card'});
  ap(tc,h('div',{class:'ch'},h('h2',null,'Treino ABCD'),h('span',null,`${f} de ${tot} séries`)),
    h('div',{class:'tcards'},Object.entries(TREINOS).map(([k,t])=>h('button',{type:'button',class:'tcard'+(k===sel?' on':''),'aria-pressed':String(k===sel),onclick:()=>{T.sel=k;salvarCfg('treinos');}},h('b',null,k),h('div',null,h('div',{class:'n'},t.nome),h('div',{class:'s'},t.ex.length+' exercícios'))))),
    h('div',{class:'meter',style:'--c:var(--sage);margin:14px 0 10px'},h('b',{style:`width:${tot?f/tot*100:0}%`})),
    h('div',{class:'row wrap',style:'justify-content:space-between'},h('span',{class:'muted'},'Aquecimento: '+def.warm),
      h('div',{class:'pills'},h('span',{class:'muted',style:'align-self:center'},'Descanso'),[[60,'1:00'],[90,'1:30'],[120,'2:00']].map(([s,l])=>h('button',{type:'button',class:'mini'+((T.descanso||90)===s?' on':''),onclick:()=>{T.descanso=s;salvarCfg('treinos');}},l)))));
  def.ex.forEach(([id,nome,n,reps,dica])=>{
    const g=h('div',{class:'sets'},h('span'),h('span',{class:'hd'},'Carga (kg)'),h('span',{class:'hd'},'Reps'),h('span',{class:'hd'},'Feito'));
    at2.series[id].forEach((s,i)=>ap(g,h('span',{class:'sn'},'S'+(i+1)),
      h('input',{type:'number',step:'0.5',inputMode:'decimal',value:s.c,placeholder:'–',id:`c_${id}_${i}`,'aria-label':`${nome}, série ${i+1}, carga`,onchange:e=>{s.c=e.target.value;salvarCfg('treinos',true);}}),
      h('input',{type:'number',inputMode:'numeric',value:s.r,placeholder:'–',id:`r_${id}_${i}`,'aria-label':`${nome}, série ${i+1}, repetições`,onchange:e=>{s.r=e.target.value;salvarCfg('treinos',true);}}),
      h('button',{type:'button',class:'done-c'+(s.f?' on':''),'aria-label':`Série ${i+1} concluída`,'aria-pressed':String(s.f),html:`<svg viewBox="0 0 24 24" fill="none" stroke-width="3.2" stroke-linecap="round">${ICONS.check}</svg>`,onclick:()=>{s.f=!s.f;if(s.f)descanso();salvarCfg('treinos');}})));
    ap(tc,h('div',{class:'ex'},h('div',{class:'h'},h('h4',null,nome),h('span',null,`${n} × ${reps}`)),h('p',null,dica),g));});
  const ult=(T.logs||[]).filter(l=>l.treino===sel).sort((a,b)=>a.data<b.data?1:-1)[0];
  ap(tc,h('div',{class:'row wrap',style:'margin-top:14px'},
    h('button',{type:'button',class:'btn',onclick:()=>{const a=treinoAtual();let ff=0;Object.entries(a.series).forEach(([id,arr])=>{if(arr.some(s=>s.c!==''||s.r!==''))T.cargas[id]=arr.map(s=>({c:s.c,r:s.r}));ff+=arr.filter(s=>s.f).length;});
      T.logs=(T.logs||[]).filter(l=>!(l.data===a.data&&l.treino===a.treino));T.logs.push({data:a.data,treino:a.treino,feitas:ff});dia(a.data).habitos.academia=true;salvarDia(a.data,true);salvarCfg('treinos');toast('Treino concluído e cargas salvas');}},'Concluir treino e salvar cargas'),
    h('button',{type:'button',class:'btn ghost',onclick:()=>{Object.values(treinoAtual().series).forEach(a=>a.forEach(s=>s.f=false));salvarCfg('treinos');}},'Limpar marcações')),
    h('div',{class:'note'},ult?`Último treino ${sel}: ${ddmm(ult.data)}, ${ult.feitas} séries.`:'As cargas salvas preenchem o próximo treino.'));
  ap(v,tc);
}
function renderDieta(v){
  const m=M();if(!dietaRef)dietaRef=key(segunda(selD()));if(!dietaDia)dietaDia=SEL;
  const sem=semanaDe(parse(dietaRef));if(!sem.some(d=>key(d)===dietaDia))dietaDia=key(sem[0]);
  const k=dietaDia,d=parse(k),r=dia(k),fut=k>TODAY;
  const nav=h('div',{class:'row',style:'justify-content:space-between;margin-bottom:10px'},
    h('button',{type:'button',class:'mini','aria-label':'Semana anterior',onclick:()=>{dietaRef=key(addD(parse(dietaRef),-7));dietaDia=dietaRef;render();}},'‹ semana'),
    h('b',{style:'font-size:.86rem'},`${ddmm(key(sem[0]))} a ${ddmm(key(sem[6]))}`),
    h('button',{type:'button',class:'mini','aria-label':'Próxima semana',onclick:()=>{dietaRef=key(addD(parse(dietaRef),7));dietaDia=dietaRef;render();}},'semana ›'));
  const dchips=h('div',{class:'days'},sem.map(x=>{const kk=key(x),dd=dietaDoDia(kk);return h('button',{type:'button',class:'day'+(kk===k?' sel':'')+(dd.marcadas?' on':''),style:'--c:var(--olive)','aria-pressed':String(kk===k),onclick:()=>{dietaDia=kk;render();}},
    kk===TODAY?'hoje':DS[x.getDay()],h('small',null,String(x.getDate())),h('i'));}));
  const {kcal,marcadas}=dietaDoDia(k),plano=REFEICOES.reduce((a,x)=>a+x.ops[(r.dieta.opc[x.id])||0][1],0);
  ap(v,h('div',{class:'card'},h('div',{class:'ch'},h('h2',null,'Plano alimentar'),h('span',null,'base + 4 trocas')),nav,dchips));
  const mc=h('div',{class:'card'});
  ap(mc,h('div',{class:'ch'},h('h2',null,`${cap1(SEM[d.getDay()])}, ${ddmm(k)}`+(d.getDay()===4?' · cardio no almoço':'')),h('span',null,fut?'planejando':`${marcadas} de 5 refeições`)));
  REFEICOES.forEach(ref=>{const o=r.dieta.opc[ref.id]||0,op=ref.ops[o],ok=!!r.dieta.ok[ref.id];
    ap(mc,h('div',{class:'meal'},
      h('div',{class:'h'},h('h4',null,ref.nome,h('span',{class:'hr'},ref.hora)),
        h('button',{type:'button',class:'eat'+(ok?' on':''),'aria-pressed':String(ok),disabled:fut,onclick:()=>{r.dieta.ok[ref.id]=!ok;salvarDia(k);}},ck(),'comi')),
      h('div',{class:'opts',role:'group','aria-label':'Opções'},ref.ops.map((_,i)=>h('button',{type:'button',class:i===o?'on':'','aria-pressed':String(i===o),onclick:()=>{r.dieta.opc[ref.id]=i;salvarDia(k);},'aria-label':i===0?'Opção base':'Substituição '+i},i===0?'Base':String(i)))),
      h('div',{class:'pl'},op[0]),h('div',{class:'mc'},h('span',null,`~${op[1]} kcal`),h('span',null,`~${op[2]} g de proteína`)),
      (r.dieta.comi[ref.id]||abertas.has('comi'+ref.id))?h('input',{type:'text',id:'comi_'+ref.id,placeholder:'O que comeu no lugar?',value:r.dieta.comi[ref.id]||'','aria-label':`${ref.nome}: o que comi`,style:'margin-top:8px;min-height:40px;font-size:16px',oninput:e=>{r.dieta.comi[ref.id]=e.target.value;salvarDia(k,true);}}):h('button',{type:'button',class:'link',style:'font-size:.76rem',onclick:()=>{abertas.add('comi'+ref.id);render();focusLater('comi_'+ref.id);}},'comi outra coisa')));});
  ap(v,mc);
  ap(v,h('div',{class:'grid2'},
    h('div',{class:'card'},h('div',{class:'ch'},h('h2',null,'Balanço do dia'),h('span',null,'estimativa')),
      h('div',{class:'score'},ring(m.metaKcal?kcal/m.metaKcal*100:0,{size:92,stroke:9,color:kcal>m.metaKcal?'var(--bad)':'var(--olive)',label:kcal.toLocaleString('pt-BR'),sub:'kcal'}),
        h('div',null,h('div',{class:'mrow',style:'margin-top:0'},h('span',null,'Plano do dia'),h('b',null,`~${plano.toLocaleString('pt-BR')} kcal`)),h('div',{class:'mrow'},h('span',null,'Meta'),h('b',null,`${m.metaKcal.toLocaleString('pt-BR')} kcal`)),h('div',{class:'muted'},'Conta só as refeições marcadas como "comi".'))),
      h('div',{class:'note'},'Regra do prato: metade salada ou legumes, proteína do tamanho da palma, 3 col. de arroz e 1 concha pequena de feijão. Massa ou farofa entram no lugar do arroz, não junto. Valores aproximados.')),
    h('div',{class:'card'},h('div',{class:'ch'},h('h2',null,'Como foi')),
      h('div',{class:'fld'},h('label',{class:'lb',for:'dCerto'},'O que deu certo'),h('textarea',{id:'dCerto',value:r.dieta.certo||'',style:'min-height:56px',oninput:e=>{r.dieta.certo=e.target.value;salvarDia(k,true);}})),
      h('div',{class:'fld'},h('label',{class:'lb',for:'dErrei'},'Onde errei ou o que atrapalhou'),h('textarea',{id:'dErrei',value:r.dieta.errei||'',style:'min-height:56px',oninput:e=>{r.dieta.errei=e.target.value;salvarDia(k,true);}})))));
}
function renderSono(v){
  const m=M(),r=dia(SEL),hs=horasSono(r.sono.dormiu,r.sono.acordou);
  const salvaSono=()=>{r.sono.dormiu=$('#dormiu').value;r.sono.acordou=$('#acordou').value;
    if(r.sono.dormiu&&r.sono.acordou){const hh=horasSono(r.sono.dormiu,r.sono.acordou);const[dh,dm]=r.sono.dormiu.split(':').map(Number),dmin=dh*60+dm;r.habitos.sono=((dmin>=20*60&&dmin<=22*60+30)||dmin<=15)&&hh>=m.metaSonoHoras-0.5;}salvarDia(SEL);};
  ap(v,h('div',{class:'grid2'},
    h('div',{class:'card'},h('div',{class:'ch'},h('h2',null,'Noite passada'),h('span',null,hs?fmtH(hs)+' de sono':'')),
      h('div',{class:'row'},h('div',{style:'flex:1'},h('label',{class:'lb',for:'dormiu'},'Dormi às'),h('input',{type:'time',id:'dormiu',value:r.sono.dormiu||'',onchange:salvaSono})),
        h('div',{style:'flex:1'},h('label',{class:'lb',for:'acordou'},'Acordei às'),h('input',{type:'time',id:'acordou',value:r.sono.acordou||'',onchange:salvaSono}))),
      h('div',{class:'mood',style:'margin-top:12px'},h('span',null,'Qualidade'),dots(5,r.sonoQual,'var(--indigo)',x=>{r.sonoQual=x;salvarDia(SEL);},'Qualidade do sono')),
      h('div',{class:'pills',style:'margin-top:10px'},[['sono','Dormi no horário'],['semTela','Tela fora à noite']].map(([id,n])=>h('button',{type:'button',class:'mini'+(r.habitos[id]?' on':''),'aria-pressed':String(!!r.habitos[id]),onclick:()=>{r.habitos[id]=!r.habitos[id];salvarDia(SEL);}},n)))),
    h('div',{class:'card'},h('div',{class:'ch'},h('h2',null,'Tempo de tela'),h('span',null,'limite '+fmtH(m.metaTelaHoras))),
      h('div',{class:'score'},ring(r.tela==null?0:Math.min(100,r.tela/m.metaTelaHoras*100),{size:88,stroke:9,color:r.tela>m.metaTelaHoras?'var(--bad)':'var(--clay)',label:r.tela==null?'–':fmtH(r.tela),sub:'hoje'}),
        h('div',null,stepper('telaV',r.tela==null?'–':fmtH(r.tela),()=>{r.tela=Math.max(0,(r.tela==null?m.metaTelaHoras:r.tela)-0.5);salvarDia(SEL);},()=>{r.tela=Math.min(18,(r.tela==null?m.metaTelaHoras-0.5:r.tela)+0.5);salvarDia(SEL);}),
          h('div',{class:'muted',style:'margin-top:8px'},r.tela!=null&&r.tela>m.metaTelaHoras?`${fmtH(r.tela-m.metaTelaHoras)} acima do limite.`:'Use o tempo de uso do celular. Passos de 30 min.'))))));
  const ds=ultimos(14),sv=ds.map(d=>sonoH(key(d))),tv=ds.map(d=>{const x=dias[key(d)];return x&&typeof x.tela==='number'?x.tela:null;});
  ap(v,h('div',{class:'grid2'},
    h('div',{class:'card'},h('div',{class:'ch'},h('h2',null,'Sono · 14 dias'),h('span',null,'média '+fmtH(media(sv)))),h('div',{class:'cm'},h('span',null,'linha = meta '+fmtH(m.metaSonoHoras)),h('span',null,'na meta: ',h('b',null,String(sv.filter(x=>x>=m.metaSonoHoras).length)))),
      barras(sv,{max:10,goal:m.metaSonoHoras,cor:'var(--indigo)',labels:ds.map(lab),dimBelow:m.metaSonoHoras})),
    h('div',{class:'card'},h('div',{class:'ch'},h('h2',null,'Tela · 14 dias'),h('span',null,'média '+fmtH(media(tv)))),h('div',{class:'cm'},h('span',null,'linha = limite '+fmtH(m.metaTelaHoras)),h('span',null,'no limite: ',h('b',null,String(tv.filter(x=>x!=null&&x<=m.metaTelaHoras).length)))),
      barras(tv,{max:Math.max(8,...tv.filter(x=>x!=null)),goal:m.metaTelaHoras,cor:'var(--clay)',labels:ds.map(lab),dimAbove:m.metaTelaHoras}))));
}

/* ═════════ CARREIRA ═════════ */
const MST=[['afazer','A fazer'],['curso','Cursando'],['concluido','Concluído']];
let modEdit=null,ssMin=null;
function mbaInfo(){const mb=cfg.carreira.mba,mods=mb.modulos,conc=mods.filter(x=>x.status==='concluido').length;
  const pct=mods.length?Math.round(conc/mods.length*100):0;let semanas=null;
  if(mb.fim){const[y,mm]=mb.fim.split('-').map(Number);const fim=new Date(y,mm,0);semanas=Math.max(0,Math.ceil((fim-parse(TODAY))/(7*86400000)));}
  return {mb,mods,conc,pct,semanas,rest:mods.length-conc};}
function renderCarreira(v){
  const m=M(),sem=semanaDe(selD()),ini=segunda(selD()),info=mbaInfo();
  const est=contaSem('estudo',ini),minSem=sem.reduce((a,d)=>a+sessoesDia(key(d)),0),leit=contaSem('leitura',ini);
  ap(v,h('div',{class:'vh'},h('h1',null,'Carreira'),h('p',null,'Estudo, MBA e leitura: tudo o que é desenvolvimento seu.')));
  ap(v,h('div',{class:'kp'},
    kpi('MBA',info.mods.length?info.pct+'%':'–',{ringPct:info.pct,c:'var(--teal)',d:info.mods.length?`${info.conc} de ${info.mods.length} módulos`:'cadastre os módulos'}),
    kpi('Dias de estudo',`${est} de ${m.metaEstudoDias}`,{ringPct:est/m.metaEstudoDias*100,c:'var(--teal)',d:'nesta semana'}),
    kpi('Tempo de estudo',fmtMin(minSem),{d:'nesta semana'}),
    kpi('Leitura',`${leit} de ${decorridosAte(selD())} dias`,{ringPct:leit/decorridosAte(selD())*100,c:'var(--amber)',d:`meta ${m.metaLeituraMin} min/dia`})));
  ap(v,seg('carr',[['mba','MBA'],['estudos','Estudos'],['leitura','Leitura']]));
  if(sub.carr==='estudos')return renderEstudos(v);
  if(sub.carr==='leitura')return renderLeitura(v);
  const {mb,mods}=info;
  const head=h('div',{class:'card'},h('div',{class:'score'},ring(info.pct,{size:96,stroke:10,color:'var(--teal)',sub:'concluído'}),
    h('div',null,h('div',{style:'font-family:var(--display);font-weight:600;font-size:1.2rem;line-height:1.15'},mb.nome),h('div',{class:'muted'},`${mb.inst} · término previsto ${mb.fim?MESC[+mb.fim.slice(5)-1]+'/'+mb.fim.slice(0,4):'—'}`),
      h('div',{class:'muted',style:'margin-top:8px;color:var(--ink2)'},(info.semanas!=null?`${info.semanas} semanas até o fim`:'Defina o término')+(info.rest&&info.semanas?` · ritmo de ${Math.ceil(info.rest/Math.max(1,info.semanas)*10)/10>=1?'':'~'}${(info.rest/Math.max(1,info.semanas)).toLocaleString('pt-BR',{maximumFractionDigits:1})} módulo por semana`:info.mods.length&&!info.rest?' · curso concluído':'')))));
  const ed=h('details',{class:'fold',style:'margin-top:12px'},h('summary',null,h('span',{class:'link'},'Editar dados do curso')),
    h('div',{class:'grid2'},
      h('div',{class:'fld'},h('label',{class:'lb',for:'mbNome'},'Curso'),h('input',{type:'text',id:'mbNome',value:mb.nome,onchange:e=>{mb.nome=e.target.value;salvarCfg('carreira');}})),
      h('div',{class:'fld'},h('label',{class:'lb',for:'mbInst'},'Instituição'),h('input',{type:'text',id:'mbInst',value:mb.inst,onchange:e=>{mb.inst=e.target.value;salvarCfg('carreira');}})),
      h('div',{class:'fld'},h('label',{class:'lb',for:'mbIni'},'Início'),h('input',{type:'month',id:'mbIni',value:mb.inicio,onchange:e=>{mb.inicio=e.target.value;salvarCfg('carreira');}})),
      h('div',{class:'fld'},h('label',{class:'lb',for:'mbFim'},'Término previsto'),h('input',{type:'month',id:'mbFim',value:mb.fim,onchange:e=>{mb.fim=e.target.value;salvarCfg('carreira');}}))));
  ap(head,ed);ap(v,head);
  const lc=h('div',{class:'card'},h('div',{class:'ch'},h('h2',null,'Módulos'),h('span',null,mods.length?`${info.conc} concluídos`:'')));
  if(!mods.length)ap(lc,h('div',{class:'empty'},'Cadastre os módulos do MBA. Dica: cole a lista inteira, um módulo por linha, e eles entram de uma vez.'));
  mods.forEach((md,i)=>ap(lc,h('div',{class:'mod st-'+(md.status||'afazer')},h('span',{class:'num'},String(i+1)),
    h('div',null,tituloEditavel(md,'m'+md.id,modEdit,x=>modEdit=x,()=>salvarCfg('carreira')),
      h('div',{class:'pills',style:'margin-top:8px'},MST.map(([id,n])=>h('button',{type:'button',class:'mini'+((md.status||'afazer')===id?' on':''),onclick:()=>{md.status=id;if(id==='concluido'){md.concluido=TODAY;toast('Módulo concluído');}salvarCfg('carreira');}},n)),notasBtn(md,'m'+md.id)),
      notasBloco(md,'m'+md.id,()=>salvarCfg('carreira'),'Anotação, insight ou dúvida deste módulo')),
    xBtn('Excluir módulo',()=>{mb.modulos=mods.filter(x=>x!==md);salvarCfg('carreira');}))));
  const ta=h('textarea',{id:'novosMods',placeholder:'Nome do módulo (ou vários, um por linha)',style:'min-height:48px'});
  ap(lc,h('div',{style:'margin-top:12px;display:flex;flex-direction:column;gap:8px;align-items:flex-start'},ta,h('button',{type:'button',class:'btn',onclick:()=>{const ls=ta.value.split('\n').map(s=>s.trim()).filter(Boolean);if(!ls.length)return;ls.forEach(t=>mods.push({id:uid(),titulo:t,status:'afazer',notas:[]}));salvarCfg('carreira');toast(ls.length>1?`${ls.length} módulos adicionados`:'Módulo adicionado');}},'Adicionar')));
  ap(v,lc);
  ap(v,h('details',{class:'card fold',open:!!mb.notas},h('summary',null,h('h2',{style:'font-size:1rem'},'Anotações gerais do MBA')),
    h('textarea',{id:'mbNotas',value:mb.notas||'',placeholder:'Ideias para aplicar no trabalho, ferramentas, prompts, referências…',style:'min-height:120px',oninput:e=>{mb.notas=e.target.value;salvarCfg('carreira',true);}})));
}
function renderEstudos(v){
  const m=M(),ss=cfg.carreira.sessoes,sem=semanaDe(selD());
  if(ssMin==null)ssMin=m.metaEstudoMin;
  const mat=h('input',{type:'text',id:'ssMat',list:'materias',placeholder:'Ex.: MBA IA – módulo 2'}),dl=h('datalist',{id:'materias'},['MBA IA – Líbano','Curso de Claude','Excel básico','Excel intermediário','Excel avançado','Power BI','Economia'].concat([...new Set(ss.map(s=>s.materia))]).filter((x,i,a)=>a.indexOf(x)===i).map(x=>h('option',{value:x})));
  const dia_=h('input',{type:'date',id:'ssDia',value:SEL,max:TODAY}),nota=h('textarea',{id:'ssNota',placeholder:'O que ficou, o que travou, o que dá para aplicar no trabalho.',style:'min-height:56px'});
  ap(v,h('div',{class:'card'},h('div',{class:'ch'},h('h2',null,'Registrar sessão'),h('span',null,'marca o hábito de estudo')),
    h('div',{class:'fld'},h('label',{class:'lb',for:'ssMat'},'O que estudou'),mat,dl),
    h('div',{class:'row wrap fld'},h('div',null,h('label',{class:'lb'},'Duração'),stepper('ssMin',ssMin+' min',()=>{ssMin=Math.max(10,ssMin-10);$('#ssMin').textContent=ssMin+' min';},()=>{ssMin+=10;$('#ssMin').textContent=ssMin+' min';})),h('div',{style:'flex:1 1 150px'},h('label',{class:'lb',for:'ssDia'},'Dia'),dia_)),
    h('div',{class:'fld'},nota),
    h('button',{type:'button',class:'btn',onclick:()=>{const t=mat.value.trim(),dd=dia_.value||SEL;if(!t){toast('Informe o que estudou.');return;}if(dd>TODAY){toast('A data não pode ser futura.');return;}
      ss.push({id:uid(),data:dd,min:ssMin,materia:t,nota:nota.value.trim()});dia(dd).habitos.estudo=true;salvarDia(dd,true);salvarCfg('carreira');toast('Sessão registrada');}},'Registrar sessão')));
  const d14=ultimos(14),mins=d14.map(d=>sessoesDia(key(d))||null);
  const por={};ss.forEach(s=>{por[s.materia]=(por[s.materia]||0)+s.min;});
  const itens=Object.entries(por).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([n,x])=>({n,v:x,fmt:fmtMin}));
  ap(v,h('div',{class:'grid2'},
    h('div',{class:'card'},h('div',{class:'ch'},h('h2',null,'Semana'),h('span',null,`meta ${m.metaEstudoDias} dias`)),diasRow(sem,'estudo','var(--teal)'),
      h('div',{class:'cm',style:'margin-top:14px'},h('span',null,'Minutos · 14 dias'),h('span',null,'linha = '+m.metaEstudoMin+' min')),barras(mins,{max:Math.max(90,...mins.map(x=>x||0)),goal:m.metaEstudoMin,cor:'var(--teal)',labels:d14.map(lab),height:80})),
    h('div',{class:'card'},h('div',{class:'ch'},h('h2',null,'Horas por matéria'),h('span',null,'acumulado')),itens.length?donut(itens,{centro:fmtMin(itens.reduce((a,x)=>a+x.v,0)),centroSub:'total'}):h('div',{class:'empty'},'Aparece depois da primeira sessão.'))));
  const lc=h('div',{class:'card'},h('div',{class:'ch'},h('h2',null,'Últimas sessões'),h('span',null,ss.length+(ss.length===1?' sessão':' sessões'))));
  if(!ss.length)ap(lc,h('div',{class:'empty'},'Nenhuma sessão registrada.'));
  [...ss].sort((a,b)=>a.data<b.data?1:-1).slice(0,10).forEach(s=>ap(lc,h('div',{class:'li',style:'align-items:flex-start'},h('div',null,h('b',null,s.materia),h('div',{class:'muted'},`${ddmm(s.data)} · ${fmtMin(s.min)}`),s.nota?h('div',{style:'font-size:.84rem;color:var(--ink2);margin-top:2px'},s.nota):null),
    xBtn('Excluir sessão',()=>{cfg.carreira.sessoes=ss.filter(x=>x!==s);salvarCfg('carreira');}))));
  ap(v,lc);
}
function renderLeitura(v){
  const m=M(),r=dia(SEL),d7=ultimos(7),d14=ultimos(14),mins=d14.map(d=>minLeitura(key(d)));
  ap(v,h('div',{class:'grid2'},
    h('div',{class:'card'},h('div',{class:'ch'},h('h2',null,`${m.metaLeituraMin} min por dia`),h('span',null,`sequência ${seq('leitura')}d`)),diasRow(d7,'leitura','var(--amber)'),
      h('div',{class:'row',style:'justify-content:space-between;margin-top:14px'},h('span',{class:'muted',style:'font-weight:600'},'Minutos no dia'),
        stepper('lMin',r.leituraMin+' min',()=>{r.leituraMin=Math.max(0,r.leituraMin-5);r.habitos.leitura=r.leituraMin>=m.metaLeituraMin;salvarDia(SEL);},()=>{r.leituraMin+=5;if(r.leituraMin>=m.metaLeituraMin)r.habitos.leitura=true;salvarDia(SEL);}))),
    h('div',{class:'card'},h('div',{class:'ch'},h('h2',null,'14 dias'),h('span',null,mins.reduce((a,b)=>a+(b||0),0)+' min')),barras(mins,{max:Math.max(45,...mins.map(x=>x||0)),goal:m.metaLeituraMin,cor:'var(--amber)',labels:d14.map(lab),dimBelow:m.metaLeituraMin}))));
  const lc=h('div',{class:'card'},h('div',{class:'ch'},h('h2',null,'Livros'),h('span',null,'progresso e anotações')));
  if(!cfg.leitura.livros.length)ap(lc,h('div',{class:'empty'},'Nenhum livro cadastrado.'));
  cfg.leitura.livros.forEach((lv,i)=>{const au=lv.formato==='audio',pct=lv.total?Math.round((lv.atual||0)/lv.total*100):null;lv.notas=Array.isArray(lv.notas)?lv.notas:[];
    ap(lc,h('div',{class:'ex',style:i===0?'border-top:none;padding-top:0':''},
      h('div',{class:'h'},h('div',null,h('h4',null,lv.titulo),h('p',null,(lv.autor?lv.autor+' · ':'')+(au?'audiolivro':'livro'))),h('span',null,pct==null?'falta o total':pct+'%')),
      h('div',{class:'meter',style:'--c:var(--amber);margin:10px 0'},h('b',{style:`width:${pct||0}%`})),
      h('div',{class:'row wrap'},h('input',{type:'number',min:0,style:'width:96px;flex:0 0 96px',value:lv.atual||'',placeholder:au?'min':'pág.','aria-label':au?'Minutos ouvidos':'Página atual',id:'pg_'+i,onchange:e=>{lv.atual=Math.max(0,parseInt(e.target.value)||0);if(lv.total)lv.atual=Math.min(lv.atual,lv.total);salvarCfg('leitura');}}),
        h('span',{class:'muted'},'de'),h('input',{type:'number',min:1,style:'width:96px;flex:0 0 96px',value:lv.total||'',placeholder:'total','aria-label':'Total',id:'tot_'+i,onchange:e=>{lv.total=parseInt(e.target.value)||null;salvarCfg('leitura');}}),
        h('span',{class:'muted',style:'flex:1'},lv.total?`faltam ${Math.max(0,lv.total-(lv.atual||0))} ${au?'min':'páginas'}`:''),notasBtn(lv,'l'+i),
        h('button',{type:'button',class:'mini',title:'Trocar entre livro e áudio',onclick:()=>{lv.formato=au?'livro':'audio';salvarCfg('leitura');}},'⇄'),xBtn('Remover livro',()=>{cfg.leitura.livros.splice(i,1);salvarCfg('leitura');})),
      notasBloco(lv,'l'+i,()=>salvarCfg('leitura'),'Trecho, ideia ou aprendizado')));});
  const t=h('input',{type:'text',placeholder:'Título','aria-label':'Título',style:'flex:2 1 160px'}),a=h('input',{type:'text',placeholder:'Autora/autor','aria-label':'Autor',style:'flex:1 1 120px'}),
    f=h('select',{'aria-label':'Formato',style:'flex:1 1 120px'},h('option',{value:'livro'},'Livro'),h('option',{value:'audio'},'Áudio')),tt=h('input',{type:'number',placeholder:'Total','aria-label':'Total de páginas ou minutos',style:'flex:0 1 90px'});
  ap(lc,h('details',{class:'fold',style:'margin-top:12px'},h('summary',null,h('span',{class:'link'},'Adicionar livro')),h('div',{class:'row wrap'},t,a,f,tt,
    h('button',{type:'button',class:'btn',onclick:()=>{if(!t.value.trim()){toast('Informe o título.');return;}cfg.leitura.livros.push({id:'l'+uid(),titulo:t.value.trim(),autor:a.value.trim(),formato:f.value,total:parseInt(tt.value)||null,atual:0,notas:[]});salvarCfg('leitura');}},'Adicionar'))));
  ap(v,lc);
}

/* ═════════ FINANÇAS ═════════ */
const CATS=['Moradia','Alimentação','Lanches e delivery','Transporte','Lazer','Assinaturas e cursos','Saúde','Outros'];
let mesSel=null;
function renderFinancas(v){
  const f=cfg.financas;if(!mesSel)mesSel=TODAY.slice(0,7);
  const mm=meses[mesSel]||{},c=mm.categorias||{},tot=Object.values(c).reduce((a,b)=>a+(b||0),0);
  const pk=(()=>{const[y,x]=mesSel.split('-').map(Number);const d=new Date(y,x-2,1);return `${d.getFullYear()}-${pad(d.getMonth()+1)}`;})(),ant=meses[pk],tAnt=ant&&ant.categorias?Object.values(ant.categorias).reduce((a,b)=>a+(b||0),0):null;
  const pct=f.atual!=null?Math.round(f.atual/f.meta*100):0;
  ap(v,h('div',{class:'vh'},h('h1',null,'Finanças'),h('p',null,'A reserva você atualiza aqui. Os gastos do mês entram por categoria; você também pode me mandar o extrato no chat.')));
  ap(v,h('div',{class:'kp'},kpi('Reserva',brl(f.atual),{ringPct:pct,c:'var(--clay)',d:`${pct}% da meta`}),kpi('Meta',brl(f.meta),{d:f.atual>=f.meta?'alcançada':`faltam ${brl(f.meta-(f.atual||0))}`,dCls:f.atual>=f.meta?'up':''}),
    kpi('Gastos do mês',brl(tot),{d:tAnt?`${tot>tAnt?'↑':'↓'} ${Math.abs(Math.round((tot-tAnt)/tAnt*100))}% vs mês anterior`:'—',dCls:tAnt?(tot>tAnt?'down':'up'):''}),kpi('Saldo do mês',mm.receita!=null?brl(mm.receita-tot):'–',{d:mm.receita!=null?'receita − gastos':'informe a receita'})));
  const pend=(f.planejados||[]).filter(p=>!p.feito),proj=(f.atual||0)+pend.reduce((a,p)=>a+p.valor,0);
  const rv=h('input',{type:'number',step:'50',placeholder:'R$ (use − para retirada)','aria-label':'Valor'}),plm=h('input',{type:'month','aria-label':'Mês'}),plv=h('input',{type:'number',step:'50',placeholder:'R$','aria-label':'Valor planejado'});
  const rc=h('div',{class:'card'},h('div',{class:'ch'},h('h2',null,'Reserva financeira'),h('span',null,'meta '+brl(f.meta))),
    f.atual>=f.meta?h('div',{class:'banner',style:'background:color-mix(in srgb,var(--good) 14%,transparent)'},h('span',null,'Meta da reserva alcançada. Defina a próxima meta em Metas e ajustes.')):null,
    h('div',{class:'meter',style:'--c:var(--clay);height:12px'},h('b',{style:`width:${Math.min(100,pct)}%`})),
    pend.length?h('div',{class:'mrow'},h('span',null,'Com os aportes planejados'),h('b',null,`${brl(proj)} (${Math.round(proj/f.meta*100)}%)`)):null,
    h('div',{class:'row wrap',style:'margin-top:12px'},rv,h('button',{type:'button',class:'btn',onclick:()=>{const x=parseFloat(rv.value);if(!x){toast('Informe o valor.');return;}f.atual=(f.atual||0)+x;f.movimentos.push({data:TODAY,valor:x,nota:x>0?'aporte':'retirada'});salvarCfg('financas');toast(x>0?'Aporte registrado':'Retirada registrada');}},'Registrar')));
  (f.planejados||[]).forEach(p=>{const nm=MESC[+p.mes.slice(5)-1]+'/'+p.mes.slice(2,4);ap(rc,h('div',{class:'li'},h('span',null,'Planejado · '+nm),h('span',{class:'r'},brl(p.valor)),
    h('button',{type:'button',class:'mini'+(p.feito?' on':''),onclick:()=>{p.feito=!p.feito;f.atual=(f.atual||0)+(p.feito?p.valor:-p.valor);f.movimentos.push({data:TODAY,valor:p.feito?p.valor:-p.valor,nota:'planejado '+nm});salvarCfg('financas');}},p.feito?'feito':'marcar feito'),xBtn('Remover',()=>{f.planejados=f.planejados.filter(x=>x!==p);salvarCfg('financas');})));});
  (f.movimentos||[]).slice(-3).reverse().forEach(x=>ap(rc,h('div',{class:'li'},h('span',{class:'muted'},`${ddmm(x.data)} · ${x.nota||'movimentação'}`),h('span',{class:'r'},(x.valor>0?'+':'')+brl(x.valor)))));
  ap(rc,h('details',{class:'fold',style:'margin-top:10px'},h('summary',null,h('span',{class:'link'},'Planejar um aporte')),h('div',{class:'row wrap'},plm,plv,h('button',{type:'button',class:'btn ghost',onclick:()=>{const x=parseFloat(plv.value);if(!plm.value||!x){toast('Informe o mês e o valor.');return;}f.planejados.push({mes:plm.value,valor:x,feito:false});f.planejados.sort((a,b)=>a.mes.localeCompare(b.mes));salvarCfg('financas');}},'Planejar'))));
  ap(v,rc);
  const gc=h('div',{class:'card'},h('div',{class:'ch'},h('h2',null,'Gastos por categoria'),h('input',{type:'month',value:mesSel,'aria-label':'Mês',style:'width:auto;min-height:36px;padding:4px 8px;font-size:14px',onchange:e=>{mesSel=e.target.value||TODAY.slice(0,7);render();}})));
  if(!tot)ap(gc,h('div',{class:'empty'},`Sem gastos lançados neste mês. Tetos: lanches e delivery até ${brl(f.tetos['Lanches e delivery'])}; lazer até ${brl(f.tetos['Lazer'])}.`));
  else{const mx=Math.max(...Object.values(c).map(x=>x||0),...Object.values(f.tetos||{}),1);
    [...CATS,...Object.keys(c).filter(x=>!CATS.includes(x))].filter(n=>c[n]).sort((a,b)=>c[b]-c[a]).forEach(n=>{const x=c[n],teto=f.tetos[n],over=teto!=null&&x>teto;
      const tk=h('div',{class:'tk'},h('b',{style:`width:${x/mx*100}%;${over?'background:var(--bad)':''}`}),teto!=null?h('span',{class:'lim',style:`left:${teto/mx*100}%`,title:'teto '+brl(teto)}):null);
      ap(gc,h('div',{class:'cat'},h('span',null,n),tk,h('span',{class:'vl'+(over?' over':'')},brl2(x)+(teto!=null?' / '+brl(teto):''))));});
    ap(gc,h('div',{class:'note'},'Traço = teto da categoria. Vermelho = passou do teto.'));}
  const form=h('div',{class:'grid2'},[['receita','Receita do mês',mm.receita],...CATS.map(n=>[n,n,c[n]])].map(([id,n,x])=>h('div',null,h('label',{class:'lb',for:'g_'+id.replace(/\W/g,'')},n),h('input',{type:'number',step:'0.01',id:'g_'+id.replace(/\W/g,''),'data-cat':id,value:x!=null?x:'',placeholder:'R$'}))));
  ap(gc,h('details',{class:'fold',style:'margin-top:10px'},h('summary',null,h('span',{class:'link'},'Lançar ou corrigir valores do mês')),form,
    h('button',{type:'button',class:'btn',style:'margin-top:12px',onclick:()=>{const mm2=meses[mesSel]=meses[mesSel]||{};mm2.categorias=mm2.categorias||{};
      form.querySelectorAll('input').forEach(i=>{const x=i.value===''?null:parseFloat(i.value);if(i.dataset.cat==='receita')mm2.receita=x;else if(x==null)delete mm2.categorias[i.dataset.cat];else mm2.categorias[i.dataset.cat]=x;});salvarMes(mesSel);toast('Gastos do mês salvos');}},'Salvar gastos do mês')));
  ap(v,gc);
}

/* ═════════ PROGRESSO ═════════ */
let pgOff=0;
function dadosSemana(ini){
  const sem=[...Array(7)].map((_,i)=>addD(ini,i)),ks=sem.map(key),fim=ks[6];
  const tarefas=ks.flatMap(k=>dias[k]?dias[k].tarefas.extras:[]);
  const demConc=cfg.trabalho.demandas.filter(d=>d.concluida&&d.concluida>=ks[0]&&d.concluida<=fim);
  const sess=cfg.carreira.sessoes.filter(s=>s.data>=ks[0]&&s.data<=fim);
  return {sem,ks,score:scoreSemana(ini),
    treinos:contaSem('academia',ini),dev:contaSem('devocional',ini),
    sono:media(ks.map(sonoH)),tela:media(ks.map(k=>dias[k]&&typeof dias[k].tela==='number'?dias[k].tela:null)),
    leitMin:ks.reduce((a,k)=>a+(minLeitura(k)||0),0),estMin:sess.reduce((a,s)=>a+s.min,0),sess,
    tarFeitas:tarefas.filter(t=>t.feito).length,tarTot:tarefas.length,demConc,
    agua:media(ks.map(k=>dias[k]&&dias[k].agua?dias[k].agua:null)),
    dieta:ks.filter(k=>dietaDoDia(k).marcadas>0).length,
    hum:media(ks.map(k=>dias[k]&&dias[k].humor?dias[k].humor:null)),en:media(ks.map(k=>dias[k]&&dias[k].energia?dias[k].energia:null)),
    mods:cfg.carreira.mba.modulos.filter(x=>x.concluido&&x.concluido>=ks[0]&&x.concluido<=fim).length,
    ideias:cfg.trabalho.ideias.filter(x=>x.criada>=ks[0]&&x.criada<=fim).length};
}
function insights(D){
  const m=M(),out=[];
  const hs=HABITOS.map(x=>({x,c:contaSem(x.id,D.sem[0]),m:metaHab(x.id)})).map(o=>({...o,p:o.c/o.m}));
  const best=[...hs].sort((a,b)=>b.p-a.p)[0],worst=[...hs].sort((a,b)=>a.p-b.p)[0];
  if(best&&best.c)out.push(['var(--good)',`Ponto forte: ${best.x.nome.toLowerCase()} em ${best.c} de ${best.m} dias.`]);
  if(worst&&worst.p<1)out.push(['var(--warn)',`Mais atrás: ${worst.x.nome.toLowerCase()}, ${worst.c} de ${worst.m}. Que versão menor dele cabe na rotina?`]);
  if(D.tela!=null)out.push([D.tela>m.metaTelaHoras?'var(--bad)':'var(--good)',D.tela>m.metaTelaHoras?`Tela em média ${fmtH(D.tela)} por dia, ${fmtH(D.tela-m.metaTelaHoras)} acima do limite.`:`Tela dentro do limite: média de ${fmtH(D.tela)}.`]);
  if(D.sono!=null)out.push([D.sono>=m.metaSonoHoras-0.25?'var(--good)':'var(--warn)',`Sono médio de ${fmtH(D.sono)} por noite.`]);
  if(D.demConc.length)out.push(['var(--teal)',`${D.demConc.length} demanda${D.demConc.length>1?'s':''} de trabalho concluída${D.demConc.length>1?'s':''}.`]);
  return out;
}
function resumoTexto(D,wk){
  const m=M(),w=semanas[wk]||{};
  const linhas=[`Semana de ${ddmm(D.ks[0])} a ${ddmm(D.ks[6])}. Pontuação de hábitos: ${D.score}%.`,
    ...HABITOS.map(x=>`- ${x.nome}: ${contaSem(x.id,D.sem[0])} de ${metaHab(x.id)} dias`),
    `- Sono médio: ${fmtH(D.sono)} (meta ${fmtH(m.metaSonoHoras)}); tela média: ${fmtH(D.tela)} (limite ${fmtH(m.metaTelaHoras)})`,
    `- Treinos: ${D.treinos} (meta ${m.metaTreinosSemana}); dieta registrada em ${D.dieta} dias`,
    `- Estudo: ${fmtMin(D.estMin)} em ${D.sess.length} sessões; MBA: ${D.mods} módulos concluídos na semana; leitura: ${D.leitMin} min`,
    `- Tarefas: ${D.tarFeitas} de ${D.tarTot} feitas; demandas de trabalho concluídas: ${D.demConc.length}; ideias novas: ${D.ideias}`,
    D.hum?`- Humor médio ${D.hum.toFixed(1).replace('.',',')} de 5; energia média ${D.en?D.en.toFixed(1).replace('.',','):'–'} de 5`:'',
    w.foco?`Foco da semana: ${w.foco}`:'',w.funcionou?`O que funcionou: ${w.funcionou}`:'',w.diferente?`O que quero fazer diferente: ${w.diferente}`:'',w.vitoria?`Vitória da semana: ${w.vitoria}`:''];
  return linhas.filter(Boolean).join('\n');
}
function renderProgresso(v){
  const m=M(),ini=addD(segunda(selD()),7*pgOff),D=dadosSemana(ini),wk=isoWeek(ini),Dp=dadosSemana(addD(ini,-7)),w=semanas[wk]=semanas[wk]||{};
  const ehSexta=new Date().getDay()===5&&pgOff===0;
  ap(v,h('div',{class:'vh'},h('h1',null,'Progresso'),h('p',null,'O retrato da semana. Na sexta, responda a revisão, toque em "Copiar resumo" e cole no chat com a Claude para receber a avaliação.')));
  ap(v,h('div',{class:'row',style:'justify-content:space-between'},h('button',{type:'button',class:'mini',onclick:()=>{pgOff--;render();}},'‹ anterior'),h('b',null,`${ddmm(D.ks[0])} a ${ddmm(D.ks[6])}`),h('button',{type:'button',class:'mini',disabled:pgOff>=0,onclick:()=>{pgOff++;render();}},'próxima ›')));
  const dlt=D.score-Dp.score;
  ap(v,h('div',{class:'hero',style:'grid-template-columns:auto minmax(0,1fr)'},ring(D.score,{size:110,stroke:11,color:'var(--heroInk)',track:'rgba(255,255,255,.14)',sub:decorridosAte(ini)<7?'no ritmo':'da meta'}),
    h('div',null,h('div',{class:'hi',style:'font-size:1.4rem'},D.score>=80?'Semana forte.':D.score>=50?'Semana em construção.':'Ainda dá para virar a semana.'),
      h('div',{class:'sub'},(decorridosAte(ini)<7?`Dia ${decorridosAte(ini)} de 7: compara o que você fez com o esperado até hoje. `:'')+`${dlt>=0?'+':''}${dlt} pontos em relação à semana anterior.`),
      h('div',{class:'dots6'},HABITOS.map(x=>h('i',{title:x.nome,style:`background:${contaSem(x.id,ini)>=metaHab(x.id)?x.c:'rgba(255,255,255,.18)'}`}))))));
  ap(v,h('div',{class:'kp'},
    kpi('Treinos',`${D.treinos}/${m.metaTreinosSemana}`,{ringPct:D.treinos/m.metaTreinosSemana*100,c:'var(--sage)'}),
    kpi('Sono médio',fmtH(D.sono),{ringPct:D.sono?D.sono/m.metaSonoHoras*100:0,c:'var(--indigo)'}),
    kpi('Tela média',fmtH(D.tela),{ringPct:D.tela?Math.min(100,D.tela/m.metaTelaHoras*100):0,c:D.tela>m.metaTelaHoras?'var(--bad)':'var(--clay)',d:D.tela>m.metaTelaHoras?'acima do limite':'',dCls:'down'}),
    kpi('Devocional',`${D.dev}/${m.metaDevocionalSemana}`,{ringPct:D.dev/m.metaDevocionalSemana*100,c:'var(--plum)'}),
    kpi('Estudo',fmtMin(D.estMin),{d:`${D.sess.length} ${D.sess.length===1?'sessão':'sessões'}`}),
    kpi('Leitura',D.leitMin+' min',{d:`meta ${m.metaLeituraMin*7} min`}),
    kpi('Tarefas',D.tarTot?`${Math.round(D.tarFeitas/D.tarTot*100)}%`:'–',{ringPct:D.tarTot?D.tarFeitas/D.tarTot*100:0,c:'var(--ink)',d:`${D.tarFeitas} de ${D.tarTot}`}),
    kpi('Trabalho',String(D.demConc.length),{d:'demandas concluídas'})));
  // grade de hábitos
  const g=h('div',{class:'pgrid'},h('span'),D.sem.map(d=>h('span',{class:'hd'},DS[d.getDay()])),h('span',{class:'hd'},'meta'));
  HABITOS.forEach(x=>{const c=contaSem(x.id,ini);ap(g,h('span',null,x.nome),D.sem.map(d=>h('span',{class:'c'+(hab(key(d),x.id)?' on':'')+(isFut(d)?' fut':''),style:`--c:${x.c}`,title:`${x.nome} · ${ddmm(key(d))}`})),h('span',{class:'m',style:c>=metaHab(x.id)?'color:var(--good)':''},`${c}/${metaHab(x.id)}`));});
  ap(v,h('div',{class:'card'},h('div',{class:'ch'},h('h2',null,'Rituais da semana'),h('span',null,'casa cheia = feito')),h('div',{style:'overflow-x:auto'},g)));
  // tendência + leitura da semana
  const tv=[],tl=[];for(let i=5;i>=0;i--){const s=addD(ini,-7*i);tv.push(scoreSemana(s));tl.push(i===0?'esta':ddmm(key(s)));}
  ap(v,h('div',{class:'grid2'},
    h('div',{class:'card'},h('div',{class:'ch'},h('h2',null,'Tendência'),h('span',null,'pontuação · 6 semanas')),barras(tv,{max:100,goal:80,cor:'var(--good)',labels:tl,height:110}),h('div',{class:'note'},'Linha tracejada = 80%, uma semana sólida sem exigir perfeição.')),
    h('div',{class:'card'},h('div',{class:'ch'},h('h2',null,'Leitura rápida'),h('span',null,'automática')),insights(D).map(([c,t])=>h('div',{class:'insight'},h('i',{style:`background:${c}`}),h('span',null,t))))));
  // roscas
  const porMat={};D.sess.forEach(s=>{porMat[s.materia]=(porMat[s.materia]||0)+s.min;});
  const porOrig={};D.demConc.forEach(d=>{porOrig[d.origem||'Própria']=(porOrig[d.origem||'Própria']||0)+1;});
  const tarItens=[{n:'Feitas',v:D.tarFeitas,c:'var(--good)'},{n:'Pendentes',v:D.tarTot-D.tarFeitas,c:'var(--surface3)'}];
  ap(v,h('div',{class:'grid2'},
    h('div',{class:'card'},h('div',{class:'ch'},h('h2',null,'Tarefas do dia a dia')),D.tarTot?donut(tarItens,{centro:Math.round(D.tarFeitas/D.tarTot*100)+'%',centroSub:'feitas'}):h('div',{class:'empty'},'Nenhuma tarefa registrada nesta semana.')),
    h('div',{class:'card'},h('div',{class:'ch'},h('h2',null,'Onde foi o tempo de estudo')),Object.keys(porMat).length?donut(Object.entries(porMat).map(([n,x])=>({n,v:x,fmt:fmtMin})),{centro:fmtMin(D.estMin)}):h('div',{class:'empty'},'Sem sessões de estudo nesta semana.')),
    Object.keys(porOrig).length?h('div',{class:'card'},h('div',{class:'ch'},h('h2',null,'Demandas concluídas por origem')),donut(Object.entries(porOrig).map(([n,x])=>({n,v:x})),{centroSub:'concluídas'})):null));
  // revisão
  const rv=h('div',{class:'card',style:ehSexta?'border-color:var(--ink)':''},h('div',{class:'ch'},h('h2',null,'Revisão da semana'),h('span',null,ehSexta?'hoje é dia de revisão':'ideal na sexta-feira')));
  [['funcionou','O que funcionou bem?'],['diferente','O que quero fazer diferente?'],['vitoria','Qual vitória quero reconhecer?']].forEach(([c,l])=>ap(rv,h('div',{class:'fld'},h('label',{class:'lb',for:'wk_'+c},l),h('textarea',{id:'wk_'+c,value:w[c]||'',style:'min-height:60px',oninput:e=>{w[c]=e.target.value;salvarSemana(wk,true);}}))));
  const out=h('div',{class:'aval',id:'avalBox',hidden:!w.aval},w.aval||'');
  const btnCopy=h('button',{type:'button',class:'btn ghost',onclick:async()=>{const t=resumoTexto(D,wk);try{await navigator.clipboard.writeText(t);toast('Resumo copiado. Cole no chat com a Claude.');}catch(e){out.hidden=false;out.textContent=t;toast('Selecione o texto e copie.');}}},'Copiar resumo');
  ap(rv,h('div',{class:'row wrap'},btnCopy),w.avalData?h('div',{class:'note'},'Avaliação de '+ddmm(w.avalData)):null,out);
  ap(v,rv);
}
/* ═════════ metas e ajustes ═════════ */
const CFG=[['Hoje',[['metaAguaMl','Meta de água (ml/dia)',250],['intervaloLembrete','Lembrete de água a cada (min)',15],['metaDevocionalSemana','Devocional (dias por semana)',1]]],
  ['Saúde',[['metaTreinosSemana','Treinos por semana',1],['metaCardioMin','Minutos de cardio por sessão',5],['metaKcal','Meta de calorias por dia',50],['metaSonoHoras','Horas de sono por noite',0.5],['metaTelaHoras','Limite de tela (h/dia)',0.5]]],
  ['Carreira',[['metaEstudoMin','Minutos de estudo por sessão',10],['metaEstudoDias','Dias de estudo por semana',1],['metaLeituraMin','Minutos de leitura por dia',5]]],
  ['Finanças',[['__meta','Meta da reserva (R$)',500],['__lanche','Teto de lanches e delivery (R$/mês)',10],['__lazer','Teto de lazer (R$/mês)',50]]]];
function renderCfg(){
  const box=$('#cfgBox');box.innerHTML='';const f=cfg.financas;
  CFG.forEach(([t,itens])=>{ap(box,h('div',{class:'grp'},t));itens.forEach(([k,n,step])=>{const id='cfg_'+k.replace(/_/g,'');
    const val=k==='__meta'?f.meta:k==='__lanche'?f.tetos['Lanches e delivery']:k==='__lazer'?f.tetos['Lazer']:M()[k];
    ap(box,h('div',{class:'cfgrow'},h('label',{for:id},n),h('input',{type:'number',id,step,min:0,value:val,onchange:e=>{const x=parseFloat(e.target.value);if(isNaN(x)||x<0)return;
      if(k==='__meta'){f.meta=x;salvarCfg('financas',true);}else if(k==='__lanche'){f.tetos['Lanches e delivery']=x;salvarCfg('financas',true);}else if(k==='__lazer'){f.tetos['Lazer']=x;salvarCfg('financas',true);}
      else{M()[k]=x;salvarCfg('metas',true);if(k==='intervaloLembrete')lembrete();}toast('Meta atualizada');}})));});});
  ap(box,h('div',{class:'cfgrow'},h('label',{for:'cfgLemb'},'Lembrete de água com o painel aberto'),h('input',{type:'checkbox',id:'cfgLemb',checked:!!M().lembreteAgua,style:'width:24px;height:24px;min-height:0;justify-self:end',onchange:e=>{M().lembreteAgua=e.target.checked;salvarCfg('metas',true);lembrete();}})));
  const ti=h('input',{type:'password',id:'ghTok',placeholder:Sync.tok?'chave salva neste aparelho':'cole aqui a chave do GitHub',autocomplete:'off','aria-label':'Chave do GitHub'});
  ap(box,h('div',{class:'grp'},'Sincronização'),h('div',{class:'mrow'},h('span',null,'Estado'),h('b',{id:'syncSt'},syncStatus||'—')),
    h('div',{class:'row wrap',style:'margin-top:6px'},ti,h('button',{type:'button',class:'btn sm',onclick:()=>{const v=ti.value.trim();if(!v){toast('Cole a chave primeiro.');return;}Sync.tok=v;lsSet('gh_token',v);ti.value='';Sync.pullAll();renderCfg();toast('Chave salva neste aparelho');}},'Conectar')),
    h('div',{class:'row wrap',style:'margin-top:8px'},h('button',{type:'button',class:'mini',onclick:()=>{Sync.pullAll();}},'Sincronizar agora'),Sync.tok?h('button',{type:'button',class:'mini',onclick:()=>{Sync.tok=null;lsSet('gh_token',null);setStatus('sem sincronização');renderCfg();}},'Desconectar este aparelho'):null),
    h('div',{class:'note'},'A chave fica só neste aparelho. Ela dá acesso apenas ao repositório privado painel-da-vida-dados.'));
  const tb=$('#temaBox');tb.innerHTML='';const cur=lsGet('tema')||'auto';
  [['auto','Automático'],['light','Claro'],['dark','Escuro']].forEach(([id,n])=>ap(tb,h('button',{type:'button',class:'mini'+(cur===id?' on':''),onclick:()=>{lsSet('tema',id);tema(id);renderCfg();}},n)));
}
function tema(t){if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t);else document.documentElement.removeAttribute('data-theme');}
tema(lsGet('tema')||'auto');
$('#cfgBtn').onclick=()=>{renderCfg();$('#sheet').hidden=false;focusLater('cfgFechar');};
$('#cfgFechar').onclick=()=>{$('#sheet').hidden=true;render();};
$('#sheet').onclick=e=>{if(e.target.id==='sheet'){$('#sheet').hidden=true;render();}};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#sheet').hidden){$('#sheet').hidden=true;render();}});
let lembT=null;
function lembrete(){clearInterval(lembT);if(!M().lembreteAgua)return;lembT=setInterval(()=>{const r=dias[TODAY];if(!r||r.agua<M().metaAguaMl)toast('Hora de um copo de água.');},Math.max(5,M().intervaloLembrete)*60000);}

/* ═════════ render ═════════ */
function render(){
  renderTopo();
  const v=$('#v-'+aba);const y=window.scrollY;v.innerHTML='';
  try{({hoje:renderHoje,trabalho:renderTrabalho,saude:renderSaude,carreira:renderCarreira,financas:renderFinancas,progresso:renderProgresso})[aba](v);}
  catch(e){console.error(e);ap(v,h('div',{class:'card'},'Algo deu errado ao montar esta seção. Recarregue a página.'));}
  window.scrollTo(0,y);
}

/* ═════════ carga ═════════ */
(function(){try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i),x=lsGet(k);if(!k||!x)continue;
  if(k.startsWith('dia_'))dias[k.slice(4)]=norm(x);else if(k.startsWith('cfg_')){const n=k.slice(4);if(DEF[n])cfg[n]=mergeCfg(n,x);}
  else if(k.startsWith('sem_'))semanas[k.slice(4)]=x;else if(k.startsWith('mes_'))meses[k.slice(4)]=x;else if(k.startsWith('pla_'))plano[k.slice(4)]=x;}}catch(e){}
  const hs=(location.hash||'').slice(1);abre(hs||lsGet('aba')||'hoje');lembrete();})();
Sync.pullAll();
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&key(new Date())!==TODAY){location.reload();return;}if(document.visibilityState==='visible'&&Date.now()-Sync.ultimoPull>30000)Sync.pullAll();});
window.addEventListener('online',()=>Sync.flush());
if('serviceWorker' in navigator){
  // quando chega uma versão nova do app, recarrega sozinho (menos se ela estiver digitando)
  let tinha=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!tinha){tinha=true;return;}
    const vai=()=>{if(/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement||{}).tagName||''))setTimeout(vai,3000);else location.reload();};setTimeout(vai,1200);});
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')r.update().catch(()=>{});})).catch(()=>{});
}
window.addEventListener('hashchange',()=>abre(location.hash.slice(1)));
}
