// In-browser demo of the conditioning backend. Same routes and response shapes as conditioning-backend
// (api.* SQL functions), so the admin screens work on GitHub Pages without a server. Persists to localStorage.
import {calcPrice} from './pricing.mjs';
import {mapRows} from './hr-import.mjs';

const KEY='cond-demo-backend-v1';
const uid=()=>crypto.randomUUID();
const today=()=>new Date().toISOString().slice(0,10);
const addDays=(d,n)=>{const x=new Date(d+'T00:00:00Z');x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10);};
const monthEnd=ms=>{const d=new Date(ms+'T00:00:00Z');d.setUTCMonth(d.getUTCMonth()+1);d.setUTCDate(0);return d.toISOString().slice(0,10);};
const monthStart=(offset=0)=>{const d=new Date();d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()+offset);return d.toISOString().slice(0,7)+'-01';};
const fail=code=>{throw Object.assign(Error(code),{code});};
const code6=()=>Array.from({length:8},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random()*32)]).join('');

function seed(){
 const plans=[
  {id:uid(),code:'standard',name:'スタンダード（1人あたり）',pricingType:'per_seat',fixedFee:0,perSeat:500,includedSeats:0,minSeats:10,seatBasis:'roster',taxRate:0.1,active:true,tiers:[]},
  {id:uid(),code:'enterprise',name:'エンタープライズ（固定＋超過）',pricingType:'hybrid',fixedFee:100000,perSeat:400,includedSeats:200,minSeats:0,seatBasis:'roster',taxRate:0.1,active:true,tiers:[]},
  {id:uid(),code:'flat',name:'定額プラン',pricingType:'fixed',fixedFee:50000,perSeat:0,includedSeats:0,minSeats:0,seatBasis:'roster',taxRate:0.1,active:true,tiers:[]},
  {id:uid(),code:'volume',name:'ボリュームディスカウント',pricingType:'tiered',fixedFee:20000,perSeat:0,includedSeats:0,minSeats:0,seatBasis:'active',taxRate:0.1,active:true,
   tiers:[{upTo:100,perSeat:600},{upTo:500,perSeat:450},{upTo:null,perSeat:300}]},
 ];
 const mk=(name,status,openJoin)=>({id:uid(),name,status,joinCode:code6(),openJoin,minGroup:5,billingName:name,billingEmail:'',billingAddress:'',createdAt:new Date().toISOString()});
 const companies=[mk('浜松やらまいか製作所','active',false),mk('遠州グローバル商事','active',true),mk('天竜スポーツクラブ','trial',true)];
 const depts=['営業部','製造部','総務部','開発部','国際事業部'];
 const sei=['鈴木','山田','佐藤','伊藤','渡辺','中村','小林','加藤','吉田','山本','Nguyen','Silva','Kim','Tran','Rahman'];
 const mei=['太郎','花子','健','美咲','翔','葵','大輔','結衣','拓海','さくら','An','Lucas','Jiwoo','Linh','Arif'];
 const members=[];
 const sizes=[38,14,6];
 companies.forEach((c,ci)=>{for(let i=0;i<sizes[ci];i++){const n=sei[(i*7+ci)%sei.length]+' '+mei[(i*3+ci)%mei.length];
  members.push({id:uid(),companyId:c.id,employeeCode:'E'+String(1001+i),email:`user${i+1}@example${ci+1}.jp`,displayName:n,department:depts[i%(ci===2?1:5)],
   role:i===0?'company_admin':i===1?'hr':i<5?'manager':'member',status:i%9===8?'invited':'active',linked:i%9!==8,joinedOn:'2025-04-01',leftOn:null,source:'manual'});}});
 const subs=[
  {id:uid(),companyId:companies[0].id,planCode:'standard',startsOn:'2025-04-01',endsOn:null,fixedFeeOverride:null,perSeatOverride:450,discountPct:0,paymentTermsDays:30},
  {id:uid(),companyId:companies[1].id,planCode:'flat',startsOn:'2025-10-01',endsOn:null,fixedFeeOverride:null,perSeatOverride:null,discountPct:10,paymentTermsDays:45},
  {id:uid(),companyId:companies[2].id,planCode:'volume',startsOn:monthStart(-1),endsOn:null,fixedFeeOverride:0,perSeatOverride:null,discountPct:0,paymentTermsDays:30},
 ];
 const s={plans,companies,members,subs,invoices:[],payments:[],allocations:[],imports:[],seq:0};
 // History: two past months issued, one fully paid, one partially paid.
 for(const off of [-3,-2,-1]){generate(s,monthStart(off));}
 for(const inv of s.invoices){issue(s,inv,addDays(inv.periodEnd,1));}
 const [c0,c1]=companies;
 const inv=c=>s.invoices.filter(i=>i.companyId===c.id).sort((a,b)=>a.periodStart<b.periodStart?-1:1);
 inv(c0).slice(0,2).forEach(i=>recordPayment(s,{companyId:c0.id,invoiceId:i.id,amount:i.total,receivedOn:addDays(i.dueDate,-3),method:'bank_transfer',reference:'振込 ヤラマイカセイサクシヨ'}));
 const i1=inv(c1)[0];if(i1)recordPayment(s,{companyId:c1.id,invoiceId:i1.id,amount:Math.floor(i1.total/2),receivedOn:addDays(i1.dueDate,5),method:'bank_transfer',reference:'一部入金'});
 return s;
}

