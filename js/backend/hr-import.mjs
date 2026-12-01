// Normalizes HR-system CSV exports into roster rows for api.import_members.
// Each preset lists header candidates per field, so minor column-name differences still map.
export const PRESETS={
 smarthr:{label:'SmartHR',code:['社員番号','従業員番号'],last:['姓','ビジネスネーム（姓）'],first:['名','ビジネスネーム（名）'],name:['氏名','ビジネスネーム'],
  email:['メールアドレス','ビジネス用メールアドレス','ログインメールアドレス'],dept:['部署','部署1','所属部署'],joined:['入社年月日','入社日'],left:['退職年月日','退職日']},
 freee:{label:'freee人事労務',code:['従業員番号','社員番号'],last:['姓'],first:['名'],name:['氏名','表示名'],email:['メールアドレス'],dept:['部門','部門名','所属部門'],joined:['入社日'],left:['退職日']},
 kingoftime:{label:'KING OF TIME',code:['従業員コード','従業員番号'],last:['姓'],first:['名'],name:['氏名'],email:['メールアドレス'],dept:['所属名','所属'],joined:['入社日','入社年月日'],left:['退職日','退職年月日']},
 jobcan:{label:'ジョブカン',code:['スタッフコード','社員番号'],last:['姓'],first:['名'],name:['氏名','スタッフ名'],email:['メールアドレス'],dept:['グループ','所属グループ','部署'],joined:['入社日','入社年月日'],left:['退職日','退職年月日']},
 csv:{label:'汎用CSV',code:['employee_code','employeeCode','社員番号','従業員番号','従業員コード'],last:['last_name','姓'],first:['first_name','名'],name:['name','氏名','display_name'],
  email:['email','メールアドレス','mail'],dept:['department','部署','所属'],joined:['joined_on','入社日','入社年月日','hire_date'],left:['left_on','退職日','退職年月日','termination_date']}
};

/** RFC 4180 CSV parser (quoted fields, escaped quotes, CRLF, BOM). */
export function parseCsv(text){
 const rows=[];let row=[],f='',q=false,i=0;
 if(text.charCodeAt(0)===0xfeff)i=1;
 for(;i<text.length;i++){
  const c=text[i];
  if(q){if(c==='"'){if(text[i+1]==='"'){f+='"';i++;}else q=false;}else f+=c;continue;}
  if(c==='"'&&f==='')q=true;
  else if(c===','){row.push(f);f='';}
  else if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;row.push(f);f='';if(row.some(x=>x!==''))rows.push(row);row=[];}
  else f+=c;
 }
 row.push(f);if(row.some(x=>x!==''))rows.push(row);
 return rows;
}

/** 2024/4/1, 2024-04-01, 2024年4月1日, 20240401 -> 2024-04-01 ; blank -> null ; invalid -> undefined */
export function normalizeDate(v){
 const s=String(v??'').trim();if(!s)return null;
 const m=/^(\d{4})[\/\-年.](\d{1,2})[\/\-月.](\d{1,2})日?$/.exec(s)||/^(\d{4})(\d{2})(\d{2})$/.exec(s);
 if(!m)return undefined;
 const iso=`${m[1]}-${m[2].padStart(2,'0')}-${m[3].padStart(2,'0')}`;
 const d=new Date(iso+'T00:00:00Z');
 return Number.isNaN(d.getTime())||d.toISOString().slice(0,10)!==iso?undefined:iso;
}

export function mapRows(source,text){
 const preset=PRESETS[source];if(!preset)return {error:'invalid_source'};
 const table=parseCsv(text);if(table.length<2)return {error:'empty'};
 const header=table[0].map(h=>h.trim());
 const col=keys=>{for(const k of keys){const i=header.indexOf(k);if(i>=0)return i;}return -1;};
 const idx={code:col(preset.code),last:col(preset.last),first:col(preset.first),name:col(preset.name),email:col(preset.email),dept:col(preset.dept),joined:col(preset.joined),left:col(preset.left)};
 if(idx.code<0&&idx.email<0)return {error:'missing_columns',header};
 const rows=[],errors=[];
 table.slice(1).forEach((r,n)=>{
  const get=i=>i>=0?String(r[i]??'').trim():'';
  const name=get(idx.name)||[get(idx.last),get(idx.first)].filter(Boolean).join(' ');
  const joinedOn=normalizeDate(get(idx.joined)),leftOn=normalizeDate(get(idx.left));
  if(joinedOn===undefined||leftOn===undefined){errors.push({row:n+2,error:'bad_date'});return;}
  rows.push({employeeCode:get(idx.code)||null,email:get(idx.email)||null,displayName:name.slice(0,100),department:get(idx.dept).slice(0,100),joinedOn,leftOn});
 });
 return {rows,errors,mapped:Object.fromEntries(Object.entries(idx).map(([k,i])=>[k,i>=0?header[i]:null]))};
}
