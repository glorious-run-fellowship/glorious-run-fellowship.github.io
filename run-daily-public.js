import {readDailyMessage} from './backend.js';
const locale=window.RunLocale, elem=id=>document.getElementById(id);
const day=elem('run-daily-date'),verse=elem('run-daily-verse'),ref=elem('run-daily-ref'),credit=elem('run-daily-credit'),label=elem('run-daily-kind'),empty=elem('run-daily-empty'),source=ref.parentElement,actions=elem('run-daily-actions'),likes=elem('run-daily-likes');
const words={
 en:['Published message','No message has been published yet.','The message could not be loaded.'],
 kn:['ಪ್ರಕಟಿಸಿದ ಸಂದೇಶ','ಇನ್ನೂ ಯಾವುದೇ ಸಂದೇಶ ಪ್ರಕಟವಾಗಿಲ್ಲ.','ಸಂದೇಶವನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.'],
 hi:['प्रकाशित संदेश','अभी तक कोई संदेश प्रकाशित नहीं हुआ है।','संदेश लोड नहीं हो सका।'],
 ml:['പ്രസിദ്ധീകരിച്ച സന്ദേശം','ഇതുവരെ സന്ദേശമൊന്നും പ്രസിദ്ധീകരിച്ചിട്ടില്ല.','സന്ദേശം ലോഡ് ചെയ്യാനായില്ല.'],
 ta:['வெளியிடப்பட்ட செய்தி','இதுவரை செய்தி எதுவும் வெளியிடப்படவில்லை.','செய்தியை ஏற்ற முடியவில்லை.'],
 te:['ప్రచురించిన సందేశం','ఇంకా ఏ సందేశమూ ప్రచురించబడలేదు.','సందేశాన్ని లోడ్ చేయలేకపోయాము.']
};
const normalize=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
const known=new Map([
 [normalize("I can do all things through Christ who strengthens me."),2],
 [normalize("For unto us a Child is born, Unto us a Son is given; And the government will be upon His shoulder. And His name will be called Wonderful, Counselor, Mighty God, Everlasting Father, Prince of Peace."),7],
]);
let running=false,manual=null,loaded=false,failed=false;
function paint(){
 const lang=locale?.current()||'en', w=words[lang]||words.en;
 [day,verse,source,actions,likes,label].forEach(node=>{node.hidden=!manual;});
 actions.style.display=manual?'':'none';
 empty.hidden=Boolean(manual)||!loaded;
 empty.textContent=failed?w[2]:w[1];
 if(!manual){day.removeAttribute('datetime');return;}
 const date=manual.message_date;
 day.textContent=new Intl.DateTimeFormat(lang+'-IN',{timeZone:'Asia/Kolkata',dateStyle:'long'}).format(new Date(date+'T00:00:00+05:30'));
 label.textContent=w[0];
 const text=manual.body,name=manual.reference?.trim()||'';
 const manualMatch=known.get(normalize(text));
 const translated=manualMatch===undefined?null:locale?.verses[lang]?.[manualMatch];
 const useTranslation=Boolean(translated&&normalize(name)===normalize(manualMatch===7?'Isaiah 9:6':'Philippians 4:13'));
 verse.textContent=useTranslation?translated[1]:text;
 if(useTranslation)verse.lang=lang;else verse.removeAttribute('lang');
 ref.hidden=!name;
 ref.textContent=useTranslation?translated[0]:name;
 ref.removeAttribute('href');
 credit.textContent=name?' · RUN Fellowship':'RUN Fellowship';
 if(day.dateTime!==date)day.dateTime=date;
}
async function render(){
 if(running||document.hidden)return;
 running=true;
 try{
  const v=await readDailyMessage();
  const next=/^\d{4}-\d{2}-\d{2}$/.test(v?.message_date||'')&&typeof v.body==='string'&&v.body.trim()?v:null;
  if(!loaded||failed||manual?.message_date!==next?.message_date||manual?.body!==next?.body||manual?.reference!==next?.reference){
   manual=next;loaded=true;failed=false;paint();
  }
 }catch{if(!manual){loaded=true;failed=true;paint();}}finally{running=false;}
}
document.getElementById('language').addEventListener('change',paint);
void render();setInterval(render,15000);document.addEventListener('visibilitychange',()=>void render());