const planOf=(s,code)=>s.plans.find(p=>p.code===code);
function seats(s,companyId,basis){
 const m=s.members.filter(x=>x.companyId===companyId&&x.status!=='left');
 return basis==='active'?m.filter(x=>x.linked&&x.status==='active').length:m.length;
}
function generate(s,ms,redo=false){
 const me=monthEnd(ms);
 if(redo)s.invoices=s.invoices.filter(i=>!(i.periodStart===ms&&i.status==='draft'));
 let made=0,skipped=0;
 for(const c of [...s.companies].sort((a,b)=>a.name.localeCompare(b.name))){
  if(!['active','trial'].includes(c.status))continue;
  const sub=s.subs.filter(x=>x.companyId===c.id&&x.startsOn<=me&&(!x.endsOn||x.endsOn>=ms)).sort((a,b)=>a.startsOn<b.startsOn?1:-1)[0];
  if(!sub)continue;
  if(s.invoices.some(i=>i.companyId===c.id&&i.periodStart===ms&&i.status!=='void')){skipped++;continue;}
  const p=planOf(s,sub.planCode);const n=seats(s,c.id,p.seatBasis);
  const calc=calcPrice({...p,fixedFee:sub.fixedFeeOverride??p.fixedFee,perSeat:sub.perSeatOverride??p.perSeat},n,{discountPct:sub.discountPct,taxRate:p.taxRate});
  s.invoices.push({id:uid(),companyId:c.id,subscriptionId:sub.id,number:`INV-${ms.slice(0,4)}${ms.slice(5,7)}-${String(++s.seq).padStart(5,'0')}`,
   periodStart:ms,periodEnd:me,issueDate:null,dueDate:null,seats:n,subtotal:calc.subtotal,discount:calc.discount,tax:calc.tax,total:calc.total,paid:0,status:'draft',
   lines:{plan:p.name,seatBasis:p.seatBasis,taxRate:p.taxRate,items:calc.lines}});
  made++;
 }
 return {month:ms.slice(0,7),created:made,skipped};
}
function issue(s,i,date){
 if(i.status!=='draft')fail('conflict');
 const sub=s.subs.find(x=>x.id===i.subscriptionId);const d=date||today();
 i.issueDate=d;i.dueDate=addDays(d,sub?.paymentTermsDays??30);i.status=i.total===0?'paid':'issued';
}
function allocate(s,pay,invoice,amount){
 const a=Math.min(amount,invoice.total-invoice.paid);if(a<=0)return 0;
 invoice.paid+=a;invoice.status=invoice.paid>=invoice.total?'paid':'partially_paid';
 s.allocations.push({paymentId:pay.id,invoiceId:invoice.id,amount:a});return a;
}
const openInvoices=(s,companyId)=>s.invoices.filter(i=>i.companyId===companyId&&['issued','partially_paid'].includes(i.status)).sort((a,b)=>a.dueDate<b.dueDate?-1:a.dueDate>b.dueDate?1:a.number<b.number?-1:1);
function recordPayment(s,p){
 if(!s.companies.some(c=>c.id===p.companyId))fail('not_found');
 const pay={id:uid(),companyId:p.companyId,receivedOn:p.receivedOn,amount:p.amount,method:p.method||'bank_transfer',reference:p.reference||null,note:p.note||null,createdAt:Date.now()};
 s.payments.push(pay);let left=p.amount;const applied=[];
 const order=openInvoices(s,p.companyId);
 if(p.invoiceId){const t=s.invoices.find(i=>i.id===p.invoiceId&&i.companyId===p.companyId);if(!t)fail('not_found');order.sort((a,b)=>(a.id===t.id?-1:b.id===t.id?1:0));}
 for(const inv of order){if(left<=0)break;const a=allocate(s,pay,inv,left);if(a){left-=a;applied.push({invoiceId:inv.id,number:inv.number,amount:a});}}
 return {paymentId:pay.id,amount:p.amount,applied,unapplied:left};
}
const unapplied=(s,pay)=>pay.amount-s.allocations.filter(a=>a.paymentId===pay.id).reduce((t,a)=>t+a.amount,0);
const invoiceJson=(s,i)=>({...i,company:s.companies.find(c=>c.id===i.companyId)?.name,balance:i.total-i.paid,
 overdue:['issued','partially_paid'].includes(i.status)&&i.dueDate<today()});
const planJson=p=>({...p,tiers:[...p.tiers].sort((a,b)=>(a.upTo??Infinity)-(b.upTo??Infinity))});
const activeSub=(s,cid)=>s.subs.filter(x=>x.companyId===cid&&x.startsOn<=today()&&(!x.endsOn||x.endsOn>=today())).sort((a,b)=>a.startsOn<b.startsOn?1:-1)[0];

