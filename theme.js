const hex=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v);
export const defaults={header:'#152438',background:'#f6f3ed',surface:'#fffdf9',text:'#172b3b',button:'#f0d1a0',visit:'#e8f0ed',footer:'#0d2438'};
const keys=Object.keys(defaults);
export function palette(value,legacy={}){
 const result={...defaults};
 for(const [key,old] of [['header','primary'],['button','accent']])if(hex(legacy[old]))result[key]=legacy[old];
 for(const key of keys)if(value&&hex(value[key]))result[key]=value[key].toLowerCase();
 return result;
}
const lum=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);
export function readable(bg,desired){
 const b=lum(bg),d=lum(desired);
 if((Math.max(b,d)+.05)/(Math.min(b,d)+.05)>=4.5)return desired;
 return (b+.05)/.05>=1.05/(b+.05)?'#000000':'#ffffff';
}
export function applyTheme(settings,root=document.documentElement){
 if(!settings?.theme){delete root.dataset.customTheme;return;}
 const p=palette(settings.theme,settings);root.dataset.customTheme='true';
 for(const [k,v] of Object.entries(p)){
  root.style.setProperty('--theme-'+k,v);
  if(k!=='text')root.style.setProperty('--theme-'+k+'-ink',readable(v,p.text));
 }
}
