import {readFileSync} from 'node:fs'
import {strict as assert} from 'node:assert'
import {runInNewContext} from 'node:vm'
const source=readFileSync('app.js','utf8')
const byMonth=runInNewContext(source.match(/const byMonth=(.*)/)[1])
for(const [i,season] of [3,3,0,0,0,1,1,1,2,2,2,3].entries()){
 assert.equal(byMonth('2027-'+String(i+1).padStart(2,'0')+'-15'),season)
}
console.log('All 12 months passed')

const spots=runInNewContext(source.slice(source.indexOf('const spots='),source.indexOf('let map,layer'))+';spots')
assert.equal(spots.length,9)
assert.equal(spots.flat().length,37)
for(const group of spots)for(const [lat,lon,...labels] of group){
 assert(lat>37.8&&lat<38&&lon>23.6&&lon<23.9)
 assert.equal(labels.filter(Boolean).length,4)
}
const html=readFileSync('index.html','utf8')
for(const [,anchor] of html.matchAll(/<a [^>]*href="#([^"]+)"/g))assert(html.includes('id="'+anchor+'"'))
const data=JSON.parse(readFileSync('content.json','utf8'))
assert(new URL(data.direct).hostname==='book.roompanda.com')
assert(html.includes(data.direct+'/rooms'))
assert(html.includes('name="checkin"')&&html.includes('name="checkout"'))
console.log('Map coordinates, sitemap anchors and booking form passed')
