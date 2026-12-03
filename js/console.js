// Company admin console (company.html) and platform admin console (admin.html).
// Talks to conditioning-backend through js/backend/client.mjs; runs on the in-browser demo backend when not live.
import {h} from './ui.js';
import {api,LIVE,auth,resetDemo,errText} from './backend/client.mjs';
import {calcPrice} from './backend/pricing.mjs';
import {PRESETS,mapRows} from './backend/hr-import.mjs';

const KIND=document.body.dataset.console; // 'company' | 'admin'
const main=document.getElementById('main');
const yen=n=>'¥'+Math.round(Number(n||0)).toLocaleString('ja-JP');
const num=n=>n==null?'—':Number(n).toLocaleString('ja-JP');
const today=()=>new Date().toISOString().slice(0,10);
const addDays=(d,n)=>{const x=new Date(d+'T00:00:00Z');x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10);};
const thisMonth=()=>today().slice(0,7);
const prevMonth=()=>{const d=new Date();d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()-1);return d.toISOString().slice(0,7);};
const ST={draft:'下書き',issued:'発行済',partially_paid:'一部入金',paid:'入金済',void:'無効',overdue:'期日超過',active:'利用中',trial:'トライアル',suspended:'停止',closed:'解約',invited:'招待中',left:'退職'};
const ROLE={company_admin:'企業管理者',hr:'人事',manager:'マネージャー',member:'メンバー'};
const PT={per_seat:'人数課金',fixed:'固定料金',hybrid:'固定＋超過人数',tiered:'段階料金'};
const PAIN={neck:'首',shoulder:'肩',back:'背中',lowback:'腰',hip:'股関節',knee:'膝',ankle:'足首',head:'頭痛',eye:'目',wrist:'手首',roundShoulder:'巻き肩・猫背',stress:'ストレス',face:'顔のこわばり'};
const LINE={seats:'利用人数',fixed:'基本料金',extra_seats:'超過人数',tier:'段階'};
const METHOD={bank_transfer:'銀行振込',card:'カード',direct_debit:'口座振替',cash:'現金',other:'その他'};
const badge=(s,overdue)=>h('span',{class:'st st-'+(overdue?'overdue':s)},overdue?ST.overdue:(ST[s]||s));
const table=(head,rows,foot)=>h('div',{class:'tscroll'},h('table',{class:'ctbl'},
 h('thead',{},h('tr',{},head.map(c=>typeof c==='string'?h('th',{},c):h('th',{class:c.cls||''},c.t)))),
 h('tbody',{},rows.length?rows:h('tr',{},h('td',{colspan:head.length,class:'muted'},'データがありません'))),foot?h('tfoot',{},foot):null));
const td=(v,cls)=>h('td',{class:cls||''},v);
const field=(label,input,cls)=>h('div',{class:cls||''},h('label',{},label),input);
const inp=(attrs)=>h('input',{class:'cinput',...attrs});
const sel=(opts,value,attrs={})=>{const s=h('select',{class:'cinput',...attrs},Object.entries(opts).map(([v,t])=>h('option',{value:v},t)));if(value!=null)s.value=String(value);return s;};
const msgBox=()=>h('div',{});
const say=(box,ok,text)=>{box.replaceChildren(h('div',{class:'msg '+(ok?'ok':'err')},text));};
const intOrNull=v=>v===''||v==null?null:Math.round(Number(v));

async function call(method,path,body,box){
 const r=await api(method,path,body);
 if(!r.ok){if(box)say(box,false,errText(r.error));else alertCard(errText(r.error));return null;}
 return r.data;
}
function alertCard(text){const el=document.getElementById('flash');if(el)say(el,false,text);}

// ---------------------------------------------------------------- shell
let me=null,companyId=null,tab=null;
const TABS=KIND==='admin'
 ?{companies:'🏢 企業',plans:'💴 料金プラン',invoices:'🧾 請求書',payments:'🏦 入金・消込',receivables:'📊 売掛金',market:'🏪 マーケット審査'}
 :{summary:'📈 健康経営ダッシュボード',members:'👥 従業員名簿',import:'📥 人事システム連携',settings:'⚙️ 設定・参加コード',points:'🎁 ポイント・福利厚生',market:'🏪 企業間マーケット',billing:'🧾 契約・請求'};

async function boot(){
 if(LIVE&&!(await auth.getToken()))return signIn();
 const r=await api('GET','/v1/me');
 me=r.ok?r.data:null;
 main.replaceChildren();
 if(!me){
  const why={401:'ログインはできていますが、メールアドレスの確認が済んでいないか、ログインの有効期限が切れています。ログアウトしてから、もう一度ログインしてください（未確認の場合は確認コードが送られます）。',
   503:'サーバーがデータベースに接続できません。Workerの NEON_API_DATABASE_URL（conditioning_api の接続文字列）を確認してください。',
   0:'通信エラーです。ネットワークを確認してください。'}[r.status]||('読み込みに失敗しました（'+r.status+' '+errText(r.error)+'）。');
  main.append(h('div',{class:'card signin'},h('h2',{},'読み込みに失敗しました'),h('p',{},why),
   LIVE?h('button',{class:'btn',onclick:async()=>{await auth.signOut();location.reload();}},'ログアウトしてやり直す'):null));
  return;
 }
 if(KIND==='admin'&&!me.platformRoles.length)return denied('システム管理者の権限がありません。');
 const mine=me.companies.filter(c=>['company_admin','hr'].includes(c.role));
 if(KIND==='company'){if(!mine.length)return denied('企業の管理者・人事の権限がありません。');companyId=companyId&&mine.some(c=>c.companyId===companyId)?companyId:mine[0].companyId;}
 tab=tab||location.hash.slice(1)||Object.keys(TABS)[0];if(!TABS[tab])tab=Object.keys(TABS)[0];
 render();
}
function denied(t){main.replaceChildren(h('div',{class:'card'},h('h2',{},'アクセスできません'),h('p',{},t),LIVE?h('button',{class:'btn ghost small',onclick:async()=>{await auth.signOut();boot();}},'ログアウト'):null));}

function banner(){
 if(LIVE)return h('div',{class:'demo-banner'},h('span',{},`ログイン中: ${me.email}`),h('button',{class:'btn ghost small',onclick:async()=>{await auth.signOut();location.reload();}},'ログアウト'));
 return h('div',{class:'demo-banner'},h('span',{},'🧪 デモモード：ブラウザ内のサンプルデータで動いています（本番APIには接続していません）。'),
  h('button',{class:'btn ghost small',onclick:()=>{resetDemo();boot();}},'サンプルを初期化'));
}
function render(){
 const title=KIND==='admin'?'システム管理（運営）':'企業管理（健康経営）';
 const switcher=KIND==='company'&&me.companies.filter(c=>['company_admin','hr'].includes(c.role)).length>1
  ?sel(Object.fromEntries(me.companies.filter(c=>['company_admin','hr'].includes(c.role)).map(c=>[c.companyId,c.name])),companyId,{onchange:e=>{companyId=e.target.value;render();},style:'max-width:280px'}):null;
 const role=KIND==='company'?me.companies.find(c=>c.companyId===companyId)?.role:null;
 const tabs=Object.entries(TABS).filter(([k])=>!(k==='billing'&&role!=='company_admin'));
 const body=h('div',{});
 main.replaceChildren(banner(),h('div',{style:'display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap'},h('h1',{},title),switcher),
  h('div',{class:'ctabs',role:'tablist'},tabs.map(([k,t])=>h('button',{role:'tab','aria-selected':String(k===tab),onclick:()=>{tab=k;history.replaceState(null,'','#'+k);render();}},t))),
  h('div',{id:'flash'}),body);
 const fn=VIEWS[tab];body.append(h('p',{class:'muted'},'読み込み中…'));
 fn(body).catch(e=>{console.error(e);body.replaceChildren(h('div',{class:'msg err'},'表示に失敗しました'));});
}

