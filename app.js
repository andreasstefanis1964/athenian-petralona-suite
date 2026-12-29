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
document.addEventListener('click',e=>toggle(e.target===menu&&!$('nav').classList.contains('open')))
document.onkeydown=e=>{
 if(e.key==='Escape')toggle(false)
 if(!book.open&&(viewer.open||scrollY<innerHeight/2)&&['ArrowLeft','ArrowRight'].includes(e.key))move(e.key==='ArrowRight'?1:-1)
}
$('.explore').ariaLabel=$('.explore span').textContent
