(() => {
  const get = id => document.getElementById(id);
  const bible = get('bible-search');
  if (!bible) return;
  const [words, passage, q, book, chapter, verse, reader, state, language] =
    ['run-bible-words','run-bible-passage','run-bible-q','run-bible-book','run-bible-chapter','run-bible-verse','run-bible-reader','run-bible-state','language'].map(get);
  const bookIds = [...book.options].map(o => o.value);
  const bookName = Object.fromEntries([...book.options].map(o => [o.value,o.text]));
  const loc = {
   en:['World English Bible Updated · read here','Loading Bible…','Could not load the Bible. Please try again.','No verses found. Try another word or name.','Search results','Show more','Previous chapter','Next chapter','Back to results','That verse is not in this chapter.','Results for'],
   kn:['ವರ್ಲ್ಡ್ ಇಂಗ್ಲಿಷ್ ಬೈಬಲ್ · ಇಲ್ಲಿಯೇ ಓದಿ','ಬೈಬಲ್ ಲೋಡ್ ಆಗುತ್ತಿದೆ…','ಬೈಬಲ್ ಲೋಡ್ ಆಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.','ವಚನಗಳು ಸಿಗಲಿಲ್ಲ. ಬೇರೆ ಪದ ಅಥವಾ ಹೆಸರು ಹುಡುಕಿ.','ಹುಡುಕಾಟದ ಫಲಿತಾಂಶಗಳು','ಇನ್ನಷ್ಟು ತೋರಿಸಿ','ಹಿಂದಿನ ಅಧ್ಯಾಯ','ಮುಂದಿನ ಅಧ್ಯಾಯ','ಫಲಿತಾಂಶಗಳಿಗೆ ಹಿಂತಿರುಗಿ','ಈ ಅಧ್ಯಾಯದಲ್ಲಿ ಆ ವಚನ ಇಲ್ಲ.','ಇದರ ಫಲಿತಾಂಶಗಳು'],
   hi:['वर्ल्ड इंग्लिश बाइबल · यहीं पढ़ें','बाइबल लोड हो रही है…','बाइबल लोड नहीं हुई। फिर प्रयास करें।','कोई पद नहीं मिला। कोई दूसरा शब्द या नाम खोजें।','खोज परिणाम','और दिखाएँ','पिछला अध्याय','अगला अध्याय','परिणामों पर लौटें','इस अध्याय में वह पद नहीं है।','इसके परिणाम'],
   ml:['വേൾഡ് ഇംഗ്ലീഷ് ബൈബിൾ · ഇവിടെ വായിക്കുക','ബൈബിൾ ലോഡ് ചെയ്യുന്നു…','ബൈബിൾ ലോഡ് ചെയ്യാനായില്ല. വീണ്ടും ശ്രമിക്കുക.','വാക്യങ്ങളൊന്നും കണ്ടെത്തിയില്ല. മറ്റൊരു വാക്കോ പേരോ തിരയുക.','തിരച്ചിൽ ഫലങ്ങൾ','കൂടുതൽ കാണുക','മുമ്പത്തെ അധ്യായം','അടുത്ത അധ്യായം','ഫലങ്ങളിലേക്ക് മടങ്ങുക','ആ വാക്യം ഈ അധ്യായത്തിലില്ല.','ഈ വാക്കിന്റെ ഫലങ്ങൾ'],
   ta:['உலக ஆங்கில வேதாகமம் · இங்கே வாசியுங்கள்','வேதாகமம் ஏற்றப்படுகிறது…','வேதாகமத்தை ஏற்ற முடியவில்லை. மீண்டும் முயற்சிக்கவும்.','வசனங்கள் கிடைக்கவில்லை. வேறு சொல் அல்லது பெயரைத் தேடுங்கள்.','தேடல் முடிவுகள்','மேலும் காண்பி','முந்தைய அதிகாரம்','அடுத்த அதிகாரம்','முடிவுகளுக்குத் திரும்பு','அந்த வசனம் இந்த அதிகாரத்தில் இல்லை.','இதற்கான முடிவுகள்'],
   te:['వరల్డ్ ఇంగ్లీష్ బైబిల్ · ఇక్కడే చదవండి','బైబిల్ లోడ్ అవుతోంది…','బైబిల్ లోడ్ కాలేదు. మళ్లీ ప్రయత్నించండి.','వచనాలు దొరకలేదు. మరో పదం లేదా పేరును వెతకండి.','శోధన ఫలితాలు','మరిన్ని చూపించు','మునుపటి అధ్యాయం','తదుపరి అధ్యాయం','ఫలితాలకు తిరిగి వెళ్ళండి','ఆ వచనం ఈ అధ్యాయంలో లేదు.','దీనికి ఫలితాలు']
  };
  const wordsFor = () => loc[language.value] || loc.en;
  const node = (tag, value, cls) => {const e = document.createElement(tag);if(value)e.textContent=value;if(cls)e.className=cls;return e;};
  const button = (i, go) => {const b=node('button',wordsFor()[i],'button');b.type='button';b.addEventListener('click',go);return b;};
  const fold = s => s.normalize('NFKC').toLocaleLowerCase('en');
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  let source, loadPromise, searchIndex, mode, lastSearch, lastChapter, seq=0;
  function load() {
    if(!loadPromise)loadPromise=fetch('./run-bible-webu.json?v=1',{credentials:'same-origin'}).then(r=>{if(!r.ok)throw Error('Bible load failed');return r.json();}).then(d=>source=d).catch(e=>{loadPromise=null;throw e;});
    return loadPromise;
  }
  function status(i) {state.hidden=i===null;state.textContent=i===null?'':wordsFor()[i];}
  function reveal(target) {target.focus({preventScroll:true});target.scrollIntoView({block:'start',behavior:'auto'});}
  function chapterView(b,c,v,focus=true) {
    const verses=source[b]?.[c];
    if(!verses || (v!==null && !Object.hasOwn(verses,String(v)))){status(9);return false;}
    status(null);mode='chapter';lastChapter=[b,c,v];
    book.value=b;chapter.value=String(c);chapter.max=book.selectedOptions[0].dataset.max;verse.value=String(v??1);
    reader.hidden=false;
    const h=node('h3',bookName[b]+' '+c);h.tabIndex=-1;
    const nav=node('div',null,'bible-nav');
    const idx=bookIds.indexOf(b), last=Number(chapter.max);
    if(c>1)nav.append(button(6,()=>chapterView(b,c-1,null)));
    else if(idx>0){const prev=bookIds[idx-1];nav.append(button(6,()=>chapterView(prev,Object.keys(source[prev]).length,null)));}
    if(c<last)nav.append(button(7,()=>chapterView(b,c+1,null)));
    else if(idx+1<bookIds.length)nav.append(button(7,()=>chapterView(bookIds[idx+1],1,null)));
    if(lastSearch)nav.append(button(8,()=>searchView(true)));
    const list=node('ol',null,'bible-list');list.lang='en';let target=h;
    for(const [key,text] of Object.entries(verses)){
      const line=node('li');line.append(node('span',key,'bible-vnum'),document.createTextNode(text));
      if(Number(key)===v){line.classList.add('bible-highlight');line.tabIndex=-1;line.setAttribute('aria-current','true');target=line;}
      list.append(line);
    }
    reader.replaceChildren(h,nav,list);
    if(focus)reveal(target);
    return true;
  }
  function search(term){
    searchIndex ||= Object.entries(source).flatMap(([b,chapters])=>Object.entries(chapters).flatMap(([c,vs])=>Object.entries(vs).map(([v,text])=>[b,+c,+v,text,fold(text)])));
    const input=fold(term), pieces=input.match(/[\p{L}\p{N}]+/gu)||[];
    if(!pieces.length)return [];
    const tests=pieces.map(w=>new RegExp('(?:^|[^\\p{L}\\p{N}])'+esc(w)+'(?=$|[^\\p{L}\\p{N}])','u'));
    return searchIndex.filter(row=>tests.every(test=>test.test(row[4])));
  }
  function searchView(focus=false){
    const {term,hits}=lastSearch;
    mode='search';reader.hidden=false;
    if(!hits.length){status(3);reader.hidden=true;reader.replaceChildren();return;}
    status(null);
    const h=node('h3',wordsFor()[4]+' · '+hits.length);h.tabIndex=-1;
    const caption=node('p',wordsFor()[10]+': '+term);
    const list=node('ol',null,'bible-list');list.lang='en';
    for(const [b,c,v,text] of hits.slice(0,lastSearch.shown)){
      const item=node('li'), control=node('button',null,'bible-result');control.type='button';
      control.append(node('strong',bookName[b]+' '+c+':'+v),document.createTextNode(text));
      control.addEventListener('click',()=>chapterView(b,c,v));item.append(control);list.append(item);
    }
    reader.replaceChildren(h,caption,list);
    if(lastSearch.shown<hits.length)reader.append(button(5,()=>{const firstNew=list.children.length;lastSearch.shown+=20;searchView();reader.querySelectorAll('.bible-result')[firstNew]?.focus();}));
    if(focus)reveal(h);
  }
  words.addEventListener('submit',async event=>{
    event.preventDefault();
    const term=q.value.trim();if(!term){q.value='';q.reportValidity();return;}
    const own=++seq;status(1);reader.hidden=true;
    try{await load();if(own!==seq)return;lastSearch={term,hits:search(term),shown:20};searchView(true);}
    catch{if(own===seq)status(2);}
  });
  passage.addEventListener('submit',async event=>{
    event.preventDefault();if(!passage.reportValidity())return;
    const [b,c,v]=[book.value,chapter.valueAsNumber,verse.valueAsNumber], own=++seq;status(1);
    try{await load();if(own!==seq)return;chapterView(b,c,v);}
    catch{if(own===seq)status(2);}
  });
  function localizeInline(){
    bible.querySelector('.run-bible-note').textContent=wordsFor()[0];
    if(mode==='chapter'&&lastChapter)chapterView(...lastChapter,false);
    if(mode==='search'&&lastSearch)searchView();
  }
  language.addEventListener('change',localizeInline);localizeInline();
})();
