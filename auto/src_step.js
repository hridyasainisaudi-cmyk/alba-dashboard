// Lead platform step (27 Dec, hridya): run on app.hatif.io before the Hatif contacts step. Read-only.
// For new Hatif contacts (last 2 days) finds their WhatsApp chat, reads the first messages:
// Meta "Message via ad" card -> ig (instagram.com) / fb (fb.me, facebook.com) / meta (other, e.g. wa.me);
// prefilled tag (ALBA-WEB) -> web, (ALBA-G...) -> google, (ALBA-SNAP) -> snap, (ALBA-TT) -> tiktok, (ALBA-META) -> meta, (ALBA-SEO) -> web.
// window.__srcPh = {last9phone:code} goes to NINEHEALTH with the Hatif contacts (hash), so nh_step counts platforms on the SAME new contacts as the funnel (F.srcD).
// Cache in localStorage albaSrcV1 {contactId:[riyadhDay,code]}; result window.__src = {day:{code:n}} (last 45 days).
window.__srcSt="RUN";(async function(){try{
var s=await (await fetch("/api/auth/session")).json().catch(function(){return {}});if(!s||!s.accessToken)throw new Error("LOGOUT");
var H={Authorization:"Bearer "+s.accessToken,Accept:"application/json"},B=["https://api.hatif.io","https://api.voxa.sa"];
async function F(p,o){for(var b of B){for(var k=0;k<2;k++){try{var r=await fetch(b+p,Object.assign({headers:H},o||{}));if(r.ok)return await r.json();if(r.status==404||r.status==405)break}catch(e){}await new Promise(function(r){setTimeout(r,800)})}}return null}
var now=Date.now()+108e5,day=function(ct){var t=Date.parse(/Z|[+-]\d\d:?\d\d$/.test(ct)?ct:ct+"Z");return new Date(t+108e5).toISOString().slice(0,10)};
var SC={};try{SC=JSON.parse(localStorage.getItem("albaSrcV1")||"{}")}catch(e){}
var cut2=new Date(now-2*864e5).toISOString().slice(0,10),recent=[],PH={},OLDNC=[];
for(var k=0;k<20;k++){var j=await F("/v1/contacts?SkipCount="+(k*1000)+"&MaxResultCount=1000");if(!j)throw new Error("contacts API failed");var d=j.id||j;(d.items||[]).forEach(function(x){if(!x.isHidden&&x.phoneNumber){var ph=String(x.phoneNumber).replace(/\D/g,"").slice(-9);PH[x.id]=ph;var dd=day(String(x.creationTime||""));if(dd>=cut2&&!(x.id in SC))recent.push([x.id,dd,String(x.creationTime||"")]);else if(dd>="2026-12-26"&&!(x.id in SC))OLDNC.push([x.id,dd])}});if((d.items||[]).length<1000)break}
var need={};recent.forEach(function(c){need[c[0]]=c[1]});var map={},left=recent.length,chs=(await F("/v1/channels"))||[];chs=(chs.items||chs).filter(function(c){return c.type==3}).map(function(c){return c.id});
var oldest=new Date(Date.now()-3*864e5).toISOString();
for(var ch of chs){for(var sk=0;sk<1000&&left>0;sk+=100){var j=await F("/v2/conversations/"+ch+"/search",{method:"POST",headers:Object.assign({"Content-Type":"application/json"},H),body:JSON.stringify({maxResultCount:100,skipCount:sk})});if(!j||!j.items)break;j.items.forEach(function(x){if(need[x.contactId]&&!map[x.contactId]){map[x.contactId]=x.id;left--}});if(j.items.length<100||j.items.every(function(x){return (x.lastActivityAt||"")<oldest}))break}}
var done=0;
for(var cid in map){if(done>=80)break;var t=await F("/v2/conversations/"+map[cid]+"/timeline?SkipCount=0&MaxResultCount=50");if(!t)continue;done++;
var ev=Array.isArray(t)?t:(t.items||Object.values(t).find(Array.isArray)||[]);var a=ev.find(function(e){return e.adReferral});var code="";
if(a){var u=String(a.adReferral.sourceUrl||"");code=/instagram\./i.test(u)?"ig":/fb\.me|facebook\./i.test(u)?"fb":"meta"}
else{var tx=ev.filter(function(e){return e.direction==1}).map(function(e){return e.body||""}).join(" ");var m=tx.match(/ALBA-([A-Z]+)/i);if(m){var g=m[1].toUpperCase();code=g=="WEB"?"web":/^G/.test(g)?"google":/^SN/.test(g)?"snap":/^ME/.test(g)?"meta":/^T/.test(g)?"tiktok":/^IG|^INS/.test(g)?"ig":/^F/.test(g)?"fb":/^X$|^TW/.test(g)?"x":/^Y/.test(g)?"yt":/^L/.test(g)?"li":"web"}}
SC[cid]=[need[cid],code||"wa"]}
/* 29 Dec (hridya: how many leads came by WhatsApp): a new contact with a WhatsApp chat = "wa" (if no ad card or tag), one with NO WhatsApp chat = "call" (first contact by phone call). Only when the WhatsApp channel search worked, and only for contacts older than 30 min. */
if(chs.length){var t30=Date.now()-18e5;recent.forEach(function(c){if(map[c[0]]||c[0] in SC)return;var tt=Date.parse(/Z|[+-]\d\d:?\d\d$/.test(c[2])?c[2]:c[2]+"Z");if(!isNaN(tt)&&tt<t30)SC[c[0]]=[c[1],"call"]});OLDNC.forEach(function(c){SC[c[0]]=[c[1],"call"]})}
var cut=new Date(now-120*864e5).toISOString().slice(0,10);for(var x in SC)if(SC[x][0]<cut)delete SC[x];
localStorage.setItem("albaSrcV1",JSON.stringify(SC));
var cut45=new Date(now-45*864e5).toISOString().slice(0,10),R={},RP={};for(var x in SC){var v=SC[x];if(v[0]<cut45)continue;v=[v[0],v[1]||"wa"];R[v[0]]=R[v[0]]||{};R[v[0]][v[1]]=(R[v[0]][v[1]]||0)+1;if(PH[x])RP[PH[x]]=v[1]}
window.__src=R;window.__srcPh=RP;window.__srcSt="OK old "+OLDNC.length+" new "+recent.length+" chats "+Object.keys(map).length+" read "+done}catch(e){window.__src=null;window.__srcSt="ERR "+e}})();