// Deterministic pseudo-random so the demo dashboard is stable per company and period.
function rng(str){let h=2166136261;for(const ch of str)h=Math.imul(h^ch.charCodeAt(0),16777619);return()=>((h=Math.imul(h^(h>>>15),2246822507)>>>0)%10000)/10000;}
function summary(s,c,from,to){
 const r=rng(c.id+from+to),k=c.minGroup;
 const mem=s.members.filter(m=>m.companyId===c.id&&m.status==='active'&&m.linked);
 const grp=(n,bias=0)=>n<k?{n,hidden:true}:{n,hidden:false,score:+(62+bias+r()*14).toFixed(1),presenteeism:+(14+r()*12-bias/2).toFixed(1),who5:+(54+bias+r()*16).toFixed(1),
  posture:+(64+r()*16).toFixed(1),absentDaysPerMonth:+(0.2+r()*0.9).toFixed(2),participation:Math.round(58+r()*35)};
 const by={};mem.forEach(m=>{by[m.department||'']=(by[m.department||'']||0)+1;});
 const pains=mem.length<k?[]:[['shoulder',0.45],['neck',0.38],['lowback',0.33],['eye',0.29],['head',0.12]].map(([pain,f])=>({pain,users:Math.round(mem.length*f*(0.8+r()*0.4))})).filter(x=>x.users>=k);
 return {from,to,minGroup:k,total:grp(mem.length,2),departments:Object.keys(by).sort().map(name=>({name,...grp(by[name],(name.length%3)-1)})),pains};
}

const ROUTES=[];
const on=(method,path,fn)=>ROUTES.push({method,re:new RegExp('^'+path.replace(':id','([0-9a-f-]{36})')+'$'),fn});
const company=(s,id)=>s.companies.find(c=>c.id===id)||fail('not_found');
const settingsJson=c=>({id:c.id,name:c.name,status:c.status,joinCode:c.joinCode,openJoin:c.openJoin,minGroup:c.minGroup,billingName:c.billingName,billingEmail:c.billingEmail,billingAddress:c.billingAddress});

on('GET','/v1/me',s=>({id:'demo',email:'demo@example.jp',displayName:'デモ管理者',locale:'ja',platformRoles:['platform_admin'],
 companies:s.companies.map(c=>({companyId:c.id,name:c.name,role:'company_admin',status:'active',department:null}))}));
on('GET','/v1/companies/:id/summary',(s,[id],b,q)=>{if(!q.from||!q.to||q.to<q.from)fail('invalid');return summary(s,company(s,id),q.from,q.to);});
on('GET','/v1/companies/:id/members',(s,[id])=>{company(s,id);const rank={active:0,invited:1,left:2};
 return s.members.filter(m=>m.companyId===id).sort((a,b)=>rank[a.status]-rank[b.status]||(a.department||'').localeCompare(b.department||'')||(a.employeeCode||'').localeCompare(b.employeeCode||'')).map(({companyId,...m})=>m);});
on('POST','/v1/companies/:id/members',(s,[id],b)=>{company(s,id);
 if(!b.id&&!b.email&&!b.employeeCode)fail('invalid');
 let m=b.id?s.members.find(x=>x.id===b.id&&x.companyId===id):null;if(b.id&&!m)fail('not_found');
 if(!m&&(b.email||b.employeeCode))m=s.members.find(x=>x.companyId===id&&((b.employeeCode&&x.employeeCode===b.employeeCode)||(b.email&&x.email?.toLowerCase()===b.email.toLowerCase())));
 if(!m){m={id:uid(),companyId:id,employeeCode:null,email:null,displayName:null,department:null,role:'member',status:'invited',linked:false,joinedOn:null,leftOn:null,source:'manual'};s.members.push(m);}
 for(const k of ['employeeCode','email','displayName','department','role','status','joinedOn','leftOn'])if(b[k]!==undefined)m[k]=b[k];
 if(m.status==='left'&&!m.leftOn)m.leftOn=today();
 return {id:m.id};});
on('GET','/v1/companies/:id/imports',(s,[id])=>s.imports.filter(j=>j.companyId===id).map(({companyId,...j})=>j).reverse());
on('POST','/v1/companies/:id/imports',(s,[id],b)=>{company(s,id);
 const m=mapRows(b.source,b.csv);if(m.error)fail('invalid');
 let created=0,updated=0,left=0,skipped=m.errors.length;const errors=[...m.errors];const seen=new Set();
 m.rows.forEach((r,n)=>{
  if(!r.employeeCode&&!r.email){skipped++;errors.push({row:n+2,error:'missing_key'});return;}
  if(r.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email)){skipped++;errors.push({row:n+2,error:'bad_email'});return;}
  let x=s.members.find(y=>y.companyId===id&&((r.employeeCode&&y.employeeCode===r.employeeCode)||(r.email&&y.email?.toLowerCase()===r.email.toLowerCase())));
  if(!x){x={id:uid(),companyId:id,role:'member',status:'invited',linked:false,source:b.source};s.members.push(x);created++;}else updated++;
  Object.assign(x,{employeeCode:r.employeeCode??x.employeeCode,email:r.email??x.email,displayName:r.displayName||x.displayName,department:r.department||x.department,joinedOn:r.joinedOn??x.joinedOn,leftOn:r.leftOn});
  if(r.leftOn&&r.leftOn<=today())x.status='left';else if(x.status==='left')x.status=x.linked?'active':'invited';
  seen.add(x.id);
 });
 if(b.mode==='sync')for(const x of s.members)if(x.companyId===id&&!seen.has(x.id)&&x.status!=='left'&&x.role==='member'){x.status='left';x.leftOn=today();left++;}
 const job={id:uid(),companyId:id,source:b.source,total:m.rows.length+m.errors.length,created,updated,left,skipped,errors:errors.slice(0,100),createdAt:new Date().toISOString()};
 s.imports.push(job);return {jobId:job.id,total:job.total,created,updated,left,skipped,errors:job.errors,parseErrors:m.errors};});
