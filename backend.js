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
