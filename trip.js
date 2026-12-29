const get=s=>document.querySelector(s),clock=get('.clock'),start=Date.parse('2027-01-18T06:00:00+05:30')
function tick(){
 const t=Math.ceil((start-Date.now())/1000)
 if(t<=0)return
 clock.innerHTML=[Math.floor(t/86400),Math.floor(t/3600)%24,Math.floor(t/60)%60,t%60].map((n,i)=>'<div><b>'+String(n).padStart(2,'0')+'</b><small>'+['Days','Hours','Minutes','Seconds'][i]+'</small></div>').join('')
}
tick();setInterval(tick,1000)
const days=[
['Guwahati to Dirang','Leave Guwahati around 6 AM via Tezpur. Check your ILP at Bhalukpong. Stop at Tipi if daylight allows, then explore Dirang town after check-in.','Dirang · Kunjang Homestay'],
['Explore Dirang','Visit the old fort, Sangti Valley and Dirang Monastery. Choose one extra outing if time allows. Check visitor access before heading to the yak research centre.','Dirang · Kunjang Homestay'],
['Dirang to Tawang','Choose the Sela Tunnel or, if open and cleared for travel, the old road via Sela Pass and Sela Lake. If it’s closed, use the tunnel only. Continue to Jaswant Garh War Memorial and Nuranang Falls. Penga Teng Tso is also on tomorrow’s route, so you can leave it for then. Explore Tawang town in the evening.','Tawang'],
['Tawang to Bum La and back','Only after adequate rest and clearance, visit P.T. Tso (Penga Teng Tso), Madhuri Lake (Sangetsar) and Bum La Pass, with a stop at the BRO Café. Include Nagula Lake if weather and road conditions allow. Return to Tawang for golden hour at the monastery if time permits.','Tawang'],
['Tawang to Shergaon','Visit Tawang Monastery if you missed it. Choose a short stop en route or explore Shergaon before dark.','Shergaon'],['Shergaon to Guwahati','Walk through the village if you missed it yesterday. Return to Guwahati via the Assam plains. Allow extra time for breaks and city traffic.','']]
days.forEach(([title,body,stay],i)=>get('#plan').insertAdjacentHTML('beforeend','<details '+(i?'':'open')+'><summary><b>Day '+(i+1)+'</b><span>'+['Mon','Tue','Wed','Thu','Fri','Sat'][i]+', '+(18+i)+' Jan</span><strong>'+title+'</strong></summary><p>'+body+'<em>'+(i===5?'Home in Guwahati':'Overnight in '+stay)+'</em></p></details>'))
const panels=[...document.querySelectorAll('details')],all=()=>panels.every(p=>p.open)
panels.forEach(p=>p.ontoggle=()=>get('.action').textContent=all()?'Collapse all':'Expand all')
get('.action').onclick=()=>{const state=!all();panels.forEach(p=>p.open=state)}
const names=['','Wooden bed with white bedding','Two beds and a mountain view','Window overlooking the forest','Bathroom','Two beds with folded blankets','Bathroom with shower and geyser','Blue tiled bathroom','Room with balcony and blue sofa','Rainbow over the valley','Exterior at dusk','Room with a balcony','Wooden ceiling and blue quilt','Corner room and seating area','Twin beds with floral bedding','Two beds and a balcony','Room with two sofas','Passenger cabin','Front of the Force Traveller','Upholstered seats and armrests']
const viewer=get('dialog:not(#ready)'),pic=get('dialog:not(#ready) img')
let move
function gallery(selector,label,ids){
 ids.forEach((id,i)=>{
 const btn=document.createElement('button')
 btn.innerHTML='<img loading="lazy" alt="'+names[id]+'" src="'+id+'.webp">'
 btn.onclick=()=>{
 let j=i
 move=delta=>{j=(j+delta+ids.length)%ids.length;pic.src=ids[j]+'.webp';pic.alt=names[ids[j]];get('dialog:not(#ready) span').textContent=label+' · '+(j+1)+' / '+ids.length}
 move(0);viewer.showModal()
 }
 get(selector).append(btn)
 })
}
gallery('#rooms','Dirang & Tawang',[8,13,15,12,5,11,14,16,6,7,9,10])
gallery('#sher','Shergaon',[2,3,1,4])
gallery('#van','Force Traveller',[17,18,19,20,21,22])
get('#close').onclick=()=>viewer.close()
get('dialog:not(#ready) div button').onclick=()=>move(-1)
get('dialog:not(#ready) div button:last-child').onclick=()=>move(1)
viewer.onkeydown=e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)}
let x
viewer.ontouchstart=e=>x=e.touches[0].clientX
viewer.ontouchend=e=>{let d=x-e.changedTouches[0].clientX;if(Math.abs(d)>55)move(Math.sign(d))}
const stops=[
['340–370 km · 10–12 h via Tezpur','Guwahati|Tezpur 175/4h|Bhalukpong 55/90m|*Tipi Orchid Centre 6/15m|Bomdila 95/4h|Dirang 42/90m'],
['From Dirang town','Dirang Dzong 5/15m|Sangti Valley 14/40m|Dirang Monastery 3/15m|*Thembang Village 30/90m|*Dirang Hot Springs 5/20m|*Mandala Top 30/90m|*National Research Centre on Yak 5/20m'],
['130–145 km · 5–7 h to Tawang','Dirang|Sela Tunnel 50/2h|*Sela Pass and Sela Lake 65/2.5h|Jaswant Garh War Memorial 75/3h|Nuranang Falls Jang 100/4h|Tawang 140/6h|*Chaksam Bridge 25/1h|*Bap Teng Kang Falls 80/3h'],
['From Tawang town','Penga Teng Tso 17/45m|*Nagula Lake 23/1h|Bum La Pass BRO Cafe 37/2h|Madhuri Lake Sangetsar 42/2.5h|*Chumi Gyatse Falls 70–95/4–6h|*Giant Buddha Tawang 2/10m|*Tawang War Memorial 2/10m|Tawang Monastery 3/15m'],
['225–255 km · 8–10 h to Shergaon','*Tawang Monastery 3/15m|*Chillipam Monastery 25/1h|Shergaon 240/9h|*Shergaon apple and kiwi orchards 3/15m|*Choskorong Waterfall Shergaon 4/20m|*Shergaon heritage walk 2/45m'],
['200–240 km · 6–8 h','Shergaon|Guwahati 220/7h']]
get('#plan .row').insertAdjacentHTML('afterend','<p>Approximate one-way distances and travel times without breaks. Snow and road closures can change the plan. ★ Optional stops. Day 3 uses a scenic illustration.</p>')
panels.forEach((panel,i)=>{
const col=document.createElement('div');col.className='legs'
col.innerHTML='<img loading="lazy" alt="'+days[i][0]+'" src="'+['day1.webp','day2.webp','sela.png','day4.jpg','day5.jpg','day6.webp'][i]+'"><b>'+stops[i][0]+'</b><p>'+['Each leg starts at the previous stop. Tipi is optional.','Choose extras based on daylight.','From Dirang. Bridge and BTK Falls distances start in Tawang. Sela Pass is an alternative to the tunnel.','Rest overnight, preferably 24 hours, before going higher. If you need more time, stay in town. Chumi Gyatse needs a separate outing.','Monastery from Tawang, Chillipam from Rupa, local visits from Shergaon.','Return drive including the descent to Assam.'][i]+'</p>'
stops[i][1].split('|').forEach(v=>{let [_,name,d,t]=v.match(/^(.*?)(?: ([0-9–]+)\/(.*))?$/);if(!d)return
col.innerHTML+='<a target="_blank" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(name.replace('*','')+', India')+'">'+name.replace('*','★ ')+'<span>~'+d+' km · '+t+'</span></a>'})
panel.append(col)})
const popup=get('#ready')
if(Date.now()<start&&!sessionStorage.readyTrip)popup.showModal()
get('#ready button').onclick=()=>popup.close()
popup.onclose=()=>sessionStorage.readyTrip='yes'
const canvas=get('canvas'),ctx=canvas.getContext('2d'),flakes=Array.from({length:105},()=>[Math.random(),Math.random(),Math.random()*2+.7])
let snow=!matchMedia('(prefers-reduced-motion: reduce)').matches,frame
function draw(){
get('#snow').textContent=snow?'Pause snow':'Start snow'
canvas.width=canvas.clientWidth;canvas.height=canvas.clientHeight
if(!snow)return
ctx.fillStyle='#ffffffaf'
for(let f of flakes.slice(0,Number(get('#density').value))){f[1]=(f[1]+f[2]*.00052)%1;f[0]=(f[0]+.00013)%1;ctx.beginPath();ctx.arc(f[0]*canvas.width,f[1]*canvas.height,f[2],0,7);ctx.fill()}
frame=requestAnimationFrame(draw)}
get('#snow').onclick=()=>{cancelAnimationFrame(frame);snow=!snow;draw()};draw()
const mapFrame=get('#liveMap'),buttons=get('#mapButtons')
const places=['Full route','Guwahati','Tezpur','Bhalukpong','Dirang','Tawang','Bum La Pass','Shergaon']
places.forEach((place,i)=>{
 const b=document.createElement('button')
 b.className='action';b.textContent=place
 b.onclick=()=>{
 for(const item of buttons.children)item.setAttribute('aria-pressed',String(item===b))
 const query=i?'q='+encodeURIComponent(place+', '+(i<3?'Assam':'Arunachal Pradesh')+', India')+'&z=12':'saddr=Guwahati+Assam&daddr=Tezpur+to:Bhalukpong+to:Dirang+to:Tawang+to:Shergaon+Arunachal+Pradesh+to:Guwahati+Assam'
 mapFrame.title='Google Maps · '+place
 mapFrame.src='https://maps.google.com/maps?'+query+'&output=embed'
 }
 buttons.append(b)
 if(!i)b.click()
})
