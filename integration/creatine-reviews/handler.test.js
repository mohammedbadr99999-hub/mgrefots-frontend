import test from 'node:test';
import assert from 'node:assert/strict';
import { createHandler } from './handler.js';

test('reviews persist by variant, without publishing connection details',async()=>{
  const data=new Map();
  const storage={
    async list({prefix,limit}) {
      const matching=[...data.keys()].filter(k=>k.startsWith(prefix)).sort();
      return {blobs:matching.slice(0,limit).map(pathname=>({pathname})),hasMore:matching.length>limit};
    },
    async get(path){return {statusCode:200,stream:new Response(data.get(path)).body}},
    async put(path,value,options){
      assert.equal(options.access,'private');assert.equal(options.allowOverwrite,false);
      if(data.has(path))throw Error('Blob already exists');
      data.set(path,value);
    },
  };
  let date=Date.parse('2026-12-08T10:00:00Z');
  const handler=createHandler(storage,{secret:'test-only',now:()=>date});
  const call=async(method, body, product='creatine', origin='https://example.test')=>{
    const res={setHeader(){},status(code){this.code=code;return this},json(value){return {status:this.code,value}}};
    return handler({method,body,query:{product},headers:{host:'example.test',origin,'content-type':'application/json'},socket:{remoteAddress:'192.0.2.1'}},res);
  };
  const review={stars:4,reaction:'like',name:'Test',comment:'Mixed well'};
  assert.deepEqual((await call('GET')).value.reviews,[]);
  assert.equal((await call('POST',{...review,stars:6})).status,400);
  assert.equal((await call('POST',{...review,comment:'https://example.test'})).status,400);
  assert.equal((await call('POST',review,'creatine','https://outside.test')).status,403);
  assert.equal((await call('POST',review,'not-creatine')).status,400);
  assert.equal((await call('POST',review)).status,201);
  assert.equal((await call('POST',review)).status,429);
  assert.deepEqual((await call('GET',null,'creatine-150g')).value.reviews,[]);
  date+=10*60*1000;
  assert.equal((await call('POST',{stars:1})).status,201);
  const {reviews}=(await call('GET')).value;
  assert.deepEqual(reviews.map(x=>x.stars),[1,4]);
  assert.equal(reviews[1].comment,'Mixed well');
  assert.ok(!JSON.stringify(reviews).includes('192.0.2.1'));
});

test('unconfigured storage is unavailable rather than a fake empty review list', async()=>{
  const res={setHeader(){},status(code){this.code=code;return this},json(value){return {status:this.code,value}}};
  assert.equal((await createHandler({})({method:'GET',query:{product:'creatine'}},res)).status,503);
});
