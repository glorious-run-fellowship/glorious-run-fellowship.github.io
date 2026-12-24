const api='https://osxyhktgzwektwulnlip.supabase.co/functions/v1/run-notifications';
const activeKey='run-push-enabled-v1', tokenKey='run-push-install-v1';
const strings={
 en:['Get a phone notification when the church publishes a new post or video.','Enable notifications','Turn off notifications','Notifications are on for this browser.','Allow notifications in your browser settings, then reopen the bell.','On iPhone or iPad, add this website to your Home Screen and open it from there.','This browser does not support website notifications.','Unable to change notifications. Please try again.','Checking notification support…'],
 kn:['ಚರ್ಚ್ ಹೊಸ ಪೋಸ್ಟ್ ಅಥವಾ ವಿಡಿಯೋ ಪ್ರಕಟಿಸಿದಾಗ ಫೋನ್‌ನಲ್ಲಿ ಸೂಚನೆ ಪಡೆಯಿರಿ.','ಸೂಚನೆಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ','ಸೂಚನೆಗಳನ್ನು ಆಫ್ ಮಾಡಿ','ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸೂಚನೆಗಳು ಆನ್ ಆಗಿವೆ.','ಬ್ರೌಸರ್ ಸೆಟ್ಟಿಂಗ್ಸ್‌ನಲ್ಲಿ ಸೂಚನೆಗಳಿಗೆ ಅನುಮತಿ ನೀಡಿ, ನಂತರ ಬೆಲ್ ತೆರೆಯಿರಿ.','iPhone ಅಥವಾ iPadನಲ್ಲಿ ಈ ವೆಬ್‌ಸೈಟ್ ಅನ್ನು Home Screenಗೆ ಸೇರಿಸಿ, ಅಲ್ಲಿಂದ ತೆರೆಯಿರಿ.','ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ವೆಬ್‌ಸೈಟ್ ಸೂಚನೆಗಳಿಗೆ ಬೆಂಬಲವಿಲ್ಲ.','ಸೂಚನೆಗಳನ್ನು ಬದಲಾಯಿಸಲಾಗಲಿಲ್ಲ. ಮತ್ತೊಮ್ಮೆ ಪ್ರಯತ್ನಿಸಿ.','ಸೂಚನೆಗಳ ಬೆಂಬಲವನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ…'],
 hi:['चर्च की नई पोस्ट या वीडियो के लिए फ़ोन पर सूचना पाएं।','सूचनाएं चालू करें','सूचनाएं बंद करें','इस ब्राउज़र में सूचनाएं चालू हैं।','ब्राउज़र सेटिंग में अनुमति दें, फिर घंटी खोलें।','iPhone या iPad पर वेबसाइट को होम स्क्रीन पर जोड़कर वहां से खोलें।','यह ब्राउज़र वेबसाइट सूचनाओं का समर्थन नहीं करता।','सूचनाएं बदल नहीं सकीं। फिर कोशिश करें।','सूचनाओं की उपलब्धता जांच रहे हैं…'],
 ml:['സഭ പുതിയ പോസ്റ്റോ വീഡിയോയോ പ്രസിദ്ധീകരിക്കുമ്പോൾ ഫോണിൽ അറിയിപ്പ് നേടുക.','അറിയിപ്പുകൾ ഓൺ ചെയ്യുക','അറിയിപ്പുകൾ ഓഫ് ചെയ്യുക','ഈ ബ്രൗസറിൽ അറിയിപ്പുകൾ ഓണാണ്.','ബ്രൗസർ ക്രമീകരണങ്ങളിൽ അനുമതി നൽകി വീണ്ടും ബെൽ തുറക്കുക.','iPhone അല്ലെങ്കിൽ iPad-ൽ ഈ സൈറ്റ് Home Screen-ലേക്ക് ചേർത്ത് അവിടെനിന്ന് തുറക്കുക.','ഈ ബ്രൗസർ വെബ് അറിയിപ്പുകളെ പിന്തുണയ്‌ക്കുന്നില്ല.','അറിയിപ്പുകൾ മാറ്റാൻ കഴിഞ്ഞില്ല. വീണ്ടും ശ്രമിക്കുക.','അറിയിപ്പുകളുടെ ലഭ്യത പരിശോധിക്കുന്നു…'],
 ta:['சபை புதிய பதிவு அல்லது காணொளி வெளியிடும்போது மொபைலில் அறிவிப்பைப் பெறுங்கள்.','அறிவிப்புகளை இயக்கு','அறிவிப்புகளை நிறுத்து','இந்த உலாவியில் அறிவிப்புகள் இயக்கப்பட்டுள்ளன.','உலாவி அமைப்பில் அனுமதித்து மீண்டும் மணியைத் திறக்கவும்.','iPhone அல்லது iPad-ல் இந்தத் தளத்தை Home Screen-ல் சேர்த்து அங்கிருந்து திறக்கவும்.','இந்த உலாவி இணையதள அறிவிப்புகளை ஆதரிக்கவில்லை.','அறிவிப்புகளை மாற்ற முடியவில்லை. மீண்டும் முயற்சி செய்யவும்.','அறிவிப்பு ஆதரவு சரிபார்க்கப்படுகிறது…'],
 te:['చర్చి కొత్త పోస్ట్ లేదా వీడియోను ప్రచురించినప్పుడు ఫోన్‌లో నోటిఫికేషన్ పొందండి.','నోటిఫికేషన్లు ఆన్ చేయండి','నోటిఫికేషన్లు ఆఫ్ చేయండి','ఈ బ్రౌజర్‌లో నోటిఫికేషన్లు ఆన్‌లో ఉన్నాయి.','బ్రౌజర్ సెట్టింగ్‌లలో అనుమతించి బెల్‌ను మళ్లీ తెరవండి.','iPhone లేదా iPadలో ఈ వెబ్‌సైట్‌ను Home Screenకు జోడించి అక్కడి నుంచి తెరవండి.','ఈ బ్రౌజర్ వెబ్‌సైట్ నోటిఫికేషన్లకు మద్దతు ఇవ్వదు.','నోటిఫికేషన్లను మార్చలేకపోయాము. మళ్లీ ప్రయత్నించండి.','నోటిఫికేషన్ మద్దతును పరిశీలిస్తున్నాము…'],
};
const get=k=>localStorage.getItem(k);
const set=(k,v)=>{if(v)localStorage.setItem(k,v);else localStorage.removeItem(k);};
const token=()=>{let t=get(tokenKey);if(!t){t=crypto.randomUUID();set(tokenKey,t);}return t;};
const support=()=>window.isSecureContext&&'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const appleMobile=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function toKey(str){if(!/^[\w-]{87}$/.test(str))throw Error('Invalid configuration');return Uint8Array.from(atob(str.replace(/-/g,'+').replace(/_/g,'/')+'='),c=>c.charCodeAt(0));}
async function apiCall(payload){
 const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),9000);
 try {
  const result=await fetch(api,payload?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:controller.signal,credentials:'omit'}:{method:'GET',signal:controller.signal,credentials:'omit'});
  if(!result.ok){const error=Error('Notification service unavailable');error.status=result.status;throw error;}
  return await result.json();
 }finally{clearTimeout(timer);}
}
function addControls(){
 const tip=document.getElementById('website-update-notice'),bell=document.querySelector('[aria-controls="website-update-notice"]');
 if(!tip||!bell)return false;
 const original=tip.querySelector('p');
 if(original)original.hidden=true;
 const detail=document.createElement('p'), button=document.createElement('button');
 button.id='run-push-toggle';button.type='button';button.className='button';button.style.marginTop='9px';
 detail.setAttribute('role','status');tip.append(detail,button);
 let state='loading',busy=false,reg=null,key=null,sub=null,working=null,hadError=false;
 const render=()=>{
  const s=strings[document.documentElement.lang]||strings.en;
  detail.textContent=s[hadError?7:({loading:8,ready:0,on:3,denied:4,ios:5,unsupported:6,error:7})[state]];
  button.hidden=!['ready','on','error'].includes(state);
  button.textContent=s[state==='on'?2:1];
  button.disabled=busy;
 };
 async function prepare(){
  if(working)return working;
  if(!support()){state=appleMobile?'ios':'unsupported';render();return;}
  if(Notification.permission==='denied'){state='denied';render();return;}
  if(reg&&key){return;}
  state='loading';hadError=false;render();
  working=(async()=>{
   try{
    const [config]=await Promise.all([apiCall(),navigator.serviceWorker.register('/run-push-sw.js')]);
    key=toKey(config.publicKey);
    let timer;
    try{reg=await Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Service worker not ready')),9000);})]);}
    finally{clearTimeout(timer);}
    sub=await reg.pushManager.getSubscription();
    state=sub&&get(activeKey)==='true'?'on':'ready';
   }catch{reg=null;key=null;state='error';}
   finally{working=null;render();}
  })();
  return working;
 }
 button.addEventListener('click',async()=>{
  if(busy)return;
  if(!reg||!key){await prepare();return;}
  busy=true;hadError=false;render();
  try{
   if(state==='on'&&sub){
    await apiCall({action:'unsubscribe',installationToken:token(),endpoint:sub.endpoint});
    set(activeKey,null);
    state='ready';
    await sub.unsubscribe();sub=null;
   }else{
    const id=token();
    if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key});
    try{await apiCall({action:'subscribe',installationToken:id,subscription:sub.toJSON()});}
    catch(e){if(e.status===409){await sub.unsubscribe();sub=null;}throw e;}
    set(activeKey,'true');state='on';
   }
  }catch{
   if(Notification.permission==='denied')state='denied';
   else hadError=true;
  }finally{busy=false;render();}
 });
 const watcher=new MutationObserver(()=>{if(bell.getAttribute('aria-expanded')==='true'){hadError=false;void prepare();render();}});
 watcher.observe(bell,{attributes:true,attributeFilter:['aria-expanded']});
 document.getElementById('language')?.addEventListener('change',render);
 if(bell.getAttribute('aria-expanded')==='true')void prepare();
 render();return true;
}
if(!addControls()){const observer=new MutationObserver(()=>{if(addControls())observer.disconnect();});observer.observe(document.getElementById('home'),{childList:true,subtree:true});}
