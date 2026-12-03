import test from 'node:test';
import assert from 'node:assert/strict';
import {equalAnswer,initialState,recordAnswer} from '../dist/engine.js';
test('numeric answers support equivalent fractions, decimals and full width digits',()=>{assert.ok(equalAnswer('2/4','0.5'));assert.ok(equalAnswer('５０','50'));assert.ok(!equalAnswer('','0'));assert.ok(!equalAnswer('1/0','0'));assert.ok(!equalAnswer('50%','50'));});
test('first independent success rewards once only',()=>{let s=initialState();recordAnswer(s,'q',true,false,100);assert.equal(s.coins,10);recordAnswer(s,'q',true,false,200);assert.equal(s.coins,10);});
test('hinted answer is not independent mastery; later independent success is',()=>{let s=initialState();recordAnswer(s,'q',true,true,100);assert.equal(s.coins,0);assert.equal(s.records.q.mastered,false);recordAnswer(s,'q',true,false,200);assert.equal(s.coins,10);});
test('wrong answer schedules review; correction keeps delayed review pending',()=>{let s=initialState();recordAnswer(s,'q',false,false,100);assert.ok(s.records.q.due);recordAnswer(s,'q',true,false,200);assert.equal(s.records.q.review,true);recordAnswer(s,'q',true,false,200+3*86400000);assert.equal(s.records.q.review,false);});