// ---------------------------------------------------------------- sign in (live only)
function signIn(){
 const email=inp({type:'email',autocomplete:'email'}),pw=inp({type:'password',autocomplete:'current-password'}),pw2=inp({type:'password',autocomplete:'new-password'}),name=inp({}),otp=inp({inputmode:'numeric',maxlength:6});
 const box=msgBox();let mode='in';
 // Show/hide toggle so the user can check what they typed.
 const show=h('label',{class:'small',style:'display:flex;gap:6px;align-items:center;font-weight:400;margin:6px 0 0'},
  h('input',{type:'checkbox',onchange:e=>{pw.type=pw2.type=e.target.checked?'text':'password';}}),'パスワードを表示する');
 const draw=()=>main.replaceChildren(h('div',{class:'card signin'},h('h2',{},mode==='in'?'ログイン':mode==='up'?'アカウント作成':'メール認証'),
  mode!=='otp'?[field('メールアドレス',email),field('パスワード（8文字以上）',pw)]:null,mode==='up'?field('パスワード（確認のためもう一度）',pw2):null,mode!=='otp'?show:null,
  mode==='up'?field('お名前',name):null,mode==='otp'?field('メールに届いた6桁のコード',otp):null,
  h('button',{class:'btn',onclick:go},mode==='in'?'ログイン':mode==='up'?'登録してコードを送る':'認証する'),box,
  h('button',{class:'link',onclick:()=>{mode=mode==='in'?'up':'in';draw();}},mode==='in'?'はじめての方はこちら（アカウント作成）':'ログインに戻る')));
 const go=async()=>{
  let r;
  if(mode==='in'){r=await auth.signIn(email.value,pw.value);if(!r.ok&&r.error==='unverified'){await auth.resendVerification(email.value);mode='otp';draw();return say(box,true,'認証コードを送りました');}}
  else if(mode==='up'){if(pw.value!==pw2.value)return say(box,false,'2つのパスワードが一致していません。「パスワードを表示する」で確認してください');r=await auth.signUp(email.value,pw.value,name.value);if(r.ok){mode='otp';draw();return say(box,true,'認証コードを送りました');}}
  else{r=await auth.verifyEmail(email.value,otp.value);if(r.ok)r=await auth.signIn(email.value,pw.value);}
  if(r.ok)return boot();
  say(box,false,{invalid_credentials:'メールアドレスかパスワードが違います',invalid:'入力内容を確認してください',rate_limited:'しばらく待ってから再度お試しください'}[r.error]||`ログインできませんでした（${r.status||'通信エラー'}${r.detail?' / '+r.detail:''}）`);
 };
 draw();
}

// ---------------------------------------------------------------- company views
const C=p=>`/v1/companies/${companyId}${p}`;
const VIEWS={};

VIEWS.summary=async body=>{
 const to=inp({type:'date',value:today()}),from=inp({type:'date',value:addDays(today(),-29)});
 const out=h('div',{});
 const load=async()=>{
  const s=await call('GET',C(`/summary?from=${from.value}&to=${to.value}`));if(!s)return;
  const t=s.total||{n:0,hidden:true};
  const k=(v,l,unit='')=>h('div',{class:'kpi'},h('div',{class:'v'},v==null?'—':v+unit),h('div',{class:'l'},l));
  out.replaceChildren(
   t.hidden?h('div',{class:'msg err'},`参加者が${s.minGroup}人未満のため、個人が特定されないよう集計を表示しません（現在${t.n}人）。`):
   h('div',{class:'kpis'},k(t.n,'参加者（アプリ連携済み）','人'),k(t.score,'コンディションスコア平均'),k(t.who5,'WHO-5 ウェルビーイング'),k(t.presenteeism,'プレゼンティーイズム損失','%'),
    k(t.absentDaysPerMonth,'アブセンティーイズム（日/月・人）'),k(t.posture,'姿勢スコア平均'),k(t.participation,'チェックイン参加率','%')),
   h('h2',{class:'section'},'部署別'),
   table(['部署',{t:'人数',cls:'num'},{t:'スコア',cls:'num'},{t:'WHO-5',cls:'num'},{t:'プレゼン損失%',cls:'num'},{t:'欠勤日/月',cls:'num'},{t:'姿勢',cls:'num'},{t:'参加率%',cls:'num'}],
    s.departments.map(d=>h('tr',{},td(d.name||'（未設定）'),td(d.n,'num'),...(d.hidden?[h('td',{colspan:6,class:'muted'},`${s.minGroup}人未満のため非表示`)]:
     [td(d.score,'num'),td(d.who5,'num'),td(d.presenteeism,'num'),td(d.absentDaysPerMonth,'num'),td(d.posture,'num'),td(d.participation,'num')])))),
   h('h2',{class:'section'},'不調部位（人数）'),
   s.pains.length?h('div',{class:'bars'},s.pains.map(p=>h('div',{class:'bar-row'},h('span',{},PAIN[p.pain]||p.pain),h('div',{class:'bar'},h('div',{style:`width:${Math.min(100,p.users/(t.n||1)*100)}%`})),h('b',{},p.users+'人')))):h('p',{class:'muted'},'表示できる項目がありません'),
   h('p',{class:'muted small'},`🔒 個人の測定値は人事・管理者にも表示されません。${s.minGroup}人未満のグループは自動で非表示になります（設定で変更可）。`));
 };
 body.replaceChildren(h('div',{class:'form'},field('開始日',from),field('終了日',to),h('div',{},h('button',{class:'btn small',onclick:load},'集計する'))),out);
 await load();
};

