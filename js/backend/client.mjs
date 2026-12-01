// API client for the admin screens.
// Live: the page is served by the conditioning Worker (same origin as /v1 and /neondb/auth) -> real API with the Neon Auth JWT.
// Demo: anywhere else (GitHub Pages, localhost) or with ?demo=1 -> in-browser demo backend with the same routes.
import {createAuthSession} from './auth-session.mjs';
import {createDemoBackend} from './demo.mjs';

const params=new URLSearchParams(globalThis.location?.search||'');
const host=globalThis.location?.hostname||'';
export const LIVE=params.get('demo')!=='1'&&(params.get('live')==='1'||host.endsWith('.workers.dev')||document.querySelector('meta[name="cond-api"]')?.content==='live');

export const auth=createAuthSession({enabled:LIVE});
const demo=LIVE?null:createDemoBackend();

export async function api(method,path,body){
 if(!LIVE)return demo.request(method,path,body);
 const token=await auth.getToken();
 if(!token)return {ok:false,status:401,error:'authentication_required'};
 const init={method,headers:{Authorization:'Bearer '+token}};
 if(body!==undefined){init.headers['Content-Type']='application/json';init.body=JSON.stringify(body);}
 try{
  const res=await fetch(path,init);const data=await res.json().catch(()=>null);
  return res.ok?{ok:true,status:res.status,data}:{ok:false,status:res.status,error:data?.error||'error'};
 }catch{return {ok:false,status:0,error:'network'};}
}
export const resetDemo=()=>demo?.reset();

export const ERRORS={invalid:'入力内容を確認してください',forbidden:'この操作の権限がありません',not_found:'対象が見つかりません',conflict:'状態が変わっています（発行済み・入金済みなど）',
 authentication_required:'ログインしてください',api_unavailable:'サーバーに接続できません',network:'通信エラー',invalid_body:'入力内容を確認してください',
 missing_columns:'CSVに社員番号またはメールアドレスの列がありません',empty:'CSVにデータ行がありません',too_many_rows:'5,000行を超えています'};
export const errText=e=>ERRORS[e]||('エラー: '+e);
