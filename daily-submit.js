const db=globalThis.supabase?.createClient('https://osxyhktgzwektwulnlip.supabase.co','sb_publishable_MDw9n4txLrVgLHHPgJqgaw_5PehJhcD',{auth:{storageKey:'run-daily-submit-session-v1'}});
const q=id=>document.getElementById(id),access=q('access-status'),signin=q('signin-form'),msg=q('signin-status'),form=q('send-form'),status=q('send-status');
let approved=false,checking=false;
async function sync(){
 if(!db){access.textContent='Sign-in is currently unavailable.';return;}
 if(checking)return;checking=true;
 try{
  approved=false;q('pending-panel').hidden=true;q('send-panel').hidden=true;
  const {data}=await db.auth.getUser(),user=data?.user;
  if(!user){access.textContent='Sign in to request or use your writing access.';q('signin-panel').hidden=false;q('signout').hidden=true;return;}
  q('signin-panel').hidden=true;q('signout').hidden=false;
  if(!user.email_confirmed_at||!/@gmail\.com$/i.test(user.email||'')){access.textContent='A verified Gmail account is required.';return;}
  let lookup=await db.from('run_daily_access').select('approved').eq('user_id',user.id).maybeSingle();
  if(!lookup.error&&!lookup.data){
   const created=await db.from('run_daily_access').insert({user_id:user.id});
   if(created.error&&created.error.code!=='23505')lookup=created;else lookup=await db.from('run_daily_access').select('approved').eq('user_id',user.id).maybeSingle();
  }
  if(lookup.error||!lookup.data){access.textContent='Could not check approval. Refresh to try again.';q('pending-panel').hidden=false;return;}
  approved=lookup.data.approved===true;
  access.textContent=approved?'Approved · '+user.email:'Approval requested for '+user.email;
  q('send-panel').hidden=!approved;q('pending-panel').hidden=approved;
 }catch{access.textContent='Could not check access. Refresh to try again.';}
 finally{checking=false;}
}
async function authenticate(signup){
 if(!db||!signin.reportValidity())return;
 const f=signin.elements,email=f.email.value.trim().toLowerCase(),password=f.password.value;
 if(!/^[^@ ]+@gmail\.com$/.test(email)){msg.textContent='Enter your Gmail address.';return;}
 const buttons=[...signin.querySelectorAll('button')];buttons.forEach(b=>b.disabled=true);msg.textContent=signup?'Creating account…':'Signing in…';
 try{
  const result=signup?await db.auth.signUp({email,password,options:{emailRedirectTo:location.origin+'/daily-submit.html'}}):await db.auth.signInWithPassword({email,password});
  if(result.error){msg.textContent=signup?'Could not create the account. Try Sign in if you already have a RUN account, or try again later.':'Could not sign in. Check your RUN site password and verify your Gmail first.';return;}
  f.password.value='';
  if(signup&&!result.data.session){msg.textContent='Check your Gmail for the confirmation link. After verifying, reopen this page and sign in.';return;}
  msg.textContent='';await sync();
 }catch{msg.textContent='Sign-in is unavailable. Please try again.';}finally{buttons.forEach(b=>b.disabled=false);}
}
signin.onsubmit=e=>{e.preventDefault();void authenticate(false);};q('signup').onclick=()=>void authenticate(true);
q('check-access').onclick=()=>void sync();
q('signout').onclick=async()=>{await db.auth.signOut();form.reset();location.replace(location.pathname);};
form.onsubmit=async e=>{e.preventDefault();if(!approved)return;const b=form.querySelector('button'),body=form.elements.body.value.trim(),reference=form.elements.reference.value.trim();if(!body||b.disabled)return;b.disabled=true;status.textContent='Publishing…';try{const {error}=await db.rpc('run_send_daily_message',{p_reference:reference,p_body:body});if(error){status.textContent=error.code==='42501'?'Your access is not approved.':'Could not publish. Your text is still here.';if(error.code==='42501')void sync();return;}status.textContent='Published to the public RUN website.';form.reset();}catch{status.textContent='Could not confirm publication. Check the public website before sending again.';}finally{b.disabled=false;}};
void sync();