on('GET','/v1/companies/:id/settings',(s,[id])=>settingsJson(company(s,id)));
on('POST','/v1/companies/:id/settings',(s,[id],b)=>{const c=company(s,id);if(b.minGroup!==undefined&&(b.minGroup<3||b.minGroup>50))fail('invalid');
 for(const k of ['billingName','billingEmail','billingAddress','openJoin','minGroup'])if(b[k]!==undefined)c[k]=b[k];return settingsJson(c);});
on('GET','/v1/companies/:id/billing',(s,[id])=>{company(s,id);const sub=activeSub(s,id);
 return {subscription:sub?{plan:planJson(planOf(s,sub.planCode)),startsOn:sub.startsOn,endsOn:sub.endsOn,discountPct:sub.discountPct,fixedFeeOverride:sub.fixedFeeOverride,perSeatOverride:sub.perSeatOverride,paymentTermsDays:sub.paymentTermsDays}:null,
  invoices:s.invoices.filter(i=>i.companyId===id&&i.status!=='draft').sort((a,b)=>a.periodStart<b.periodStart?1:-1).map(i=>invoiceJson(s,i))};});

on('GET','/v1/admin/companies',s=>[...s.companies].sort((a,b)=>a.name.localeCompare(b.name)).map(c=>{const sub=activeSub(s,c.id);const p=sub&&planOf(s,sub.planCode);
 return {id:c.id,name:c.name,status:c.status,joinCode:c.joinCode,createdAt:c.createdAt,members:s.members.filter(m=>m.companyId===c.id&&m.status!=='left').length,
  activeUsers:s.members.filter(m=>m.companyId===c.id&&m.status==='active').length,
  plan:sub?{subscriptionId:sub.id,code:p.code,name:p.name,startsOn:sub.startsOn,endsOn:sub.endsOn,discountPct:sub.discountPct}:null,
  balance:openInvoices(s,c.id).reduce((t,i)=>t+i.total-i.paid,0)};}));
on('POST','/v1/admin/companies',(s,_,b)=>{let c=b.id?s.companies.find(x=>x.id===b.id):null;if(b.id&&!c)fail('not_found');
 if(!c){if(!b.name)fail('invalid');c={id:uid(),name:b.name,status:'trial',joinCode:code6(),openJoin:false,minGroup:5,billingName:b.name,billingEmail:'',billingAddress:'',createdAt:new Date().toISOString()};s.companies.push(c);}
 for(const k of ['name','billingName','billingEmail','billingAddress','status','openJoin'])if(b[k]!==undefined)c[k]=b[k];
 if(b.adminEmail){s.members.push({id:uid(),companyId:c.id,employeeCode:null,email:b.adminEmail,displayName:null,department:null,role:'company_admin',status:'invited',linked:false,joinedOn:null,leftOn:null,source:'admin'});}
 return {id:c.id,joinCode:c.joinCode};});
on('POST','/v1/admin/companies/:id/subscription',(s,[id],b)=>{company(s,id);if(!planOf(s,b.planCode))fail('not_found');
 for(const x of s.subs)if(x.companyId===id&&(!x.endsOn||x.endsOn>=b.startsOn)&&x.startsOn<b.startsOn)x.endsOn=addDays(b.startsOn,-1);
 s.subs=s.subs.filter(x=>!(x.companyId===id&&x.startsOn>=b.startsOn));
 const sub={id:uid(),companyId:id,planCode:b.planCode,startsOn:b.startsOn,endsOn:b.endsOn??null,fixedFeeOverride:b.fixedFeeOverride??null,perSeatOverride:b.perSeatOverride??null,discountPct:b.discountPct??0,paymentTermsDays:b.paymentTermsDays??30};
 s.subs.push(sub);return {id:sub.id};});
on('POST','/v1/admin/companies/:id/apply-credit',(s,[id])=>{company(s,id);let n=0;
 for(const pay of s.payments.filter(p=>p.companyId===id).sort((a,b)=>a.receivedOn<b.receivedOn?-1:1)){let left=unapplied(s,pay);
  for(const inv of openInvoices(s,id)){if(left<=0)break;const a=allocate(s,pay,inv,left);if(a){left-=a;n++;}}}
 return {allocations:n};});
on('GET','/v1/admin/plans',s=>s.plans.map(planJson));
on('POST','/v1/admin/plans',(s,_,b)=>{let p=s.plans.find(x=>x.id===b.id||x.code===b.code);
 if(b.pricingType==='tiered'&&!(b.tiers?.length&&b.tiers.at(-1).upTo===null))fail('invalid');
 if(!p){p={id:uid(),fixedFee:0,perSeat:0,includedSeats:0,minSeats:0,seatBasis:'roster',taxRate:0.1,active:true,tiers:[]};s.plans.push(p);}
 else if(b.id&&p.code!==b.code&&s.plans.some(x=>x.code===b.code))fail('conflict');
 for(const k of ['code','name','pricingType','fixedFee','perSeat','includedSeats','minSeats','seatBasis','taxRate','active','tiers'])if(b[k]!==undefined)p[k]=b[k];
 return {id:p.id};});
