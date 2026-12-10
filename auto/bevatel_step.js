/* Bevatel step (10 Dec, hridya rule 10: re-read the Bevatel list on every refresh). Run in a chat.bevatel.com tab. Read only.
   Reads every contact (time = Riyadh "YYYY-MM-DD HH:MM") + daily metrics; sends contacts of the last 45 days (partial) and the totals.
   Result: window.__bv = "BVQ OK ..." and window.__bu = NINEHEALTH address carrying the data. */
await new Promise(r=>setTimeout(r,2000));window.__bv="RUN";(async function(){try{var ck=(document.cookie.split("; ").filter(function(x){return x.indexOf("bevatel_a_session_info=")===0})[0]||"");var si=JSON.parse(decodeURIComponent(ck.split("=").slice(1).join("=")||"{}"));if(!si["access-token"])throw new Error("Bevatel is not logged in in this browser");
var acc="40265",H={"access-token":si["access-token"],client:si.client,uid:si.uid,"token-type":"Bearer",expiry:si.expiry,Accept:"application/json"};
var f0=await (await fetch("/api/v1/accounts/"+acc+"/contacts?page=1&sort=created_at",{headers:H})).json();var pages=(f0.meta&&f0.meta.total_pages)||1,out=[],next=1,fail=0,nop=0;
var iso=function(t){return new Date((+t+3*3600)*1000).toISOString().slice(0,16).replace("T"," ")};
async function w(){while(next<=pages){var p=next++,ok=0;for(var t=0;t<3&&!ok;t++){try{var j=await (await fetch("/api/v1/accounts/"+acc+"/contacts?page="+p+"&sort=created_at",{headers:H})).json();(j.payload||[]).forEach(function(x){if(x.phone_number)out.push([String(x.phone_number),iso(x.created_at),""]);else nop++});ok=1}catch(e){}}if(!ok)fail++}}
await Promise.all([w(),w(),w(),w(),w(),w(),w(),w()]);if(fail)throw new Error(fail+" Bevatel pages failed");
var met={},since=Math.floor(Date.UTC(2023,0,1)/1000),until=Math.floor(Date.now()/1000),nc={};
for(var mk of ["conversations_count","incoming_messages_count","outgoing_messages_count","resolutions_count"]){var r=await (await fetch("/api/v2/accounts/"+acc+"/reports?metric="+mk+"&type=account&since="+since+"&until="+until+"&group_by=day&timezone_offset=3",{headers:H})).json();met[mk]={};(Array.isArray(r)?r:[]).forEach(function(x){if(x.value)met[mk][iso(x.timestamp).slice(0,10)]=+x.value})}
out.forEach(function(c){var d=c[1].slice(0,10);nc[d]=(nc[d]||0)+1});met.new_contacts=nc;var ds0=Object.keys(met.conversations_count).sort()[0]||"";met.from=ds0?new Date(ds0+"T00:00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}):"—";met.at=new Date().toLocaleString("en-GB",{day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit",timeZone:"Asia/Riyadh"});
var cut=new Date(Date.now()+108e5-45*864e5).toISOString().slice(0,10);
var msg={type:"albaBevatel",at:Date.now(),partial:true,total:(f0.meta&&f0.meta.count)||null,nophone:nop,read:out.length,contacts:out.filter(function(c){return c[1]>=cut}),metrics:met};
window.__bu="https://alba.ninehealth.net/reports/services#albaBevatel="+encodeURIComponent(JSON.stringify(msg));
window.__bv="BVQ OK read "+out.length+" no phone "+nop+" total "+msg.total+" sent "+msg.contacts.length}catch(e){window.__bv="ERR "+e}})();
for(var i=0;i<40&&window.__bv==="RUN";i++)await new Promise(r=>setTimeout(r,1000));window.__bv
