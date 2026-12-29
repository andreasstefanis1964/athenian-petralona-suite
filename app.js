const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s)
const el=location.pathname.startsWith('/el'), lang=el?'el':'en', suffix=el?'El':'En'
document.documentElement.lang=lang
document.title=data.title+(el?' · Αθήνα':' · Athens')
$('meta[name=description]').content=data['description'+suffix]
$$('[data-t]').forEach(n=>n.textContent=n.dataset.t.split('|')[+el])
$('.langs a[lang='+lang+']').setAttribute('aria-current','page')
for(const id of ['heading','description','neighbourhood'])$('#'+id).textContent=data[id+suffix]
$('#address').textContent=data.address
for(const item of data['amenities'+suffix].split('\n').filter(Boolean)){
 const li=document.createElement('li');li.textContent=item;$('ul').append(li)
}
for(const id of ['direct','booking','airbnb']){
 const a=$('#'+id)
 if(!/^https:\/\//.test(data[id])){a.hidden=true;a.remove();continue}
 a.href=data[id];a.target='_blank';a.rel='noopener'
}
$('#wa').href='https://wa.me/'+data.whatsapp.replace(/\D/g,'')
$('#wa').textContent='WhatsApp '+data.whatsapp
const photos=data.photos, count=Math.min(5,photos.length)
const number=n=>String(n).padStart(2,'0')
function photo(img,i,width){
 const p=photos[i%photos.length]
 img.src=p.url+'?auto=format&w='+width+'&q=84';img.alt=p[lang]||data.title
}
let pos=0,zoom=0
function slide(n){
 pos=(n+count)%count
 photo($('#cover'),pos,1920)
 $('#current').textContent=number(pos+1)
 $('#total').textContent=number(count)
 $('.track div').style.width=(pos+1)*100/count+'%'
}
slide(0)
photo($('#living'),1,1000);photo($('#street'),photos.length-1,1100)
const viewer=$('#viewer'),book=$('#book')
function show(n){
 zoom=(n+photos.length)%photos.length
 photo($('#viewer img'),zoom,1800)
 $('#viewer span').textContent=(photos[zoom][lang]||'')+' · '+(zoom+1)+' / '+photos.length
 if(!viewer.open)viewer.showModal()
}
for(const i of [2,3,4,8,5].filter(n=>n<photos.length)){
 const b=document.createElement('button'),img=new Image()
 img.loading='lazy';photo(img,i,900);b.append(img);b.onclick=()=>show(i);$('.tiles').append(b)
}
$('#all').onclick=()=>show(0)
$$('[data-book]').forEach(b=>b.onclick=()=>book.showModal())
$$('.close').forEach(b=>{b.ariaLabel=el?'Κλείσιμο':'Close';b.onclick=()=>b.closest('dialog').close()})
book.onclick=e=>{
 const r=book.getBoundingClientRect()
 if(e.target===book&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))book.close()
}
function move(delta){if(viewer.open)show(zoom+delta);else slide(pos+delta)}
$$('.prev,.next').forEach(b=>{
 const next=b.classList.contains('next')
 b.ariaLabel=next?(el?'Επόμενη φωτογραφία':'Next photo'):(el?'Προηγούμενη φωτογραφία':'Previous photo')
 b.onclick=()=>move(next?1:-1)
})
for(const node of [$('.hero'),viewer]){
 let x,y
 node.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY}
 node.ontouchend=e=>{let dx=x-e.changedTouches[0].clientX;if(Math.abs(dx)>Math.max(52,Math.abs(y-e.changedTouches[0].clientY)))move(Math.sign(dx))}
}
const menu=$('#menu')
function toggle(open){
 $('nav').classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'
}
menu.ariaLabel=el?'Μενού':'Menu'
document.addEventListener('click',e=>{if(e.target!==$('#more'))toggle(e.target===menu&&!$('nav').classList.contains('open'))})
document.onkeydown=e=>{
 if(e.key==='Escape')toggle(false)
 if(!book.open&&(viewer.open||scrollY<innerHeight/2)&&['ArrowLeft','ArrowRight'].includes(e.key))move(e.key==='ArrowRight'?1:-1)
}
$('.explore').ariaLabel=$('.explore span').textContent