VIEWS.members=async body=>{
 const list=await call('GET',C('/members'));if(!list)return;
 const q=inp({placeholder:'名前・社員番号・メール・部署で検索'}),status=sel({'':'すべて',active:'利用中',invited:'招待中',left:'退職'},'');
 const box=msgBox(),tbl=h('div',{});
 const form=memberForm(null,async()=>{tab='members';render();});
 const draw=()=>{const s=q.value.trim().toLowerCase();
  const rows=list.filter(m=>(!status.value||m.status===status.value)&&(!s||[m.displayName,m.employeeCode,m.email,m.department].some(v=>v?.toLowerCase().includes(s))));
  tbl.replaceChildren(h('p',{class:'muted small'},`${rows.length}人 / 全${list.length}人（在籍 ${list.filter(m=>m.status!=='left').length}人・アプリ連携 ${list.filter(m=>m.linked).length}人）`),
   table(['社員番号','氏名','メール','部署','権限','状態','連携','入社日',''],rows.map(m=>h('tr',{},td(m.employeeCode||'—'),td(m.displayName||'—'),td(m.email||'—'),td(m.department||'—'),
    td(ROLE[m.role]),td(badge(m.status)),td(m.linked?'✓':'—'),td(m.joinedOn||'—'),
    td(h('button',{class:'btn small ghost',onclick:()=>{form.replaceWith(memberForm(m,()=>render()));}},'編集'))))));};
 q.oninput=draw;status.onchange=draw;draw();
 body.replaceChildren(h('div',{class:'form'},field('検索',q),field('状態',status)),box,tbl,h('h2',{class:'section'},'従業員を追加・編集'),form);
};
// ---------------------------------------------------------------- wellness points (company)
const RULE_LABEL={checkin:'朝のチェックイン',session:'メニュー1種目',posture:'姿勢チェック',who5:'Wellbeing（WHO-5）',event:'交流イベント参加',lingo:'言葉を1つ練習'};
const RD_ST={requested:'申請中',fulfilled:'対応済',cancelled:'取消（返還済）'};
VIEWS.points=async body=>{
 const [st,rewards,reds,feed,members]=await Promise.all([call('GET',C('/points/settings')),call('GET',C('/rewards')),call('GET',C('/redemptions')),call('GET',C('/points/feed')),call('GET',C('/members'))]);
 if(!st)return;
 const k=(v,l,unit='')=>h('div',{class:'kpi'},h('div',{class:'v'},num(v)+unit),h('div',{class:'l'},l));
 // settings
 const sbox=msgBox();
 const en=h('input',{type:'checkbox',checked:st.enabled});
 const rules=Object.fromEntries(Object.keys(RULE_LABEL).map(r=>[r,inp({type:'number',min:0,max:1000,value:st.rules[r]??0})]));
 const cap=inp({type:'number',min:0,value:st.dailyCap}),mg=inp({type:'number',min:1,value:st.maxGive});
 const saveSettings=async()=>{const r=await call('POST',C('/points/settings'),{enabled:en.checked,dailyCap:intOrNull(cap.value),maxGive:intOrNull(mg.value),
  rules:Object.fromEntries(Object.entries(rules).map(([x,i])=>[x,intOrNull(i.value)??0]))},sbox);if(r)say(sbox,true,'保存しました');};
 // grant
 const gbox=msgBox(),gAmt=inp({type:'number',value:100}),gMsg=inp({placeholder:'例：12月の福利厚生ポイント'}),gDept=sel({'':'全員（アプリ連携済み・在籍）',...Object.fromEntries([...new Set((members||[]).map(m=>m.department).filter(Boolean))].map(d=>[d,d+' のみ']))},'');
 const grant=async()=>{const ids=gDept.value?(members||[]).filter(m=>m.department===gDept.value&&m.status==='active').map(m=>m.id):undefined;
  if(!confirmBox(`${gDept.value||'全員'}に ${gAmt.value}pt を付与します`))return;
  const r=await call('POST',C('/points/grant'),{amount:intOrNull(gAmt.value),message:gMsg.value||null,memberIds:ids},gbox);if(r)say(gbox,true,`${r.members}人に ${r.amount}pt を付与しました`);};
 // rewards
 const rwForm=(r)=>{const b=msgBox(),t=inp({value:r?.title||''}),c=inp({type:'number',min:1,value:r?.cost||''}),stock=inp({type:'number',min:0,value:r?.stock??'',placeholder:'空欄=無制限'}),d=inp({value:r?.description||''}),a=h('input',{type:'checkbox',checked:r?r.active:true});
  return h('div',{class:'form'},field('名前',t),field('必要ポイント',c),field('在庫',stock),field('説明',d,'wide'),h('label',{class:'small'},a,' 公開する'),
   h('div',{},h('button',{class:'btn small',onclick:async()=>{const x=await call('POST',C('/rewards'),{id:r?.id,title:t.value,cost:intOrNull(c.value),stock:intOrNull(stock.value),description:d.value||null,active:a.checked},b);if(x){render();}}},r?'更新':'追加')),b);};
 const rwBox=h('div',{},rwForm(null));
 body.replaceChildren(
  h('div',{class:'kpis'},k(st.stats.issuedThisMonth,'今月発行（獲得＋付与）','pt'),k(st.stats.givesThisMonth,'今月の「ありがとう」Give','件'),k(st.stats.givenPointsThisMonth,'Giveされたポイント','pt'),
   k(st.stats.redeemedThisMonth,'今月交換','pt'),k(st.outstanding,'従業員の保有残高合計','pt')),
  h('h2',{class:'section'},'ありがとうフィード（最新）'),
  table(['日時','贈った人','もらった人',{t:'pt',cls:'num'},'メッセージ'],(feed||[]).slice(0,15).map(f=>h('tr',{},td(new Date(f.at).toLocaleString('ja-JP')),td(f.from),td(f.to),td(f.amount,'num'),td(f.message||'')))),
  h('h2',{class:'section'},'交換申請'),
  table(['日時','従業員','社員番号','交換内容',{t:'pt',cls:'num'},'状態',''],(reds||[]).map(x=>h('tr',{},td(new Date(x.at).toLocaleString('ja-JP')),td(x.member),td(x.employeeCode||'—'),td(x.reward),td(x.cost,'num'),td(RD_ST[x.status]||x.status),
   td(x.status==='requested'?h('span',{},h('button',{class:'btn small',onclick:async()=>{if(await call('POST',C('/redemptions'),{id:x.id,status:'fulfilled'}))render();}},'対応済にする'),' ',
    h('button',{class:'btn small ghost',onclick:async()=>{if(confirmBox('取消すとポイントが従業員に返還されます')&&await call('POST',C('/redemptions'),{id:x.id,status:'cancelled'}))render();}},'取消')):'')))),
  h('h2',{class:'section'},'交換できる福利厚生（カタログ）'),
  table(['名前',{t:'必要pt',cls:'num'},{t:'在庫',cls:'num'},'説明','公開',''],(rewards||[]).map(r=>h('tr',{},td(r.title),td(r.cost,'num'),td(r.stock??'無制限','num'),td(r.description||''),td(r.active?'✓':'—'),
   td(h('button',{class:'btn small ghost',onclick:()=>rwBox.replaceChildren(rwForm(r))},'編集'))))),
  rwBox,
  h('h2',{class:'section'},'ポイントを付与（福利厚生・表彰など）'),
  h('div',{class:'form'},field('対象',gDept),field('ポイント（マイナスで減算）',gAmt),field('メッセージ',gMsg,'wide'),h('div',{},h('button',{class:'btn small',onclick:grant},'付与する'))),gbox,
  h('h2',{class:'section'},'ポイントのルール'),
  h('div',{class:'form'},h('label',{class:'small'},en,' ポイント制度を有効にする'),...Object.entries(rules).map(([x,i])=>field(RULE_LABEL[x]+'（pt）',i)),field('1日の獲得上限',cap),field('1回のGive上限',mg),
   h('div',{},h('button',{class:'btn small',onclick:saveSettings},'保存'))),sbox,
  h('p',{class:'muted small'},'ℹ️ ポイントは社内の福利厚生ポイントで、現金・暗号資産としての価値はありません。将来のステーブルコイン等への交換は、資金決済法（前払式支払手段・電子決済手段）や税務の確認を済ませてから提供します。'));
};
const confirmBox=text=>window.confirm(text);
// ---------------------------------------------------------------- cross-company marketplace
const CAT={health:'健康',fitness:'フィットネス',food:'食品・飲料',beauty:'美容',learning:'学び・体験',travel:'旅行・レジャー',service:'サービス',product:'商品',other:'その他'};
const OKIND={discount:'割引',trial:'お試し・体験',free:'無料提供',gift:'プレゼント'};
const OST={pending:'審査中',approved:'掲載中',rejected:'差し戻し'};
const CST={issued:'未使用',used:'使用済',cancelled:'取消（返還済）'};
const offerCard=(o,extra)=>h('div',{class:'card',style:'margin:0'},
 h('div',{style:'display:flex;justify-content:space-between;gap:8px;align-items:flex-start'},h('b',{},(o.featured?'⭐ ':'')+o.title),h('span',{class:'st st-active'},`${num(o.cost)}pt`)),
 h('div',{class:'muted small'},`${o.provider?.name||''}${o.provider?.tagline?' · '+o.provider.tagline:''}`),
 h('div',{class:'small'},`${OKIND[o.kind]||o.kind} · ${CAT[o.category]||o.category}${o.regularPriceJpy?` · 通常 ${yen(o.regularPriceJpy)}`:''}${o.stock!=null?` · 残り${o.stock}`:''}`),
 o.description?h('p',{class:'small'},o.description):null,extra||null);
