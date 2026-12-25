import {readDailyMessage} from './backend.js';
const verses=[['John 3:16','JHN03','16','For God so loved the world, that he gave his only born Son, that whoever believes in him should not perish, but have eternal life.'],['Psalm 23:1','PSA023','1','The LORD is my shepherd; I shall lack nothing.'],['Philippians 4:13','PHP04','13','I can do all things through Christ who strengthens me.'],['Matthew 5:9','MAT05','9','Blessed are the peacemakers, for they shall be called children of God.'],['1 Thessalonians 5:17','1TH05','17','Pray without ceasing.'],['Psalm 46:1','PSA046','1','God is our refuge and strength, a very present help in trouble.'],['Hebrews 13:8','HEB13','8','Jesus Christ is the same yesterday, today, and forever.']];
const locale=window.RunLocale;
const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}),day=document.getElementById('run-daily-date'),verse=document.getElementById('run-daily-verse'),ref=document.getElementById('run-daily-ref'),credit=document.getElementById('run-daily-credit');
const normalize=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
const known=new Map([
 [normalize("I can do all things through Christ who strengthens me."),2],
 [normalize("For unto us a Child is born, Unto us a Son is given; And the government will be upon His shoulder. And His name will be called Wonderful, Counselor, Mighty God, Everlasting Father, Prince of Peace."),7],
]);
let running=false,today='',index=0,manual=null,now=new Date();
function paint(){
 if(!today)return;
 const lang=locale?.current()||'en';
 day.textContent=new Intl.DateTimeFormat(lang+'-IN',{timeZone:'Asia/Kolkata',dateStyle:'long'}).format(now);
 const text=manual?.body||verses[index][3];
 const name=manual?(manual.reference?.trim()||''):verses[index][0];
 const manualMatch=manual?known.get(normalize(text)):index;
 const translated=manualMatch===undefined?null:locale?.verses[lang]?.[manualMatch];
 const useTranslation=Boolean(translated&&(!manual||normalize(name)===normalize(manualMatch===7?'Isaiah 9:6':'Philippians 4:13')));
 verse.textContent=useTranslation?translated[1]:text;
 if(useTranslation||!manual)verse.lang=useTranslation?lang:'en';else verse.removeAttribute('lang');
 ref.hidden=!name;
 ref.textContent=useTranslation?translated[0]:name;
 if(manual)ref.removeAttribute('href');else ref.href='https://ebible.org/engwebu/'+verses[index][1]+'.htm#V'+verses[index][2];
 credit.textContent=manual?(name?' · RUN Fellowship':'RUN Fellowship'):' · World English Bible Updated';
}
async function render(){
 if(running||document.hidden)return;
 now=new Date();const p=Object.fromEntries(parts.formatToParts(now).map(x=>[x.type,x.value])),date=p.year+'-'+p.month+'-'+p.day;
 if(today!==date){today=date;day.dateTime=today;manual=null;const offset=(Date.UTC(+p.year,+p.month-1,+p.day)-Date.UTC(2026,11,24))/86400000;index=((offset%verses.length)+verses.length)%verses.length;paint();}
 running=true;
 try{const v=await readDailyMessage();if(v?.message_date===today&&day.dateTime===today&&typeof v.body==='string'&&v.body.trim()&&(manual?.body!==v.body||manual?.reference!==v.reference)){manual=v;paint();}}catch{}finally{running=false;}
}
document.getElementById('language').addEventListener('change',paint);
void render();setInterval(render,15000);document.addEventListener('visibilitychange',()=>void render());