const tr=(a,b)=>el?b:a
function disclosure(open){
 $('#jump').hidden=!open
 $('#more').setAttribute('aria-expanded',open)
}
document.addEventListener('click',e=>disclosure(e.target===$('#more')&&$('#jump').hidden))
document.addEventListener('keydown',e=>{if(e.key==='Escape')disclosure(false)})
const symbols=[
 [/wi-fi/i,'M2 8Q12 0 22 8M5 12q7-6 14 0M8 16q4-4 8 0M12 20v-1'],
 [/air cond|κλιματ/i,'M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M3 11l4-2-1-4M18 19l-1-4 4-2M6 19l1-4-4-2M21 11l-4-2 1-4'],
 [/heat|θέρμ/i,'M6 21C0 15 11 11 5 4M12 21C6 15 17 11 11 4M18 21C12 15 23 11 17 4'],
 [/balcon|μπαλ/i,'M5 13V9a7 7 0 0 1 14 0v4M2 13h20M3 21h18M5 13v8m5-8v8m4-8v8m5-8v8M12 2v11'],
 [/coffee|καφε/i,'M3 9h14v4a7 7 0 0 1-14 0ZM17 10h2a3 3 0 0 1 0 6h-2M2 21h18M7 6V3m5 3V3'],
 [/dish|πιάτ/i,'M3 3h18v18H3zM3 8h18M7 5.5h2M6 13q1 6 6 6t6-6M9 13q3 6 6 0'],
 [/washing|ρούχ/i,'M4 2h16v20H4zM4 7h16M8 4.5h1M17 14a5 5 0 1 1-10 0 5 5 0 1 1 10 0M7 14q2-2 5 0t5 0'],
 [/shower|ντους/i,'M3 21V7a4 4 0 0 1 8 0M6 12a5 5 0 0 1 10 0ZM8 15v1m4-1v1m4-1v1M10 19v1m4-1v1'],
 [/tv|τηλε/i,'M2 4h20v13H2zM8 21h8M12 17v4']
]
$$('#amenities li').forEach(li=>{
 const path=symbols.find(([test])=>test.test(li.textContent))?.[1]||'M4 11l6 6L20 6'
 li.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>')
})
function element(tag,parent,text){
 const node=document.createElement(tag)
 if(text)node.textContent=text
 parent.append(node);return node
}
const athensDate=d=>d.toLocaleDateString('sv-SE',{timeZone:'Europe/Athens'})
const today=athensDate(new Date())
$('#footPhone').href='tel:'+data.whatsapp.replace(/[^+0-9]/g,'')
$('#footPhone').textContent=data.whatsapp
$('#footChat').href=$('#wa').href
const inlineBooking=$('.roompanda')
$('#bookWidget').append(inlineBooking.cloneNode(true))
const rp=new URL(data.direct)
if(rp.origin==='https://book.roompanda.com'){
 rp.searchParams.set('lang',lang)
 $('#direct').href=rp.href
}
const widgets=[...$$('.roompanda')]
for(const widget of widgets){
 if(rp.origin==='https://book.roompanda.com')widget.action=rp.origin+'/'+rp.pathname.split('/')[1]+'/rooms'
 widget.elements.namedItem('lang').value=lang
 const {checkin,checkout}=widget.elements
 checkin.min=today
 function updateDates(){
  const next=new Date((checkin.value||today)+'T00:00:00Z')
  next.setUTCDate(next.getUTCDate()+1)
  checkout.min=next.toISOString().slice(0,10)
  if(checkout.value<checkout.min)checkout.value=''
 }
 updateDates()
 widget.onchange=()=>{
  updateDates()
  const other=widgets.find(x=>x!==widget)
  for(const field of ['checkin','checkout','adults'])other.elements[field].value=widget.elements[field].value
  other.elements.checkout.min=checkout.min
 }
}
const form=$('#quote'),fields=form.elements
let chosen=0
function season(n){
 chosen=n
 $$('#seasons button').forEach((b,i)=>b.setAttribute('aria-pressed',i===n))
}
const seasonalImages=[{"url":"https://cdn.sanity.io/images/kmqr2gb3/production/c15cee400f270c69ea65b2183f8c50b13704b23a-500x333.jpg","page":"https://commons.wikimedia.org/wiki/File:The_Acropolis_of_Athens_on_March_31,_2021.jpg","license":"https://creativecommons.org/licenses/by-sa/2.0","author":"George E. Koronaios","title":"Acropolis · March 2021","el":"Ακρόπολη · Μάρτιος 2021"},{"url":"https://cdn.sanity.io/images/kmqr2gb3/production/12271af4b4c69c7076a297f4f6ae57b7a1d637db-500x333.jpg","page":"https://commons.wikimedia.org/wiki/File:Beach_in_Vouliagmeni_(29932245107).jpg","license":"https://creativecommons.org/licenses/by/2.0","author":"dronepicr","title":"Vouliagmeni · July 2018","el":"Βουλιαγμένη · Ιούλιος 2018"},{"url":"https://cdn.sanity.io/images/kmqr2gb3/production/702c0c23d202bf1c2200606b38421b2f967fe0ca-500x333.jpg","page":"https://commons.wikimedia.org/wiki/File:At_Tripodon_Street_in_the_neighbourhood_of_Plaka.jpg","license":"https://creativecommons.org/licenses/by-sa/4.0","author":"George E. Koronaios","title":"Plaka · November 2018","el":"Πλάκα · Νοέμβριος 2018"},{"url":"https://cdn.sanity.io/images/kmqr2gb3/production/74a0c1b77e0957d1f8d51f68af0be3cd7e5802b1-500x243.jpg","page":"https://commons.wikimedia.org/wiki/File:Snow_in_Aerides_(January_2022).jpg","license":"https://creativecommons.org/licenses/by-sa/4.0","author":"Texniths","title":"Aerides · January 2022","el":"Αέρηδες · Ιανουάριος 2022"}]
data.offers.forEach((v,i)=>{
 const b=element('button',$('#seasons'))
 const meta=seasonalImages[i]
 if(meta){
  const image=element('img',b)
  image.src=meta.url;image.alt=el?meta.el:meta.title;image.loading='lazy'
  const credit=element('p',$('#photographers'))
  const src=element('a',credit,image.alt)
  src.href=meta.page
  credit.append(' · '+meta.author+' · Wikimedia Commons · ')
  const license=element('a',credit,'CC '+meta.license.split('/').slice(-2).join(' ').toUpperCase())
  license.href=meta.license
 }
 element('strong',b,v['title'+suffix]);element('small',b,v['body'+suffix])
 b.onclick=()=>{season(i);fields.arrival.value=fields.departure.value='';fields.departure.min=today;fields.arrival.focus()}
})
const byMonth=date=>Math.floor(((Number(date.slice(5,7))+9)%12)/3)
season(byMonth(today))
fields.arrival.min=fields.departure.min=today
fields.arrival.onchange=()=>{
 const val=fields.arrival.value
 if(!val)return
 const d=new Date(val+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+1)
 fields.departure.min=d.toISOString().slice(0,10)
 if(fields.departure.value<=val)fields.departure.value=''
 season(byMonth(val))
}
form.onsubmit=e=>{
 e.preventDefault()
 season(byMonth(fields.arrival.value))
 const title=data.offers[chosen]['title'+suffix]
 const msg=tr('Hello! Could I have a quote for Athenian Petralona Suite?','Καλησπέρα! Θα ήθελα μια προσφορά για το Athenian Petralona Suite.')+' '+title+' · '+fields.arrival.value+' – '+fields.departure.value+' · '+tr('Guests','Άτομα')+' '+fields.guests.value
 window.open($('#wa').href+'?text='+encodeURIComponent(msg),'_blank','noopener')
}
data.faq.forEach(v=>{
 const item=element('details',$('#answers'))
 element('summary',item,v['title'+suffix]);element('p',item,v['body'+suffix])
})
async function forecast(){
 const out=$('#forecast')
 try{
  const res=await fetch('/weather')
  const rows=await res.json()
  const hours=rows.filter(([t])=>Date.parse(t)>Date.now()-3600000)
  const days=[...new Set(hours.map(([t])=>athensDate(new Date(t))))].slice(0,3)
  if(!days.length)throw Error()
  out.replaceChildren()
  days.forEach((day,i)=>{
   const entries=hours.filter(([t])=>athensDate(new Date(t))===day)
   const [time,temp,symbol='']=entries[i?Math.floor(entries.length/2):0]
   const icon=/thunder/.test(symbol)?'⛈':/rain/.test(symbol)?'🌧':/snow|sleet/.test(symbol)?'❄':/clear/.test(symbol)?(/night/.test(symbol)?'🌙':'☀️'):/fair|partly/.test(symbol)?'🌤':'☁️'
   const block=element('div',out)
   const temps=entries.map(x=>Math.round(x[1]))
   const date=new Date(time)
   const label=i?date.toLocaleDateString(lang,{weekday:'short',day:'numeric',timeZone:'Europe/Athens'}):date.toLocaleTimeString('el-GR',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Europe/Athens'})
   element('small',block,label)
   element('strong',block,icon+' '+(i?Math.min(...temps)+'° / '+Math.max(...temps):Math.round(temp))+'°C')
  })
 }catch{out.textContent=tr('Forecast unavailable. Check MET Norway.','Η πρόγνωση δεν είναι διαθέσιμη. Δείτε το MET Norway.')}
}
forecast()
const home=[37.9675,23.70753]
function route(a,from,to,mode){
 const params=new URLSearchParams({api:1,destination:to,travelmode:mode})
 if(from)params.set('origin',from)
 a.href='https://www.google.com/maps/dir/?'+params
 a.target='_blank';a.rel='noopener'
}
route($('#walkhome'),'Petralona Metro Station, Athens',home,'walking')
route($('#airport'),'Athens International Airport ATH',home,'driving')
route($('#drive'),null,home,'driving')
// Coordinates from OpenStreetMap contributors (ODbL) and the original visitor guide.
const spots=[
 [
  [37.97447,23.70828,"Benaki Museum, Pireos 138","Μουσείο Μπενάκη, Πειραιώς 138","Contemporary art and design exhibitions on Pireos Street.","Περιοδικές εκθέσεις τέχνης και design στην Πειραιώς."],
  [37.97147,23.71945,"Pnyx","Πνύκα","Walk up to the site of the ancient Athenian assembly.","Ανηφορίστε στον χώρο όπου συνεδρίαζε η Εκκλησία του Δήμου."],
  [37.96737,23.72147,"Philopappos Hill","Λόφος Φιλοπάππου","Walk up the hill for views of the Acropolis. Wear comfortable shoes for the stone paths.","Ανεβείτε για τη θέα στην Ακρόπολη. Προτιμήστε άνετα παπούτσια για τα πέτρινα μονοπάτια."],
  [37.97082,23.72454,"Odeon of Herodes Atticus","Ηρώδειο","See the Roman odeon from the south slope of the Acropolis.","Δείτε το ρωμαϊκό ωδείο στη νότια πλαγιά της Ακρόπολης."],
  [37.97471,23.7228,"Ancient Agora","Αρχαία Αγορά","Explore the Temple of Hephaestus and the Stoa of Attalos. Enter from Adrianou Street.","Δείτε τον ναό του Ηφαίστου και τη Στοά του Αττάλου. Είσοδος από την Αδριανού."],
  [37.97155,23.72504,"Acropolis","Ακρόπολη","Follow the pedestrian route along Dionysiou Areopagitou to the western entrance.","Ακολουθήστε τον πεζόδρομο της Διονυσίου Αρεοπαγίτου προς τη δυτική είσοδο."],
  [37.96304,23.7253,"National Museum of Contemporary Art","Εθνικό Μουσείο Σύγχρονης Τέχνης","Contemporary art in the former Fix brewery, near Syngrou–Fix station.","Σύγχρονη τέχνη στο παλιό εργοστάσιο Φιξ, κοντά στον σταθμό Συγγρού–Φιξ."],
  [37.96744,23.72863,"Acropolis Museum","Μουσείο Ακρόπολης","Find the main entrance on Dionysiou Areopagitou, near Acropoli station.","Η κεντρική είσοδος βρίσκεται στη Διονυσίου Αρεοπαγίτου, κοντά στον σταθμό Ακρόπολη."]
 ],
 [
  [37.9781,23.7136,"Technopolis, Gazi","Τεχνόπολη, Γκάζι","Concerts and exhibitions in the former gasworks, close to the bars of Gazi.","Συναυλίες και εκθέσεις στο παλιό εργοστάσιο φωταερίου, κοντά στα μπαρ στο Γκάζι."],
  [37.98099,23.71267,"Greek Film Archive","Ταινιοθήκη της Ελλάδος","48 Iera Odos · Film screenings near Kerameikos station.","Ιερά Οδός 48 · Προβολές κοντά στον σταθμό Κεραμεικός."],
  [37.97639,23.72573,"Monastiraki Square","Πλατεία Μοναστηρακίου","Two stops on Line 1 towards Kifisia for rooftop bars and the flea market.","Δύο στάσεις με τη γραμμή 1 προς Κηφισιά για μπαρ σε ταράτσες και βόλτα στο παζάρι."],
  [37.97855,23.72445,"Iroon Square, Psyrri","Πλατεία Ηρώων, Ψυρρή","Take Line 1 to Monastiraki and walk to the square for meze and live music.","Πάρτε τη γραμμή 1 μέχρι το Μοναστηράκι και περπατήστε ως την πλατεία για μεζέδες και ζωντανή μουσική."]
 ],
 [
  [37.92218,23.69414,"Batis Beach","Παραλία Μπάτη","Palaio Faliro · Along the waterfront by Batis tram stop.","Παλαιό Φάληρο · Στην παραλιακή, κοντά στη στάση τραμ Μπάτης."],
  [37.91888,23.70002,"Edem Beach","Παραλία Έδεμ","A seafront walk and a swim in Palaio Faliro. Check transit options to the Edem tram stop.","Βόλτα δίπλα στο κύμα και μπάνιο στο Παλαιό Φάληρο. Δείτε τα δρομολόγια για τη στάση τραμ Έδεμ."],
  [37.93534,23.65506,"Votsalakia Beach","Βοτσαλάκια","Piraeus · Between Mikrolimano and Zea Marina.","Πειραιάς · Ανάμεσα στο Μικρολίμανο και τη Μαρίνα Ζέας."],
  [37.93038,23.64735,"Freattyda Beach","Παραλία Φρεαττύδας","Piraeus · Combine your visit with a walk around Peiraiki.","Πειραιάς · Συνδυάστε τη με βόλτα στην Πειραϊκή."],
  [37.9066,23.715,"Akti tou Iliou","Ακτή του Ήλιου","An organised beach in Alimos. Check seasonal opening times and admission before visiting.","Οργανωμένη παραλία στον Άλιμο. Ελέγξτε το εποχικό ωράριο και την τιμή εισόδου πριν ξεκινήσετε."],
  [37.87331,23.73215,"Glyfada Beach A","Γλυφάδα, Ακτή Α","Glyfada · On the seafront along Poseidonos Avenue.","Γλυφάδα · Στο παραλιακό μέτωπο της λεωφόρου Ποσειδώνος."]
 ],
 [
  [37.96788,23.70852,"Pezodromos","Πεζόδρομος","178 Thessalonikis · Greek cuisine by the station.","Θεσσαλονίκης 178 · Ελληνική κουζίνα κοντά στον σταθμό."],
  [37.96735,23.71223,"Kapari","Κάπαρη","36 Dorieon · Mediterranean cooking in Ano Petralona.","Δωριέων 36 · Μεσογειακή κουζίνα στα Άνω Πετράλωνα."],
  [37.96903,23.71265,"Aster","Άστερ","48 Troon · Cretan dishes for sharing.","Τρώων 48 · Κρητικές γεύσεις για τη μέση."]
 ],
 [
  [37.96757,23.70589,"Petraloni","Πετραλώνι","Ious Square · A neighbourhood taverna in Kato Petralona.","Πλατεία Ηούς · Ταβέρνα στα Κάτω Πετράλωνα."],
  [37.96815,23.70985,"O Santorinios","Ο Σαντορινιός","8 Dorieon · Traditional Greek taverna.","Δωριέων 8 · Παραδοσιακή ελληνική ταβέρνα."],
  [37.96498,23.71017,"Radiourgies","Ραδιουργίες","33 Koilis · Greek meze and small plates.","Κοίλης 33 · Μεζεδοπωλείο με ελληνικές γεύσεις."]
 ],
 [
  [37.96743,23.70672,"To Perivolaki","Το Περιβολάκι","7 Athineou · Coffee on the same street as the suite.","Αθηναίου 7 · Για καφέ στον ίδιο δρόμο με τη σουίτα."],
  [37.96782,23.70849,"Ozzy","Ozzy","180 Thessalonikis · Café by Petralona station.","Θεσσαλονίκης 180 · Καφέ κοντά στον σταθμό Πετράλωνα."],
  [37.96779,23.7092,"Coffee Island","Coffee Island","4 Dryopon · Coffee to go in Ano Petralona.","Δρυόπων 4 · Καφές στο χέρι στα Άνω Πετράλωνα."]
 ],
 [
  [37.9686,23.7033,"Line","Line","37 Agathodaimonos & 1 Orestou · Cocktails in Kato Petralona.","Αγαθοδαίμονος 37 και Ορέστου 1 · Κοκτέιλ στα Κάτω Πετράλωνα."],
  [37.96704,23.71247,"Vraziliana","Βραζιλιάνα","4 Arkadon · Evening drinks by Merkouri Square.","Αρκάδων 4 · Βραδινό ποτό στην πλατεία Μερκούρη."],
  [37.97416,23.71028,"Upupa Epops","Upupa Epops","7 Alkminis · Cocktail bar in Petralona.","Αλκμήνης 7 · Μπαρ για κοκτέιλ στα Πετράλωνα."]
 ],
 [
  [37.96718,23.70764,"Sklavenitis · Thessalonikis","Σκλαβενίτης · Θεσσαλονίκης","190 Thessalonikis & Athinodorou, Kato Petralona.","Θεσσαλονίκης 190 και Αθηνοδώρου, Κάτω Πετράλωνα."],
  [37.96681,23.70871,"Sklavenitis · Silanionos","Σκλαβενίτης · Σιλανίωνος","3 Silanionos, Ano Petralona.","Σιλανίωνος 3, Άνω Πετράλωνα."],
  [37.96955,23.7128,"My market","My market","38 Troon, Ano Petralona.","Τρώων 38, Άνω Πετράλωνα."],
  [37.96871,23.70051,"Lidl","Lidl","205–209 Pireos, Tavros.","Πειραιώς 205–209, Ταύρος."]
 ],
 [
  [37.96694,23.70966,"Skartadou Pharmacy","Φαρμακείο Σκαρτάδου","163 Trion Ierarchon, Ano Petralona.","Τριών Ιεραρχών 163, Άνω Πετράλωνα."],
  [37.96931,23.70931,"Lardas Pharmacy","Φαρμακείο Λαρδά","156 Thessalonikis, Kato Petralona.","Θεσσαλονίκης 156, Κάτω Πετράλωνα."],
  [37.96905,23.71083,"Nikolakopoulos Pharmacy","Φαρμακείο Νικολακόπουλου","125 Trion Ierarchon, Ano Petralona.","Τριών Ιεραρχών 125, Άνω Πετράλωνα."]
 ]
]
let map,layer,category=0,active=0
function selectPlace(idx,pan=true){
 active=idx
 const point=spots[category][idx],dest=point.slice(0,2)
 $$('#destinations button').forEach((b,i)=>b.setAttribute('aria-pressed',i===idx))
 $('#placeName').textContent=point[el?3:2]
 $('#duty').hidden=category!==8
 const list=$('#destinations'), row=list.children[idx]
 if(row.offsetTop<list.scrollTop||row.offsetTop+row.offsetHeight>list.scrollTop+list.clientHeight)list.scrollTop=row.offsetTop
 $('#placeinfo').textContent=point[el?5:4]
 $$('#routes a').forEach((a,i)=>route(a,home,dest,['walking','transit','driving'][i]))
 if(layer){
  const marker=layer.getLayers()[idx]
  layer.eachLayer(m=>{
   m.getElement()?.classList.toggle('picked',m===marker)
   m.setZIndexOffset(m===marker?1000:0)
  })
  if(pan){
   map.setView(dest,Math.max(map.getZoom(),category>=3?17:15),{animate:false})
   marker.openPopup()
  }
 }
}
function group(n){
 category=n
 $$('#categories button').forEach((b,i)=>b.setAttribute('aria-pressed',i===n))
 $('#destinations').replaceChildren()
 layer?.clearLayers()
 const points=[home]
 spots[n].forEach((v,i)=>{
  const title=v[el?3:2],point=v.slice(0,2)
  points.push(point)
  const km=Math.hypot((v[0]-home[0])*111.2,(v[1]-home[1])*87.67)
  const b=element('button',$('#destinations'),title)
  element('span',b,km<1?Math.round(km*100)*10+tr(' m',' μ.'):km.toLocaleString(lang,{maximumFractionDigits:1})+tr(' km',' χλμ.'))
  b.onclick=()=>selectPlace(i)
  if(map)L.marker(point,{title,alt:title,icon:pin(i+1)}).bindPopup(title,{autoPan:false}).on('click',()=>selectPlace(i)).addTo(layer)
 })
 $('#destinations').scrollTop=0
 $('#overview').onclick=()=>{
  if(map){map.closePopup();map.invalidateSize();map.fitBounds(points,{padding:[38,48],maxZoom:18,animate:false})}
 }
 $('#overview').onclick()
 selectPlace(0,false)
}
function pin(text){return L.divIcon({className:'spot'+(text==='⌂'?' house':''),html:text,iconSize:[32,32]})}
$$('#categories button').forEach((b,i)=>b.onclick=()=>group(i))
group(0)
function loadMap(){
 const script=element('script',document.head)
 script.integrity='sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo='
 script.crossOrigin='anonymous'
 script.onerror=()=>{$('#map').textContent=tr('Map unavailable. Use the directions below.','Ο χάρτης δεν είναι διαθέσιμος. Δείτε τις οδηγίες διαδρομής.')}
 script.onload=()=>{
  setupArrival()
  map=L.map('map',{scrollWheelZoom:false})
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map)
  L.marker(home,{title:data.title,icon:pin('⌂')}).bindPopup('Athenian Petralona Suite').addTo(map)
  layer=L.featureGroup().addTo(map)
  const previous=active
  group(category)
  if(previous)selectPlace(previous)
  new ResizeObserver(()=>map.invalidateSize()).observe($('#map'))
 }
 script.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
}
const observer=new IntersectionObserver(entries=>{
 if(entries.some(x=>x.isIntersecting)){observer.disconnect();loadMap()}
},{rootMargin:'500px'})
observer.observe($('#map'))
observer.observe($('#arrivalMap'))