VIEWS.market=async body=>{
 if(KIND==='admin'){
  const list=await call('GET','/v1/admin/market');if(!list)return;
  const row=o=>{const note=inp({value:o.reviewNote||'',placeholder:'差し戻し理由など（任意）'}),feat=h('input',{type:'checkbox',checked:o.featured});
   const act=async st=>{if(await call('POST','/v1/admin/market',{id:o.id,status:st,featured:st==='approved'?feat.checked:false,note:note.value}))render();};
   return h('tr',{},td(h('div',{},h('b',{},o.title),h('div',{class:'muted small'},o.description||''))),td(o.provider.name),td(`${num(o.cost)}pt`,'num'),td(OKIND[o.kind]),td(OST[o.status]||o.status),
    td(`${num(o.clicks)} / ${num(o.codes)}`,'num'),td(h('div',{},note,h('label',{class:'small'},feat,' おすすめ掲載'),
     h('div',{},h('button',{class:'btn small',onclick:()=>act('approved')},'承認'),' ',h('button',{class:'btn small ghost',onclick:()=>act('rejected')},'差し戻し')))));};
  body.replaceChildren(h('p',{class:'muted small'},'参加企業が出品した特典を確認して掲載します。内容の編集があると自動で審査中に戻ります。景品表示法・各業法に反する表示、現金同等物（商品券・電子マネー等）は差し戻してください。'),
   table(['特典','提供企業',{t:'必要pt',cls:'num'},'種類','状態',{t:'クリック / 引換',cls:'num'},'審査'],list.map(row)));
  return;
 }
 const [prof,mine,codes,market]=await Promise.all([call('GET',C('/market/profile')),call('GET',C('/market/offers')),call('GET',C('/market/codes')),call('GET',C('/market'))]);
 if(!prof)return;
 // profile
 const pbox=msgBox(),part=h('input',{type:'checkbox',checked:prof.participate}),tag=inp({value:prof.tagline,maxlength:200,placeholder:'例：駅前のフィットネスジム'}),
  web=inp({value:prof.website||'',placeholder:'https://…'}),desc=h('textarea',{class:'cinput',rows:2,maxlength:1000},prof.description);
 const saveProf=async()=>{const r=await call('POST',C('/market/profile'),{participate:part.checked,tagline:tag.value,website:web.value,description:desc.value},pbox);if(r)say(pbox,true,'保存しました');};
 // offer form
 const fbox=h('div',{});
 const form=o=>{const b=msgBox(),t=inp({value:o?.title||'',maxlength:100}),d=h('textarea',{class:'cinput',rows:2,maxlength:1000},o?.description||''),
   cat=sel(CAT,o?.category||'fitness'),kd=sel(OKIND,o?.kind||'discount'),cost=inp({type:'number',min:1,value:o?.cost||100}),price=inp({type:'number',min:0,value:o?.regularPriceJpy??''}),
   url=inp({value:o?.url||'',placeholder:'https://…（自社の紹介・予約ページ）'}),how=inp({value:o?.howToUse||'',placeholder:'例：受付でコードを見せてください'}),
   stock=inp({type:'number',min:0,value:o?.stock??'',placeholder:'空欄=無制限'}),lim=inp({type:'number',min:1,value:o?.perUserLimit??1}),
   from=inp({type:'date',value:o?.startsOn||''}),to=inp({type:'date',value:o?.endsOn||''}),act=h('input',{type:'checkbox',checked:o?o.active:true});
  return h('div',{class:'card'},h('h3',{},o?'特典を編集':'特典を出品する'),
   h('div',{class:'form'},field('特典名',t,'wide'),field('内容',d,'wide'),field('カテゴリー',cat),field('種類',kd),field('必要ポイント',cost),field('通常価格（円・任意）',price),
    field('紹介・予約ページ',url,'wide'),field('使い方',how,'wide'),field('在庫',stock),field('1人あたり上限',lim),field('開始日',from),field('終了日',to),h('label',{class:'small'},act,' 公開する（オフで一時停止）')),
   h('div',{},h('button',{class:'btn small',onclick:async()=>{const r=await call('POST',C('/market/offers'),{id:o?.id,title:t.value,description:d.value,category:cat.value,kind:kd.value,cost:intOrNull(cost.value),
     regularPriceJpy:intOrNull(price.value),url:url.value,howToUse:how.value,stock:intOrNull(stock.value),perUserLimit:intOrNull(lim.value),startsOn:from.value||null,endsOn:to.value||null,active:act.checked},b);
     if(r){say(b,true,'保存しました。運営の審査後に掲載されます');setTimeout(render,900);}}},o?'更新して審査に出す':'出品して審査に出す'),o?h('button',{class:'btn small ghost',onclick:()=>fbox.replaceChildren(form(null))},'新規作成に戻る'):null),b,
   h('p',{class:'muted small'},'特典は提供企業の負担による割引・お試し・無料提供です（企業間でお金のやりとりは発生しません）。内容を変更すると再審査になります。'));};
 fbox.append(form(null));
 // code check
 const cbox=msgBox(),codeIn=inp({placeholder:'10桁の引換コード',maxlength:10,style:'text-transform:uppercase'});
 const useCode=async()=>{const r=await call('POST',C('/market/codes'),{code:codeIn.value.trim(),status:'used'},cbox);if(r){say(cbox,true,`コード ${r.code} を使用済にしました`);setTimeout(render,900);}};
 const others=(market?.offers||[]).filter(o=>!o.own);
 body.replaceChildren(
  h('div',{class:'kpis'},
   h('div',{class:'kpi'},h('div',{class:'v'},num((mine||[]).filter(o=>o.live).length)),h('div',{class:'l'},'掲載中の自社特典')),
   h('div',{class:'kpi'},h('div',{class:'v'},num((mine||[]).reduce((t,o)=>t+o.clicks,0))),h('div',{class:'l'},'クリック（紹介ページへ）')),
   h('div',{class:'kpi'},h('div',{class:'v'},num((mine||[]).reduce((t,o)=>t+o.codes,0))),h('div',{class:'l'},'引換コード発行')),
   h('div',{class:'kpi'},h('div',{class:'v'},num((mine||[]).reduce((t,o)=>t+o.companies,0))),h('div',{class:'l'},'利用した企業数（延べ）')),
   h('div',{class:'kpi'},h('div',{class:'v'},num(prof.usage.codes)),h('div',{class:'l'},`今月 自社の社員が使った他社特典（${num(prof.usage.points)}pt）`))),
  h('h2',{class:'section'},'引換コードの確認（来店・利用時）'),
  h('div',{class:'form'},field('お客様のコード',codeIn),h('div',{},h('button',{class:'btn small',onclick:useCode},'使用済にする'))),cbox,
  table(['発行日時','コード','特典','利用企業',{t:'pt',cls:'num'},'状態',''],(codes||[]).slice(0,50).map(x=>h('tr',{},td(new Date(x.at).toLocaleString('ja-JP')),td(h('code',{},x.code)),td(x.offer),td(x.buyer),td(x.cost,'num'),td(CST[x.status]||x.status),
   td(x.status==='issued'?h('button',{class:'btn small ghost',onclick:async()=>{if(confirmBox('取り消すとポイントは利用者に返還されます')&&await call('POST',C('/market/codes'),{id:x.id,status:'cancelled'}))render();}},'取消'):'')))),
  h('p',{class:'muted small'},'🔒 利用者の氏名・メールは表示されません（利用企業名とコードのみ）。'),
  h('h2',{class:'section'},'自社の特典（出品）'),
  table(['特典',{t:'必要pt',cls:'num'},'種類','審査','公開',{t:'クリック',cls:'num'},{t:'引換',cls:'num'},{t:'使用済',cls:'num'},''],(mine||[]).map(o=>h('tr',{},
   td(h('div',{},h('b',{},(o.featured?'⭐ ':'')+o.title),o.reviewNote?h('div',{class:'muted small'},'運営より：'+o.reviewNote):null)),td(o.cost,'num'),td(OKIND[o.kind]),td(OST[o.status]||o.status),td(o.live?'✓ 掲載中':o.active?'—':'停止中'),
   td(num(o.clicks),'num'),td(num(o.codes),'num'),td(num(o.used),'num'),td(h('button',{class:'btn small ghost',onclick:()=>{fbox.replaceChildren(form(o));fbox.scrollIntoView({behavior:'smooth'});}},'編集'))))),
  fbox,
  h('h2',{class:'section'},'自社の紹介（マーケットに表示）'),
  h('div',{class:'form'},h('label',{class:'small'},part,' 自社の従業員がマーケットの特典を使えるようにする'),field('ひとこと紹介',tag,'wide'),field('ウェブサイト',web,'wide'),field('会社紹介',desc,'wide'),
   h('div',{},h('button',{class:'btn small',onclick:saveProf},'保存'))),pbox,
  h('h2',{class:'section'},`他の参加企業の特典（従業員に表示中：${others.length}件）`),
  prof.participate?h('div',{class:'grid2',style:'display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px'},others.map(o=>offerCard(o))):h('p',{class:'muted'},'マーケットの利用をオフにしています。'));
};


function memberForm(m,done){
 const v=m||{};const box=msgBox();
 const f={employeeCode:inp({value:v.employeeCode||''}),displayName:inp({value:v.displayName||''}),email:inp({type:'email',value:v.email||''}),department:inp({value:v.department||''}),
  role:sel(ROLE,v.role||'member'),status:sel({invited:'招待中',active:'利用中',left:'退職'},v.status||'invited'),joinedOn:inp({type:'date',value:v.joinedOn||''}),leftOn:inp({type:'date',value:v.leftOn||''})};
 const save=async()=>{const b={};if(m)b.id=m.id;for(const [k,el] of Object.entries(f)){const x=el.value.trim();if(x)b[k]=x;else if(m&&['leftOn','department'].includes(k))b[k]=null;}
  if(!b.employeeCode&&!b.email)return say(box,false,'社員番号かメールアドレスのどちらかは必須です');
  const r=await call('POST',C('/members'),b,box);if(r){say(box,true,'保存しました');setTimeout(done,500);}};
 return h('div',{class:'card'},h('div',{class:'form'},field('社員番号',f.employeeCode),field('氏名',f.displayName),field('メールアドレス',f.email),field('部署',f.department),
  field('権限',f.role),field('状態',f.status),field('入社日',f.joinedOn),field('退職日',f.leftOn)),
  h('div',{class:'btn-row'},h('button',{class:'btn small',onclick:save},m?'更新する':'追加する'),m?h('button',{class:'btn small ghost',onclick:done},'キャンセル'):null),box);
}

