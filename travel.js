const el=id=>document.getElementById(id),read=(k,d)=>JSON.parse(localStorage.getItem('td-'+k)??'null')??d,save=(k,v)=>localStorage.setItem('td-'+k,JSON.stringify(v))
function make(tag,parent,text){const a=document.createElement(tag);a.textContent=text??'';parent.append(a);return a}
for(let i=0;i<15;i++){const f=make('i',el('flags'));f.style.cssText='background:'+['#305bab','#fff','#bd3737','#228659','#e7af38'][i%5]+';margin-top:'+Math.sin(i*Math.PI/14)*32+'px;animation-delay:-'+i*.2+'s'}
let mode=read('theme','Auto'),lastDay
function dayAt(now){return now<start?-1:Math.min(6,Math.floor((now-start+21600000)/86400000))}
function update(){
const now=Date.now(),hour=new Date(now+19800000).getUTCHours(),d=dayAt(now)
document.body.classList.toggle('night',mode==='Night'||mode==='Auto'&&(hour>=18||hour<6))
el('theme').textContent='Theme · '+mode
if(lastDay===d)return
lastDay=d
const phase=el('phase')
if(d<0){phase.textContent='18–23 Jan · Six days';return}
popup.close()
const msg=d===6?'Trip complete':'Day '+(d+1)+' · '+days[d][0]
clock.textContent=msg;clock.setAttribute('aria-label',msg);phase.textContent=msg
phase.href=d===6?'#plan':'#day'+d
panels.forEach((p,i)=>{p.classList.toggle('today',i===d);p.open=i===d})
}
el('theme').onclick=()=>{mode=({Auto:'Day',Day:'Night',Night:'Auto'})[mode];save('theme',mode);update()}
const notes=[
['06:00–18:00','Photograph the river at Tezpur during a scheduled stop. If delayed, skip Tipi and go straight to Dirang.'],
['08:00–17:00','Try morning light in Sangti Valley. If roads are icy, stay around the dzong and monastery.'],
['07:00–16:00','Use a designated viewpoint near Nuranang Falls. If the pass closes, use the tunnel only when cleared. If both close, stay in Dirang.'],
['After acclimatisation · return before dark','Choose a town day if you need more rest or the border road is closed. Try the monastery in late light. Follow photography restrictions at military sites.'],
['07:00–17:00','Look for soft light in Shergaon’s orchards. Skip detours if visibility drops and stop in a safe town if the road closes.'],
['08:00–16:00','Try an early village walk. Allow extra time for fog and city traffic.']]
panels.forEach((p,i)=>{p.id='day'+i;let n=make('div',p.querySelector('.legs'));n.className='note';make('b',n,'Suggested timing · '+notes[i][0]+' IST');make('div',n,notes[i][1])})
update();setInterval(update,1000)
const towns=[['Guwahati',26.14,91.74,55],['Dirang',27.36,92.24,1500],['Tawang',27.59,91.86,3050],['Bum La',27.72,91.9,4630],['Shergaon',27.12,92.27,1950]]
let town=1,seq=0
function hm(v){return v.slice(11,16)}
function shift(t,m){return new Date(Date.parse(t+'Z')+m*60000).toISOString().slice(11,16)}
async function weather(){
 const id=++seq,[name,lat,lon,h]=towns[town],key='wx'+town,out=el('forecast')
 Array.from(el('towns').children).forEach((a,i)=>a.setAttribute('aria-pressed',i===town))
 out.textContent='Checking '+name+'…'
 let data,offline=false
 try{
 const res=await fetch('https://api.open-meteo.com/v1/forecast?latitude='+lat+'&longitude='+lon+'&elevation='+h+'&current=temperature_2m&daily=temperature_2m_max,temperature_2m_min,snowfall_sum,sunrise,sunset&timezone=Asia%2FKolkata&forecast_days=3',{signal:AbortSignal.timeout(9000)})
 data=await res.json();if(!data.daily?.time||!data.current)throw Error()
 save(key,data)
 }catch{data=read(key,null);offline=true}
 if(id!==seq)return
 out.replaceChildren()
 const a=make('article',out);a.style.gridColumn='1 / -1'
 make('b',a,name+' · approx. '+h.toLocaleString('en-IN')+' m')
 if(!data){make('div',a,'Weather unavailable. Try Refresh when connected.');return}
 make('div',a,(offline?'Saved weather · ':'Model estimate · ')+data.current.time.replace('T',' ')+' IST · '+data.current.temperature_2m+' °C')
 const w=data.daily
 w.time.forEach((t,i)=>{const x=make('article',out)
 make('b',x,new Date(t).toLocaleDateString('en-IN',{timeZone:'Asia/Kolkata',weekday:'short',day:'numeric',month:'short'}))
 make('strong',x,w.temperature_2m_min[i]+'° / '+w.temperature_2m_max[i]+'°C')
 make('div',x,'Snow · '+(w.snowfall_sum[i]??'—')+' cm')
 make('div',x,'Sunrise '+hm(w.sunrise[i])+' · Sunset '+hm(w.sunset[i]))
 make('small',x,'Photo window ~'+shift(w.sunset[i],-60)+'–'+hm(w.sunset[i]))})
}
towns.forEach(([name],i)=>make('button',el('towns'),name).onclick=()=>{town=i;weather()})
el('refresh').onclick=weather;weather();setInterval(weather,1800000)
const packed=new Set(read('packed',[])),items=[]
function progress(){el('meter').max=items.length;el('meter').value=packed.size;el('progress').textContent=packed.size+' of '+items.length+' ready';save('packed',[...packed])}
for(const [title,list] of Object.entries({'Documents':['Original photo ID','ILP and printed copies','Bum La permit','Stay and taxi confirmations','Offline guide and emergency numbers'],'Clothing':['Thermals and fleece','Windproof outer layer','Gloves and woollen cap','Warm socks and grippy boots'],'Health & group checks':['Personal medicines','First-aid kit in every vehicle','Oxygen and trained operator confirmed','Reusable water bottle','Snacks and sunscreen'],'Camera & power':['Phone charger and power bank','Osmo Action 4 and spare batteries','Formatted microSD and card reader','Lens cloth and camera case']})){
 const box=make('div',el('checks'));make('h3',box,title)
 list.forEach(label=>{items.push(label);const row=make('label',box),c=make('input',row);c.type='checkbox';c.checked=packed.has(label);row.append(label);c.onchange=()=>{c.checked?packed.add(label):packed.delete(label);progress()}})
}
progress()
const people=read('people',[]),costs=read('costs',[]),rs=n=>'₹'+n.toLocaleString('en-IN',{maximumFractionDigits:2})
function render(){
 for(const [a,id] of [[people,'members'],[costs,'ledger']]){
 const list=el(id);list.replaceChildren()
 a.forEach((v,i)=>{let row=make('div',list,typeof v==='string'?v:v.item+' · '+rs(v.amount));row.className='entry';make('button',row,'Remove').onclick=()=>{a.splice(i,1);render()}})
 }
 save('people',people);save('costs',costs)
 const sum=costs.reduce((s,v)=>s+v.amount,0),budget=Number(el('limit').value)
 el('total').textContent=rs(sum)+' spent'+(people.length?' · '+rs(sum/people.length)+' each across '+people.length+' people':' · Add everyone, including yourself, to split equally.')+(budget>0?' · '+rs(Math.abs(budget-sum))+(budget<sum?' over budget':' left'):'')
 const phone=el('phone').value.replace(/[^+0-9]/g,'');el('call').hidden=phone.length<7;el('call').href='tel:'+phone
}
for(const id of ['phone','limit']){el(id).value=read(id,'');el(id).oninput=()=>{save(id,el(id).value);render()}}
for(const id of ['people','costs'])el(id).onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),v=String(f.get('person')||f.get('item')||'').trim();if(!v)return
if(id==='people')people.push(v);else costs.push({item:v,amount:Number(f.get('amount'))});e.target.reset();render()}
render()
el('saveGuide').onclick=async()=>{
 const copy=document.createElement('div')
 for(const id of ['plan','sos','guide'])copy.append(el(id).cloneNode(true))
 copy.querySelectorAll('button,img,[hidden],#call').forEach(a=>a.remove())
 copy.querySelectorAll('details').forEach(a=>a.open=true)
 make('h2',copy,'Packing list');items.forEach(x=>make('p',copy,(packed.has(x)?'✓ ':'□ ')+x))
 try{const r=await fetch('map.webp');if(!r.ok)throw Error();const blob=await r.blob();const url=await new Promise((resolve,reject)=>{const f=new FileReader();f.onload=()=>resolve(f.result);f.onerror=reject;f.readAsDataURL(blob)});make('img',copy).src=url}catch{make('p',copy,'Illustrated map unavailable.')}
 const content='<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Tashi Delek</title><style>body{font:17px/1.6 system-ui;max-width:760px;margin:auto;padding:20px;color:#173840}a,em{display:block}span,strong{margin:0 8px}img{width:100%}summary{margin:20px 0;background:#eef4f2;padding:12px}</style><h1>Tashi Delek · 18–23 Jan 2027</h1>Guwahati · 6 AM IST · Links require internet.'+copy.innerHTML
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([content],{type:'text/html'}));link.download='Tashi-Delek-offline.html';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),60000)
 el('downloadNote').textContent='Open Tashi-Delek-offline.html in your browser. Download again after changing the checklist.'
}
let sound,loop
el('music').onclick=()=>{
 if(sound){clearInterval(loop);sound.close();sound=null;el('music').textContent='Play music';return}
 sound=new AudioContext();sound.resume();let i=0
 function chime(){const o=sound.createOscillator(),g=sound.createGain(),t=sound.currentTime;o.frequency.value=[293.66,440,587.33,493.88,440,329.63,392,329.63][i++%8];g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.055,t+.15);g.gain.exponentialRampToValueAtTime(.0001,t+3);o.connect(g).connect(sound.destination);o.start();o.stop(t+3)}
 chime();loop=setInterval(chime,1200);el('music').textContent='Stop music'
}
onscroll=()=>el('top').hidden=scrollY<650
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('reveal');observer.unobserve(e.target)}}))
document.querySelectorAll('section').forEach(s=>observer.observe(s))
const ribbon=document.createElement('div')
ribbon.className='ribbon'
get('#route h2').after(ribbon)
;['Guwahati','Tezpur','Dirang','Tawang','Bum La','Tawang','Shergaon','Guwahati'].forEach(name=>{
 const b=make('button',ribbon,name)
 b.onclick=()=>{buttons.children[places.indexOf(name==='Bum La'?'Bum La Pass':name)].click();mapFrame.scrollIntoView({block:'center'})}
})
