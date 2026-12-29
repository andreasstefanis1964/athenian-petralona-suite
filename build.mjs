import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
const read=file=>readFileSync(file,'utf8')
const template=read('index.html').replace('/*STYLE*/',()=>read('style.css')).replace('/*APP*/',()=>read('app.js'))
const fallback=JSON.parse(read('content.json'))
function page(doc){
 const valid=p=>/^image-[a-z0-9]+-[0-9]+x[0-9]+-[a-z0-9]+$/.test(p?.asset?._ref)
 const suite={...fallback,...doc}
 suite.photos=(doc?.photos?.some(valid)?doc.photos:fallback.photos).filter(valid).map(p=>({
  ...p,url:'https://cdn.sanity.io/images/kmqr2gb3/production/'+p.asset._ref.slice(6).replace(/-([a-z0-9]+)$/,'.$1')
 }))
 return template.replace('COVER',()=>suite.photos[0].url+'?auto=format&w=1920&q=84').replace('CONTENT',()=>JSON.stringify(suite).replaceAll('<','\\u003c'))
}
async function handle(request){
 const path=new URL(request.url).pathname
 if(!['/','/el','/el/','/index.html'].includes(path))return new Response('Not found',{status:404})
 let doc
 try{
  const query='*[_type=="suite" && _id=="3bae14ae-a0e0-441c-aab1-381e93f71bf7"][0]'
  const res=await fetch('https://kmqr2gb3.apicdn.sanity.io/v2025-02-19/data/query/production?query='+encodeURIComponent(query),{signal:AbortSignal.timeout(2500)})
  if(res.ok)doc=(await res.json()).result
 }catch{}
 return new Response(page(doc),{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'public,max-age=60','X-Content-Source':doc?'sanity':'snapshot','X-Content-Type-Options':'nosniff'}})
}
mkdirSync('dist/el',{recursive:true})
for(const name of ['index.html','el/index.html'])writeFileSync('dist/'+name,page(fallback))
writeFileSync('dist/worker.mjs','const template='+JSON.stringify(template)+',fallback='+JSON.stringify(fallback)+';\n'+page+'\n'+handle+'\nexport default {fetch: handle};')
