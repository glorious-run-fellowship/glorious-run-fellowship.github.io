import {applyTheme} from './theme.js';
import {readStage} from './backend.js';
import {mountChannel} from './channel-view.js';
import {allowedVideos,channelLogo} from './church-channel.js';
import {loadDoc,httpsUrl,youtubeID,color,contrasting,mapsLink} from './model.js';
let doc=loadDoc(null);
const q=x=>document.querySelector(x), language=q('#language');
const root=document.documentElement;
const channelHost=document.createElement('div');channelHost.className='channel-library';q('#videos').append(channelHost);const renderChannel=mountChannel(channelHost);
const nextMeetingLabels={en:'Upcoming Meeting',kn:'ಮುಂದಿನ ಕೂಟ',hi:'अगली सभा',ml:'അടുത്ത യോഗം',ta:'அடுத்த கூட்டம்',te:'తదుపరి కూడిక'};
const bengaluruOffset=330*60_000, dayMs=86_400_000;
const weekdays=['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
// One-off time from the published 27 December 2026 Sunday Service poster.
const dec27Evening={
 regular:Date.parse('2026-12-27T17:30:00+05:30'),
 starts:Date.parse('2026-12-27T17:00:00+05:30'),
 ends:Date.parse('2026-12-27T19:00:00+05:30')
};
const specialMeetingLabels={en:'Evening service time change',kn:'ಸಂಜೆಯ ಆರಾಧನೆಯ ಸಮಯ ಬದಲಾವಣೆ',hi:'शाम की आराधना के समय में बदलाव',ml:'സായാഹ്ന ആരാധനയുടെ സമയമാറ്റം',ta:'மாலை ஆராதனை நேர மாற்றம்',te:'సాయంత్ర ఆరాధన సమయ మార్పు'};
const ongoingMeetingLabels={en:'Ongoing Meeting',kn:'ನಡೆಯುತ್ತಿರುವ ಕೂಟ',hi:'चल रही सभा',ml:'നടന്നുകൊണ്ടിരിക്കുന്ന യോഗം',ta:'நடைபெறும் கூட்டம்',te:'కొనసాగుతున్న కూడిక'};
let nextMeetingRows=[], meetingTimer;
function findMeetingStatus(value, now=Date.now(), special=null){
 const local=new Date(now+bengaluruOffset);
 const midnight=Date.UTC(local.getUTCFullYear(),local.getUTCMonth(),local.getUTCDate())-bengaluruOffset;
 const lines=String(value||'').split(/[|\n]+/).map(s=>s.trim()).filter(Boolean);
 const minuteOfDay=(hour,minute,half)=>Number(hour)%12*60+Number(minute||0)+(half.toLowerCase()==='pm'?720:0);
 let ongoing=null,next=null;
 for(const [index,line] of lines.entries()){
  const match=line.match(/^(Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday)\b[^:]*:\s*(\d{1,2})(?::([0-5]\d))?\s*([ap]m)\b(?:\s*(?:[-–—]|\bto\b)\s*(\d{1,2})(?::([0-5]\d))?\s*([ap]m)\b)?/i);
  if(!match||+match[2]<1||+match[2]>12)continue;
  const day=weekdays.indexOf(match[1].toLowerCase());
  const first=minuteOfDay(match[2],match[3],match[4]);
  const last=match[5]&&+match[5]>=1&&+match[5]<=12?minuteOfDay(match[5],match[6],match[7]):null;
  const duration=last===null?0:((last-first+1440)%1440)*60_000;
  const days=(day-local.getUTCDay()+7)%7;
  for(const weekOffset of [-7,0,7]){
   const regular=midnight+(days+weekOffset)*dayMs+first*60_000;
   const changed=Boolean(special&&regular===special.regular&&/^Sunday +Evening +Service(?: |:|[(])/i.test(line));
   const starts=changed?special.starts:regular, ends=changed?special.ends:regular+duration;
   if(starts<=now&&now<ends){
    if(!ongoing||starts>ongoing.starts)ongoing={index,starts,ends,changed,ongoing:true};
   }else if(starts>now&&(!next||starts<next.starts)){
    next={index,starts,ends,changed,ongoing:false};
   }
  }
 }
 return {meeting:ongoing||next,refreshAt:Math.min(ongoing?.ends??Infinity,next?.starts??Infinity)};
}
function showNextMeeting(){
 clearTimeout(meetingTimer);
 const card=q('#run-next-meeting');
 if(!card)return;
 const now=Date.now(), lang=language.value;
 const special=doc.entries.some(e=>e.type==='post'&&e.visible&&/^sunday-service-2026-12-27-(en|kn|hi|ml|ta|te)$/.test(e.id))?dec27Evening:null;
 let notice=q('#run-meeting-exception');
 if(!notice){
  notice=document.createElement('p');
  notice.id='run-meeting-exception';
  notice.style.cssText='margin:.5rem 0 0;padding:.5rem 0 0;border-top:1px solid currentColor;font-weight:650';
  card.append(notice);
 }
 const dateFormat=new Intl.DateTimeFormat(lang+'-IN',{timeZone:'Asia/Kolkata',weekday:'long',month:'long',day:'numeric',year:'numeric'});
 const timeFormat=new Intl.DateTimeFormat(lang+'-IN',{timeZone:'Asia/Kolkata',hour:'numeric',minute:'2-digit',hour12:true});
 const specialTime=special?timeFormat.formatRange(special.starts,special.ends):'';
 notice.hidden=!special||now>=special.ends;
 notice.textContent=notice.hidden?'':(specialMeetingLabels[lang]||specialMeetingLabels.en)+': '+dateFormat.format(special.starts)+' · '+specialTime+' IST';
 const {meeting:next,refreshAt}=findMeetingStatus(doc.settings.hours,now,special);
 if(Number.isFinite(refreshAt))meetingTimer=setTimeout(showNextMeeting,Math.min(60_000,Math.max(1,refreshAt-now)));
 const row=next&&nextMeetingRows[next.index];
 card.hidden=!row;
 if(!row)return;
 const date=new Date(next.starts);
 const dateLabel=dateFormat.format(date);
 const labels=next.ongoing?ongoingMeetingLabels:nextMeetingLabels;
 q('#run-next-meeting-label').textContent=labels[lang]||labels.en;
 card.style.borderLeftColor=next.ongoing?'#38764d':'';
 q('#run-next-meeting-name').textContent=row.name;
 const time=q('#run-next-meeting-date');
 time.dateTime=date.toISOString();
 const when=next.changed?specialTime:row.when;
 time.textContent=dateLabel+(when?' · '+when:'');
}
function render(){
 const s=doc.settings;applyTheme(s);
 if(s.church){const name=window.RunLocale?.church(s.church,language.value)||s.church;document.title=name;q('h1').textContent=name;}
 const meetings=q('#weekly-meetings'),fallbackHours=q('[data-i=times]');
 const sessionHours=window.RunLocale?.meetingRows(s.hours,language.value)||[];
 nextMeetingRows=sessionHours;
 showNextMeeting();
 if(meetings){
  meetings.hidden=!sessionHours.length;fallbackHours.hidden=Boolean(sessionHours.length);
  q('#weekly-meetings-list').replaceChildren(...sessionHours.map(({name,when})=>{
   const li=document.createElement('li'),title=document.createElement('strong');title.textContent=name;li.append(title);
   if(when){const time=document.createElement('span');time.textContent=when;li.append(time);}
   return li;
  }));
 }else if(s.hours)fallbackHours.textContent=s.hours;
 const welcome=typeof s.welcome?.[language.value]==='string'?s.welcome[language.value]:'';
 const copy=q('.hero-copy')||q('.hero h1')?.parentElement;
 let welcomeText=q('[data-i=intro]')||q('.approved-welcome');
 if(!welcomeText&&copy&&welcome){
  welcomeText=document.createElement('p');welcomeText.className='approved-welcome';
  welcomeText.style.cssText='max-width:42ch;line-height:1.5;margin:1rem 0';
  copy.querySelector('h1')?.after(welcomeText);
 }
 if(welcomeText){welcomeText.textContent=welcome;welcomeText.hidden=!welcome;if(welcome)welcomeText.style.setProperty('display','block','important');else welcomeText.style.removeProperty('display');}
 const photo=s.publicHeroImage,hero=q('.hero');
 if(hero){
  const valid=typeof photo==='string'&&photo.length<=280000&&/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]*={0,2}$/.test(photo);
  hero.style.backgroundImage=valid?'linear-gradient(90deg,rgba(9,23,37,.94),rgba(9,23,37,.62)),url("'+photo+'")':'';
  hero.style.backgroundSize=valid?'cover':'';hero.style.backgroundPosition=valid?'center':'';
 }
 const replace=(selector,value)=>{const n=q(selector);if(n)n.textContent=value||'';};
 replace('.brand small',s.subtitle);
 const address=q('address');address.replaceChildren();
 if(s.venue){const name=document.createElement('strong');name.textContent=window.RunLocale?.sameDetail('venue',s.venue,language.value)||s.venue;address.append(name,document.createElement('br'));}
 address.append(document.createTextNode(window.RunLocale?.sameDetail('address',s.address,language.value)||s.address));
 const directions=q('#directions-link'),mapHref=mapsLink(s.mapUrl);if(directions){directions.hidden=!mapHref;if(mapHref)directions.href=mapHref;directions.textContent=({en:'Get directions on Google Maps',kn:'Google Maps ನಲ್ಲಿ ದಾರಿ ನೋಡಿ',ml:'Google Maps-ൽ വഴി കാണുക',ta:'Google Maps-ல் வழியைப் பாருங்கள்',te:'Google Mapsలో దారి చూడండి',hi:'Google Maps पर रास्ता देखें'})[language.value]||'Get directions on Google Maps';}
 const hex=color(s.primary,'#152438'),accent=color(s.accent,'#f0d1a0');
 root.style.setProperty('--site-primary',hex);root.style.setProperty('--site-primary-ink',contrasting(hex));
 root.style.setProperty('--accent',accent);root.style.setProperty('--accent-ink',contrasting(accent));
 const image=s.logoImage;
 const attached=typeof image==='string'&&image.length<=360000&&/^data:image\/png;base64,iVBORw0KGgo[A-Za-z0-9+/]+={0,2}$/.test(image)?image:'';
 const logo=q('.mark'),src=attached||httpsUrl(s.logo)||channelLogo;
 const heroLogo=q('.hero-logo');if(heroLogo){if(heroLogo.getAttribute('src')!==src)heroLogo.src=src;heroLogo.referrerPolicy='no-referrer';}
 if(src){const im=document.createElement('img');im.alt='';im.width=42;im.height=42;im.referrerPolicy='no-referrer';im.src=src;logo.replaceChildren(im);}else logo.textContent='R';
 for(const type of ['post']){
   const section=q(type==='video'?'#videos':'#posts');
   section.querySelectorAll('.dynamic-entry').forEach(n=>n.remove());
   const entries=doc.entries.filter(e=>e.type===type&&e.visible&&e.lang===language.value&&(type!=='video'||youtubeID(e.video)));
   section.querySelector('p').hidden=entries.length>0||(type==='video'&&allowedVideos(s).length>0);
   for(const e of entries){const card=document.createElement('article');card.className='dynamic-entry';const t=document.createElement('h3');t.textContent=e.title;card.append(t);
   if(e.body){const body=document.createElement('p');body.textContent=e.body;card.append(body);}
   const picture=e.image;
   if(typeof picture==='string'&&picture.length<=280000&&/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]*={0,2}$/.test(picture)){
     const im=document.createElement('img');im.alt=e.title;im.loading='lazy';im.decoding='async';im.style.cssText='display:block;max-width:100%;height:auto;border-radius:12px;margin-top:.65rem';im.src=picture;card.append(im);
   }
   section.append(card);}
 }
 const stored=v=>/^run-upload:[0-9a-f-]{36}\/[0-9a-f-]{36}\.(mp4|webm)$/.test(v||'');
 const curated=doc.entries.filter(v=>v.type==='video'&&v.visible&&v.lang===language.value&&(youtubeID(v.video)||stored(v.video))).map(v=>({id:youtubeID(v.video)||v.id,title:v.title,body:v.body,kind:stored(v.video)?'upload':'curated',file:stored(v.video)?v.video:'',category:v.category}));
 const videosPlaceholder=q('#videos > p');if(videosPlaceholder)videosPlaceholder.hidden=curated.length>0||s.hideChannel!==true;
 renderChannel(s,language.value,curated);
}
(function setup(){
 const tags=q('main').querySelectorAll('.tag');tags.forEach(t=>t.hidden=true);
 language.addEventListener('change',render);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)showNextMeeting();});
})();
render();
void readStage('published').then(data=>{if(data){doc=loadDoc(data);render();}}).catch(()=>{});
