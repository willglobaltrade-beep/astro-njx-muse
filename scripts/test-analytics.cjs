const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const source=fs.readFileSync(require('node:path').join(__dirname,'../public/fenvi-analytics.js'),'utf8');
function harness(choice,path='/de/quote/',search='?mode=quick&model=FENVI-CS-0005&private=TEST_CUSTOMER_ADDRESS') {
 class Element { constructor(closest={}){this.map=closest;} closest(k){return this.map[k]||null;} }
 const callbacks={},storage={},timers=new Map(),loaders=[];let timerId=0;
 const form=new Element();form.dataset={inquiry:'quick'};form.hidden=false;
 const banner={hidden:true,querySelector:()=>({focus(){}})};
 const location={origin:'https://fenvi.fun',pathname:path,search,href:'https://fenvi.fun'+path+search,hostname:'fenvi.fun',reload(){}};
 const document={getElementById:()=>banner,documentElement:{lang:'de'},title:'FENVI quote',referrer:'https://fenvi.fun/de/catalog/?q=PRIVATE_TEST',head:{appendChild:x=>loaders.push(x)},createElement:()=>({}),querySelector:s=>s==='form[data-inquiry]:not([hidden])'&&path.endsWith('/quote/')?form:null,addEventListener:(type,cb)=>(callbacks[type]??=[]).push(cb)};
 if(choice)storage['fenvi-analytics-consent-v1']=JSON.stringify({choice,at:Date.now()});
 const window={addEventListener(){}},ctx={Element,URL,URLSearchParams,document,window,location,localStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v},setTimeout:(fn)=>{const id=++timerId;timers.set(id,fn);return id},clearTimeout:id=>timers.delete(id),Date,Set,WeakSet};
 vm.runInNewContext(source,ctx);
 const ev=()=>window.dataLayer.filter(x=>x[0]==='event').map(x=>({name:x[1],fields:x[2]}));
 const fire=(type,target)=>{for(const f of callbacks[type]||[])f({target})};
 const field=new Element({'form[data-inquiry]':form});field.value='CUSTOMER_ADDRESS';
 return {ev,fire,field,window,form,loaders,timers,Element,ctx};
}
let h=harness('reject');
h.fire('input',h.field);
assert.equal(h.window.fenviTrackQuoteHandoff('quick','whatsapp',()=>{}),false);
assert.equal(h.ev().length,0);assert.equal(h.loaders.length,0);
h=harness(null);assert.equal(h.loaders.length,0);assert.equal(h.ev().length,0);
h=harness('accept');
assert.equal(h.loaders.length,1);
assert.equal(h.ev().map(x=>x.name).join(','),'page_view,quote_form_view');
h.fire('input',h.field);h.fire('change',h.field);
assert.equal(h.ev().filter(x=>x.name==='quote_form_start').length,1);
assert.equal(h.window.fenviTrackQuoteHandoff('invalid','email',()=>{}),false);
assert.equal(h.window.fenviTrackQuoteHandoff('custom','email',()=>{}),false);
let navigated=0;assert.equal(h.window.fenviTrackQuoteHandoff('quick','whatsapp',()=>navigated++),true);
let q=h.ev().at(-1);assert.equal(q.name,'quote_handoff');assert.equal(q.fields.contact_channel,'whatsapp');assert.equal(q.fields.inquiry_type,'quick');
assert.equal(q.fields.item_id,'FENVI-CS-0005');assert.equal(q.fields.site_language,'de');
q.fields.event_callback();q.fields.event_callback();for(const f of h.timers.values())f();assert.equal(navigated,1);
assert(!JSON.stringify(h.ev()).includes('TEST_CUSTOMER_ADDRESS'));assert(!JSON.stringify(h.ev()).includes('PRIVATE_TEST'));assert(!JSON.stringify(h.ev()).includes('CUSTOMER_ADDRESS'));
assert.equal(q.fields.page_location,'https://fenvi.fun/de/quote/');
h=harness('accept','/es/quote/','?mode=custom&model=malicious-user-data');h.form.dataset.inquiry='custom';
assert.equal(h.window.fenviTrackQuoteHandoff('custom','email',()=>navigated++),true);
q=h.ev().at(-1);assert.equal(q.fields.contact_channel,'email');assert.equal(q.fields.inquiry_type,'custom');assert.equal(q.fields.item_id,undefined);
for(const f of [...h.timers.values()])f();assert.equal(navigated,2);
h=harness('accept','/products/fenvi-cs-0005/','');
for(const [name,href] of [['whatsapp_click','https://wa.me/8613825495248?text=PRIVATE_TEST'],['email_click','mailto:sales@fenvi.fun?body=PRIVATE_TEST']]){
 const link=new h.Element();link.getAttribute=()=>href;const el=new h.Element({'a[href]':link});h.fire('click',el);
 const q=h.ev().at(-1);assert.equal(q.name,name);assert(!JSON.stringify(q).includes('PRIVATE_TEST'));
}
assert.equal(h.ev().filter(x=>x.name==='quote_handoff').length,0);
assert.equal(h.ev().filter(x=>x.name==='request_quote').length,0);
console.log('PASS: denied/unset consent, quote view/start once, validated mode & channel, callback + timeout single navigation, direct links, no private URL/field data.');

