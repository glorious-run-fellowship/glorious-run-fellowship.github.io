import {signedPublishedVideo} from './backend.js';
import {allowedVideos,channelURL,watchURL} from './church-channel.js';
const labels={
 en:['Church YouTube library','Search video titles','All videos','Uploads','Live replays','Watch here','Watch on YouTube','Show more','No matching videos','Visit church channel','YouTube live alerts'],
 kn:['ಚರ್ಚ್‌ನ YouTube ವಿಡಿಯೋಗಳು','ವಿಡಿಯೋ ಶೀರ್ಷಿಕೆ ಹುಡುಕಿ','ಎಲ್ಲ ವಿಡಿಯೋಗಳು','ಅಪ್‌ಲೋಡ್‌ಗಳು','ಲೈವ್ ಮರುಪ್ರಸಾರಗಳು','ಇಲ್ಲೇ ನೋಡಿ','YouTubeನಲ್ಲಿ ನೋಡಿ','ಇನ್ನಷ್ಟು ನೋಡಿ','ಹೊಂದುವ ವಿಡಿಯೋ ಸಿಗಲಿಲ್ಲ','ಚರ್ಚ್ ಚಾನೆಲ್ ನೋಡಿ','YouTube ಲೈವ್ ಸೂಚನೆಗಳು'],
 ml:['സഭയുടെ YouTube വീഡിയോകൾ','വീഡിയോ തലക്കെട്ട് തിരയുക','എല്ലാ വീഡിയോകളും','അപ്‌ലോഡുകൾ','തത്സമയ പുനഃപ്രക്ഷേപണങ്ങൾ','ഇവിടെ കാണുക','YouTube-ൽ കാണുക','കൂടുതൽ കാണുക','വീഡിയോകൾ കണ്ടെത്തിയില്ല','സഭയുടെ ചാനൽ കാണുക','YouTube തത്സമയ അറിയിപ്പുകൾ'],
 ta:['சபையின் YouTube காணொளிகள்','காணொளி தலைப்பைத் தேடுங்கள்','எல்லா காணொளிகளும்','பதிவேற்றங்கள்','நேரலை மறுபதிவுகள்','இங்கே பாருங்கள்','YouTube-ல் பாருங்கள்','மேலும் காண்க','பொருத்தமான காணொளிகள் இல்லை','சபை சேனலைப் பாருங்கள்','YouTube நேரலை அறிவிப்புகள்'],
 te:['చర్చి YouTube వీడియోలు','వీడియో శీర్షికలను వెతకండి','అన్ని వీడియోలు','అప్‌లోడ్‌లు','లైవ్ రీప్లేలు','ఇక్కడ చూడండి','YouTubeలో చూడండి','మరిన్ని చూడండి','సరిపోయే వీడియోలు లేవు','చర్చి ఛానల్ చూడండి','YouTube లైవ్ నోటిఫికేషన్లు'],
 hi:['चर्च की YouTube वीडियो लाइब्रेरी','वीडियो शीर्षक खोजें','सभी वीडियो','अपलोड','लाइव रीप्ले','यहाँ देखें','YouTube पर देखें','और देखें','कोई वीडियो नहीं मिला','चर्च का चैनल देखें','YouTube लाइव सूचनाएँ'],
};
const categories={
 en:['Regular Videos','Testimony Videos','No testimony videos yet.'],
 kn:['ಸಾಮಾನ್ಯ ವಿಡಿಯೋಗಳು','ಸಾಕ್ಷ್ಯದ ವಿಡಿಯೋಗಳು','ಇನ್ನೂ ಸಾಕ್ಷ್ಯದ ವಿಡಿಯೋಗಳಿಲ್ಲ.'],
 ml:['സാധാരണ വീഡിയോകൾ','സാക്ഷ്യ വീഡിയോകൾ','ഇതുവരെ സാക്ഷ്യ വീഡിയോകളില്ല.'],
 ta:['வழக்கமான காணொளிகள்','சாட்சி காணொளிகள்','சாட்சி காணொளிகள் இன்னும் இல்லை.'],
 te:['సాధారణ వీడియోలు','సాక్ష్య వీడియోలు','ఇంకా సాక్ష్య వీడియోలు లేవు.'],
 hi:['सामान्य वीडियो','गवाही के वीडियो','अभी गवाही के वीडियो नहीं हैं।'],
};
const notes={"en":"Phone notifications for website updates are not available yet.","kn":"ವೆಬ್‌ಸೈಟ್ ಬದಲಾವಣೆಗಳಿಗೆ ಫೋನ್ ಸೂಚನೆಗಳು ಇನ್ನೂ ಲಭ್ಯವಿಲ್ಲ.","ml":"വെബ്‌സൈറ്റ് അപ്‌ഡേറ്റുകൾക്കുള്ള ഫോൺ അറിയിപ്പുകൾ ഇതുവരെ ലഭ്യമല്ല.","ta":"இணையதளப் புதுப்பிப்புகளுக்கான தொலைபேசி அறிவிப்புகள் இப்போது கிடைக்கவில்லை.","te":"వెబ్‌సైట్ అప్‌డేట్లకు ఫోన్ నోటిఫికేషన్లు ఇంకా అందుబాటులో లేవు.","hi":"वेबसाइट अपडेट के फ़ोन नोटिफ़िकेशन अभी उपलब्ध नहीं हैं।"};
const alertNames={"en":"Website updates","kn":"ವೆಬ್‌ಸೈಟ್ ಸೂಚನೆಗಳು","ml":"വെബ്‌സൈറ്റ് അറിയിപ്പുകൾ","ta":"இணையதள அறிவிப்புகள்","te":"వెబ్‌సైట్ నోటిఫికేషన్లు","hi":"वेबसाइट सूचनाएँ"};
const el=(tag,text)=>{const a=document.createElement(tag);if(text)a.textContent=text;return a;};
const ytLink=(href,text)=>{const a=el('a',text);a.href=href;a.target='_blank';a.rel='noopener noreferrer';return a;};
const slideLabels={en:['Previous','Next'],kn:['ಹಿಂದಿನದು','ಮುಂದಿನದು'],hi:['पिछला','अगला'],ml:['മുമ്പത്തേത്','അടുത്തത്'],ta:['முந்தையது','அடுத்தது'],te:['మునుపటి','తదుపరి']};
function recordBellTap(){
 // Public insert only; the owner dashboard reads the total separately.
 void fetch('https://osxyhktgzwektwulnlip.supabase.co/rest/v1/run_bell_tap',{method:'POST',headers:{apikey:'sb_publishable_MDw9n4txLrVgLHHPgJqgaw_5PehJhcD','Content-Type':'application/json',Prefer:'return=minimal,missing=default'},body:'{}',credentials:'omit',keepalive:true}).catch(()=>{});
}
export function mountChannel(host){
 const style=el('style', [
  '.channel-library .channel-grid.video-slide-row{grid-template-columns:none;grid-template-rows:auto;grid-auto-flow:column;grid-auto-columns:minmax(0,31.5%);overflow-x:auto;padding:1px 1px 12px;scroll-snap-type:x mandatory;overscroll-behavior-inline:contain}',
  '.video-slide-row>article{scroll-snap-align:start;min-width:0}',
  '.channel-library .video-slide-controls{display:flex;gap:8px;justify-content:flex-end;margin:8px 0}',
  '.video-slide-controls>button:disabled{opacity:.5;cursor:default}',
  '@media(max-width:740px){.channel-library .channel-grid.video-slide-row{grid-auto-columns:minmax(0,47%)}}',
  '@media(max-width:540px){.channel-library .channel-grid.video-slide-row{grid-auto-columns:minmax(0,82%)}}'
 ].join('')); host.append(style);
 const title=el('h3'),bar=el('div'),form=el('div'),search=el('input'),filter=el('select'),note=el('p'),grid=el('div'),channel=ytLink(channelURL,''),alerts=el('button'),tip=el('p'),player=el('div');
 const tabs=el('div'),regular=el('button'),testimony=el('button');
 tabs.className='channel-bar video-categories';tabs.setAttribute('role','group');tabs.append(regular,testimony);
 regular.type=testimony.type='button';
 const status=el('span');status.setAttribute('role','status');
 bar.className='channel-bar';form.className='channel-bar';grid.className='channel-grid video-slide-row';tip.className='channel-note';player.className='church-player';
 tip.hidden=true;player.hidden=true;search.type='search';search.maxLength=100;alerts.type='button';alerts.setAttribute('aria-expanded','false');
 const controls=el('div'),back=el('button'),next=el('button');
 controls.className='channel-bar video-slide-controls';controls.hidden=true;back.type=next.type='button';controls.append(back,next);
 grid.id='church-video-row';grid.tabIndex=0;grid.setAttribute('role','region');
 back.setAttribute('aria-controls',grid.id);next.setAttribute('aria-controls',grid.id);
 const arrows=()=>{back.disabled=grid.scrollLeft<=2;next.disabled=grid.scrollLeft+grid.clientWidth>=grid.scrollWidth-2;};
 const slide=direction=>{
  const first=grid.firstElementChild,second=first?.nextElementSibling;
  if(second)grid.scrollBy({left:direction*(second.offsetLeft-first.offsetLeft),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
 };
 back.onclick=()=>slide(-1);next.onclick=()=>slide(1);
 grid.addEventListener('scroll',arrows,{passive:true});new ResizeObserver(arrows).observe(grid);
 const siteHeader=document.querySelector('header#home'),topNav=siteHeader?.querySelector('nav');
 alerts.textContent='🔔';alerts.setAttribute('aria-controls','website-update-notice');tip.id='website-update-notice';
 if(topNav){
  Object.assign(alerts.style,{display:'inline-grid',placeItems:'center',minWidth:'44px',minHeight:'44px',border:'0',borderRadius:'50%',background:'transparent',color:'inherit',cursor:'pointer',padding:'0',lineHeight:'1'});
  topNav.append(alerts);tip.classList.add('wrap');siteHeader.append(tip);
 }
 bar.append(channel);if(!topNav)bar.append(alerts);tip.append(note);form.append(search,filter,status);host.append(title,bar);if(!topNav)host.append(tip);host.append(tabs,form,player,controls,grid);
 let all=[],l=labels.en,language='en',category='regular';
 const titleFor=v=>window.RunLocale?.videoTitle(v.title,language)||v.title;
 const render=()=>{
  const q=search.value.trim().toLocaleLowerCase(),k=filter.value||'all';
  const group=all.filter(v=>(v.category==='testimony'?'testimony':'regular')===category);
  const matches=group.filter(v=>(k==='all'||k===v.kind)&&(!q||(titleFor(v).toLocaleLowerCase().includes(q)||v.title.toLocaleLowerCase().includes(q))));
  grid.replaceChildren();grid.scrollLeft=0;controls.hidden=matches.length<2;
  status.textContent=matches.length+' / '+group.length;
  if(!matches.length){grid.append(el('p',category==='testimony'&&!group.length?(categories[language]||categories.en)[2]:l[8]));return;}
  for(const v of matches){
   const tile=el('article'),h=el('h4',titleFor(v)),badge=el('small',v.kind==='upload'?l[3]:l[4]),actions=el('div'),play=el('button'),img=el('img'),marker=el('span','▶');play.type='button';actions.className='channel-bar';play.className='video-thumb';marker.className='video-play';marker.setAttribute('aria-hidden','true');
   if(!v.file){img.alt='';img.width=320;img.height=180;img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';
   const thumb='https://i.ytimg.com/vi/'+encodeURIComponent(v.id)+'/';
   img.addEventListener('error',()=>{if(img.src.endsWith('/mqdefault.jpg'))img.src=thumb+'hqdefault.jpg';else if(img.src.endsWith('/hqdefault.jpg'))img.hidden=true;});
   img.src=thumb+'mqdefault.jpg';play.append(img);}play.append(marker);
   play.setAttribute('aria-label',l[5]+': '+titleFor(v));
   play.onclick=async()=>{
    const heading=el('h4',titleFor(v)),tools=el('div');
    if(v.file){
     const load=el('p',window.RunLocale?.t('videoLoading',language)||'Loading video…');player.replaceChildren(heading,load);player.hidden=false;heading.tabIndex=-1;heading.focus();player.scrollIntoView({block:'nearest'});
     try{const src=await signedPublishedVideo(v.file);if(!load.isConnected)return;
      const filePlayer=el('video');filePlayer.controls=true;filePlayer.playsInline=true;filePlayer.preload='metadata';filePlayer.src=src;filePlayer.style.cssText='display:block;width:100%;max-height:70vh;background:#102330;border-radius:8px';
      filePlayer.addEventListener('error',()=>{if(filePlayer.isConnected)filePlayer.replaceWith(el('p',window.RunLocale?.t('videoError',language)||'This video could not be played.'));},{once:true});
      load.replaceWith(filePlayer);
     }catch{if(load.isConnected)load.textContent=window.RunLocale?.t('videoUnavailable',language)||'This video is unavailable. Try again later.';}
     return;
    }
    tools.className='player-actions';
    tools.append(ytLink(watchURL(v.id),l[6]));
     const frame=el('iframe');frame.title=titleFor(v);
     frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';frame.allowFullscreen=true;
     frame.referrerPolicy='strict-origin-when-cross-origin';
     const params=new URLSearchParams({autoplay:'1',playsinline:'1',controls:'1',origin:location.origin});
     frame.src='https://www.youtube.com/embed/'+encodeURIComponent(v.id)+'?'+params;
    player.replaceChildren(heading,frame,tools);
    player.hidden=false;heading.tabIndex=-1;heading.focus();player.scrollIntoView({block:'nearest'});
   };
   if(!v.file)actions.append(ytLink(watchURL(v.id),l[6]));tile.append(play);if(v.kind!=='curated')tile.append(badge);tile.append(h);if(v.body)tile.append(el('p',v.body));tile.append(actions);grid.append(tile);
  }
  arrows();
 };
 search.addEventListener('input',render);filter.addEventListener('change',render);
 alerts.onclick=event=>{tip.hidden=!tip.hidden;alerts.setAttribute('aria-expanded',String(!tip.hidden));if(!tip.hidden&&event.isTrusted)recordBellTap();};
 const press=()=>{regular.setAttribute('aria-pressed',String(category==='regular'));testimony.setAttribute('aria-pressed',String(category==='testimony'));};
 function changeCategory(value){if(category!==value){category=value;filter.value='all';player.replaceChildren();player.hidden=true;press();render();}}
 regular.onclick=()=>changeCategory('regular');testimony.onclick=()=>changeCategory('testimony');
 return(settings,lang,curated=[])=>{
  l=labels[lang]||labels.en;language=lang;
  const curatedIDs=new Set(curated.map(v=>v.id));
  const channelVideos=settings.hideChannel===true?[]:allowedVideos(settings).filter(v=>!curatedIDs.has(v.id));
  all=[...curated,...channelVideos];host.hidden=settings.hideChannel===true&&!curated.length;
  bar.hidden=settings.hideChannel===true;if(topNav)alerts.style.display=bar.hidden?'none':'inline-grid';if(bar.hidden){tip.hidden=true;alerts.setAttribute('aria-expanded','false');}
  const labelsForCategory=categories[language]||categories.en;
  regular.textContent=labelsForCategory[0];testimony.textContent=labelsForCategory[1];
  tabs.setAttribute('aria-label',l[0]);press();
  if(host.hidden){player.replaceChildren();player.hidden=true;return;}
  title.textContent=l[0];channel.textContent=l[9];alerts.title=alertNames[language]||alertNames.en;alerts.setAttribute('aria-label',alerts.title);note.textContent=notes[language]||notes.en;
  search.placeholder=l[1];search.setAttribute('aria-label',l[1]);filter.setAttribute('aria-label',l[2]);grid.setAttribute('aria-label',l[0]);
  const [backLabel,nextLabel]=slideLabels[language]||slideLabels.en;back.textContent='‹ '+backLabel;next.textContent=nextLabel+' ›';
  const previous=filter.value||'all';filter.replaceChildren(new Option(l[2],'all'),new Option(l[3],'upload'),new Option(l[4],'replay'));filter.value=previous;
  render();
 };
}