on('POST','/v1/admin/invoices/generate',(s,_,b)=>generate(s,b.month+'-01',!!b.redoDrafts));
on('GET','/v1/admin/invoices',(s,_,b,q)=>s.invoices.filter(i=>(!q.month||i.periodStart===q.month+'-01')&&(!q.status||(q.status==='overdue'?invoiceJson(s,i).overdue:i.status===q.status)))
 .sort((a,b)=>a.periodStart<b.periodStart?1:a.periodStart>b.periodStart?-1:a.number<b.number?-1:1).map(i=>invoiceJson(s,i)));
on('POST','/v1/admin/invoices/:id/issue',(s,[id],b)=>{const i=s.invoices.find(x=>x.id===id)||fail('not_found');issue(s,i,b.issueDate);return invoiceJson(s,i);});
on('POST','/v1/admin/invoices/:id/void',(s,[id])=>{const i=s.invoices.find(x=>x.id===id)||fail('not_found');if(i.status==='void'||i.paid>0)fail('conflict');i.status='void';return invoiceJson(s,i);});
on('GET','/v1/admin/payments',(s,_,b,q)=>s.payments.filter(p=>!q.companyId||p.companyId===q.companyId).sort((a,b)=>a.receivedOn<b.receivedOn?1:a.receivedOn>b.receivedOn?-1:b.createdAt-a.createdAt)
 .map(p=>({id:p.id,companyId:p.companyId,company:s.companies.find(c=>c.id===p.companyId)?.name,receivedOn:p.receivedOn,amount:p.amount,method:p.method,reference:p.reference,note:p.note,
  allocations:s.allocations.filter(a=>a.paymentId===p.id).map(a=>({number:s.invoices.find(i=>i.id===a.invoiceId)?.number,amount:a.amount})),unapplied:unapplied(s,p)})));
on('POST','/v1/admin/payments',(s,_,b)=>{if(!(b.amount>0)||!b.receivedOn)fail('invalid');return recordPayment(s,b);});
on('GET','/v1/admin/receivables',(s,_,b,q)=>{const d=q.asOf||today();const diff=x=>Math.round((Date.parse(d)-Date.parse(x))/864e5);
 return s.companies.map(c=>{const open=openInvoices(s,c.id);const sum=f=>open.filter(f).reduce((t,i)=>t+i.total-i.paid,0);
  const credit=s.payments.filter(p=>p.companyId===c.id).reduce((t,p)=>t+unapplied(s,p),0);
  return {companyId:c.id,company:c.name,total:sum(()=>true),notDue:sum(i=>i.dueDate>=d),d1_30:sum(i=>diff(i.dueDate)>=1&&diff(i.dueDate)<=30),
   d31_60:sum(i=>diff(i.dueDate)>=31&&diff(i.dueDate)<=60),d61_90:sum(i=>diff(i.dueDate)>=61&&diff(i.dueDate)<=90),d90plus:sum(i=>diff(i.dueDate)>90),credit};})
  .filter(r=>r.total>0||r.credit>0).sort((a,b)=>b.total-a.total);});

// ---- Wellness points (mirrors api.points_* in conditioning-backend). Seeded lazily for older demo data.
const DEF_RULES={checkin:5,session:2,posture:10,who5:10,event:20,lingo:1};
function pts(s,cid){
 s.points||={programs:{},ledger:[],rewards:[],redemptions:[]};
 const P=s.points;
 if(!P.programs[cid]){
  P.programs[cid]={enabled:true,rules:{...DEF_RULES},dailyCap:50,maxGive:100};
  const mem=s.members.filter(m=>m.companyId===cid&&m.status==='active');
  const r=rng('pts'+cid);const ago=d=>new Date(Date.now()-d*864e5).toISOString();
  mem.forEach((m,i)=>{for(let d=0;d<20;d++)if(r()<0.6)P.ledger.push({companyId:cid,memberId:m.id,kind:'earn',reason:['checkin','session','posture','who5','lingo'][d%5],delta:[5,2,10,10,1][d%5],at:ago(d)});});
  const msgs=['朝のストレッチ会を企画してくれてありがとう！','腰痛対策のメニュー共有、助かりました','ベトナム語の数え方を教えてくれてありがとう','重い荷物を一緒に運んでくれて感謝です','チームの雰囲気を明るくしてくれてありがとう'];
  for(let k=0;k<Math.min(8,mem.length*2);k++){const a=mem[(k*3)%mem.length],b=mem[(k*5+1)%mem.length];if(!a||!b||a===b)continue;const amt=[5,10,20][k%3],at=ago(k*2+0.3);
   P.ledger.push({companyId:cid,memberId:a.id,kind:'give_out',reason:'give',delta:-amt,counterparty:b.id,message:msgs[k%5],at},{companyId:cid,memberId:b.id,kind:'give_in',reason:'give',delta:amt,counterparty:a.id,message:msgs[k%5],at});}
  const rw=(title,cost,description,stock=null)=>({id:uid(),companyId:cid,title,cost,description,stock,active:true});
  P.rewards.push(rw('コンディショニングトレーニング（個別30分）',300,'トレーナーと姿勢・柔軟性・体幹をチェックし、自分に合ったメニューを作ります（オンライン可）'),rw('マッサージ30分',300,'提携サロンで利用できます',20),rw('ジム1日利用券',500,'近隣ジムの1日券'),rw('ヘルシーランチ',150,'社食・提携店で利用'),rw('植樹に寄付',100,'1口=苗木1本'));
  if(mem[2])P.redemptions.push({id:uid(),companyId:cid,rewardId:P.rewards.at(-2).id,memberId:mem[2].id,cost:150,status:'requested',note:null,at:ago(1)});
 }
 return P;
}
const pname=(s,id)=>s.members.find(m=>m.id===id)?.displayName||'—';
const thisMonthIso=()=>today().slice(0,7);
on('GET','/v1/companies/:id/points/settings',(s,[id])=>{company(s,id);const P=pts(s,id);const pr=P.programs[id];
 const L=P.ledger.filter(l=>l.companyId===id),M=L.filter(l=>l.at.slice(0,7)===thisMonthIso());const sum=(a,f)=>a.filter(f).reduce((t,l)=>t+l.delta,0);
 return {...pr,stats:{issuedThisMonth:sum(M,l=>['earn','grant'].includes(l.kind)),givesThisMonth:M.filter(l=>l.kind==='give_in').length,givenPointsThisMonth:sum(M,l=>l.kind==='give_in'),redeemedThisMonth:0-sum(M,l=>l.kind==='redeem')},
  outstanding:sum(L,()=>true)};});
