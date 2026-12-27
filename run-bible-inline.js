(() => {
  const get = id => document.getElementById(id);
  const bible = get('bible-search');
  if (!bible) return;
  const [words, passage, q, book, chapter, verse, to, edition, reader, state, language] =
    ['run-bible-words','run-bible-passage','run-bible-q','run-bible-book','run-bible-chapter','run-bible-verse','run-bible-to','run-bible-edition','run-bible-reader','run-bible-state','language'].map(get);
  const bookIds = [...book.options].map(o => o.value);
  const enNames = Object.fromEntries([...book.options].map(o => [o.value,o.text]));
  const editions = {"kn":{"title":"ಇಂಡಿಯನ್ ರಿವೈಜ್ಡ್ ವರ್ಸನ್ (IRV) - ಕನ್ನಡ - 2019","notice":"© 2017, 2019 Bridge Connectivity Solutions","id":"kanirv","names":{"GEN":"ಆದಿಕಾಂಡ","EXO":"ವಿಮೋಚನಕಾಂಡ","LEV":"ಯಾಜಕಕಾಂಡ","NUM":"ಅರಣ್ಯಕಾಂಡ","DEU":"ಧರ್ಮೋಪದೇಶಕಾಂಡ","JOS":"ಯೆಹೋಶುವನು","JDG":"ನ್ಯಾಯಸ್ಥಾಪಕರು","RUT":"ರೂತಳು","1SA":"1 ಸಮುವೇಲನು","2SA":"2 ಸಮುವೇಲನು","1KI":"1 ಅರಸುಗಳು","2KI":"2 ಅರಸುಗಳು","1CH":"1 ಪೂರ್ವಕಾಲವೃತ್ತಾಂತ","2CH":"2 ಪೂರ್ವಕಾಲವೃತ್ತಾಂತ","EZR":"ಎಜ್ರನು","NEH":"ನೆಹೆಮೀಯನು","EST":"ಎಸ್ತೇರಳು","JOB":"ಯೋಬನು","PSA":"ಕೀರ್ತನೆಗಳು","PRO":"ಜ್ಞಾನೋಕ್ತಿಗಳು","ECC":"ಪ್ರಸಂಗಿ","SNG":"ಪರಮಗೀತೆ","ISA":"ಯೆಶಾಯನು","JER":"ಯೆರೆಮೀಯನು","LAM":"ಪ್ರಲಾಪಗಳು","EZK":"ಯೆಹೆಜ್ಕೇಲನು","DAN":"ದಾನಿಯೇಲನು","HOS":"ಹೋಶೇಯನು","JOL":"ಯೋವೇಲನು","AMO":"ಆಮೋಸನು","OBA":"ಓಬದ್ಯನು","JON":"ಯೋನನು","MIC":"ಮೀಕನು","NAM":"ನಹೂಮನು","HAB":"ಹಬಕ್ಕೂಕನು","ZEP":"ಚೆಫನ್ಯನು","HAG":"ಹಗ್ಗಾಯನು","ZEC":"ಜೆಕರ್ಯನು","MAL":"ಮಲಾಕಿಯನು","MAT":"ಮತ್ತಾಯನು","MRK":"ಮಾರ್ಕನು","LUK":"ಲೂಕನು","JHN":"ಯೋಹಾನನು","ROM":"ರೋಮಾಪುರದವರಿಗೆ","1CO":"1 ಕೊರಿಂಥದವರಿಗೆ","2CO":"2 ಕೊರಿಂಥದವರಿಗೆ","GAL":"ಗಲಾತ್ಯದವರಿಗೆ","EPH":"ಎಫೆಸದವರಿಗೆ","PHP":"ಫಿಲಿಪ್ಪಿಯವರಿಗೆ","COL":"ಕೊಲೊಸ್ಸೆಯವರಿಗೆ","1TH":"1 ಥೆಸಲೋನಿಕದವರಿಗೆ","2TH":"2 ಥೆಸಲೋನಿಕದವರಿಗೆ","1TI":"1 ತಿಮೊಥೆಯನಿಗೆ","2TI":"2 ತಿಮೊಥೆಯನಿಗೆ","TIT":"ತೀತನಿಗೆ","PHM":"ಫಿಲೆಮೋನನಿಗೆ","HEB":"ಇಬ್ರಿಯರಿಗೆ","JAS":"ಯಾಕೋಬನು","2PE":"2 ಪೇತ್ರನು","1JN":"1 ಯೋಹಾನನು","2JN":"2 ಯೋಹಾನನು","JUD":"ಯೂದನು","REV":"ಪ್ರಕಟಣೆ","ACT":"ಅಪೊಸ್ತಲರ ಕೃತ್ಯಗಳು","1PE":"1 ಪೇತ್ರನು","3JN":"3 ಯೋಹಾನನು"},"max":{"GEN":50,"EXO":40,"LEV":27,"NUM":36,"DEU":34,"JOS":24,"JDG":21,"RUT":4,"1SA":31,"2SA":24,"1KI":22,"2KI":25,"1CH":29,"2CH":36,"EZR":10,"NEH":13,"EST":10,"JOB":42,"PSA":150,"PRO":31,"ECC":12,"SNG":8,"ISA":66,"JER":52,"LAM":5,"EZK":48,"DAN":12,"HOS":14,"JOL":3,"AMO":9,"OBA":1,"JON":4,"MIC":7,"NAM":3,"HAB":3,"ZEP":3,"HAG":2,"ZEC":14,"MAL":4,"MAT":28,"MRK":16,"LUK":24,"JHN":21,"ACT":28,"ROM":16,"1CO":16,"2CO":13,"GAL":6,"EPH":6,"PHP":4,"COL":4,"1TH":5,"2TH":3,"1TI":6,"2TI":4,"TIT":3,"PHM":1,"HEB":13,"JAS":5,"1PE":5,"2PE":3,"1JN":5,"2JN":1,"3JN":1,"JUD":1,"REV":22}},"hi":{"title":"इंडियन रिवाइज्ड वर्जन (IRV) हिंदी - 2019","notice":"© 2017, 2018, 2019 Bridge Connectivity Solutions","id":"hin2017","names":{"GEN":"उत्पत्ति","EXO":"निर्गमन","LEV":"लैव्यव्यवस्था","NUM":"गिनती","DEU":"व्यवस्थाविवरण","JOS":"यहोशू","JDG":"न्यायियों","RUT":"रूत","1SA":"1 शमूएल","2SA":"2 शमूएल","1KI":"1 राजाओं","2KI":"2 राजाओं","1CH":"1 इतिहास","2CH":"2 इतिहास","EZR":"एज्रा","NEH":"नहेम्याह","EST":"एस्तेर","JOB":"अय्यूब","PSA":"भजन संहिता","PRO":"नीतिवचन","ECC":"सभोपदेशक","SNG":"श्रेष्ठगीत","ISA":"यशायाह","JER":"यिर्मयाह","LAM":"विलापगीत","EZK":"यहेजकेल","DAN":"दानिय्येल","HOS":"होशे","JOL":"योएल","AMO":"आमोस","OBA":"ओबद्याह","JON":"योना","MIC":"मीका","NAM":"नहूम","HAB":"हबक्कूक","ZEP":"सपन्याह","HAG":"हाग्गै","ZEC":"जकर्याह","MAL":"मलाकी","MAT":"मत्ती","MRK":"मरकुस","LUK":"लूका","JHN":"यूहन्ना","ROM":"रोमियों","1CO":"1 कुरिन्थियों","2CO":"2 कुरिन्थियों","GAL":"गलातियों","EPH":"इफिसियों","PHP":"फिलिप्पियों","COL":"कुलुस्सियों","1TH":"1 थिस्सलुनीकियों","2TH":"2 थिस्सलुनीकियों","1TI":"1 तीमुथियुस","2TI":"2 तीमुथियुस","TIT":"तीतुस","PHM":"फिलेमोन","HEB":"इब्रानियों","JAS":"याकूब","2PE":"2 पतरस","1JN":"1 यूहन्ना","2JN":"2 यूहन्ना","JUD":"यहूदा","REV":"प्रकाशितवाक्य","ACT":"प्रेरितों के काम","1PE":"1 पतरस","3JN":"3 यूहन्ना"},"max":{"GEN":50,"EXO":40,"LEV":27,"NUM":36,"DEU":34,"JOS":24,"JDG":21,"RUT":4,"1SA":31,"2SA":24,"1KI":22,"2KI":25,"1CH":29,"2CH":36,"EZR":10,"NEH":13,"EST":10,"JOB":42,"PSA":150,"PRO":31,"ECC":12,"SNG":8,"ISA":66,"JER":52,"LAM":5,"EZK":48,"DAN":12,"HOS":14,"JOL":3,"AMO":9,"OBA":1,"JON":4,"MIC":7,"NAM":3,"HAB":3,"ZEP":3,"HAG":2,"ZEC":14,"MAL":4,"MAT":28,"MRK":16,"LUK":24,"JHN":21,"ACT":28,"ROM":16,"1CO":16,"2CO":13,"GAL":6,"EPH":6,"PHP":4,"COL":4,"1TH":5,"2TH":3,"1TI":6,"2TI":4,"TIT":3,"PHM":1,"HEB":13,"JAS":5,"1PE":5,"2PE":3,"1JN":5,"2JN":1,"3JN":1,"JUD":1,"REV":22}},"ml":{"title":"ഇന്ത്യൻ റിവൈസ്ഡ് വേർഷൻ (IRV) - മലയാളം","notice":"© 2017, 2019 Bridge Communication Systems","id":"mal","names":{"GEN":"ഉല്‍പത്തി","EXO":"പുറപ്പാട്","LEV":"ലേവ്യപുസ്തകം","NUM":"സംഖ്യാപുസ്തകം","DEU":"ആവർത്തനപുസ്തകം","JOS":"യോശുവ","JDG":"ന്യായാധിപന്മാർ","RUT":"രൂത്ത്","1SA":"1 ശമൂവേൽ","2SA":"2 ശമൂവേൽ","1KI":"1 രാജാക്കന്മാർ","2KI":"2 രാജാക്കന്മാർ","1CH":"1 ദിനവൃത്താന്തം","2CH":"2 ദിനവൃത്താന്തം","EZR":"എസ്രാ","NEH":"നെഹെമ്യാവ്","EST":"എസ്ഥേർ","JOB":"ഇയ്യോബ്","PSA":"സങ്കീർത്തനങ്ങൾ","PRO":"സദൃശവാക്യങ്ങൾ","ECC":"സഭാപ്രസംഗി","SNG":"ഉത്തമഗീതം","ISA":"യെശയ്യാവ്","JER":"യിരെമ്യാവ്","LAM":"വിലാപങ്ങൾ","EZK":"യെഹെസ്കേൽ","DAN":"ദാനീയേൽ","HOS":"ഹോശേയ","JOL":"യോവേൽ","AMO":"ആമോസ്","OBA":"ഓബദ്യാവ്","JON":"യോനാ","MIC":"മീഖാ","NAM":"നഹൂം","HAB":"ഹബക്കൂക്ക്","ZEP":"സെഫന്യാവ്","HAG":"ഹഗ്ഗായി","ZEC":"സെഖര്യാവ്","MAL":"മലാഖി","MAT":"മത്തായി","MRK":"മർക്കൊസ്","LUK":"ലൂക്കോസ്","JHN":"യോഹന്നാന്‍","ROM":"റോമർ","1CO":"1 കൊരിന്ത്യർ","2CO":"2 കൊരിന്ത്യർ","GAL":"ഗലാത്യർ","EPH":"എഫെസ്യർ","PHP":"ഫിലിപ്പ്യര്‍","COL":"കൊലൊസ്സൃര്‍","1TH":"1 തെസ്സലൊനീക്യർ","2TH":"2 തെസ്സലൊനീക്യർ","1TI":"1 തിമൊഥെയൊസ്","2TI":"2 തിമൊഥെയൊസ്","TIT":"തീത്തൊസ്","PHM":"ഫിലേമോൻ","HEB":"എബ്രായർ","JAS":"യാക്കോബ്","2PE":"2 പത്രൊസ്","1JN":"1 യോഹന്നാൻ","2JN":"2 യോഹന്നാൻ","JUD":"യൂദാ","REV":"വെളിപ്പാട്","ACT":"അപ്പൊസ്തലന്മാരുടെ പ്രവൃത്തികൾ","1PE":"1 പത്രൊസ്","3JN":"3 യോഹന്നാൻ"},"max":{"GEN":50,"EXO":40,"LEV":27,"NUM":36,"DEU":34,"JOS":24,"JDG":21,"RUT":4,"1SA":31,"2SA":24,"1KI":22,"2KI":25,"1CH":29,"2CH":36,"EZR":10,"NEH":13,"EST":10,"JOB":42,"PSA":150,"PRO":31,"ECC":12,"SNG":8,"ISA":66,"JER":52,"LAM":5,"EZK":48,"DAN":12,"HOS":14,"JOL":3,"AMO":9,"OBA":1,"JON":4,"MIC":7,"NAM":3,"HAB":3,"ZEP":3,"HAG":2,"ZEC":14,"MAL":4,"MAT":28,"MRK":16,"LUK":24,"JHN":21,"ACT":28,"ROM":16,"1CO":16,"2CO":13,"GAL":6,"EPH":6,"PHP":4,"COL":4,"1TH":5,"2TH":3,"1TI":6,"2TI":4,"TIT":3,"PHM":1,"HEB":13,"JAS":5,"1PE":5,"2PE":3,"1JN":5,"2JN":1,"3JN":1,"JUD":1,"REV":22}},"ta":{"title":"இண்டியன் ரிவைஸ்டு வெர்ஸன் (IRV) - தமிழ்","notice":"© 2017, 2019 Bridge Connectivity Solutions","id":"tam2017","names":{"GEN":"ஆதியாகமம்","EXO":"யாத்திராகமம்","LEV":"லேவியராகமம்","NUM":"எண்ணாகமம்","DEU":"உபாகமம்","JOS":"யோசுவா","JDG":"நியாயாதிபதிகள்","RUT":"ரூத்","1SA":"1 சாமுவேல்","2SA":"2 சாமுவேல்","1KI":"1 இராஜாக்கள்","2KI":"2 இராஜாக்கள்","1CH":"1 நாளாகமம்","2CH":"2 நாளாகமம்","EZR":"எஸ்றா","NEH":"நெகேமியா","EST":"எஸ்தர்","JOB":"யோபு","PSA":"சங்கீதங்கள்","PRO":"நீதிமொழிகள்","ECC":"பிரசங்கி","SNG":"உன்னதப்பாட்டு","ISA":"ஏசாயா","JER":"எரேமியா","LAM":"புலம்பல்கள்","EZK":"எசேக்கியேல்","DAN":"தானியேல்","HOS":"ஓசியா","JOL":"யோவேல்","AMO":"ஆமோஸ்","OBA":"ஒபதியா","JON":"யோனா","MIC":"மீகா","NAM":"நாகூம்","HAB":"ஆபகூக்","ZEP":"செப்பனியா","HAG":"ஆகாய்","ZEC":"சகரியா","MAL":"மல்கியா","MAT":"மத்தேயு","MRK":"மாற்கு","LUK":"லூக்கா","JHN":"யோவான்","ROM":"ரோமர்","1CO":"1 கொரிந்தியர்","2CO":"2 கொரிந்தியர்","GAL":"கலாத்தியர்","EPH":"எபேசியர்","PHP":"பிலிப்பியர்","COL":"கொலோசெயர்","1TH":"1 தெசலோனிக்கேயர்","2TH":"2 தெசலோனிக்கேயர்","1TI":"1 தீமோத்தேயு","2TI":"2 தீமோத்தேயு","TIT":"தீத்து","PHM":"பிலேமோன்","HEB":"எபிரெயர்","JAS":"யாக்கோபு","2PE":"2 பேதுரு","1JN":"1 யோவான்","2JN":"2 யோவான்","JUD":"யூதா","REV":"வெளிப்படுத்தின விசேஷம்","ACT":"அப்போஸ்தலருடைய நடபடிகள்","1PE":"1 பேதுரு","3JN":"3 யோவான்"},"max":{"GEN":50,"EXO":40,"LEV":27,"NUM":36,"DEU":34,"JOS":24,"JDG":21,"RUT":4,"1SA":31,"2SA":24,"1KI":22,"2KI":25,"1CH":29,"2CH":36,"EZR":10,"NEH":13,"EST":10,"JOB":42,"PSA":150,"PRO":31,"ECC":12,"SNG":8,"ISA":66,"JER":52,"LAM":5,"EZK":48,"DAN":12,"HOS":14,"JOL":3,"AMO":9,"OBA":1,"JON":4,"MIC":7,"NAM":3,"HAB":3,"ZEP":3,"HAG":2,"ZEC":14,"MAL":4,"MAT":28,"MRK":16,"LUK":24,"JHN":21,"ACT":28,"ROM":16,"1CO":16,"2CO":13,"GAL":6,"EPH":6,"PHP":4,"COL":4,"1TH":5,"2TH":3,"1TI":6,"2TI":4,"TIT":3,"PHM":1,"HEB":13,"JAS":5,"1PE":5,"2PE":3,"1JN":5,"2JN":1,"3JN":1,"JUD":1,"REV":22}},"te":{"title":"ఇండియన్ రివైజ్డ్ వెర్షన్ (IRV) - తెలుగు -2019","notice":"© 2017, 2019 Bridge Connectivity Solutions","id":"tel2017","names":{"GEN":"ఆదికాండం","EXO":"నిర్గమకాండం","LEV":"లేవీకాండం","NUM":"సంఖ్యాకాండం","DEU":"ద్వితీయోపదేశ కాండము","JOS":"యెహోషువా","JDG":"న్యాయాధిపతులు","RUT":"రూతు","1SA":"1 సమూయేలు","2SA":"2 సమూయేలు","1KI":"1 రాజులు","2KI":"2 రాజులు","1CH":"1 దినవృత్తాంతాలు","2CH":"2 దినవృత్తాంతాలు","EZR":"ఎజ్రా","NEH":"నెహెమ్యా","EST":"ఎస్తేరు","JOB":"యోబు","PSA":"కీర్తనలు","PRO":"సామెతలు","ECC":"ప్రసంగి","SNG":"పరమ గీతము","ISA":"యెషయా","JER":"యిర్మీయా","LAM":"విలాప వాక్యములు","EZK":"యెహెజ్కేలు","DAN":"దానియేలు","HOS":"హోషేయ","JOL":"యోవేలు","AMO":"ఆమోసు","OBA":"ఓబద్యా","JON":"యోనా","MIC":"మీకా","NAM":"నహూము","HAB":"హబక్కూకు","ZEP":"జెఫన్యా","HAG":"హగ్గయి","ZEC":"జెకర్యా","MAL":"మలాకీ","MAT":"మత్తయి రాసిన సువార్త","MRK":"మార్కు రాసిన సువార్త","LUK":"లూకా రాసిన సువార్త","JHN":"యోహాను రాసిన సువార్త","ROM":"రోమీయులకు రాసిన పత్రిక","1CO":"కొరింతీయులకు రాసిన మొదటి పత్రిక","2CO":"కొరింతీయులకు రాసిన రెండవ పత్రిక","GAL":"గలతీయులకు రాసిన పత్రిక","EPH":"ఎఫెసీయులకు రాసిన పత్రిక","PHP":"ఫిలిప్పీయులకు రాసిన పత్రిక","COL":"కొలస్సయులకు రాసిన పత్రిక","1TH":"తెస్సలోనీకయులకు రాసిన మొదటి పత్రిక","2TH":"తెస్సలోనీకయులకు రాసిన రెండవ పత్రిక","1TI":"తిమోతికి రాసిన మొదటి పత్రిక","2TI":"తిమోతికి రాసిన రెండవ పత్రిక","TIT":"తీతుకు రాసిన పత్రిక","PHM":"ఫిలేమోనుకు రాసిన పత్రిక","HEB":"హెబ్రీయులకు రాసిన పత్రిక","JAS":"యాకోబు రాసిన పత్రిక","2PE":"పేతురు రాసిన రెండవ పత్రిక","1JN":"యోహాను రాసిన మొదటి పత్రిక","2JN":"యోహాను రాసిన రెండవ పత్రిక","JUD":"యూదా రాసిన పత్రిక","REV":"యోహాను రాసిన ప్రకటన గ్రంథం","ACT":"అపోస్తలుల కార్యములు","1PE":"పేతురు రాసిన మొదటి పత్రిక","3JN":"యోహాను రాసిన మూడవ పత్రిక"},"max":{"GEN":50,"EXO":40,"LEV":27,"NUM":36,"DEU":34,"JOS":24,"JDG":21,"RUT":4,"1SA":31,"2SA":24,"1KI":22,"2KI":25,"1CH":29,"2CH":36,"EZR":10,"NEH":13,"EST":10,"JOB":42,"PSA":150,"PRO":31,"ECC":12,"SNG":8,"ISA":66,"JER":52,"LAM":5,"EZK":48,"DAN":12,"HOS":14,"JOL":3,"AMO":9,"OBA":1,"JON":4,"MIC":7,"NAM":3,"HAB":3,"ZEP":3,"HAG":2,"ZEC":14,"MAL":4,"MAT":28,"MRK":16,"LUK":24,"JHN":21,"ACT":28,"ROM":16,"1CO":16,"2CO":13,"GAL":6,"EPH":6,"PHP":4,"COL":4,"1TH":5,"2TH":3,"1TI":6,"2TI":4,"TIT":3,"PHM":1,"HEB":13,"JAS":5,"1PE":5,"2PE":3,"1JN":5,"2JN":1,"3JN":1,"JUD":1,"REV":22}}};
  const readLang = () => edition.value || language.value || 'en';
  const bookName = b => editions[readLang()]?.names[b] || enNames[b];
  const loc = {
   en:['World English Bible Updated · read here','Loading Bible…','Could not load the Bible. Please try again.','No verses found. Try another word or name.','Search results','Show more','Previous chapter','Next chapter','Back to results','That verse is not in this chapter.','Results for'],
   kn:['ವರ್ಲ್ಡ್ ಇಂಗ್ಲಿಷ್ ಬೈಬಲ್ · ಇಲ್ಲಿಯೇ ಓದಿ','ಬೈಬಲ್ ಲೋಡ್ ಆಗುತ್ತಿದೆ…','ಬೈಬಲ್ ಲೋಡ್ ಆಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.','ವಚನಗಳು ಸಿಗಲಿಲ್ಲ. ಬೇರೆ ಪದ ಅಥವಾ ಹೆಸರು ಹುಡುಕಿ.','ಹುಡುಕಾಟದ ಫಲಿತಾಂಶಗಳು','ಇನ್ನಷ್ಟು ತೋರಿಸಿ','ಹಿಂದಿನ ಅಧ್ಯಾಯ','ಮುಂದಿನ ಅಧ್ಯಾಯ','ಫಲಿತಾಂಶಗಳಿಗೆ ಹಿಂತಿರುಗಿ','ಈ ಅಧ್ಯಾಯದಲ್ಲಿ ಆ ವಚನ ಇಲ್ಲ.','ಇದರ ಫಲಿತಾಂಶಗಳು'],
   hi:['वर्ल्ड इंग्लिश बाइबल · यहीं पढ़ें','बाइबल लोड हो रही है…','बाइबल लोड नहीं हुई। फिर प्रयास करें।','कोई पद नहीं मिला। कोई दूसरा शब्द या नाम खोजें।','खोज परिणाम','और दिखाएँ','पिछला अध्याय','अगला अध्याय','परिणामों पर लौटें','इस अध्याय में वह पद नहीं है।','इसके परिणाम'],
   ml:['വേൾഡ് ഇംഗ്ലീഷ് ബൈബിൾ · ഇവിടെ വായിക്കുക','ബൈബിൾ ലോഡ് ചെയ്യുന്നു…','ബൈബിൾ ലോഡ് ചെയ്യാനായില്ല. വീണ്ടും ശ്രമിക്കുക.','വാക്യങ്ങളൊന്നും കണ്ടെത്തിയില്ല. മറ്റൊരു വാക്കോ പേരോ തിരയുക.','തിരച്ചിൽ ഫലങ്ങൾ','കൂടുതൽ കാണുക','മുമ്പത്തെ അധ്യായം','അടുത്ത അധ്യായം','ഫലങ്ങളിലേക്ക് മടങ്ങുക','ആ വാക്യം ഈ അധ്യായത്തിലില്ല.','ഈ വാക്കിന്റെ ഫലങ്ങൾ'],
   ta:['உலக ஆங்கில வேதாகமம் · இங்கே வாசியுங்கள்','வேதாகமம் ஏற்றப்படுகிறது…','வேதாகமத்தை ஏற்ற முடியவில்லை. மீண்டும் முயற்சிக்கவும்.','வசனங்கள் கிடைக்கவில்லை. வேறு சொல் அல்லது பெயரைத் தேடுங்கள்.','தேடல் முடிவுகள்','மேலும் காண்பி','முந்தைய அதிகாரம்','அடுத்த அதிகாரம்','முடிவுகளுக்குத் திரும்பு','அந்த வசனம் இந்த அதிகாரத்தில் இல்லை.','இதற்கான முடிவுகள்'],
   te:['వరల్డ్ ఇంగ్లీష్ బైబిల్ · ఇక్కడే చదవండి','బైబిల్ లోడ్ అవుతోంది…','బైబిల్ లోడ్ కాలేదు. మళ్లీ ప్రయత్నించండి.','వచనాలు దొరకలేదు. మరో పదం లేదా పేరును వెతకండి.','శోధన ఫలితాలు','మరిన్ని చూపించు','మునుపటి అధ్యాయం','తదుపరి అధ్యాయం','ఫలితాలకు తిరిగి వెళ్ళండి','ఆ వచనం ఈ అధ్యాయంలో లేదు.','దీనికి ఫలితాలు']
  };
  const rangeError = {
    en:'Verse To must be at or after Verse From.',
    kn:'ಕೊನೆಯ ವಚನವು ಆರಂಭದ ವಚನಕ್ಕಿಂತ ಹಿಂದಿರಬಾರದು.',
    hi:'अंतिम पद पहले पद से पहले नहीं हो सकता।',
    ml:'അവസാന വാക്യം ആദ്യ വാക്യത്തിനു മുമ്പാകരുത്.',
    ta:'இறுதி வசனம் தொடக்க வசனத்திற்கு முன் இருக்கக்கூடாது.',
    te:'చివరి వచనం మొదటి వచనం కంటే ముందుండకూడదు.'
  };
  const wordsFor = () => loc[language.value] || loc.en;
  const node = (tag, value, cls) => {const e = document.createElement(tag);if(value)e.textContent=value;if(cls)e.className=cls;return e;};
  const button = (i, go) => {const b=node('button',wordsFor()[i],'button');b.type='button';b.addEventListener('click',go);return b;};
  const fold = s => s.normalize('NFKC').toLocaleLowerCase('en');
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const cache = new Map();
  let source, searchIndex, sourceLanguage, mode, lastSearch, lastChapter, seq=0;
  function load(lang) {
    if(!cache.has(lang)){
      const url=lang==='en'?'./run-bible-webu.json?v=1':'./run-bible-'+lang+'.json.gz?v=1';
      cache.set(lang,fetch(url,{credentials:'same-origin'}).then(r=>{
        if(!r.ok)throw Error('Bible load failed');
        if(lang==='en')return r.json();
        return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json();
      }).catch(e=>{cache.delete(lang);throw e;}));
    }
    return cache.get(lang);
  }
  async function useBible(own) {
    const lang=readLang(), data=await load(lang);
    if(own!==seq || lang!==readLang())return false;
    if(lang!==sourceLanguage)searchIndex=null;
    sourceLanguage=lang;source=data;
    return true;
  }
  function status(i) {state.hidden=i===null;state.textContent=i===null?'':i===11?(rangeError[language.value]||rangeError.en):wordsFor()[i];}
  function reveal(target) {target.focus({preventScroll:true});target.scrollIntoView({block:'start',behavior:'auto'});}
  function chapterView(b,c,v,end=null,focus=true) {
    const verses=source[b]?.[c];
    if(end!==null && end<v){status(11);return false;}
    if(!verses || [v,end].some(n=>n!==null && !Object.hasOwn(verses,String(n)))){status(9);return false;}
    status(null);mode='chapter';lastChapter=[b,c,v,end];
    book.value=b;chapter.value=String(c);chapter.max=book.selectedOptions[0].dataset.max;verse.value=String(v??1);to.value=end===null?'':String(end);
    reader.hidden=false;
    const h=node('h3',bookName(b)+' '+c+(v===null?'':':'+v+(end!==null && end!==v?'–'+end:'')));h.lang=sourceLanguage;h.tabIndex=-1;
    const nav=node('div',null,'bible-nav');
    const idx=bookIds.indexOf(b), last=Number(chapter.max);
    if(c>1)nav.append(button(6,()=>chapterView(b,c-1,null)));
    else if(idx>0){const prev=bookIds[idx-1];nav.append(button(6,()=>chapterView(prev,Object.keys(source[prev]).length,null)));}
    if(c<last)nav.append(button(7,()=>chapterView(b,c+1,null)));
    else if(idx+1<bookIds.length)nav.append(button(7,()=>chapterView(bookIds[idx+1],1,null)));
    if(lastSearch)nav.append(button(8,()=>searchView(true)));
    const list=node('ol',null,'bible-list');list.lang=sourceLanguage;let target=h;
    for(const [key,text] of Object.entries(verses)){
      const line=node('li');line.append(node('span',key,'bible-vnum'),document.createTextNode(text));
      if(v!==null && Number(key)>=v && Number(key)<=(end??v))line.classList.add('bible-highlight');
      if(Number(key)===v){line.tabIndex=-1;line.setAttribute('aria-current','true');target=line;}
      list.append(line);
    }
    reader.replaceChildren(h,nav,list);
    if(focus)reveal(target);
    return true;
  }
  function search(term){
    searchIndex ||= Object.entries(source).flatMap(([b,chapters])=>Object.entries(chapters).flatMap(([c,vs])=>Object.entries(vs).map(([v,text])=>[b,+c,+v,text,fold(text)])));
    const input=fold(term), pieces=input.match(/[\p{L}\p{M}\p{N}]+/gu)||[];
    if(!pieces.length)return [];
    const tests=pieces.map(w=>new RegExp('(?:^|[^\\p{L}\\p{M}\\p{N}])'+esc(w)+'(?=$|[^\\p{L}\\p{M}\\p{N}])','u'));
    return searchIndex.filter(row=>tests.every(test=>test.test(row[4])));
  }
  function searchView(focus=false){
    const {term,hits}=lastSearch;
    mode='search';reader.hidden=false;
    if(!hits.length){status(3);reader.hidden=true;reader.replaceChildren();return;}
    status(null);
    const h=node('h3',wordsFor()[4]+' · '+hits.length);h.tabIndex=-1;
    const caption=node('p',wordsFor()[10]+': '+term);
    const list=node('ol',null,'bible-list');list.lang=sourceLanguage;
    for(const [b,c,v,text] of hits.slice(0,lastSearch.shown)){
      const item=node('li'), control=node('button',null,'bible-result');control.type='button';
      control.append(node('strong',bookName(b)+' '+c+':'+v),document.createTextNode(text));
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
    try{if(!await useBible(own))return;lastSearch={term,hits:search(term),shown:20,lang:sourceLanguage};searchView(true);}
    catch{if(own===seq)status(2);}
  });
  passage.addEventListener('submit',async event=>{
    event.preventDefault();if(!passage.reportValidity())return;
    const [b,c,v,end]=[book.value,chapter.valueAsNumber,verse.valueAsNumber,to.value===''?null:to.valueAsNumber], own=++seq;status(1);
    try{if(!await useBible(own))return;chapterView(b,c,v,end);}
    catch{if(own===seq)status(2);}
  });
  async function localizeInline(){
    const lang=readLang(), meta=editions[lang], note=bible.querySelector('.run-bible-note');
    if(meta){
      const src=node('a',meta.title);src.href='https://ebible.org/details.php?id='+meta.id;
      const license=node('a','CC BY-SA 4.0');license.href='https://creativecommons.org/licenses/by-sa/4.0/';
      note.replaceChildren(src,document.createTextNode(' · '+meta.notice+' · '),license);
    }else note.textContent=wordsFor()[0];
    note.lang=lang;
    for(const opt of book.options){
      opt.text=bookName(opt.value);opt.lang=lang;
      if(!opt.dataset.enMax)opt.dataset.enMax=opt.dataset.max;
      opt.dataset.max=meta?.max[opt.value] || opt.dataset.enMax;
    }
    chapter.max=book.selectedOptions[0].dataset.max;
    if(!mode){++seq;status(null);return;}
    const own=++seq, oldMode=mode;
    if(sourceLanguage!==lang){status(1);reader.hidden=true;}
    try{
      if(!await useBible(own))return;
      if(lastSearch && lastSearch.lang!==lang){
        lastSearch={term:lastSearch.term,hits:search(lastSearch.term),shown:20,lang};
      }
      if(oldMode==='chapter'&&lastChapter){
        if(!chapterView(...lastChapter,false))reader.hidden=true;
      }else if(oldMode==='search'&&lastSearch)searchView();
    }catch{if(own===seq)status(2);}
  }
  edition.addEventListener('change',localizeInline);
  language.addEventListener('change',localizeInline);localizeInline();
})();
