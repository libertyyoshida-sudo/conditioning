// Thin wrapper over the vendored official Neon Auth SDK (@neon/neon-js 0.10.2, js/backend/neon-auth.mjs).
// Adapted from swfuji. Enabled only when the page is served by the conditioning Worker (same origin as the API
// and the /neondb/auth proxy: first-party cookies). On GitHub Pages the admin screens run in demo mode.
export const AUTH_ENABLED=false;
export const AUTH_URL=(globalThis.location?.origin||'')+'/neondb/auth';
const email=/^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
const jwt=/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/;
const loadSdk=async()=>(await import('./neon-auth.mjs')).createAuthClient(AUTH_URL);
const code=s=>s===401?'invalid_credentials':s===403?'unverified':s===429?'rate_limited':s===400||s===422?'invalid':'unavailable';
// Better Auth error codes, used when the SDK does not surface an HTTP status.
const byCode=e=>({INVALID_EMAIL_OR_PASSWORD:'invalid_credentials',EMAIL_NOT_VERIFIED:'unverified',INVALID_OTP:'invalid',OTP_EXPIRED:'invalid',TOO_MANY_ATTEMPTS:'rate_limited'})[e?.code]??(/invalid email or password/i.test(e?.message||'')?'invalid_credentials':/not verified/i.test(e?.message||'')?'unverified':undefined);
export function createAuthSession({enabled=AUTH_ENABLED,loadClient=loadSdk}={}){
 let client;
 const get=async()=>client??=await loadClient();
 const run=async fn=>{
  if(!enabled)return {ok:false,error:'disabled'};
  try{const r=await fn(await get());return r?.error?{ok:false,error:byCode(r.error)??code(r.error.status),status:r.error.status,detail:String(r.error.code||r.error.message||'').slice(0,80)}:{ok:true};}
  catch(e){return {ok:false,error:'unavailable',status:0,detail:String(e?.message||'').slice(0,80)};}
 };
 const norm=v=>String(v??'').trim().toLowerCase();
 const validPw=p=>typeof p==='string'&&p.length>=8&&p.length<=128;
 const invalid={ok:false,error:'invalid'};
 return {
  signUp:async(e,password,name)=>{
   const em=norm(e),n=String(name??'').trim();
   if(!email.test(em)||!validPw(password)||!n||n.length>80)return enabled?invalid:{ok:false,error:'disabled'};
   return run(c=>c.signUp.email({email:em,password,name:n}));
  },
  verifyEmail:async(e,otp)=>{
   const em=norm(e);
   if(!email.test(em)||!/^\d{6}$/.test(String(otp)))return enabled?invalid:{ok:false,error:'disabled'};
   return run(c=>c.emailOtp.verifyEmail({email:em,otp:String(otp)}));
  },
  resendVerification:async e=>{
   const em=norm(e);
   if(!enabled)return {ok:false,error:'disabled'};
   if(!email.test(em))return invalid;
   return run(c=>c.emailOtp.sendVerificationOtp({email:em,type:'email-verification'}));
  },
  requestPasswordReset:async e=>{
   const em=norm(e);
   if(!enabled)return {ok:false,error:'disabled'};
   if(!email.test(em))return invalid;
   const r=await run(c=>c.forgetPassword.emailOtp({email:em}));
   return r.ok||r.error==='invalid'?{ok:true}:r;
  },
  resetPassword:async(e,otp,password)=>{
   const em=norm(e);
   if(!enabled)return {ok:false,error:'disabled'};
   if(!email.test(em)||!/^\d{6}$/.test(String(otp))||!validPw(password))return invalid;
   return run(c=>c.emailOtp.resetPassword({email:em,otp:String(otp),password}));
  },
  signIn:async(e,password)=>{
   const em=norm(e);
   if(!enabled)return {ok:false,error:'disabled'};
   if(!email.test(em)||!validPw(password))return invalid;
   return run(c=>c.signIn.email({email:em,password}));
  },
  signOut:async()=>run(c=>c.signOut()),
  getToken:async()=>{
   if(!enabled)return null;
   try{const t=(await (await get()).getSession())?.data?.session?.token;return typeof t==='string'&&jwt.test(t)?t:null;}
   catch{return null;}
  }
 };
}
const messages={
 invalid:'入力内容を確認してください / Please check your input.',
 invalid_credentials:'メールまたはパスワードが違います / Wrong email or password.',
 unverified:'メール確認が必要です / Please verify your email first.',
 rate_limited:'しばらく待ってから再度お試しください / Too many attempts. Please wait.',
 unavailable:'現在利用できません / Currently unavailable.',
 disabled:'準備中です / Not available yet.',
 code_sent:'確認コードを送信しました（届くまで数分かかる場合があります） / Code sent (may take a few minutes).',
 verified:'メールを確認しました。ログインしてください / Email verified. Please sign in.',
 signed_out:'ログアウトしました / Signed out.',
 reset_sent:'登録済みのメールであれば確認コードを送信しました / If the email is registered, a code has been sent.',
 reset_done:'パスワードを再設定しました。ログインしてください / Password updated. Please sign in.'
};
export const authMessage=code=>Object.hasOwn(messages,code)?messages[code]:messages.unavailable;