on('POST','/v1/companies/:id/points/settings',(s,[id],b)=>{company(s,id);const pr=pts(s,id).programs[id];
 if(b.rules)for(const [k,v] of Object.entries(b.rules)){if(!(k in DEF_RULES)||!Number.isInteger(v)||v<0||v>1000)fail('invalid');}
 if(b.dailyCap!==undefined&&!(Number.isInteger(b.dailyCap)&&b.dailyCap>=0&&b.dailyCap<=10000))fail('invalid');
 if(b.maxGive!==undefined&&!(Number.isInteger(b.maxGive)&&b.maxGive>=1&&b.maxGive<=10000))fail('invalid');
 if(b.enabled!==undefined)pr.enabled=!!b.enabled;if(b.rules)pr.rules={...pr.rules,...b.rules};if(b.dailyCap!==undefined)pr.dailyCap=b.dailyCap;if(b.maxGive!==undefined)pr.maxGive=b.maxGive;
 return ROUTES.find(r=>r.method==='GET'&&r.re.source.includes('points\\/settings')).fn(s,[id]);});
on('POST','/v1/companies/:id/points/grant',(s,[id],b)=>{company(s,id);const P=pts(s,id);const amt=b.amount;
 if(!Number.isInteger(amt)||amt===0||Math.abs(amt)>100000)fail('invalid');
 const mem=s.members.filter(m=>m.companyId===id&&m.status==='active'&&m.linked&&(!b.memberIds||b.memberIds.includes(m.id)));
 for(const m of mem)P.ledger.push({companyId:id,memberId:m.id,kind:amt>0?'grant':'adjust',reason:b.reason||'grant',delta:amt,message:b.message||null,at:new Date().toISOString()});
 return {members:mem.length,amount:amt};});
on('GET','/v1/companies/:id/points/feed',(s,[id])=>{company(s,id);return pts(s,id).ledger.filter(l=>l.companyId===id&&l.kind==='give_in').sort((a,b)=>a.at<b.at?1:-1).slice(0,50)
 .map(l=>({at:l.at,amount:l.delta,message:l.message,from:pname(s,l.counterparty),to:pname(s,l.memberId)}));});
on('GET','/v1/companies/:id/rewards',(s,[id])=>{company(s,id);return pts(s,id).rewards.filter(r=>r.companyId===id).sort((a,b)=>(b.active-a.active)||a.cost-b.cost).map(({companyId,...r})=>r);});
on('POST','/v1/companies/:id/rewards',(s,[id],b)=>{company(s,id);const P=pts(s,id);
 const ok=x=>x.title&&Number.isInteger(x.cost)&&x.cost>0&&(x.stock==null||(Number.isInteger(x.stock)&&x.stock>=0));
 let r=b.id?P.rewards.find(x=>x.id===b.id&&x.companyId===id):null;if(b.id&&!r)fail('not_found');
 const next={...(r||{id:uid(),companyId:id,active:true,stock:null,description:null}),...Object.fromEntries(Object.entries(b).filter(([k])=>['title','description','cost','stock','active'].includes(k)))};
 if(!ok(next))fail('invalid');if(r)Object.assign(r,next);else P.rewards.push(next);return {id:next.id};});
on('GET','/v1/companies/:id/redemptions',(s,[id])=>{company(s,id);const P=pts(s,id);
 return P.redemptions.filter(x=>x.companyId===id).sort((a,b)=>(a.status==='requested'?0:1)-(b.status==='requested'?0:1)||(a.at<b.at?1:-1))
  .map(x=>{const m=s.members.find(y=>y.id===x.memberId);return {id:x.id,reward:P.rewards.find(r=>r.id===x.rewardId)?.title,cost:x.cost,status:x.status,note:x.note,at:x.at,member:m?.displayName||'—',employeeCode:m?.employeeCode,email:m?.email};});});