// Run the actual inquiry-page handler with inert destination and test-only values.
const quoteSource=fs.readFileSync(require('node:path').join(__dirname,'../src/pages/quote.astro'),'utf8').match(/<script is:inline>([\s\S]*?)<\/script>/)[1];
function submission(mode,channel,valid,consent){
  const entries=[['Product','TEST MODEL'],['Quantity','1'],['Country','TEST COUNTRY'],['Delivery address','TEST_ONLY_ADDRESS']];
  const map=new Map(entries.map(([name,value])=>[name,{value}]));
  let handle;let tracked=[];let nav=[];let callback;
  const form={dataset:{inquiry:mode,email:'sales@fenvi.fun',whatsapp:'https://wa.me/8613825495248'},elements:{namedItem:name=>map.get(name)},reportValidity:()=>valid,addEventListener:(event,fn)=>{if(event==='submit')handle=fn}};
  const location={search:'?mode='+mode,set href(value){nav.push(value)}};
  const window={fenviTrackQuoteHandoff:(type,channel,proceed)=>{if(!consent)return false;tracked.push({type,channel});callback=proceed;return true}};
  const document={querySelectorAll:selector=>selector==='form[data-inquiry]'?[form]:[]};
  class FormData{entries(){return entries[Symbol.iterator]()}}
  vm.runInNewContext(quoteSource,{URLSearchParams,URL,location,window,document,FormData,setTimeout:()=>1});
  const submit=()=>handle({preventDefault(){},submitter:{value:channel}});
  submit();submit();if(callback){callback();callback();}
  return {tracked,nav};
}
for(const mode of ['quick','custom'])for(const channel of ['whatsapp','email']){
 let result=submission(mode,channel,true,true);
 assert.equal(result.tracked.length,1);
 assert.equal(result.tracked[0].type,mode);assert.equal(result.tracked[0].channel,channel);
 assert.equal(result.nav.length,1);
 assert(result.nav[0].startsWith(channel==='email'?'mailto:':'https://wa.me/'));
 assert(result.nav[0].includes('TEST_ONLY_ADDRESS')); // Customer draft only, never analytics.
 assert(!JSON.stringify(result.tracked).includes('TEST_ONLY_ADDRESS'));
 result=submission(mode,channel,false,true);assert.equal(result.tracked.length,0);assert.equal(result.nav.length,0);
 result=submission(mode,channel,true,false);assert.equal(result.tracked.length,0);assert.equal(result.nav.length,1);
}
console.log('PASS: 12 inquiry scenarios; both form types/channels, invalid submissions, no-consent navigation, duplicate-click protection and private data isolation.');
// Campaign tracking: only approved campaign metadata is sent after opt-in.
const tagged='?utm_source=fenvi_sales&utm_medium=email&utm_campaign=de_outreach_202701&utm_content=batch_001';
h=harness('accept','/de/ratgeber/huepfburgen-kaufen-deutschland/',tagged+'&email=PRIVATE_EMAIL&gclid=PRIVATE_CLICK_ID&foo=SECRET');
let page=h.ev().find(e=>e.name==='page_view');
assert.equal(page.fields.page_location,'https://fenvi.fun/de/ratgeber/huepfburgen-kaufen-deutschland/'+tagged);
const sets=Object.fromEntries(h.window.dataLayer.filter(a=>a[0]==='set'&&typeof a[1]==='string').map(a=>[a[1],a[2]]));
assert.deepEqual(sets,{campaign_source:'fenvi_sales',campaign_medium:'email',campaign_name:'de_outreach_202701',campaign_content:'batch_001'});
assert(!JSON.stringify(h.window.dataLayer).includes('PRIVATE_EMAIL'));
assert(!JSON.stringify(h.window.dataLayer).includes('PRIVATE_CLICK_ID'));
assert(!JSON.stringify(h.window.dataLayer).includes('SECRET'));
for(const [source,medium] of [['fenvi_sales','email'],['facebook','social'],['whatsapp','messaging']]){
  for(const [market,path] of [['de','/de/ratgeber/huepfburgen-kaufen-deutschland/'],['mx','/es/guias/comprar-inflables-mexico/']]){
    const qs='?utm_source='+source+'&utm_medium='+medium+'&utm_campaign='+market+'_outreach_202701';
    const q=harness('accept',path,qs);
    assert.equal(q.ev().find(e=>e.name==='page_view').fields.page_location,'https://fenvi.fun'+path+qs);
    assert(q.window.dataLayer.some(a=>a[0]==='set'&&a[1]==='campaign_name'&&a[2]===market+'_outreach_202701'));
  }
}
for(const qs of [
  '?utm_source=private%40email.invalid&utm_medium=email&utm_campaign=de_outreach_202701',
  '?utm_source=fenvi_sales&utm_medium=email&utm_campaign=private_data',
  '?utm_source=fenvi_sales&utm_medium=social&utm_campaign=de_outreach_202701',
  '?utm_source=fenvi_sales&utm_medium=email&utm_campaign=de_outreach_202713',
  '?utm_source=fenvi_sales&utm_medium=email&utm_campaign=de_outreach_202701%0A',
  tagged+'&utm_source=duplicate',
  '?utm_source=fenvi_sales&utm_medium=email',
]){
  const q=harness('accept','/de/',qs);
  assert.equal(q.ev().find(e=>e.name==='page_view').fields.page_location,'https://fenvi.fun/de/');
  assert(!q.window.dataLayer.some(a=>a[0]==='set'&&typeof a[1]==='string'&&a[1].startsWith('campaign_')));
}
h=harness('accept','/es/',tagged.replace('batch_001','private%40email.invalid'));
assert.equal(h.ev().find(e=>e.name==='page_view').fields.page_location,'https://fenvi.fun/es/'+tagged.split('&utm_content=')[0]);
assert(!JSON.stringify(h.window.dataLayer).includes('private'));
for(const choice of ['reject',null]){
  h=harness(choice,'/de/',tagged);
  assert.equal(h.ev().length,0);
  assert.equal(h.loaders.length,0);
  assert(!h.window.dataLayer.some(a=>a[0]==='set'&&typeof a[1]==='string'&&a[1].startsWith('campaign_')));
}
h=harness('accept','/de/quote/',tagged+'&mode=quick&model=FENVI-CS-0005');
assert(h.window.fenviTrackQuoteHandoff('quick','email',()=>{}));
assert.equal(h.ev().at(-1).fields.page_location,'https://fenvi.fun/de/quote/'+tagged);
assert.equal(h.ev().at(-1).fields.item_id,'FENVI-CS-0005');
console.log('PASS: 6 market/channel combinations, valid batch tracking, duplicate/invalid/unknown UTM rejection, no personal data, no consent/no attribution, quote handoff on tagged page.');
