/* Alba Dental Clinics: hourly refresh step 2. Run in the NINEHEALTH tab (alba.ninehealth.net) after hatif_step.js opened it.
   Read-only: reads NINEHEALTH, updates the browser cache (IndexedDB albaOwner), then puts a compressed export on the page for the session to read. */
window.__autoSt="RUN";(async function(){try{
var TPL="";var KEY="albaOwnerCacheV1",W=1;
/* 20 Dec (hridya): NINEHEALTH rate limit. Every NINEHEALTH request goes one at a time, at least 1.5 s apart. On 429 (too many requests) the step stops at once and the last good data is kept. */
var AQ=Promise.resolve(),ALAST=0,A429=false,ALOGIN=false,AGAP=1500,ANUM=0;var sleep=function(t){return new Promise(function(r){setTimeout(r,t)})};
function af(u,o){var p=AQ.then(async function(){if(A429)throw new Error("ALBA429");var w=ALAST+AGAP-Date.now();if(w>0)await sleep(w);var r;try{ANUM++;r=await fetch(u,o)}finally{ALAST=Date.now()}if(r.status===429){A429=true;throw new Error("ALBA429")}if(r.redirected&&/\/login/.test(r.url)){A429=true;ALOGIN=true;throw new Error("ALBALOGIN")}return r});AQ=p.catch(function(){});return p}
function aq(fn){var p=AQ.then(async function(){if(A429)throw new Error("ALBA429");var w=ALAST+AGAP-Date.now();if(w>0)await sleep(w);try{return await fn()}finally{ALAST=Date.now()}});AQ=p.catch(function(){});return p}


var hd=document.createElement("div");hd.id="alba-owner-host";hd.style.display="none";hd.innerHTML='<span id="ao-st"></span><span id="ao-src"></span><button id="ao-rf"></button><iframe id="ao-fr"></iframe>';document.body.appendChild(hd);
var g=function(i){return document.getElementById(i)};var busy=false;function render(){}
function takeHatif(m){if(!C||!m||m.type!=="albaHatif"||!m.contacts)return;if(m.partial&&C.hc&&C.hc.length){/* recent contacts only (a full list is too long for the address bar): add phones not seen before */var have={};C.hc.forEach(function(c){have[c[0]]=1});var at={};C.hc.forEach(function(c,i){at[c[0]]=i});m.contacts.forEach(function(c){if(!have[c[0]]){C.hc.push(c);have[c[0]]=1;at[c[0]]=C.hc.length-1}else{var o=C.hc[at[c[0]]];if(o&&String(o[1]).length<16&&String(c[1]).slice(0,10)===String(o[1]).slice(0,10))o[1]=c[1]}})}else C.hc=m.contacts;C.hcAt=m.at;if(m.src){C.hsrc=C.hsrc||{};for(var sk in m.src)C.hsrc[sk]=m.src[sk]}/* 27 Dec: lead platform per phone from Hatif src_step */PG.Hatif=100;PGT.Hatif="read "+new Date().toLocaleTimeString("en",{hour:"numeric",minute:"2-digit"});pgShow();save(C);render();st("Hatif contacts updated ("+m.contacts.length+")",null)}
function takeBevatel(m){if(!C||!m||m.type!=="albaBevatel"||!m.contacts)return;if(m.partial&&C.bc&&C.bc.length){var k=function(c){return String(c[0])+"|"+String(c[1]).slice(0,10)},have={};C.bc.forEach(function(c,i){have[k(c)]=i});m.contacts.forEach(function(c){var i=have[k(c)];if(i==null){C.bc.push(c);have[k(c)]=C.bc.length-1}else C.bc[i]=c})}else C.bc=m.contacts;if(m.total!=null)C.bcTot=m.total;if(m.nophone!=null)C.bcNoPh=m.nophone;if(m.metrics)C.bm=m.metrics;C.bcAt=m.at;save(C);try{render()}catch(e){}window.__bvTaken=m.contacts.length}
var PG={NINEHEALTH:0,Hatif:-1,Bevatel:100,PL:-1},PGT={},PERF={};
var SRCC={PL:["P&L (Gmail)","#ffd166"],Hatif:["Hatif","#5ec8ff"],Bevatel:["Bevatel","#c9a7ff"],NINEHEALTH:["NINEHEALTH","#3df28a"]};
function pgShow(){var h="";["PL","Hatif","Bevatel","NINEHEALTH"].forEach(function(k){var v=PG[k],c=SRCC[k];var w=v<0?0:v;h+='<span title="'+c[0]+'" style="display:inline-flex;align-items:center;gap:5px;font-size:12px"><span style="color:'+c[1]+'">'+c[0]+'</span><span style="display:inline-block;width:56px;height:9px;border-radius:6px;background:#243052;overflow:hidden"><i style="display:block;height:100%;width:'+w+'%;background:'+c[1]+'"></i></span><b style="color:#fff;min-width:30px">'+(v<0?"–":v+"%")+'</b></span>'});var el=g("ao-src");if(el)el.innerHTML=h;
 try{var fw=g("ao-fr").contentWindow;if(fw&&fw.albaSrc)fw.albaSrc({nh:{p:PG.NINEHEALTH,t:PGT.NINEHEALTH||""},hatif:PG.Hatif<0?null:{p:PG.Hatif,t:PGT.Hatif||""}})}catch(e){}}
window.__albaPL=function(p){p=Math.round(p);if(PG.PL===p)return;PG.PL=p;pgShow()};
function st(t,p){g("ao-st").textContent=t;if(p!=null){PG.NINEHEALTH=Math.max(0,Math.min(100,Math.round(p*100)));pgShow()}}
function pad(n){return String(n).padStart(2,"0")}
function num(s){return parseFloat(String(s).replace(/[^\d.-]/g,""))||0}
/* 1 Jan 2027: day numbers keep counting from 1 Jan 2026 (base year), so 2027 days follow 2026 days and the 2026 history stays. Months count on too: 13 = Jan 2027. */
var now=new Date(),Y=2026,NY=now.getFullYear(),D0=Date.UTC(Y,0,1);
var di=function(s){return Math.round((Date.UTC(+s.slice(0,4),+s.slice(5,7)-1,+s.slice(8,10))-D0)/864e5)};
var ds=function(i){return new Date(D0+i*864e5).toISOString().slice(0,10)};
var ym=function(m){return (Y+Math.floor((m-1)/12))+"-"+pad((m-1)%12+1)+"-01"};
var mOf=function(i){var d=new Date(D0+i*864e5);return (d.getUTCFullYear()-Y)*12+d.getUTCMonth()+1};
var mStart=function(m){return di(ym(m))};
var mEnd=function(m){return mStart(m+1)-1};
var T=di(NY+"-"+pad(now.getMonth()+1)+"-"+pad(now.getDate())),CM=mOf(T),YS=di(NY+"-01-01");
var tok=(document.querySelector('meta[name="csrf-token"]')||{}).content||"";
function post(u,o){return af(u,{method:"POST",credentials:"same-origin",headers:{"X-CSRF-TOKEN":tok,"X-Requested-With":"XMLHttpRequest","Content-Type":"application/x-www-form-urlencoded; charset=UTF-8","Accept":"application/json"},body:new URLSearchParams(o)}).then(function(r){if(!r.ok)throw new Error("HTTP "+r.status);return r.json()})}
function get(u){return af(u,{credentials:"same-origin",headers:{"Accept":"application/json"}}).then(function(r){if(!r.ok)throw new Error("HTTP "+r.status);return r.json()})}
async function pool(jobs,fn,label,p0,p1){var i=0,done=0;async function w(){while(i<jobs.length){var j=jobs[i++];for(var t=0;t<3;t++){try{await fn(j);break}catch(e){if(t==2)console.warn("ALBA Owner",label,e)}}done++;if(done%10==0||done==jobs.length)st(label+" "+done+" of "+jobs.length,p0+(p1-p0)*done/jobs.length)}}var ws=[];for(var k=0;k<W;k++)ws.push(w());await Promise.all(ws)}
function fresh(){return {year:Y,tot:{},md:{},dm:{},cal:{},sv:{},svM:{},codes:{},docs:{},dash:{},ev:{},full:false}}
function idb(){return new Promise(function(ok,no){var r=indexedDB.open("albaOwner",1);r.onupgradeneeded=function(){r.result.createObjectStore("c")};r.onsuccess=function(){ok(r.result)};r.onerror=function(){no(r.error)}})}
async function loadC(){try{var db=await idb();var c=await new Promise(function(ok){var t=db.transaction("c").objectStore("c").get(KEY);t.onsuccess=function(){ok(t.result)};t.onerror=function(){ok(null)}});if(c&&c.year===Y)return c}catch(e){console.warn("ALBA: no saved copy",e)}
 try{var c2=JSON.parse(localStorage.getItem(KEY)||"null");if(c2&&c2.year===Y)return c2}catch(e){}return fresh()}
function save(c){idb().then(function(db){var tx=db.transaction("c","readwrite");tx.objectStore("c").put(c,KEY)}).catch(function(e){console.warn("ALBA Owner: could not save cache",e)});try{localStorage.removeItem(KEY)}catch(e){}}
function loadXLSX(){return new Promise(function(ok,no){if(window.XLSX)return ok();var s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";s.onload=ok;s.onerror=function(){no(new Error("could not load the Excel reader"))};document.head.appendChild(s)})}
function lists(){return new Promise(function(ok){var f=document.createElement("iframe");f.style.cssText="position:absolute;width:1px;height:1px;left:-9999px;top:0;border:0";f.src="/reports/services";document.body.appendChild(f);var t0=Date.now();var iv=setInterval(function(){var d=null;try{d=f.contentDocument}catch(e){}var ok2=d&&d.querySelectorAll("#select_services option").length>5&&d.querySelectorAll("#select_doctors option").length>2;if(ok2||Date.now()-t0>25000){clearInterval(iv);var c=document.createElement("div");if(d){["#select_doctors","#select_services"].forEach(function(q){var el=d.querySelector(q);if(el)c.appendChild(el.cloneNode(true))})}f.remove();ok(c)}},500)})}

if(location.hash.indexOf("#albaHatif=")===0){try{var hm0=JSON.parse(decodeURIComponent(location.hash.slice(11)));history.replaceState(null,"",location.pathname);setTimeout(function w(){if(!C)return setTimeout(w,200);takeHatif(hm0)},0)}catch(e){}}
if(location.hash.indexOf("#albaBevatel=")===0){try{var bm0=JSON.parse(decodeURIComponent(location.hash.slice(13)));history.replaceState(null,"",location.pathname);0}catch(e){}}
async function run(firstOpen){
 if(busy)return;busy=true;g("ao-rf").disabled=true;var t00=Date.now();PERF={};
 var tm=function(k){var t=Date.now();return function(){PERF[k]=Math.round((Date.now()-t)/100)/10}};
 if(!Object.keys(C.sv).length)C.svM={};
 /* a normal refresh re-reads the last 7 days (covers holidays and late changes); older days are kept.
    Once a day, older months are checked against NINEHEALTH and only the days that changed are read again. */
 var full=!C.full,daily=full||C.chkDay!==T;
 /* 20 Dec (hridya): data already read today is not read again. The first run of the day re-reads the last 7 days; later runs read today only. */
 var from=full?0:(daily?Math.max(0,Math.min(T-6,C.T==null?T:C.T)):T),fromM=mOf(from);
 var WT={lists:3,cal:10,svc:8,pts:5,subs:4,pay:8,rf:4,chk:8,money:40,dm:10},PR={},LB="";
 var prog=function(k,f,label){PR[k]=Math.max(0,Math.min(1,f));if(label)LB=label;var t=0,w=0;Object.keys(WT).forEach(function(x){w+=WT[x];t+=WT[x]*(PR[x]||0)});st(LB,Math.min(0.99,t/w))};
 var skip=function(k){prog(k,1)};
 async function pool2(jobs,fn,label,key){var i=0,done=0;if(!jobs.length){skip(key);return}async function w(){while(i<jobs.length){var j=jobs[i++];for(var t=0;t<3;t++){try{await fn(j);break}catch(e){if(t==2)console.warn("ALBA Owner",label,e)}}done++;if(done%5==0||done==jobs.length)prog(key,done/jobs.length,label+" "+done+" of "+jobs.length)}}var ws=[];for(var k=0;k<W;k++)ws.push(w());await Promise.all(ws)}
 try{
  PGT.NINEHEALTH="reading…";
  if(!tok){var h=await (await af("/admin/home",{credentials:"same-origin"})).text();var m=h.match(/name="csrf-token" content="([^"]+)"/);tok=m?m[1]:""}
  prog("lists",0,full?"First full load of "+Y+" (one time, about 5 minutes). After this only the last 7 days are read.":(daily?"New day: reading today and checking older months once…":"Reading today…"));
  /* doctors and services lists: once a day */
  var e0=tm("lists"),docIds=C.docIds||[],sIds=C.sIds||[];
  if(daily||!docIds.length||!sIds.length){
   var page=await aq(lists);
   var dI=[].slice.call(page.querySelectorAll('#select_doctors option')).map(function(o){if(o.value!=="0")C.docs[o.value]=C.docs[o.value]||o.textContent.trim();return o.value}).filter(function(v){return v&&v!=="0"});
   var sOpts=[].slice.call(page.querySelectorAll("#select_services option")).filter(function(o){return o.value&&o.value!=="0"}),sI=sOpts.map(function(o){return o.value});
   sOpts.forEach(function(o){var t=o.textContent.trim(),mm=t.match(/\(([^()]*)\)\s*$/),code=mm?mm[1].trim():"";if(code&&!C.codes[code])C.codes[code]=t.replace(/\(([^()]*)\)\s*$/,"").split("-")[0].trim()});
   if(dI.length)C.docIds=docIds=dI;if(sI.length)C.sIds=sIds=sI;if(!docIds.length)docIds=Object.keys(C.docs);
   /* doctor schedules (weekly), read-only page */
   try{var shd=new DOMParser().parseFromString(await (await af("/admin/doctor-schedules-calendar",{credentials:"same-origin"})).text(),"text/html");var DNx={Sunday:0,Monday:1,Tuesday:2,Wednesday:3,Thursday:4,Friday:5,Saturday:6};
    var SC=[].slice.call(shd.querySelectorAll("table.sched-grid .sched-chip")).filter(function(c){return c.getAttribute("data-status")==="enabled"}).map(function(c){var tr=c.closest("tr"),bb=c.closest("[data-branch]"),m=((c.querySelector(".chip-meta")||c).textContent||"").match(/(\d\d):(\d\d)\s*[-–]\s*(\d\d):(\d\d)/);return [bb?+bb.getAttribute("data-branch"):0,DNx[(tr.firstElementChild.textContent||"").trim()],+c.getAttribute("data-doctor"),+c.getAttribute("data-clinic"),m?(+m[1]*60+ +m[2]):900,m?(+m[3]*60+ +m[4]):1350]}).filter(function(x){return x[0]&&x[1]!=null});
    if(SC.length){C.sched=SC;C.schedAt=Date.now()}}catch(e){}
  }
  e0();prog("lists",1);
  await loadXLSX();
  /* ---- chain A: calendar, then money ---- */
  async function chainA(){
   var e1=tm("calendar");
   C.ev={};C.vis=C.vis||{};C.pbr=C.pbr||{};if(!C.scV){C.bk={};C.vd={};C.lv={}}C.bk=C.bk||{};C.vd=C.vd||{};C.lv=C.lv||{};C.pad=C.pad||{};var calFrom=(C.visV&&C.pbrV&&C.scV&&C.paV)?fromM:1;var months=[];for(var mo=calFrom;mo<=CM+1;mo++)months.push(mo);
   await pool2(months,async function(mo){var s=ym(mo),e=ym(mo+1);var r=await Promise.all([get("/reception/calendar/get/data/events?start="+s+"&end="+e),get("/reception/calendar/get/data/resources?start="+s+"&end="+e)]);
    var names={};r[1].forEach(function(x){names[x.id]=String(x.title||"")});
    for(var d=mStart(mo);d<=mEnd(mo);d++){delete C.cal[d];delete C.bk[d];delete C.pad[d]}
    var agg={};r[0].forEach(function(ev){var day=String(ev.start).slice(0,10);if(!/^\d{4}-\d\d-\d\d$/.test(day)||di(day)<0)return;var i=di(day),st0=String(ev.start).slice(11,16),en=String(ev.end||"").slice(11,16),mins=en?((+en.slice(0,2))*60+ +en.slice(3))-((+st0.slice(0,2))*60+ +st0.slice(3)):30;var k=i+"|"+ev.branch_id+"|"+ev.d_id+"|"+ev.cl_id;var o=agg[k]||(agg[k]=[0,0,0,0]);o[0]++;o[1]+=Math.max(0,mins);if(ev.status==6)o[2]++;if(ev.status==5)o[3]++;var nm=(names[ev.resourceId]||"").split("/")[0].trim();if(nm&&!C.docs[ev.d_id])C.docs[ev.d_id]=nm;
     if(ev.p_id&&ev.status!=6)C.pbr[ev.p_id]=+ev.branch_id;var sst=+ev.status,spid=+ev.p_id||0;/* 10 Dec rule 6: every booking per patient for the funnel (came 4/5/7/8, no show 6, upcoming 1/2) */if(spid&&[1,2,4,5,6,7,8].indexOf(sst)>=0)(C.pad[i]=C.pad[i]||[]).push([spid,sst]);if([2,4,5,6,7].indexOf(sst)>=0)(C.bk[i]=C.bk[i]||[]).push([+ev.d_id||0,spid,sst,Math.max(0,mins)]);if(spid&&(sst===4||sst===5||sst===7)){if(C.vd[spid]==null||C.vis[spid]==null||i<=C.vis[spid])C.vd[spid]=+ev.d_id||0;if(C.lv[spid]==null||i>C.lv[spid])C.lv[spid]=i}
     if((ev.status==4||ev.status==5||ev.status==7)&&ev.p_id){var pv=C.vis[ev.p_id];if(pv==null||i<pv)C.vis[ev.p_id]=i}
     if(i===T||i===T+1){(C.ev[i]=C.ev[i]||[]).push([+ev.branch_id,names[ev.resourceId]||"",String(ev.start).slice(11,16),en,+ev.status,ev.resourceId,+ev.d_id,+ev.cl_id])}});
    Object.keys(agg).forEach(function(k){var p=k.split("|").map(Number);(C.cal[p[0]]=C.cal[p[0]]||[]).push([p[1],p[2],p[3]].concat(agg[k]))})},"Calendar","cal");
   C.visV=1;C.pbrV=1;C.scV=1;C.paV=1;e1();
   /* once a day: check older months; inside a changed month find the changed days */
   var e2=tm("check"),drift=[],ddays=[];
   if(daily&&!full){var chk=[];for(var mo5=1;mo5<=CM;mo5++){var e5=Math.min(mEnd(mo5),from-1);if(e5>=mStart(mo5))chk.push([mo5,mStart(mo5),e5])}
    await pool2(chk,async function(j){var r=await post("/reports/json/finances/stats/0",{quick_type:"",filter_range:ds(j[1])+" to "+ds(j[2]),doctor_id:0,service_id:0});var s=r.stats||{},c=0,f=0;for(var d6=j[1];d6<=j[2];d6++){var v6=C.tot[d6];if(v6){c+=v6[0];f+=v6[1]}}if(Math.abs(Math.round(num(s.collection))-c)>2||Math.abs(Math.round(num(s.refund))-f)>2)drift.push(j)},"Checking older months","chk");
    var dj=[];drift.forEach(function(j){for(var d7=j[1];d7<=j[2];d7++)dj.push(d7)});
    if(dj.length)await pool2(dj,async function(d){var r=await post("/reports/json/finances/stats/0",{quick_type:"",filter_range:ds(d)+" to "+ds(d),doctor_id:0,service_id:0});var s=r.stats||{},v=[Math.round(num(s.collection)),Math.round(num(s.refund))],o=C.tot[d]||[0,0];if(v[0]!==o[0]||v[1]!==o[1]){C.tot[d]=v;ddays.push(d)}},"Finding changed days","chk")}
   else skip("chk");
   e2();
   /* money: today (and changed days): day total + each doctor working that day */
   var e3=tm("money"),jobs=[];
   ddays.forEach(function(d){(C.cal[d]||[]).forEach(function(x){jobs.push([d,x[1]])});Object.keys(C.md).forEach(function(k){var p=k.split("|");if(+p[0]===d)jobs.push([d,+p[1]])})});
   for(var d3=from;d3<=T;d3++){if(full&&C.tot[d3]&&d3<T-3)continue;jobs.push([d3,0]);(C.cal[d3]||[]).forEach(function(x){jobs.push([d3,x[1]])})}
   var seen={};jobs=jobs.filter(function(j){var k=j[0]+"|"+j[1];if(seen[k])return false;seen[k]=1;return true});
   await pool2(jobs,async function(j){var r=await post("/reports/json/finances/stats/0",{quick_type:"",filter_range:ds(j[0])+" to "+ds(j[0]),doctor_id:j[1],service_id:0});var s=r.stats||{};var v=[Math.round(num(s.collection)),Math.round(num(s.refund))];if(j[1]==0)C.tot[j[0]]=v;else{if(v[0]||v[1])C.md[j[0]+"|"+j[1]]=v;else delete C.md[j[0]+"|"+j[1]]}},"Money, last 7 days","money");
   e3();
   /* money per doctor per month: all doctors once a day; during the day only doctors on today's calendar */
   var e4=tm("doctorMonth"),dm5={};ddays.forEach(function(d){dm5[mOf(d)]=1});var onCal={};for(var d8=from;d8<=T;d8++)(C.cal[d8]||[]).forEach(function(x){onCal[x[1]]=1});
   var mjobs=[];docIds.forEach(function(id){for(var mo4=1;mo4<=CM;mo4++){var need=!C.dm[id+"|"+mo4]||dm5[mo4]||(mo4>=fromM&&(daily||onCal[id]));if(need)mjobs.push([id,mo4])}});
   await pool2(mjobs,async function(j){var r=await post("/reports/json/finances/stats/0",{quick_type:"",filter_range:ds(mStart(j[1]))+" to "+ds(Math.min(mEnd(j[1]),T)),doctor_id:j[0],service_id:0});var s=r.stats||{};C.dm[j[0]+"|"+j[1]]=[Math.round(num(s.collection)),Math.round(num(s.refund))]},"Money by doctor","dm");
   e4()}
  /* ---- chain B: services, patients, subscriptions, payments, refunds ---- */
  async function chainB(){
   var e1=tm("services"),smonths=[];for(var mo2=1;mo2<=CM;mo2++){if(mo2>=fromM||!C.svM[mo2])smonths.push(mo2)}
   for(var q=0;q<smonths.length;q++){var mo3=smonths[q],a=mStart(mo3),b=Math.min(mEnd(mo3),T);prog("svc",q/smonths.length,"Services "+(q+1)+" of "+smonths.length);
    var fd=new FormData();fd.append("_token",tok);fd.append("filter",ds(a)+" to "+ds(b));fd.append("doctor_id","0");sIds.forEach(function(x){fd.append("service_ids[]",x)});
    var buf=await (await af("/reports/services/xls/download",{method:"POST",body:fd,credentials:"same-origin"})).arrayBuffer();
    var rows=XLSX.utils.sheet_to_json(XLSX.read(buf,{type:"array"}).Sheets.Worksheet,{header:1}).slice(5).filter(function(r){return r.length>=9});
    for(var d2=a;d2<=mEnd(mo3);d2++)delete C.sv[d2];
    var BR=function(s){s=String(s).toLowerCase();return s.indexOf("ghad")>=0?1:s.indexOf("rab")>=0?2:s.indexOf("yas")>=0?3:0};
    var agg2={};rows.forEach(function(r){var day=String(r[8]).slice(0,10);if(!/^\d{4}-\d\d-\d\d$/.test(day))return;var k=di(day)+"\u0001"+BR(r[7])+"\u0001"+r[6]+"\u0001"+r[1];agg2[k]=(agg2[k]||0)+(+r[2]||1)});
    Object.keys(agg2).forEach(function(k){var p=k.split("\u0001");(C.sv[p[0]]=C.sv[p[0]]||[]).push([+p[1],String(p[2]),String(p[3]),agg2[k]])});
    C.svM[mo3]=1}
   prog("svc",1);e1();
   var e2=tm("patients");C.pts=C.pts||{};var pK=Object.keys(C.pts),pFrom=pK.length&&!pK.some(function(id){return String(C.pts[id][1]).length<16})?(window.__ptsFrom||ds(Math.max(0,Math.min(from,T-7)-3))):"2015-01-01",pSeen={},pOk=1;
   for(var ps=0;ps<60000;ps+=3000){prog("pts",ps/30000,"New patient files");var pq=new URLSearchParams({draw:1,start:ps,length:3000,from:pFrom,to:ds(T+1),branch_id:""});["id","name","phone","created_at"].forEach(function(c,i){pq.append("columns["+i+"][data]",c)});
    var pj=await (await af("/admin/new-patients?"+pq,{headers:{"X-Requested-With":"XMLHttpRequest","Accept":"application/json"},credentials:"same-origin"})).json();if(!pj.data){pOk=0;break}
    pj.data.forEach(function(x){var id=+String(x.id).replace(/\D/g,"");if(!id)return;pSeen[id]=1;C.pts[id]=[String(x.phone||"").replace(/\D/g,"").slice(-9),String(x.created_at||"").slice(0,16),String(x.name||x.ar_name||"").replace(/<[^>]*>/g,"").trim().slice(0,60)]});if(pj.data.length<3000)break}
   /* 22 Dec: files deleted in NINEHEALTH (e.g. 270 test/hack files of 19 Dec) must leave the cache too */
   if(pOk&&Object.keys(pSeen).length){var pDel=0;Object.keys(C.pts).forEach(function(id){var cd=String(C.pts[id][1]).slice(0,10);if(cd>=pFrom&&cd<ds(T+1)&&!pSeen[id]){delete C.pts[id];pDel++}});window.__ptsDel=pDel}
   prog("pts",1);e2();
   /* care subscriptions: at most once an hour, all plans at the same time */
   var e3=tm("subscriptions");
   if(daily||!C.subAt||Date.now()-C.subAt>3600e3){try{var R=await Promise.all([1,2,3,4,5,6,7,8].map(async function(sid){var sr=await af("/care-subscription/"+sid+"/subscribers?draw=1&start=0&length=10000",{headers:{"X-Requested-With":"XMLHttpRequest","Accept":"application/json"},credentials:"same-origin"});if(!sr.ok)return null;var sj=null;try{sj=await sr.json()}catch(e){}if(!sj||!sj.data)return null;
     C.subT=C.subT||{};var tt=C.subT[sid]||((await (await af("/care-subscription/"+sid,{credentials:"same-origin"})).text()).match(/<title>([^<]*)<\/title>/)||[])[1]||("Plan "+sid);C.subT[sid]=tt;return [tt.replace(/\s*-\s*Alba Clinics\s*$/,"").trim(),sj.data]}));
    var SUB=[],SP=[];R.forEach(function(x){if(!x)return;SP.push(x[0]);x[1].forEach(function(y){SUB.push([SP.length-1,+y.patient_id||0,String(y.start_at||"").slice(0,10),String(y.end_at||"").slice(0,10),String(y.status||"").replace(/<[^>]*>/g,"").trim(),parseFloat(String(y.price||0).replace(/,/g,""))||0,y.invoice_id?1:0,String(y.created_at||"").slice(0,10)])})});
    if(SP.length){C.subs=SUB;C.subP=SP;C.subAt=Date.now()}}catch(e){}}
   prog("subs",1);e3();
   var e4=tm("payments");
   async function payRows(x,y){var r=await af("/reports/zoho/payments/xls/download/0/"+encodeURIComponent(ds(x)+" to "+ds(y)),{credentials:"same-origin"});if(!r.ok)return null;try{return XLSX.utils.sheet_to_json(XLSX.read(await r.arrayBuffer(),{type:"array"}).Sheets.Worksheet,{header:1}).slice(1)}catch(e){return null}}
   C.pay=C.pay||{};C.payM=C.payM||{};
   for(var pm=1;pm<=CM;pm++){if(!(pm>=fromM||!C.payM[pm]))continue;prog("pay",pm/CM,"Payments");var pa=mStart(pm),pb=Math.min(mEnd(pm),T);
    var prs=await payRows(pa,pb),list=[];
    if(prs===null){prs=[];for(var pdd=pa;pdd<=pb;pdd++){var one=await payRows(pdd,pdd);if(one)prs=prs.concat(one)}}
    prs.forEach(function(r){var pid=+r[9],amt=+r[6]||0,dd=String(r[15]||"").split("/");if(!pid||!amt||dd.length<3)return;list.push([pid,di(dd[2]+"-"+pad(+dd[1])+"-"+pad(+dd[0])),Math.round(amt)])});
    C.pay[pm]=list;C.payM[pm]=1}
   prog("pay",1);e4();
   var e5=tm("refunds");
   try{C.rfl=C.rfl||{};var strip=function(v){return String(v==null?"":v).replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim()};
    for(var rm=1;rm<=CM;rm++){if(C.rfl[rm]&&(rm<CM-1||(!daily&&rm<CM)))continue;var ra=ds(mStart(rm)),rb=ds(mStart(rm+1));prog("rf",rm/CM,"Refunds");
     var rq=new URLSearchParams({draw:1,start:0,length:500,quick_type:"",filter_range:ra+" to "+rb,doctor_id:0,service_id:0});
     var rj=await (await af("/reports/refund-reports/table?"+rq,{headers:{"X-Requested-With":"XMLHttpRequest","Accept":"application/json"},credentials:"same-origin"})).json();
     C.rfl[rm]=(rj.data||[]).map(function(r){var c=strip(r[0]);return [(c.match(/RF\d+/)||[""])[0],(c.match(/\d{4}-\d\d-\d\d/)||[""])[0],strip(r[1]).replace(/^Dr\.?\s*/,""),num(strip(r[4])),strip(r[7]).replace("Alba ",""),strip(r[8])]})}
    C.rflAt=Date.now()}catch(e){console.warn("refunds",e)}
   prog("rf",1);e5()}
  await Promise.all([chainA(),chainB()]);
  /* NINEHEALTH's own branch totals (one call each), used to split money that has no doctor */
  var e6=tm("branchTotals");/* 1 Jan 2027: keep the last full-year branch totals (read on the last run of that year) for older days */if(C.dash&&C.dash.this_year&&C.dashY!==NY){C.dash["y"+(NY-1)]=C.dash.this_year;C.dashY=NY}var qs=["today","yesterday","last_7_days","this_month","this_year"],dr=await Promise.all(qs.map(function(x){return post("/admin/getTotalProdAndColl",{quick_type:x})}));
  qs.forEach(function(x,i){var bi=dr[i].branches_info||{};C.dash[x]=[1,2,3].map(function(b){return num(bi["total_coll_branch_"+b])})});e6();
  var secs=Math.round((Date.now()-t00)/1000);
  if(A429)throw new Error("ALBA429");
  C.full=true;C.at=Date.now();C.T=T;if(daily)C.chkDay=T;C.perf={at:C.at,s:secs,mode:full?"full":daily?"daily":"today",parts:PERF};(C.perfLog=C.perfLog||[]).push([C.at,secs,C.perf.mode]);if(C.perfLog.length>50)C.perfLog.shift();
  window.__aoPerf=C.perf;save(C);
  var tnow=new Date().toLocaleTimeString("en",{hour:"numeric",minute:"2-digit"});PGT.NINEHEALTH="read "+tnow+" in "+secs+" s";
  render();
  st("Up to date · "+tnow+" · took "+secs+" s · refreshes by itself every 5 minutes",1);
 }catch(e){console.error(e);PGT.NINEHEALTH="stopped";st("Could not finish ("+String(e&&e.message||e).slice(0,60)+"). Check that NINEHEALTH is logged in, then press Refresh.",null);if(C.T!=null)render()}
 busy=false;g("ao-rf").disabled=false;window.__aoSt="DONE";
}

function scBuild(BK,PTS,VIS,VD,LV,PAY,di,mStartOf){var agg={},key=function(d,doc){var k=d+","+doc;return agg[k]||(agg[k]=[0,0,0,0,0])};
 var payBy={};Object.keys(PAY||{}).forEach(function(m){(PAY[m]||[]).forEach(function(x){(payBy[x[0]]=payBy[x[0]]||[]).push(x[1])})});
 var lastNs={},nsSeen={},seenOn={};Object.keys(BK).forEach(function(ds){var d=+ds;BK[ds].forEach(function(e){if(!e[1])return;if(e[2]===6&&!(lastNs[e[1]]>=d))lastNs[e[1]]=d;if(e[0]&&(e[2]===4||e[2]===5||e[2]===7)){var k=e[1]+"|"+d;(seenOn[k]=seenOn[k]||{})[e[0]]=1}})});
 Object.keys(BK).forEach(function(ds){var d=+ds,m0=mStartOf(d);BK[ds].forEach(function(e){var doc=e[0],pid=e[1],st=e[2],mn=e[3];if(!doc)return;var o=key(d,doc);
  if(st===4||st===5||st===7)o[0]+=mn;
  if(pid){var f=PTS[pid],fd=f&&f[1]?di(f[1]):-9999;if(fd<m0){o[1]++;if(st===6&&!((LV[pid]!=null?LV[pid]:-1)>d)&&lastNs[pid]===d&&!nsSeen[pid+"|"+doc]){nsSeen[pid+"|"+doc]=1;o[2]++}}}})});
 Object.keys(PTS).forEach(function(pid){var f=PTS[pid];if(!f||!f[1])return;var fd=di(f[1]);if(!(fd>=0))return;var v=VIS[pid];if(v==null||v<fd)return;var docs=seenOn[pid+"|"+v]?Object.keys(seenOn[pid+"|"+v]):(VD[pid]?[VD[pid]]:[]);var paid=(payBy[pid]||[]).some(function(x){return x>=fd});docs.forEach(function(doc){var o=key(fd,+doc);o[3]++;if(paid)o[4]++})});
 return Object.keys(agg).map(function(k){return k+","+agg[k].join(",")}).join(";")}
function nfxBuild(PTS,VIS,PAY,PBR,di){var payBy={};Object.keys(PAY||{}).forEach(function(m){(PAY[m]||[]).forEach(function(x){(payBy[x[0]]=payBy[x[0]]||[]).push([x[1],x[2]])})});var o={};
 Object.keys(PTS).forEach(function(id){var p=PTS[id];if(!p||!p[1])return;var d=di(p[1]);if(!(d>=0))return;var b=+((PBR||{})[id])||0;if(b>3)b=0;var r=(o[d]=o[d]||[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]])[b];r[0]++;var v=(VIS||{})[id];if(v!=null&&v>=d)r[1]++;var amt=0;(payBy[id]||[]).forEach(function(x){if(x[0]>=d)amt+=x[1]});if(amt>0){r[2]++;r[3]+=amt}});
 return o}
function build(){
 var cal=[],day={},mon={},all={};
 Object.keys(C.cal).forEach(function(d){C.cal[d].forEach(function(x){var i=+d;cal.push([i].concat(x).join(","));var w=x[4]+1,b=x[0],doc=x[1];var add=function(o,k){(o[k]=o[k]||{})[b]=(o[k][b]||0)+w};add(day,i+"|"+doc);add(mon,mOf(i)+"|"+doc);add(all,doc)})});
 var top=function(o){if(!o)return 0;var best=0,bv=-1;Object.keys(o).forEach(function(k){if(o[k]>bv){bv=o[k];best=+k}});return best};
 var branch=function(i,doc){return top(day[i+"|"+doc])||top(mon[mOf(i)+"|"+doc])||top(all[doc])};
 var rows=[],linked={},dsum={};
 Object.keys(C.md).forEach(function(k){var p=k.split("|"),i=+p[0],doc=+p[1],v=C.md[k],b=branch(i,doc);if(!b)return;rows.push([i,b,doc,v[0],v[1]]);(linked[i]=linked[i]||[0,0,0,0,0])[b]+=v[0];linked[i][4]+=v[1];var mk=mOf(i)+"|"+doc;(dsum[mk]=dsum[mk]||[0,0]);dsum[mk][0]+=v[0];dsum[mk][1]+=v[1]});
 /* doctor-month money not caught on calendar days: spread over that doctor's booked days in the month */
 Object.keys(C.dm).forEach(function(k){var p=k.split("|"),doc=+p[0],m=+p[1],v=C.dm[k],s=dsum[m+"|"+doc]||[0,0],rc=v[0]-s[0],rf=v[1]-s[1];if(rc<1&&rf<1)return;rc=Math.max(0,rc);rf=Math.max(0,rf);
  var wts={},W2=0;for(var i=mStart(m);i<=Math.min(mEnd(m),T);i++){var o=day[i+"|"+doc];if(o)Object.keys(o).forEach(function(b){wts[i+"|"+b]=o[b];W2+=o[b]})}
  if(!W2){var b0=top(mon[m+"|"+doc])||top(all[doc]);if(!b0)return;wts[Math.min(mEnd(m),T)+"|"+b0]=1;W2=1}
  Object.keys(wts).forEach(function(k2){var q=k2.split("|"),i=+q[0],b=+q[1];rows.push([i,b,doc,Math.round(rc*wts[k2]/W2),Math.round(rf*wts[k2]/W2),1])})});
 /* money with no doctor: split by Alba's own branch totals for the matching period */
 var lsum=function(a,b){var s=[0,0,0];for(var i=a;i<=b;i++){var l=linked[i];if(l){s[0]+=l[1];s[1]+=l[2];s[2]+=l[3]}}return s};
 var share=function(key,a,b){var d=C.dash[key]||[0,0,0],l=lsum(a,b),v=[0,1,2].map(function(k){return Math.max(0,d[k]-l[k])}),t=v[0]+v[1]+v[2];if(!t){var L=l[0]+l[1]+l[2]||1;return [l[0]/L,l[1]/L,l[2]/L]}return v.map(function(x){return x/t})};
 var ms=mStart(CM),P=[[T,T,share("today",T,T)],[T-1,T-1,share("yesterday",T-1,T-1)],[T-7,T-2,share("last_7_days",T-7,T-1)],[ms,T-8,share("this_month",ms,T)],[YS,T,share("this_year",YS,T)]];for(var yy=NY-1;yy>=Y;yy--){var ya=di(yy+"-01-01"),yb=di((yy+1)+"-01-01")-1;P.push([ya,yb,C.dash["y"+yy]?share("y"+yy,ya,yb):share("this_year",YS,T)])}
 Object.keys(C.tot).forEach(function(d){var i=+d,t=C.tot[d],l=linked[i]||[0,0,0,0,0],uc=t[0]-l[1]-l[2]-l[3],uf=t[1]-l[4];if(uc<1&&uf<1)return;uc=Math.max(0,uc);uf=Math.max(0,uf);var sh=P.filter(function(p){return p[0]<=i&&i<=p[1]})[0][2];
  [0,1,2].forEach(function(k){if(sh[k])rows.push([i,k+1,0,Math.round(uc*sh[k]),Math.round(uf*sh[k])])})});
 /* 29 Dec (hridya/owner): branch split for today and yesterday must equal NINEHEALTH's own branch totals (a doctor's money can be taken at another branch than his calendar). Day total unchanged; a no-doctor row per branch carries the difference. */
 [[T,"today"],[T-1,"yesterday"]].forEach(function(p){var i=p[0],d=C.dash[p[1]];if(!d)return;var dt=d[0]+d[1]+d[2];if(!dt)return;var s=[0,0,0];rows.forEach(function(r){if(r[0]===i&&r[1]>=1&&r[1]<=3&&!r[5])s[r[1]-1]+=r[3]});var tot=s[0]+s[1]+s[2];if(!tot)return;
  [0,1,2].forEach(function(k){var adj=Math.round(d[k]*tot/dt-s[k]);if(adj)rows.push([i,k+1,0,adj,0,0,1])})});
 /* services */
 var svn=[],svm={},codes=[],cm={},sv=[];
 var ix=function(arr,map,x){return map[x]!==undefined?map[x]:(map[x]=arr.push(x)-1)};
 Object.keys(C.sv).forEach(function(d){C.sv[d].forEach(function(x){var nm=(x[1]==="undefined"||x[1]==="DR"||!x[1])?"No doctor on the bill":x[1];sv.push([d,x[0],ix(svn,svm,nm),ix(codes,cm,x[2]),x[3]].join(","))})});
 /* today / tomorrow open slots */
 var hm=function(m){var h=Math.floor(m/60),mm=m%60;return (h%12||12)+":"+pad(mm)+" "+(h>=12?"PM":"AM")};
 var mins=function(s){return +s.slice(0,2)*60+ +s.slice(3,5)};
 var DN=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],MN=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
 var SCH=(C.sched||[]).map(function(x){return [x[0],x[1],x[2],x[3],x[4],Math.min(x[5],1260)]});
 var dayInfo=function(i,word){var d=new Date(D0+i*864e5),dw=d.getUTCDay();var br=[[],[],[]];var by={},seen={},cln={};(C.ev[i]||[]).forEach(function(e){(by[e[5]]=by[e[5]]||[]).push(e);if(e[7])cln[e[0]+"|"+e[7]]=(e[1].split("/")[1]||"").trim()});
  var shift=function(b,doc,cl){var xs=SCH.filter(function(x){return x[0]===b&&x[1]===dw&&x[2]===doc&&(!cl||x[3]===cl)});if(!xs.length&&cl)xs=SCH.filter(function(x){return x[0]===b&&x[1]===dw&&x[2]===doc});if(!xs.length)return null;return [Math.min.apply(null,xs.map(function(x){return x[4]})),Math.max.apply(null,xs.map(function(x){return x[5]}))]};
  var mk=function(name,clinic,n,iv,sh){var s0=sh?sh[0]:900,s1=sh?Math.min(sh[1],1260):1260;var booked=iv.reduce(function(s,x){return s+Math.max(0,Math.min(x[1],s1)-Math.max(x[0],s0))},0),gaps=[],tt=s0;iv.forEach(function(x){if(x[0]-tt>=10)gaps.push(hm(tt)+"–"+hm(Math.min(x[0],s1)));tt=Math.max(tt,x[1])});if(s1-tt>=10)gaps.push(hm(tt)+"–"+hm(s1));return [name,clinic,n,booked,gaps,iv,s0,s1,sh?1:0]};
  Object.keys(by).forEach(function(k){var es=by[k],b=es[0][0];if(b<1||b>3)return;var t=es[0][1].split("/"),iv=es.filter(function(e){return e[4]!=6}).map(function(e){var s=mins(e[2]);return [s,e[3]?mins(e[3]):s+30]}).sort(function(a,c){return a[0]-c[0]});var sh=shift(b,es[0][6],es[0][7]);seen[b+"|"+es[0][6]]=1;
   br[b-1].push(mk((t[0]||"Doctor").trim(),(t[1]||"").trim(),es.length,iv,sh))});
  SCH.forEach(function(x){if(x[1]!==dw||seen[x[0]+"|"+x[2]])return;seen[x[0]+"|"+x[2]]=1;if(x[0]<1||x[0]>3)return;br[x[0]-1].push(mk(String(C.docs[x[2]]||"Doctor"),cln[x[0]+"|"+x[3]]||"No bookings yet",0,[],shift(x[0],x[2],0)))});
  br.forEach(function(r){r.sort(function(a,c){return a[1].localeCompare(c[1],undefined,{numeric:true})})});
  return {label:word+", "+DN[d.getUTCDay()]+" "+d.getUTCDate()+" "+MN[d.getUTCMonth()],short:word,br:br}};
 var calLast=Math.max.apply(null,Object.keys(C.cal).map(Number).concat([T]));
 var lm=CM>1?mStart(CM-1):0;
 var D={year:Y,hcAt:C.hcAt||0,today:T,last:T,calLast:calLast,ms:ms,lms:lm,updated:new Date(C.at||Date.now()).toLocaleString("en",{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"}),docs:C.docs,money:rows,cal:cal.join(";"),sv:sv.join(";"),svNames:svn,codes:codes.map(function(c){return [c,C.codes[c]||""]}),sched:C.sched||null};
 if(C.subs){var SS=["Active", "Expired", "Disabled", "Pending payment", "Suspended","Re-entered"],byP={};C.subs.forEach(function(x){if(x[4]!=="Disabled")(byP[x[1]]=byP[x[1]]||[]).push(x[7]||"")});D.subs={plans:C.subP,rows:C.subs.map(function(x){var e=/^\d{4}-/.test(x[3])?di(x[3]):99999,k=SS.indexOf(x[4]);if(k===2&&x[7]&&(byP[x[1]]||[]).some(function(c){return c>=x[7]}))k=5;return [x[0],/^\d{4}-/.test(x[2])?di(x[2]):99999,e,k<0?2:k,x[5],x[6],(C.pbr||{})[x[1]]||0,1]}),at:new Date(C.subAt).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})}}
 /* lead funnel: Hatif or Bevatel contact -> NINEHEALTH file -> visit -> paid */
 if(C.pts&&(C.hc||C.bc)){var byPh={};Object.keys(C.pts).forEach(function(id){var p=C.pts[id];if(!p[0]||p[0].length<9)return;(byPh[p[0]]=byPh[p[0]]||[]).push([+id,di(p[1]),p[2],String(p[1])])});
  /* 10 Dec (hridya rule 4): old patient = a file made BEFORE the first contact; same day -> compare clock time when both have it */
  var befC=function(fT,cT){cT=String(cT);var a=fT.slice(0,10),b=cT.slice(0,10);if(a!==b)return a<b;return fT.length>=16&&cT.length>=16&&fT.slice(0,16)<cT.slice(0,16)};
  var payBy={};Object.keys(C.pay||{}).forEach(function(m){C.pay[m].forEach(function(x){(payBy[x[0]]=payBy[x[0]]||[]).push([x[1],x[2]])})});
  var PA={},hasPA=C.paV&&C.pad;if(hasPA)Object.keys(C.pad).forEach(function(dd){C.pad[dd].forEach(function(x){(PA[x[0]]=PA[x[0]]||[]).push([+dd,x[1]])})});
  var fun=function(list,at,bv,noImp){var tot=list.length,dup=0,nph=0;
   /* 10 Dec (hridya): Bevatel = each phone once (first contact), bulk-import day kept and split into old/new by file date */
   if(1){var fst={};list.forEach(function(c){var ph=String(c[0]).replace(/\D/g,"").slice(-9);if(ph.length<9){nph++;return}if(!fst[ph]||String(c[1])<String(fst[ph][1]))fst[ph]=c});list=Object.keys(fst).map(function(k){return fst[k]});dup=tot-nph-list.length}
   var perDay={};list.forEach(function(c){var d=di(c[1]);perDay[d]=(perDay[d]||0)+1});
   var imp={};if(!bv&&!noImp)Object.keys(perDay).forEach(function(d){if(perDay[d]>500)imp[d]=perDay[d]});
   var rowsF=[],existing={},exH={},srcD={},HS=C.hsrc||{},hr=function(s){var h=parseInt(String(s).slice(11,13),10);return isNaN(h)?-1:h};/* 27 Dec (hridya): contact hour (Riyadh) for the hour-by-hour view of a day */
   list.forEach(function(c){var d=di(c[1]);if(imp[d])return;var ph=String(c[0]).replace(/\D/g,"").slice(-9);if(ph.length<9)return;var pl=byPh[ph]||[];
    if(pl.some(function(p){return befC(p[3],c[1])})){existing[d]=(existing[d]||0)+1;if(d>=T-45){var hh=hr(c[1]);if(hh>=0)(exH[d]=exH[d]||[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0])[hh]++}return}
    var p=pl.filter(function(p){return !befC(p[3],c[1])}).sort(function(a,b){return a[1]-b[1]})[0];
    var pid=p?p[0]:0,fd=p?p[1]:-1,vd=-1,paid=0,pd=-1;
    var cls=0;if(pid&&hasPA){var bks=PA[pid]||[],came=-1,ns=0,up=0;bks.forEach(function(b){if(b[0]<d)return;if([4,5,7,8].indexOf(b[1])>=0){if(came<0||b[0]<came)came=b[0]}else if(b[1]===6)ns=1;else if((b[1]===1||b[1]===2)&&b[0]>=T)up=1});vd=came;cls=came>=0?1:ns?2:up?3:0}
    if(pid){if(!hasPA){var v=(C.vis||{})[pid];if(v!=null&&v>=d)vd=v}(payBy[pid]||[]).forEach(function(x){if(x[0]>=d){paid+=x[1];if(pd<0||x[0]<pd)pd=x[0]}})}
    var scd=HS[ph];if(scd){srcD[d]=srcD[d]||{};srcD[d][scd]=(srcD[d][scd]||0)+1}
    var fb=pid?(+((C.pbr||{})[pid])||0):0;if(fb>3)fb=0;/* 31 Dec (hridya): branch view in the Calls box: r[11] = branch of the contact's NINEHEALTH file (1 Alghadeer, 2 Al Rabwah, 3 Al Yasmin, 0 no file/unknown) */
    rowsF.push([d,p?p[2]:c[2],c[0],pid,fd,vd,paid,pd,cls,hr(c[1]),scd||"",fb])});
   var pdx={};Object.keys(perDay).forEach(function(d){if(!imp[d])pdx[d]=perDay[d]});
   return {pd:pdx,rows:rowsF,existing:existing,exH:exH,srcD:srcD,imports:imp,tot:tot,dup:dup,nph:nph,first:Math.min.apply(null,Object.keys(perDay).map(Number).filter(function(x){return !imp[x]}).concat([T])),at:at||0}};
  if(C.hc)D.funnel=fun(C.hc,C.hcAt);if(C.bc)D.funnelB=fun(C.bc,C.bcAt,1);
  var allC=(C.hc||[]).concat(C.bc||[]),cDay={};(C.hc||[]).forEach(function(c){var d=di(c[1]);cDay[d]=(cDay[d]||0)+1});/* only the Hatif bulk import (12 Sep) is left out; the Bevatel 15 Apr import is split into old/new like other days */
  var firstC={},anyC={};allC.forEach(function(c){var ph=String(c[0]).replace(/\D/g,"").slice(-9);if(ph.length<9)return;var d=di(c[1]);anyC[ph]=1;if(cDay[d]>500)return;if(!firstC[ph]||String(c[1])<String(firstC[ph][1]))firstC[ph]=c});
  var fx=fun(Object.keys(firstC).map(function(k){return firstC[k]}),Math.max(C.hcAt||0,C.bcAt||0),0,1);
  fx.uniq=Object.keys(anyC).length;fx.imports={};Object.keys(cDay).forEach(function(d){if(cDay[d]>500)fx.imports[d]=cDay[d]});D.funnelX=fx;
  var inF={},cdOf={};fx.rows.forEach(function(r){if(r[3]){inF[r[3]]=1;if(cdOf[r[3]]==null||r[0]<cdOf[r[3]])cdOf[r[3]]=r[0]}});var nf={},nfc=[];
  Object.keys(C.pts).forEach(function(id){var p=C.pts[id],d=di(p[1]);if(!(d>=0))return;var k;
   if(inF[id])k=0;else if(!p[0]||p[0].length<9)k=4;else{var fc=firstC[p[0]],older=(byPh[p[0]]||[]).some(function(q){return q[0]!=+id&&q[1]<d});
    if(fc&&di(fc[1])>d)k=3;else if(older)k=2;else if(!anyC[p[0]])k=1;else k=4}
   (nf[d]=nf[d]||[0,0,0,0,0])[k]++;
   /* 21 Dec (hridya): every new NINEHEALTH file with its group, first-contact day, came, paid (no names/phones) */
   var cd=cdOf[id]!=null?cdOf[id]:-1,vv=(C.vis||{})[id],cm=(vv!=null&&vv>=d)?1:0,am=0;(payBy[id]||[]).forEach(function(x){if(x[0]>=d)am+=x[1]});var nb=+((C.pbr||{})[id])||0;if(nb>3)nb=0;nfc.push([d,k,cd,cm,Math.round(am),nb])});D.nf=nf;D.nfc=nfc}
 if(C.rfl){var seenR={},RL=[];Object.keys(C.rfl).forEach(function(m){C.rfl[m].forEach(function(x){if(!x[0]||seenR[x[0]])return;seenR[x[0]]=1;RL.push([x[0],x[1]?di(x[1]):-1,x[2],x[3],["Alghadeer","Alrabwah","Alyasmeen"].indexOf(x[4])+1,x[5]])})});D.rfl={rows:RL,at:C.rflAt||0}}
 if(C.bm)D.bvm=C.bm;
 try{if(C.pts)D.nfx=nfxBuild(C.pts,C.vis||{},C.pay||{},C.pbr||{},di)}catch(e){console.warn("nfx",e)}
 try{if(C.bk&&C.pts)D.sc=scBuild(C.bk,C.pts,C.vis||{},C.vd||{},C.lv||{},C.pay||{},di,function(d){return mStart(mOf(d))})}catch(e){console.warn("scorecard",e)}
 return {D:D,DAYS:{today:dayInfo(T,"today"),tomorrow:dayInfo(T+1,"tomorrow")}}}


/* the hash may already have been read by the block above into hm0; do not reset it (a "var hm0=null" here wiped it and new Hatif contacts were lost) */var hmX=hm0||null;if(location.hash.indexOf("#albaHatif=")===0){hmX=JSON.parse(decodeURIComponent(location.hash.slice(11)));history.replaceState(null,"",location.pathname)}
var bmX=(typeof bm0!=="undefined"&&bm0)||null;try{var ssb=sessionStorage.getItem("albaBv");if(ssb&&!bmX){bmX=JSON.parse(decodeURIComponent(ssb))}sessionStorage.removeItem("albaBv")}catch(e){}if(location.hash.indexOf("#albaBevatel=")===0){bmX=JSON.parse(decodeURIComponent(location.hash.slice(13)));history.replaceState(null,"",location.pathname)}
C=await loadC();if(hmX)takeHatif(hmX);if(bmX)takeBevatel(bmX);
if(/\/login/.test(location.pathname)||document.querySelector("input[type=password]"))throw new Error("ALBALOGIN NINEHEALTH login page is showing");
await run(false);var KEPT="";if(A429){KEPT=ALOGIN?" alba=LOGIN kept last good data":" alba=429 kept last good data";C=await loadC();if(hmX)takeHatif(hmX);if(bmX)takeBevatel(bmX);if(!C.at)throw new Error("ALBA429 and no saved data")}
else if(!C.at||Date.now()-C.at>120000)throw new Error("NINEHEALTH refresh did not finish: "+g("ao-st").textContent);
var x=build(),Dn=x.D,T0=Dn.today,ms7=mStart(mOf(Math.max(0,T0-7))),F=ms7;
var cut=function(s){return (s||"").split(";").filter(function(r){return r&&+r.split(",")[0]>=F})};
var svr=cut(Dn.sv).map(function(r){var p=r.split(",");return [p[0],p[1],Dn.svNames[+p[2]],Dn.codes[+p[3]][0],Dn.codes[+p[3]][1],p[4]]});
var sl=function(Fu){if(!Fu)return null;return {uniq:Fu.uniq||null,pd:Fu.pd,existing:Fu.existing,exH:Fu.exH||{},srcD:Fu.srcD||{},imports:Fu.imports,first:Fu.first,at:Fu.at,full:1,tot:Fu.tot,dup:Fu.dup,nph:Fu.nph,rows:Fu.rows.map(function(r){return [r[0],"",""].concat(r.slice(3))})}};
var daily=C.perf&&C.perf.mode!=="today";
var o={F:F,daily:daily,meta:{today:Dn.today,last:Dn.last,calLast:Dn.calLast,ms:Dn.ms,lms:Dn.lms,updated:Dn.updated,hcAt:Dn.hcAt},docs:Dn.docs,money:Dn.money.filter(function(r){return r[0]>=F}),cal:cut(Dn.cal).join(";"),sv:svr,sc:cut(Dn.sc).join(";"),nfx:Object.fromEntries(Object.entries(Dn.nfx||{}).filter(function(e){return +e[0]>=F})),nf:Object.fromEntries(Object.entries(Dn.nf||{}).filter(function(e){return +e[0]>=F})),nfcF:(window.__albaFullNfc?0:mStart(mOf(Math.max(0,T0-100)))),nfc:(Dn.nfc||[]).filter(function(r){return r[0]>=(window.__albaFullNfc?0:mStart(mOf(Math.max(0,T0-100))))}).map(function(r){return r.join(",")}).join(";"),DAYS:x.DAYS,funnel:sl(Dn.funnel),funnelX:sl(Dn.funnelX),perf:C.perf};
if(daily){o.sched=Dn.sched;o.subs=Dn.subs;o.rfl=Dn.rfl}
/* full Bevatel funnel + metrics: after a Bevatel re-read, or when asked (window.__albaFullB) */if(Dn.funnelB){var FB=Dn.funnelB;o.funnelB={pd:FB.pd,existing:FB.existing,exH:FB.exH||{},imports:FB.imports,first:FB.first,at:FB.at,tot:FB.tot,dup:FB.dup,nph:FB.nph,bvTotal:C.bcTot||null,bvNoPhone:C.bcNoPh||0,bvAt:C.bcAt||0,rows:FB.rows.map(function(r){return [r[0],"",""].concat(r.slice(3))})};o.bvm=Dn.bvm}
/* 22 Dec (hridya): match check after every refresh. NINEHEALTH totals for the last 7 days, read fresh, must equal what the dashboard shows.
   2 extra requests, same queue (one at a time, 1.5 s apart). On a mismatch the next run re-reads the last 7 days by itself. */
if(!A429){try{var R0=Math.max(0,T0-6),Rr={at:Date.now(),from:R0,to:T0};
 var rs=await post("/reports/json/finances/stats/0",{quick_type:"",filter_range:ds(R0)+" to "+ds(T0),doctor_id:0,service_id:0});var rst=rs.stats||{};
 var dc=0;Dn.money.forEach(function(r){if(r[0]>=R0&&r[0]<=T0)dc+=r[3]||0});var cc=0;for(var dd=R0;dd<=T0;dd++){var vv=C.tot[dd];if(vv)cc+=vv[0]}
 Rr.money=[Math.round(num(rst.collection)),Math.round(cc)];Rr.rows=Math.round(dc);
 var pq2=new URLSearchParams({draw:1,start:0,length:3000,from:ds(R0),to:ds(T0+1),branch_id:""});["id","name","phone","created_at"].forEach(function(c,i){pq2.append("columns["+i+"][data]",c)});
 var pj2=await (await af("/admin/new-patients?"+pq2,{headers:{"X-Requested-With":"XMLHttpRequest","Accept":"application/json"},credentials:"same-origin"})).json();
 var nN=(pj2.data||[]).filter(function(x){var c=String(x.created_at||"").slice(0,10);return c>=ds(R0)&&c<=ds(T0)}).length,dN=0;Object.keys(Dn.nf||{}).forEach(function(k){if(+k>=R0&&+k<=T0)(Dn.nf[k]||[]).forEach(function(v){dN+=+v||0})});
 Rr.files=[nN,dN];
 /* 24 Dec: new files are also made TODAY during a long run (11:24 and 14:18 files landed mid-run). If past days match and only today is higher in NINEHEALTH, files pass ("today live"). */
 var fOk=nN===dN;if(!fOk&&nN>dN&&T0>R0){var pN=(pj2.data||[]).filter(function(x){var c=String(x.created_at||"").slice(0,10);return c>=ds(R0)&&c<ds(T0)}).length,pD=0;Object.keys(Dn.nf||{}).forEach(function(k){if(+k>=R0&&+k<T0)(Dn.nf[k]||[]).forEach(function(v){pD+=+v||0})});Rr.pastFiles=[pN,pD];if(pN===pD){fOk=true;Rr.todayLiveFiles=nN-dN}}
 Rr.ok=Math.abs(Rr.money[0]-Rr.money[1])<=1&&fOk;
 /* 23 Dec: payments keep arriving TODAY while the run goes on (a daily re-read takes ~13 min), so NINEHEALTH's 7-day total can be a little higher than ours
    only because of today. If files match and only money differs, read the past 6 days alone (1 extra request): if those match, the check passes ("today live"). */
 if(!Rr.ok&&fOk&&Rr.money[0]>Rr.money[1]&&T0>R0){var rp=await post("/reports/json/finances/stats/0",{quick_type:"",filter_range:ds(R0)+" to "+ds(T0-1),doctor_id:0,service_id:0});var pc=0;for(var dd2=R0;dd2<T0;dd2++){var v2=C.tot[dd2];if(v2)pc+=v2[0]}var pn=Math.round(num((rp.stats||{}).collection));Rr.past=[pn,Math.round(pc)];if(Math.abs(pn-pc)<=1){Rr.ok=true;Rr.todayLive=Rr.money[0]-Rr.money[1]}}
 if(!Rr.ok){C.chkDay=null;save(C)}o.recon=Rr;window.__recon=Rr}catch(e){o.recon={err:String(e).slice(0,80),at:Date.now()};window.__recon=o.recon}}
var js=JSON.stringify(o);var gz=new Blob([js]).stream().pipeThrough(new CompressionStream("gzip"));var buf=new Uint8Array(await new Response(gz).arrayBuffer());var bin="";for(var i=0;i<buf.length;i+=8192)bin+=String.fromCharCode.apply(null,buf.subarray(i,i+8192));
var b=btoa(bin),N=Math.ceil(b.length/18000),stamp=String(Date.now());window.__autoB=b;window.__autoN=N;
window.__autoShow=function(k){document.body.innerHTML="<article><p>ALBAX"+stamp+"_"+k+"_"+N+"X"+b.slice(k*18000,(k+1)*18000)+"XALBAEND</p></article>"};
window.__autoSt="DONE chunks="+N+" raw="+js.length+" mode="+(C.perf&&C.perf.mode)+" took="+(C.perf&&C.perf.s)+"s updated="+Dn.updated+" requests="+ANUM+KEPT+(window.__recon?" match="+(window.__recon.ok?"OK":"MISMATCH "+JSON.stringify(window.__recon)):"");
}catch(e){window.__autoSt="ERR "+(e&&e.message||e)}})();"started"