on('POST','/v1/companies/:id/redemptions',(s,[id],b)=>{company(s,id);const P=pts(s,id);if(!['fulfilled','cancelled'].includes(b.status))fail('invalid');
 const x=P.redemptions.find(y=>y.id===b.id&&y.companyId===id);if(!x)fail('not_found');if(x.status!=='requested')fail('conflict');
 x.status=b.status;x.note=b.note||null;
 if(b.status==='cancelled'){P.ledger.push({companyId:id,memberId:x.memberId,kind:'refund',reason:'reward',delta:x.cost,at:new Date().toISOString()});const r=P.rewards.find(y=>y.id===x.rewardId);if(r&&r.stock!=null)r.stock++;}
 return {id:x.id,status:x.status};});

// ---- Cross-company marketplace (mirrors api.market_* : provider-funded offers, platform review, one-time codes)
function mkt(s){
 if(s.market)return s.market;
 const [c0,c1,c2]=s.companies;const ago=d=>new Date(Date.now()-d*864e5).toISOString();
 const of=(provider,title,o)=>({id:uid(),providerId:provider.id,title,description:'',category:'other',kind:'discount',cost:100,regularPriceJpy:null,url:null,howToUse:'',stock:null,perUserLimit:1,startsOn:null,endsOn:null,
  active:true,status:'approved',featured:false,reviewNote:null,clicks:0,createdAt:ago(5),updatedAt:ago(5),...o});
 const offers=[
  of(c2,'ジム1日体験 無料',{description:'マシン・スタジオ・プールが使える1日体験。ウェア・タオル貸出つき。',category:'fitness',kind:'trial',cost:150,regularPriceJpy:2200,url:'https://example.com/gym',howToUse:'受付でコードを見せてください',featured:true,clicks:42,stock:30}),
  of(c1,'輸入ハーブティー 20%OFF',{description:'睡眠・リラックス向けのブレンド。オンラインストアで使えます。',category:'food',kind:'discount',cost:80,url:'https://example.com/tea',howToUse:'購入画面でクーポンコードに入力',clicks:18}),
  of(c0,'工場見学＋ものづくり体験',{description:'家族で参加できる週末の工場見学とミニ工作体験。',category:'learning',kind:'free',cost:200,regularPriceJpy:3000,howToUse:'予約時にコードを伝えてください',clicks:9,stock:20,perUserLimit:2}),
  of(c1,'英会話レッスン 初月半額',{description:'オンライン英会話。海外拠点とのやりとりに。',category:'learning',kind:'discount',cost:120,status:'pending',clicks:0,createdAt:ago(1),updatedAt:ago(1)}),
 ];
 const codes=[];const buyers=[c1,c0,c1,c1,c0];
 buyers.forEach((b,i)=>codes.push({id:uid(),offerId:offers[i%2===0?0:1].id,providerId:offers[i%2===0?0:1].providerId,buyerCompanyId:b.id,cost:offers[i%2===0?0:1].cost,
  code:Array.from({length:10},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random()*32)]).join(''),status:i<2?'used':'issued',at:ago(i+0.5)}));
 s.market={profiles:{[c2.id]:{participate:true,tagline:'天竜川沿いの総合スポーツクラブ',description:'',website:'https://example.com/club'},
  [c1.id]:{participate:true,tagline:'世界の良いものを遠州へ',description:'',website:null}},offers,codes};
 return s.market;
}
const live=(s,o)=>o.status==='approved'&&o.active&&(o.stock==null||o.stock>0)&&(!o.startsOn||o.startsOn<=today())&&(!o.endsOn||o.endsOn>=today())&&(mkt(s).profiles[o.providerId]?.participate??true);
const offerJson=(s,o)=>{const c=s.companies.find(x=>x.id===o.providerId);const mp=mkt(s).profiles[o.providerId]||{};
 const {providerId,clicks,status,active,reviewNote,createdAt,updatedAt,...rest}=o;return {...rest,provider:{id:c.id,name:c.name,tagline:mp.tagline||'',website:mp.website||null}};};
const profileJson=(s,cid)=>{const mp=mkt(s).profiles[cid]||{};const mm=thisMonthIso();const cs=mkt(s).codes.filter(x=>x.buyerCompanyId===cid&&x.status!=='cancelled'&&x.at.slice(0,7)===mm);
 return {participate:mp.participate??true,tagline:mp.tagline||'',description:mp.description||'',website:mp.website||null,usage:{codes:cs.length,points:cs.reduce((t,x)=>t+x.cost,0)}};};
