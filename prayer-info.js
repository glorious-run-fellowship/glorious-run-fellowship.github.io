const text={
 en:['Request prayer','Online prayer requests are not available yet.'],
 kn:['ಪ್ರಾರ್ಥನೆಗಾಗಿ ವಿನಂತಿ','ಆನ್‌ಲೈನ್ ಪ್ರಾರ್ಥನಾ ವಿನಂತಿ ಸೇವೆ ಇನ್ನೂ ಲಭ್ಯವಿಲ್ಲ.'],
 ml:['പ്രാർത്ഥനയ്ക്ക് അപേക്ഷിക്കൂ','ഓൺലൈൻ പ്രാർത്ഥനാ അപേക്ഷകൾ ഇപ്പോൾ ലഭ്യമല്ല.'],
 ta:['ஜெபக் கோரிக்கை','இணையவழி ஜெபக் கோரிக்கைகள் இன்னும் கிடைக்கவில்லை.'],
 te:['ప్రార్థన అభ్యర్థన','ఆన్‌లైన్ ప్రార్థనా అభ్యర్థనలు ఇంకా అందుబాటులో లేవు.'],
 hi:['प्रार्थना अनुरोध','ऑनलाइन प्रार्थना अनुरोध अभी उपलब्ध नहीं हैं।']
};
const select=document.getElementById('language');
function render(){const [title,note]=text[select.value]||text.en;document.getElementById('prayer-title').textContent=title;document.getElementById('prayer-note').textContent=note;}
select.addEventListener('change',render);render();