const ruleText=key=>data.faq.find(f=>f._key===key)?.['body'+suffix]||''
$('#hours').textContent=ruleText('faq1')
$('#rulesText').textContent=[ruleText('faq4'),ruleText('faq3')].join(' ')
const routesHome=[
 [[37.968347,23.709044],'walking',tr('From Petralona station, walk to 12 Athineou in Kato Petralona.','Από τον σταθμό Πετράλωνα περπατήστε μέχρι την Αθηναίου 12 στα Κάτω Πετράλωνα.')],
 [[37.936977,23.944807],'transit',tr('Take Line 3 to Monastiraki and change to Line 1 towards Piraeus. Get off at Petralona.','Πάρτε τη γραμμή 3 ως το Μοναστηράκι και αλλάξτε στη γραμμή 1 προς Πειραιά. Κατεβείτε στα Πετράλωνα.')],
 [[37.94811,23.64231],'transit',tr('From your ferry gate, go to Piraeus station. Take Line 1 towards Kifisia and get off at Petralona.','Από την πύλη του πλοίου σας κατευθυνθείτε στον σταθμό Πειραιά. Πάρτε τη γραμμή 1 προς Κηφισιά και κατεβείτε στα Πετράλωνα.')]
]
let arrivalMap,departurePin,originIndex=0
function originChange(i){
 originIndex=i
 const [from,mode,tip]=routesHome[i]
 const buttons=$$('#startPlaces button')
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 $('#journey p').textContent=tip
 route($('#journey a'),from,home,mode)
 if(!arrivalMap)return
 departurePin?.remove()
 const label=buttons[i].textContent
 departurePin=L.marker(from,{icon:pin('A'),title:label,alt:label}).bindPopup(label).addTo(arrivalMap)
 arrivalMap.fitBounds([from,home],{padding:[50,65],maxZoom:18,animate:false})
}
$$('#startPlaces button').forEach((b,i)=>b.onclick=()=>originChange(i))
originChange(0)
function setupArrival(){
 arrivalMap=L.map('arrivalMap',{scrollWheelZoom:false})
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(arrivalMap)
 L.marker(home,{title:data.title,alt:data.title,icon:pin('⌂')}).bindPopup('Athenian Petralona Suite · 12 Athineou').addTo(arrivalMap)
 originChange(originIndex)
 new ResizeObserver(()=>{arrivalMap.invalidateSize();originChange(originIndex)}).observe($('#arrivalMap'))
}
function stickyHeader(){
 $('header').classList.toggle('scrolled',scrollY>12)
}
addEventListener('scroll',stickyHeader,{passive:true})
stickyHeader()

$('#readAir').href=$('#airbnb').href+'#reviews'
for(const item of data.reviews||[]){
 const card=element('article',$('#comments'))
 const src=element('a',card,item.platform)
 src.href=$(item.platform==='Airbnb'?'#readAir':'#readBooking').href
 element('strong',src,item.score)
 const quote=element('blockquote',card,item['text'+suffix])
 quote.cite=src.href
 const guest=item.guest==='Anonymous'?tr('Anonymous','Ανώνυμη κριτική'):item.guest
 element('b',card,guest)
 const date=new Date(item.month+'-01T12:00:00Z').toLocaleDateString(lang,{month:'long',year:'numeric'})
 const note=lang===item.original?'':item.original==='en'?' · Μετάφραση από αγγλικά':' · Translated from Greek'
 element('small',card,date+note)
}
$$('#reviews a').forEach(a=>{a.rel='noopener';a.target='_blank'})
$('footer .brand').ariaLabel=tr('Athenian Petralona Suite · Back to top','Athenian Petralona Suite · Επιστροφή στην κορυφή')