const httpsOk=v=>v==null||v===''||(/^https:\/\//.test(v)&&v.length<=300);
on('GET','/v1/companies/:id/market',(s,[id])=>{company(s,id);const M=mkt(s);const part=M.profiles[id]?.participate??true;
 return {participate:part,enabled:pts(s,id).programs[id].enabled,balance:0,offers:part?M.offers.filter(o=>live(s,o)).sort((a,b)=>(b.featured-a.featured)||(a.createdAt<b.createdAt?1:-1)).map(o=>({...offerJson(s,o),own:o.providerId===id,mine:0})):[]};});
on('GET','/v1/companies/:id/market/profile',(s,[id])=>{company(s,id);return profileJson(s,id);});
on('POST','/v1/companies/:id/market/profile',(s,[id],b)=>{company(s,id);if(!httpsOk(b.website))fail('invalid');const M=mkt(s);
 M.profiles[id]={...(M.profiles[id]||{participate:true}),...Object.fromEntries(Object.entries(b).filter(([k])=>['participate','tagline','description','website'].includes(k)))};
 if(M.profiles[id].website==='')M.profiles[id].website=null;return profileJson(s,id);});
on('GET','/v1/companies/:id/market/offers',(s,[id])=>{company(s,id);const M=mkt(s);
 return M.offers.filter(o=>o.providerId===id).sort((a,b)=>a.createdAt<b.createdAt?1:-1).map(o=>{const cs=M.codes.filter(x=>x.offerId===o.id&&x.status!=='cancelled');
  return {...offerJson(s,o),status:o.status,active:o.active,reviewNote:o.reviewNote,live:live(s,o),clicks:o.clicks,codes:cs.length,used:cs.filter(x=>x.status==='used').length,companies:new Set(cs.map(x=>x.buyerCompanyId)).size};});});
on('POST','/v1/companies/:id/market/offers',(s,[id],b)=>{company(s,id);const M=mkt(s);
 const content=['title','description','category','kind','cost','regularPriceJpy','url','howToUse','startsOn','endsOn','perUserLimit'].some(k=>k in b);
 if(!httpsOk(b.url))fail('invalid');
 let o=b.id?M.offers.find(x=>x.id===b.id&&x.providerId===id):null;if(b.id&&!o)fail('not_found');
 const pick=Object.fromEntries(Object.entries(b).filter(([k])=>k!=='id'));
 const next={...(o||{id:uid(),providerId:id,category:'other',kind:'discount',regularPriceJpy:null,url:null,howToUse:'',description:'',stock:null,perUserLimit:1,startsOn:null,endsOn:null,active:true,featured:false,reviewNote:null,clicks:0,createdAt:new Date().toISOString()}),...pick};
 if(!next.title||!Number.isInteger(next.cost)||next.cost<1)fail('invalid');if(next.url==='')next.url=null;
 if(!o||content){next.status='pending';next.featured=false;}next.updatedAt=new Date().toISOString();
 if(o)Object.assign(o,next);else M.offers.push(next);return {id:next.id,status:next.status};});
on('GET','/v1/companies/:id/market/codes',(s,[id])=>{company(s,id);const M=mkt(s);
 return M.codes.filter(x=>x.providerId===id).sort((a,b)=>(a.status==='issued'?0:1)-(b.status==='issued'?0:1)||(a.at<b.at?1:-1))
  .map(x=>({id:x.id,code:x.code,status:x.status,cost:x.cost,at:x.at,offer:M.offers.find(o=>o.id===x.offerId)?.title,buyer:s.companies.find(c=>c.id===x.buyerCompanyId)?.name}));});
on('POST','/v1/companies/:id/market/codes',(s,[id],b)=>{company(s,id);const M=mkt(s);if(!['used','cancelled'].includes(b.status))fail('invalid');
 const x=M.codes.find(c=>c.providerId===id&&(b.code?c.code===String(b.code).trim().toUpperCase():c.id===b.id));if(!x)fail('not_found');if(x.status!=='issued')fail('conflict');
 x.status=b.status;if(b.status==='cancelled'){const o=M.offers.find(y=>y.id===x.offerId);if(o&&o.stock!=null)o.stock++;}
 return {id:x.id,code:x.code,status:x.status};});
on('GET','/v1/admin/market',s=>{const M=mkt(s);return M.offers.slice().sort((a,b)=>(a.status==='pending'?0:1)-(b.status==='pending'?0:1)||(a.updatedAt<b.updatedAt?1:-1))
 .map(o=>({...offerJson(s,o),status:o.status,active:o.active,reviewNote:o.reviewNote,live:live(s,o),clicks:o.clicks,codes:M.codes.filter(x=>x.offerId===o.id&&x.status!=='cancelled').length,updatedAt:o.updatedAt}));});
on('POST','/v1/admin/market',(s,_,b)=>{const o=mkt(s).offers.find(x=>x.id===b.id);if(!o)fail('not_found');if(b.status&&!['approved','rejected','pending'].includes(b.status))fail('invalid');
 if(b.status)o.status=b.status;if(b.featured!==undefined)o.featured=!!b.featured;if(b.note!==undefined)o.reviewNote=b.note||null;if(o.status!=='approved')o.featured=false;
 return {id:o.id,status:o.status,featured:o.featured};});

export function createDemoBackend(storage=globalThis.localStorage){
 let state;
 const load=()=>{if(state)return state;try{state=JSON.parse(storage?.getItem(KEY)||'null');}catch{state=null;}if(!state){state=seed();save();}return state;};
 const save=()=>{try{storage?.setItem(KEY,JSON.stringify(state));}catch{}};
 return {
  async request(method,path,body={}){
   const url=new URL(path,'http://demo');const s=load();
   const r=ROUTES.find(x=>x.method===method&&x.re.test(url.pathname));
   if(!r)return {ok:false,status:404,error:'not_found'};
   const before=JSON.stringify(s);
   try{const data=structuredClone(r.fn(s,r.re.exec(url.pathname).slice(1),body||{},Object.fromEntries(url.searchParams)));save();return {ok:true,status:200,data};}
   catch(e){state=JSON.parse(before);const st={invalid:400,forbidden:403,not_found:404,conflict:409}[e.code]||500;return {ok:false,status:st,error:e.code||'error'};}
  },
  reset(){storage?.removeItem(KEY);state=null;},
 };
}
