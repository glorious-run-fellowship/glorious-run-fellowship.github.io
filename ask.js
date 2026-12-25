import {allowedVideos} from './church-channel.js';
import {db,readStage} from './backend.js';
import {loadDoc} from './model.js';
import {copy,locale,topics,detect,reply} from './guide-data.js';
const $=id=>document.getElementById(id);
const byId={heading:'heading',intro:'intro',prompt:'prompt',ask:'send',mic:'mic',speak:'speak',home:'home'};
const defaultLanguage=window.RunLocale?.initial()||new URLSearchParams(location.search).get('lang');
let language=Object.hasOwn(copy,defaultLanguage)?defaultLanguage:'en',doc=loadDoc(null),current=null,recognition=null;
const recognitionClass=globalThis.SpeechRecognition||globalThis.webkitSpeechRecognition;
const canSpeak=!!(globalThis.speechSynthesis&&globalThis.SpeechSynthesisUtterance);
function render(){
 const t=copy[language];
 document.documentElement.lang=language;
 window.RunLocale?.apply(language);
 document.title=t.heading;
 $('language').value=language;
 for(const [name,id] of Object.entries(byId))$(id).textContent=(name==='home'?'← ':'')+t[name];
 $('language').setAttribute('aria-label',window.RunLocale?.t('language',language)||'Website language');
 $('home').href='./?lang='+language;
 $('voice-note').textContent=recognitionClass?t.privacy:t.unavailable;
 $('mic').disabled=!recognitionClass;
 $('speak').hidden=!canSpeak;
 $('topics').replaceChildren(...topics.map(topic=>{
   const b=document.createElement('button');b.type='button';b.textContent=t[topic];b.onclick=()=>show(topic);return b;
 }));
 if(current)show(current.topic);
}
function show(topic){
 const t=copy[language],r=reply(topic,language,doc);if(topic==='address'&&window.RunLocale){r.text=['venue','address'].map(k=>window.RunLocale.sameDetail(k,doc.settings[k],language)).filter(Boolean).join(', ');}if(topic==='hours'&&doc.settings.hours&&window.RunLocale?.meetingRows){r.text=[window.RunLocale.t('meetingTimezone',language),...window.RunLocale.meetingRows(doc.settings.hours,language).map(({name,when})=>when?name+': '+when:name)].join('\n');}if(topic==='videos'&&r.text===t.noVideos){const picks=allowedVideos(doc.settings).slice(0,3);if(picks.length)r.text=picks.map(v=>window.RunLocale?.videoTitle(v.title,language)||v.title).join(' · ');}current={topic,...r};
 $('result').hidden=false;$('answer').textContent=r.text;
 $('section').hidden=!r.section;
 if(r.section){$('section').href='./?lang='+language+'#'+r.section;$('section').textContent=t[topic];}
}
$('language').onchange=(event)=>{
 recognition?.abort();
 globalThis.speechSynthesis?.cancel();current=null;$('result').hidden=true;$('question').value='';$('voice-status').textContent='';
 language=event.target.value;window.RunLocale?.save(language);render();
};
$('ask').onsubmit=(e)=>{e.preventDefault();show(detect($('question').value));};
$('mic').onclick=()=>{
 if(!recognitionClass||recognition)return;
 const lang=language,t=copy[lang],r=new recognitionClass();
 r.lang=locale[lang];r.continuous=false;r.interimResults=false;r.maxAlternatives=1;
 r.onstart=()=>{if(lang===language)$('voice-status').textContent=t.listening;};
 r.onresult=(event)=>{
  if(lang!==language)return;
  const words=event.results?.[0]?.[0]?.transcript;if(!words)return;
  $('question').value=words.slice(0,240);$('voice-status').textContent=t.review;
 };
 r.onerror=()=>{if(lang===language)$('voice-status').textContent=t.failure;};
 r.onend=()=>{if(recognition===r)recognition=null;$('mic').disabled=false;};
 recognition=r;$('mic').disabled=true;globalThis.speechSynthesis?.cancel();
 try{r.start();}catch{recognition=null;$('mic').disabled=false;$('voice-status').textContent=t.failure;}
};
$('speak').onclick=()=>{
 if(!canSpeak||!current?.text)return;
 const t=copy[language],s=globalThis.speechSynthesis;
 const voice=s.getVoices().find(x=>x.lang.toLowerCase()===locale[language].toLowerCase())||s.getVoices().find(x=>x.lang.toLowerCase().split('-')[0]===language);
 if(!voice&&s.getVoices().length){$('voice-status').textContent=t.noVoice;return;}
 $('voice-status').textContent='';const u=new SpeechSynthesisUtterance(current.text);
 u.lang=locale[language];if(voice)u.voice=voice;
 u.onerror=(e)=>{if(!['interrupted','canceled'].includes(e.error))$('voice-status').textContent=t.noVoice;};
 s.cancel();s.speak(u);
};
render();
if(db)try{doc=loadDoc(await readStage('published'));if(current)show(current.topic);}catch{/* published defaults remain available */}