const SAMPLE='社員番号,姓,名,メールアドレス,部署,入社年月日,退職年月日\nE2001,浜松,一郎,ichiro@example.jp,営業部,2024/4/1,\nE2002,遠州,さくら,sakura@example.jp,国際事業部,2023年10月1日,\nE1003,,,,製造部,2020-04-01,2026/11/30\n';
VIEWS.import=async body=>{
 const source=sel(Object.fromEntries(Object.entries(PRESETS).map(([k,p])=>[k,p.label])),'smarthr');
 const mode=sel({upsert:'追加・更新のみ（upsert）',sync:'完全同期（ファイルにいない人を退職扱い）'},'upsert');
 const file=inp({type:'file',accept:'.csv,text/csv'});const text=h('textarea',{class:'cinput',rows:6,placeholder:'CSVを貼り付けるか、ファイルを選択してください'});
 const preview=h('div',{}),box=msgBox(),hist=h('div',{});
 file.onchange=async()=>{const fl=file.files[0];if(!fl)return;const buf=await fl.arrayBuffer();
  let s=new TextDecoder('utf-8',{fatal:false}).decode(buf);
  if(s.includes('�')){try{s=new TextDecoder('shift_jis').decode(buf);}catch{}}
  text.value=s;show();};
 const show=()=>{const m=mapRows(source.value,text.value);
  if(m.error)return preview.replaceChildren(h('div',{class:'msg err'},errText(m.error)+(m.header?`（見つかった列: ${m.header.join(' / ')}）`:'')));
  preview.replaceChildren(...[h('p',{class:'small'},'列の対応: ',Object.entries(m.mapped).filter(([,v])=>v).map(([k,v])=>h('span',{class:'chip'},`${{code:'社員番号',last:'姓',first:'名',name:'氏名',email:'メール',dept:'部署',joined:'入社日',left:'退職日'}[k]} ← ${v}`))),
   m.errors.length?h('div',{class:'msg err'},`日付を読めない行: ${m.errors.map(e=>e.row).join(', ')}行目（スキップされます）`):null,
   table(['社員番号','氏名','メール','部署','入社日','退職日'],m.rows.slice(0,10).map(r=>h('tr',{},td(r.employeeCode||'—'),td(r.displayName||'—'),td(r.email||'—'),td(r.department||'—'),td(r.joinedOn||'—'),td(r.leftOn||'—')))),
   h('p',{class:'muted small'},`${m.rows.length}行を取り込みます${m.rows.length>10?'（先頭10行を表示）':''}`)].filter(Boolean));};
 text.oninput=show;source.onchange=show;
 const run=async()=>{if(!text.value.trim())return say(box,false,'CSVがありません');
  if(mode.value==='sync'&&!confirmSync.checked)return say(box,false,'完全同期は確認チェックを入れてください');
  const r=await call('POST',C('/imports'),{source:source.value,mode:mode.value,csv:text.value},box);if(!r)return;
  say(box,true,`取り込み完了：全${r.total}行／追加 ${r.created}・更新 ${r.updated}・退職扱い ${r.left}・スキップ ${r.skipped}`+(r.errors?.length?`（エラー行: ${r.errors.slice(0,10).map(e=>e.row).join(', ')}）`:''));loadHist();};
 const confirmSync=h('input',{type:'checkbox'});
 const loadHist=async()=>{const l=await call('GET',C('/imports'));if(!l)return;
  hist.replaceChildren(table(['日時','連携元',{t:'行数',cls:'num'},{t:'追加',cls:'num'},{t:'更新',cls:'num'},{t:'退職',cls:'num'},{t:'スキップ',cls:'num'}],
   l.map(j=>h('tr',{},td(new Date(j.createdAt).toLocaleString('ja-JP')),td(PRESETS[j.source]?.label||j.source),td(j.total,'num'),td(j.created,'num'),td(j.updated,'num'),td(j.left,'num'),td(j.skipped,'num')))));};
 body.replaceChildren(
  h('div',{class:'card'},h('p',{class:'small'},'SmartHR・freee人事労務・KING OF TIME・ジョブカンなどから書き出した従業員CSVをそのまま取り込めます。社員番号（なければメールアドレス）で照合し、名簿を追加・更新します。'),
   h('div',{class:'form'},field('連携元',source),field('取り込み方法',mode),field('CSVファイル（UTF-8 / Shift_JIS）',file),
    h('div',{class:'wide'},h('label',{},'またはCSVを貼り付け'),text)),
   h('div',{class:'btn-row'},h('button',{class:'btn small ghost',onclick:()=>{source.value='smarthr';text.value=SAMPLE;show();}},'サンプルCSVを入れてみる'),
    h('label',{class:'small',style:'display:flex;gap:6px;align-items:center;margin:0'},confirmSync,'完全同期を実行してよい'),h('button',{class:'btn small',onclick:run},'取り込む')),box),
  h('h2',{class:'section'},'プレビュー'),preview,h('h2',{class:'section'},'取り込み履歴'),hist);
 show();await loadHist();
};

VIEWS.settings=async body=>{
 const s=await call('GET',C('/settings'));if(!s)return;const box=msgBox();
 const f={billingName:inp({value:s.billingName||''}),billingEmail:inp({type:'email',value:s.billingEmail||''}),billingAddress:inp({value:s.billingAddress||''}),
  openJoin:sel({false:'名簿に登録済みのメールのみ参加できる',true:'参加コードを知っている人は誰でも参加できる'},String(s.openJoin)),minGroup:inp({type:'number',min:3,max:50,value:s.minGroup})};
 const save=async()=>{const r=await call('POST',C('/settings'),{billingName:f.billingName.value.trim()||null,billingEmail:f.billingEmail.value.trim()||null,billingAddress:f.billingAddress.value.trim()||null,
  openJoin:f.openJoin.value==='true',minGroup:Number(f.minGroup.value)},box);if(r)say(box,true,'保存しました');};
 const link=`${location.origin}${location.pathname.replace(/[^/]*$/,'')}#join=${s.joinCode}`;
 body.replaceChildren(
  h('div',{class:'card'},h('h2',{},'従業員の参加コード'),h('div',{class:'big',style:'font-size:2rem;letter-spacing:.15em;font-weight:800'},s.joinCode),
   h('p',{class:'small'},'従業員はアプリの「チーム」画面でこのコードを入力すると参加できます。'),h('p',{class:'small muted'},link),
   h('button',{class:'btn small ghost',onclick:()=>navigator.clipboard?.writeText(s.joinCode)},'コードをコピー')),
  h('div',{class:'card'},h('h2',{},'参加とプライバシー'),h('div',{class:'form'},field('参加ルール',f.openJoin,'wide'),field('集計の最小人数（これ未満は非表示）',f.minGroup))),
  h('div',{class:'card'},h('h2',{},'請求先'),h('div',{class:'form'},field('請求先名',f.billingName),field('請求書送付メール',f.billingEmail),field('住所',f.billingAddress,'wide'))),
  h('button',{class:'btn',onclick:save},'保存する'),box);
};

