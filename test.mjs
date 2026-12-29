import {readFileSync} from 'node:fs'
import {strict as assert} from 'node:assert'
import {runInNewContext} from 'node:vm'
const source=readFileSync('app.js','utf8')
const byMonth=runInNewContext(source.match(/const byMonth=(.*)/)[1])
for(const [i,season] of [3,3,0,0,0,1,1,1,2,2,2,3].entries()){
 assert.equal(byMonth('2027-'+String(i+1).padStart(2,'0')+'-15'),season)
}
console.log('All 12 months passed')
