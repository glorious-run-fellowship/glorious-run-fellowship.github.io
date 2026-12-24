// Public read only. No account session, drafts, or administrative methods.
const endpoint='https://osxyhktgzwektwulnlip.supabase.co/rest/v1/run_site?select=document&stage=eq.published&limit=1';
const publicKey="sb_publishable_MDw9n4txLrVgLHHPgJqgaw_5PehJhcD";
export const db=true;
export async function readStage(stage){
 if(stage!=='published')return null;
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),3500);
 try{
  const result=await fetch(endpoint,{headers:{apikey:publicKey},credentials:'omit',cache:'no-store',signal:controller.signal});
  if(!result.ok)throw Error('Public updates are unavailable.');
  return (await result.json())[0]?.document??null;
 }finally{clearTimeout(timer);}
}

export async function signedPublishedVideo(source){
 const match=/^run-upload:([0-9a-f-]{36})\/([0-9a-f-]{36}\.(?:mp4|webm))$/.exec(source||'');
 if(!match)throw Error('Invalid video reference');
 const origin=new URL(endpoint).origin,path=match.slice(1).map(encodeURIComponent).join('/');
 const r=await fetch(origin+'/storage/v1/object/sign/run-videos/'+path,{method:'POST',headers:{apikey:publicKey,'Content-Type':'application/json'},body:JSON.stringify({expiresIn:3600}),credentials:'omit',cache:'no-store'});
 if(!r.ok)throw Error('Video not available');
 const {signedURL}=await r.json();
 if(typeof signedURL!=='string'||!signedURL.startsWith('/object/sign/run-videos/'))throw Error('Video not available');
 return origin+'/storage/v1'+signedURL;
}
export async function readDailyMessage(){
 const u=new URL('/rest/v1/run_daily_message',endpoint);u.searchParams.set('select','message_date,reference,body');u.searchParams.set('limit','1');
 const r=await fetch(u,{headers:{apikey:publicKey},credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(4000)});if(!r.ok)throw Error('Daily message unavailable');return (await r.json())[0]||null;
}