VIEWS.billing=async body=>{
 const b=await call('GET',C('/billing'));if(!b)return;const s=b.subscription;
 body.replaceChildren(
  h('div',{class:'card'},h('h2',{},'ご契約'),s?h('table',{class:'ctbl'},h('tbody',{},
   h('tr',{},td('プラン'),td(`${s.plan.name}（${PT[s.plan.pricingType]}）`)),
   h('tr',{},td('料金'),td(priceText(s.plan,s))),
   h('tr',{},td('契約期間'),td(`${s.startsOn} 〜 ${s.endsOn||''}`)),
   h('tr',{},td('支払期限'),td(`請求日から${s.paymentTermsDays??30}日`)))):h('p',{class:'muted'},'有効な契約がありません')),
  h('h2',{class:'section'},'請求書'),invoiceTable(b.invoices,{company:false}));
};
function priceText(p,s={}){
 const fixed=s.fixedFeeOverride??p.fixedFee,per=s.perSeatOverride??p.perSeat;
 const t={per_seat:`1人あたり ${yen(per)}／月${p.minSeats?`（最低${p.minSeats}人）`:''}`,fixed:`月額 ${yen(fixed)}`,
  hybrid:`月額 ${yen(fixed)}（${p.includedSeats}人まで）＋ 超過1人あたり ${yen(per)}`,
  tiered:(fixed?`基本 ${yen(fixed)} ＋ `:'')+p.tiers.map((x,i,a)=>`${i?(a[i-1].upTo+1):1}〜${x.upTo??''}人 ${yen(x.perSeat)}`).join('／')}[p.pricingType];
 return t+(s.discountPct?`、割引 ${s.discountPct}%`:'')+`（税${Math.round(p.taxRate*100)}%別）`+(p.seatBasis==='active'?'・アクティブ利用者で課金':'');
}
function invoiceTable(list,{company=true,actions=null}={}){
 const lines=i=>h('table',{class:'ctbl quote-lines'},h('tbody',{},(i.lines?.items||[]).map(l=>h('tr',{},td(LINE[l.kind]+(l.kind==='tier'?` ${l.from}〜${l.to}人`:'')),td(`${num(l.qty)} × ${yen(l.unit)}`,'num'),td(yen(l.amount),'num'))),
  i.discount?h('tr',{},td('割引'),td(''),td('−'+yen(i.discount),'num')):null,h('tr',{},td(`消費税（${Math.round((i.lines?.taxRate??0.1)*100)}%）`),td(''),td(yen(i.tax),'num'))));
 const sum=f=>list.filter(i=>i.status!=='void').reduce((t,i)=>t+f(i),0);
 return table(['請求番号',...(company?['企業']:[]),'対象月','状態',{t:'人数',cls:'num'},{t:'請求額',cls:'num'},{t:'入金済',cls:'num'},{t:'残高',cls:'num'},'発行日','支払期限',...(actions?['操作']:[])],
  list.map(i=>h('tr',{},td(h('details',{class:'inv'},h('summary',{},i.number),lines(i))),...(company?[td(i.company)]:[]),td(i.periodStart.slice(0,7)),td(badge(i.status,i.overdue)),
   td(i.seats,'num'),td(yen(i.total),'num'),td(yen(i.paid),'num'),td(yen(i.balance),'num'),td(i.issueDate||'—'),td(i.dueDate||'—'),...(actions?[td(actions(i))]:[]))),
  list.length?h('tr',{},td('合計'),...(company?[td('')]:[]),td(''),td(''),td(''),td(yen(sum(i=>i.total)),'num'),td(yen(sum(i=>i.paid)),'num'),td(yen(sum(i=>i.balance)),'num'),td(''),td(''),...(actions?[td('')]:[])):null);
}

// ---------------------------------------------------------------- platform admin views
VIEWS.companies=async body=>{
 const [list,plans]=await Promise.all([call('GET','/v1/admin/companies'),call('GET','/v1/admin/plans')]);if(!list||!plans)return;
 const box=msgBox(),edit=h('div',{});
 const planOpts=Object.fromEntries(plans.filter(p=>p.active).map(p=>[p.code,p.name]));
 const subForm=c=>{const bx=msgBox();
  const f={planCode:sel(planOpts,c.plan?.code||plans[0]?.code),startsOn:inp({type:'date',value:thisMonth()+'-01'}),endsOn:inp({type:'date'}),fixedFeeOverride:inp({type:'number',min:0,placeholder:'プランの値'}),
   perSeatOverride:inp({type:'number',min:0,placeholder:'プランの値'}),discountPct:inp({type:'number',min:0,max:100,step:'0.1',value:c.plan?.discountPct??0}),paymentTermsDays:inp({type:'number',min:0,max:120,value:30})};
  const save=async()=>{const b={planCode:f.planCode.value,startsOn:f.startsOn.value};if(f.endsOn.value)b.endsOn=f.endsOn.value;
   for(const k of ['fixedFeeOverride','perSeatOverride','paymentTermsDays']){const v=intOrNull(f[k].value);if(v!=null)b[k]=v;}b.discountPct=Number(f.discountPct.value||0);
   if(await call('POST',`/v1/admin/companies/${c.id}/subscription`,b,bx)){say(bx,true,'契約を設定しました');setTimeout(render,600);}};
  return h('div',{class:'card'},h('h2',{},`${c.name}：契約（料金プラン）を設定`),h('p',{class:'small muted'},'開始日以降の契約は置き換えられ、それ以前の契約は前日で終了します。個別の固定料金・1人単価・割引率で企業ごとの価格に調整できます。'),
   h('div',{class:'form'},field('プラン',f.planCode),field('開始日',f.startsOn),field('終了日（任意）',f.endsOn),field('固定料金の個別設定（円/月）',f.fixedFeeOverride),field('1人単価の個別設定（円）',f.perSeatOverride),
    field('割引率（%）',f.discountPct),field('支払期限（日）',f.paymentTermsDays)),h('button',{class:'btn small',onclick:save},'契約を保存'),bx);};
 const coForm=c=>{const v=c||{};const bx=msgBox();
  const f={name:inp({value:v.name||''}),status:sel({trial:'トライアル',active:'利用中',suspended:'停止',closed:'解約'},v.status||'trial'),billingEmail:inp({type:'email'}),adminEmail:inp({type:'email',placeholder:'企業管理者を招待'})};
  const save=async()=>{const b={name:f.name.value.trim(),status:f.status.value};if(c)b.id=c.id;if(f.billingEmail.value)b.billingEmail=f.billingEmail.value.trim();if(f.adminEmail.value)b.adminEmail=f.adminEmail.value.trim();
   if(!b.name)return say(bx,false,'企業名を入力してください');const r=await call('POST','/v1/admin/companies',b,bx);if(r){say(bx,true,`保存しました（参加コード ${r.joinCode||c?.joinCode||''}）`);setTimeout(render,800);}};
  return h('div',{class:'card'},h('h2',{},c?`${c.name}を編集`:'企業を追加'),h('div',{class:'form'},field('企業名',f.name),field('状態',f.status),field('請求書送付メール',f.billingEmail),field('企業管理者のメール',f.adminEmail)),
   h('button',{class:'btn small',onclick:save},c?'更新':'追加'),bx);};
 const tot=list.reduce((t,c)=>t+c.members,0);
 body.replaceChildren(
  h('div',{class:'kpis'},[['企業数',list.length],['契約中',list.filter(c=>c.plan).length],['登録従業員',num(tot)],['未回収残高',yen(list.reduce((t,c)=>t+Number(c.balance),0))]].map(([l,v])=>h('div',{class:'kpi'},h('div',{class:'v'},v),h('div',{class:'l'},l)))),
  table(['企業','状態',{t:'在籍',cls:'num'},{t:'連携',cls:'num'},'プラン','参加コード',{t:'未回収',cls:'num'},'操作'],list.map(c=>h('tr',{},td(c.name),td(badge(c.status)),td(c.members,'num'),td(c.activeUsers,'num'),
   td(c.plan?`${c.plan.name}${c.plan.discountPct?`（−${c.plan.discountPct}%）`:''}`:h('span',{class:'muted'},'未契約')),td(h('code',{},c.joinCode)),td(yen(c.balance),'num'),
   td(h('div',{class:'actions'},h('button',{class:'btn small',onclick:()=>edit.replaceChildren(subForm(c))},'契約'),h('button',{class:'btn small ghost',onclick:()=>edit.replaceChildren(coForm(c))},'編集')))))),
  box,edit,h('div',{style:'margin-top:12px'},h('button',{class:'btn small ghost',onclick:()=>edit.replaceChildren(coForm(null))},'＋ 企業を追加')));
};

