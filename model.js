export const langs={en:'English',kn:'ಕನ್ನಡ',hi:'हिन्दी',ml:'മലയാളം',ta:'தமிழ்',te:'తెలుగు'};
export const blank=()=>({settings:{church:'Glorious RUN Fellowship Church',subtitle:'Revival Unto Nation',venue:'Glorious Revival Center',address:'1st Cross Rd, Indraprastha Layout, Madanayakahalli, Madanayakanahalli, Karnataka 562162, India',hours:'',mapUrl:'https://maps.app.goo.gl/NMbTM8tBLpGJKJ1v6',logo:'',primary:'#152438',accent:'#f0d1a0',welcome:{}},entries:[]});
export function httpsUrl(value){try {const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password?u.href:'';} catch{return '';}}
export function youtubeID(value){
 try {const u=new URL(httpsUrl(value));const h=u.hostname.toLowerCase();let id='';
 if(h==='youtu.be') id=u.pathname.split('/')[1];
 else if(['youtube.com','www.youtube.com','m.youtube.com'].includes(h)){if(u.pathname==='/watch')id=u.searchParams.get('v');else{const p=u.pathname.split('/');if(['embed','shorts','live'].includes(p[1]))id=p[2];}}
 return /^[A-Za-z0-9_-]{11}$/.test(id||'')?id:'';
 }catch{return '';}
}
export const color=(s,f)=>/^#[0-9a-f]{6}$/i.test(s||'')?s:f;
export function contrasting(hex){
 const channels=hex.slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);
 return .2126*channels[0]+.7152*channels[1]+.0722*channels[2]>.179?'#000000':'#ffffff';
}
export function loadDoc(data){const b=blank();if(data?.settings&&typeof data.settings==='object')Object.assign(b.settings,data.settings);b.settings.welcome={...b.settings.welcome};if(Array.isArray(data?.entries))b.entries=data.entries;return b;}


export function mapsLink(value){try{const u=new URL(httpsUrl(value));const host=u.hostname;if(host==='maps.app.goo.gl')return u.pathname.length>1?u.href:'';if(host==='www.google.com'||host==='google.com')return /^\/maps(?:\/|$)/.test(u.pathname)?u.href:'';if(host==='maps.google.com')return u.href;return '';}catch{return '';}}
