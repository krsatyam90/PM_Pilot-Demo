import test from 'node:test'
import assert from 'node:assert/strict'
import {brief} from './src/brief.js'
test('meeting retains owner and source sentence',()=>{
 const s=brief('Planning finished. Priya will check the logs.','meeting')
 assert.match(s,/Priya will check the logs.  \[2\]/)
 assert(!s.includes('Monday'))
})
test('risks separate overdue work',()=>{
 const s=brief('QA is overdue. Pilot complete.','risk')
 assert(s.includes('QA is overdue')&&!s.includes('Pilot complete'))
})
test('status removes duplicate notes',()=>assert.equal(brief('Done. Done.','status').split('Done.').length,2))