VIEWS.plans=async body=>{
 const plans=await call('GET','/v1/admin/plans');if(!plans)return;
 const ed=h('div',{});
 body.replaceChildren(
  table(['コード','プラン名','種類','料金','課金人数',{t:'税率',cls:'num'},'状態',''],plans.map(p=>h('tr',{},td(h('code',{},p.code)),td(p.name),td(PT[p.pricingType]),td(priceText(p).replace(/（税.*$/,'')),
   td(p.seatBasis==='active'?'アクティブ利用者':'名簿の在籍者'),td(Math.round(p.taxRate*100)+'%','num'),td(p.active?'有効':'停止'),td(h('button',{class:'btn small ghost',onclick:()=>ed.replaceChildren(planEditor(p))},'編集'))))),
  h('div',{style:'margin:12px 0'},h('button',{class:'btn small ghost',onclick:()=>ed.replaceChildren(planEditor(null))},'＋ 料金プランを追加')),ed);
 ed.append(planEditor(plans[0]));
};
function planEditor(p){
 const v=p||{code:'',name:'',pricingType:'per_seat',fixedFee:0,perSeat:500,includedSeats:0,minSeats:0,seatBasis:'roster',taxRate:0.1,active:true,tiers:[{upTo:100,perSeat:600},{upTo:null,perSeat:400}]};
 const box=msgBox();
 const f={code:inp({value:v.code,placeholder:'例: standard'}),name:inp({value:v.name}),pricingType:sel(PT,v.pricingType),fixedFee:inp({type:'number',min:0,value:v.fixedFee}),perSeat:inp({type:'number',min:0,value:v.perSeat}),
  includedSeats:inp({type:'number',min:0,value:v.includedSeats}),minSeats:inp({type:'number',min:0,value:v.minSeats}),seatBasis:sel({roster:'名簿の在籍者数',active:'アクティブ利用者数'},v.seatBasis),
  taxRate:inp({type:'number',min:0,max:50,step:'0.1',value:+(v.taxRate*100).toFixed(2)}),active:sel({true:'有効',false:'停止'},String(v.active))};
 let tiers=(v.tiers?.length?v.tiers:[{upTo:100,perSeat:600},{upTo:null,perSeat:400}]).map(t=>({...t}));
 const tierBox=h('div',{});
 const drawTiers=()=>tierBox.replaceChildren(h('label',{},'段階料金（上限人数まで／1人単価）。最後の段は上限なし'),
  ...tiers.map((t,i)=>h('div',{class:'tier-row'},inp({type:'number',min:1,value:t.upTo??'',placeholder:i===tiers.length-1?'上限なし':'上限人数',disabled:i===tiers.length-1,oninput:e=>{t.upTo=intOrNull(e.target.value);quote();}}),
   inp({type:'number',min:0,value:t.perSeat,oninput:e=>{t.perSeat=intOrNull(e.target.value)||0;quote();}}),
   h('button',{class:'btn small ghost',onclick:()=>{if(tiers.length>1){tiers.splice(i,1);tiers.at(-1).upTo=null;drawTiers();quote();}}},'削除'))),
  h('button',{class:'btn small ghost',onclick:()=>{const last=tiers.at(-1);const prev=tiers.at(-2)?.upTo||0;last.upTo=prev+100;tiers.push({upTo:null,perSeat:last.perSeat});drawTiers();quote();}},'＋ 段を追加'));
 const seats=inp({type:'range',min:1,max:1000,value:120}),seatsN=inp({type:'number',min:0,value:120,style:'max-width:110px'}),disc=inp({type:'number',min:0,max:100,value:0,style:'max-width:90px'});
 const qOut=h('div',{});
 const cur=()=>({pricingType:f.pricingType.value,fixedFee:intOrNull(f.fixedFee.value)||0,perSeat:intOrNull(f.perSeat.value)||0,includedSeats:intOrNull(f.includedSeats.value)||0,minSeats:intOrNull(f.minSeats.value)||0,
  seatBasis:f.seatBasis.value,taxRate:Number(f.taxRate.value||0)/100,tiers:tiers.map(t=>({...t}))});
 const show=()=>{const t=f.pricingType.value;
  for(const [k,on] of Object.entries({fixedFee:t!=='per_seat',perSeat:t==='per_seat'||t==='hybrid',includedSeats:t==='hybrid',minSeats:t==='per_seat'||t==='tiered'}))f[k].closest('div').style.display=on?'':'none';
  tierBox.style.display=t==='tiered'?'':'none';};
 const quote=()=>{const n=Number(seatsN.value)||0;let c;try{c=calcPrice(cur(),n,{discountPct:Number(disc.value)||0,taxRate:cur().taxRate});}catch{return;}
  qOut.replaceChildren(h('table',{class:'ctbl quote-lines'},h('tbody',{},c.lines.map(l=>h('tr',{},td(LINE[l.kind]+(l.kind==='tier'?` ${l.from}〜${l.to}人`:'')+(l.includedSeats?`（${l.includedSeats}人まで込み）`:'')),td(`${num(l.qty)} × ${yen(l.unit)}`,'num'),td(yen(l.amount),'num'))),
   h('tr',{},td('小計'),td(''),td(yen(c.subtotal),'num')),c.discount?h('tr',{},td('割引'),td(''),td('−'+yen(c.discount),'num')):null,h('tr',{},td('消費税'),td(''),td(yen(c.tax),'num')),
   h('tr',{},td(h('b',{},'月額合計（税込）')),td(n?`1人あたり ${yen(c.total/n)}`:'','num'),td(h('b',{},yen(c.total)),'num')))));};
 seats.oninput=()=>{seatsN.value=seats.value;quote();};seatsN.oninput=()=>{seats.value=seatsN.value;quote();};disc.oninput=quote;
 Object.values(f).forEach(el=>{el.addEventListener('input',()=>{show();quote();});el.addEventListener('change',()=>{show();quote();});});
 const save=async()=>{const c=cur();const b={code:f.code.value.trim(),name:f.name.value.trim(),pricingType:c.pricingType,fixedFee:c.fixedFee,perSeat:c.perSeat,includedSeats:c.includedSeats,minSeats:c.minSeats,
  seatBasis:c.seatBasis,taxRate:c.taxRate,active:f.active.value==='true'};if(p)b.id=p.id;if(c.pricingType==='tiered')b.tiers=c.tiers;
  if(!/^[a-z0-9_-]{1,40}$/.test(b.code)||!b.name)return say(box,false,'コード（半角英小文字・数字）とプラン名を入力してください');
  if(await call('POST','/v1/admin/plans',b,box)){say(box,true,'保存しました');setTimeout(render,600);}};
 const el=h('div',{class:'card'},h('h2',{},p?`「${p.name}」を編集`:'新しい料金プラン'),
  h('div',{class:'form'},field('コード',f.code),field('プラン名',f.name),field('料金の種類',f.pricingType),field('固定料金（円/月）',f.fixedFee),field('1人あたり単価（円/月）',f.perSeat),
   field('固定料金に含む人数',f.includedSeats),field('最低課金人数',f.minSeats),field('課金人数の数え方',f.seatBasis),field('消費税率（%）',f.taxRate),field('状態',f.active)),
  tierBox,h('button',{class:'btn small',onclick:save},'プランを保存'),box,
  h('h3',{},'💡 見積もりシミュレーター'),h('div',{class:'form'},field('利用人数',h('div',{style:'display:flex;gap:8px;align-items:center'},seats,seatsN),'wide'),field('割引率（%）',disc)),qOut);
 drawTiers();show();quote();return el;
}

VIEWS.invoices=async body=>{
 const month=inp({type:'month',value:prevMonth()}),filterM=inp({type:'month'}),status=sel({'':'すべて',draft:'下書き',issued:'発行済',partially_paid:'一部入金',overdue:'期日超過',paid:'入金済',void:'無効'},'');
 const redo=h('input',{type:'checkbox'}),box=msgBox(),out=h('div',{});
 const load=async()=>{const qs=new URLSearchParams();if(filterM.value)qs.set('month',filterM.value);if(status.value)qs.set('status',status.value);
  const list=await call('GET','/v1/admin/invoices?'+qs);if(!list)return;
  const drafts=list.filter(i=>i.status==='draft');
  out.replaceChildren(...[drafts.length?h('div',{class:'btn-row'},h('button',{class:'btn small',onclick:async()=>{for(const i of drafts)await call('POST',`/v1/admin/invoices/${i.id}/issue`,{},box);say(box,true,`${drafts.length}件を発行しました`);load();}},`表示中の下書き${drafts.length}件をまとめて発行`)):null,
   invoiceTable(list,{actions:i=>h('div',{class:'actions'},
    i.status==='draft'?h('button',{class:'btn small',onclick:async()=>{if(await call('POST',`/v1/admin/invoices/${i.id}/issue`,{},box)){say(box,true,`${i.number} を発行しました`);load();}}},'発行'):null,
    ['draft','issued'].includes(i.status)&&!i.paid?h('button',{class:'btn small ghost',onclick:async()=>{if(await call('POST',`/v1/admin/invoices/${i.id}/void`,undefined,box)){say(box,true,`${i.number} を無効にしました`);load();}}},'無効化'):null,
    h('button',{class:'btn small ghost',onclick:()=>printInvoice(i)},'印刷'))})].filter(Boolean));};
 const gen=async()=>{const r=await call('POST','/v1/admin/invoices/generate',{month:month.value,redoDrafts:redo.checked},box);
  if(r){say(box,true,`${r.month}：${r.created}件の請求書（下書き）を作成、${r.skipped}件は作成済みのためスキップ`);filterM.value=month.value;load();}};
 filterM.onchange=load;status.onchange=load;
 body.replaceChildren(
  h('div',{class:'card'},h('h2',{},'月次請求の作成'),h('p',{class:'small muted'},'契約中の全企業について、料金プラン・個別単価・割引・人数から請求書を下書きで作成します。内容を確認してから「発行」すると請求番号の支払期限が確定します。'),
   h('div',{class:'form'},field('対象月',month),h('label',{class:'small',style:'display:flex;gap:6px;align-items:center'},redo,'下書きを作り直す'),h('div',{},h('button',{class:'btn small',onclick:gen},'請求書を作成')))),
  box,h('div',{class:'form'},field('対象月で絞り込み',filterM),field('状態',status)),out);
 await load();
};
function printInvoice(i){
 const w=window.open('','_blank');if(!w)return;
 const rows=(i.lines?.items||[]).map(l=>`<tr><td>${LINE[l.kind]}${l.kind==='tier'?` ${l.from}〜${l.to}人`:''}</td><td style="text-align:right">${num(l.qty)}</td><td style="text-align:right">${yen(l.unit)}</td><td style="text-align:right">${yen(l.amount)}</td></tr>`).join('');
 const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 w.document.write(`<!DOCTYPE html><meta charset="utf-8"><title>${esc(i.number)}</title><style>body{font-family:sans-serif;max-width:720px;margin:30px auto}table{width:100%;border-collapse:collapse}td,th{border-bottom:1px solid #ddd;padding:6px}</style>
 <h1>請求書</h1><p>${esc(i.company)} 御中</p><p>請求番号 ${esc(i.number)}<br>発行日 ${esc(i.issueDate||'（下書き）')}<br>お支払期限 ${esc(i.dueDate||'—')}<br>対象期間 ${esc(i.periodStart)} 〜 ${esc(i.periodEnd)}</p>
 <p>プラン：${esc(i.lines?.plan)}</p><table><tr><th>項目</th><th>数量</th><th>単価</th><th>金額</th></tr>${rows}
 <tr><td colspan=3>小計</td><td style="text-align:right">${yen(i.subtotal)}</td></tr>${i.discount?`<tr><td colspan=3>割引</td><td style="text-align:right">−${yen(i.discount)}</td></tr>`:''}
 <tr><td colspan=3>消費税</td><td style="text-align:right">${yen(i.tax)}</td></tr><tr><th colspan=3>ご請求金額</th><th style="text-align:right">${yen(i.total)}</th></tr></table>`);
 w.document.close();w.print();
}

VIEWS.payments=async body=>{
 const [companies,list]=await Promise.all([call('GET','/v1/admin/companies'),call('GET','/v1/admin/payments')]);if(!companies||!list)return;
 const box=msgBox();
 const co=sel(Object.fromEntries(companies.map(c=>[c.id,c.name])),companies[0]?.id);
 const inv=sel({'':'自動（期日の古い順に消込）'},'');
 const loadInv=async()=>{const all=await call('GET','/v1/admin/invoices');if(!all)return;
  inv.replaceChildren(h('option',{value:''},'自動（期日の古い順に消込）'),...all.filter(i=>i.companyId===co.value&&['issued','partially_paid'].includes(i.status)).map(i=>h('option',{value:i.id},`${i.number}（残 ${yen(i.balance)}）`)));};
 co.onchange=loadInv;
 const f={amount:inp({type:'number',min:1}),receivedOn:inp({type:'date',value:today()}),method:sel(METHOD,'bank_transfer'),reference:inp({placeholder:'振込名義・明細番号など'}),note:inp({})};
 const save=async()=>{const b={companyId:co.value,amount:intOrNull(f.amount.value),receivedOn:f.receivedOn.value,method:f.method.value};if(inv.value)b.invoiceId=inv.value;
  if(f.reference.value)b.reference=f.reference.value.trim();if(f.note.value)b.note=f.note.value.trim();if(!(b.amount>0))return say(box,false,'金額を入力してください');
  const r=await call('POST','/v1/admin/payments',b,box);if(!r)return;
  say(box,true,`入金 ${yen(r.amount)} を記録：`+(r.applied.length?r.applied.map(a=>`${a.number}に${yen(a.amount)}`).join('、'):'消込なし')+(r.unapplied?`／前受金（未消込）${yen(r.unapplied)}`:''));setTimeout(render,1500);};
 body.replaceChildren(
  h('div',{class:'card'},h('h2',{},'入金を記録して消込'),h('p',{class:'small muted'},'請求書を指定するとその請求書から、指定しないと支払期限の古い請求書から順に自動で消込します。余った金額は前受金として残り、次回の請求に充当できます。'),
   h('div',{class:'form'},field('企業',co),field('消込先',inv),field('入金額（円）',f.amount),field('入金日',f.receivedOn),field('入金方法',f.method),field('振込名義・参照',f.reference),field('メモ',f.note,'wide')),
   h('button',{class:'btn small',onclick:save},'入金を記録'),box),
  h('h2',{class:'section'},'入金履歴'),
  table(['入金日','企業',{t:'金額',cls:'num'},'方法','参照','消込先',{t:'未消込',cls:'num'},''],list.map(p=>h('tr',{},td(p.receivedOn),td(p.company),td(yen(p.amount),'num'),td(METHOD[p.method]||p.method),td(p.reference||'—'),
   td(p.allocations.map(a=>`${a.number}: ${yen(a.amount)}`).join(' / ')||'—'),td(p.unapplied?yen(p.unapplied):'—','num'),
   td(p.unapplied?h('button',{class:'btn small ghost',onclick:async()=>{const r=await call('POST',`/v1/admin/companies/${p.companyId}/apply-credit`,undefined,box);if(r){say(box,true,`前受金を${r.allocations}件の請求に充当しました`);setTimeout(render,1000);}}},'充当'):null)))));
 await loadInv();
};

VIEWS.receivables=async body=>{
 const asOf=inp({type:'date',value:today()}),out=h('div',{});
 const load=async()=>{const l=await call('GET','/v1/admin/receivables?asOf='+asOf.value);if(!l)return;
  const s=k=>l.reduce((t,r)=>t+Number(r[k]),0);
  out.replaceChildren(h('div',{class:'kpis'},[['未回収合計',s('total')],['期日前',s('notDue')],['期日超過',s('total')-s('notDue')],['前受金',s('credit')]].map(([t,v])=>h('div',{class:'kpi'},h('div',{class:'v'},yen(v)),h('div',{class:'l'},t)))),
   table(['企業',{t:'未回収',cls:'num'},{t:'期日前',cls:'num'},{t:'1〜30日',cls:'num'},{t:'31〜60日',cls:'num'},{t:'61〜90日',cls:'num'},{t:'90日超',cls:'num'},{t:'前受金',cls:'num'}],
    l.map(r=>h('tr',{},td(r.company),...['total','notDue','d1_30','d31_60','d61_90','d90plus','credit'].map(k=>td(Number(r[k])?yen(r[k]):'—','num')))),
    l.length?h('tr',{},td('合計'),...['total','notDue','d1_30','d31_60','d61_90','d90plus','credit'].map(k=>td(yen(s(k)),'num'))):null));};
 asOf.onchange=load;
 body.replaceChildren(h('div',{class:'form'},field('基準日',asOf)),h('p',{class:'small muted'},'発行済み・一部入金の請求書の残高を、支払期限からの経過日数で分類した売掛金年齢表です。'),out);
 await load();
};

boot();
