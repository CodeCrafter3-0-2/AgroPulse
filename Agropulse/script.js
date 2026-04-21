// 1. Theme Toggle (Dark/Light Mode)
const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    if (isLight) {
        document.documentElement.removeAttribute('data-theme');
        themeBtn.innerText = "☀️";
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        themeBtn.innerText = "🌙";
    }
});

// 2. Auto-Irrigation Switch
const pumpSwitch = document.getElementById('auto-pump-switch');
const pumpText = document.getElementById('pump-text');
pumpSwitch.addEventListener('change', () => {
    if(pumpSwitch.checked) {
        pumpText.innerText = "AUTO ON ●";
        pumpText.style.color = "#00ff88";
    } else {
        pumpText.innerText = "OFF ●";
        pumpText.style.color = "#ff4d4d";
    }
});


// --- WhatsApp Alert Function ---
async function triggerWhatsAppAlert(pumpStatus) {
    try {
        const response = await fetch('http://127.0.0.1:5000/send-alert', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: pumpStatus })
        });
        const data = await response.json();
        console.log("WhatsApp Backend:", data.message);
    } catch (error) {
        console.error("WhatsApp Alert Failed:", error);
    }
}





// 3. Manual Override Button
// Dono elements ko select karein
// Is block ko dhoondo aur replace kar do
const manualBtn = document.getElementById('manual-override-btn');

if (manualBtn) {
    manualBtn.onclick = () => {
        const strongTag = manualBtn.querySelector('strong');
        const pumpText = document.getElementById('pump-text');
        
        // Check karo ki abhi START likha hai ya STOP
        const isStarting = strongTag.innerText.includes("START");

        if (isStarting) {
            // 1. UI Change (Pump ON)
            strongTag.innerText = "STOP";
            strongTag.style.color = "#ff4d4d";
            if (pumpText) {
                pumpText.innerText = "ON ●";
                pumpText.style.color = "#00ff88";
            }
            // 2. WhatsApp Alert (Backend Call)
            triggerWhatsAppAlert("ON"); 
        } else {
            // 1. UI Change (Pump OFF)
            strongTag.innerText = "START";
            strongTag.style.color = "inherit";
            if (pumpText) {
                pumpText.innerText = "OFF ●";
                pumpText.style.color = "#ff4d4d";
            }
            // 2. WhatsApp Alert (Backend Call)
            triggerWhatsAppAlert("OFF");
        }
    };
}

// 4. AI Health Check
const healthBtn = document.getElementById('check-health-btn');
healthBtn.addEventListener('click', () => {
    healthBtn.innerText = "⌛ Scanning...";
    setTimeout(() => {
        alert("AI Result: Potato Late Blight detected in Sector 4. Suggested Pesticide: Ridomil Gold.");
        healthBtn.innerText = "🌱 Check Health";
    }, 2000);
});

// 5. Fertilizer Advice Refresh
const refreshLink = document.getElementById('refresh-advice');
const advicePara = document.getElementById('advice-text');
refreshLink.addEventListener('click', () => {
    advicePara.innerText = "Analyzing soil data...";
    setTimeout(() => {
        advicePara.innerText = "AI Suggestion: Nitrogen level is 45%. Apply Urea (1.5kg/acre) for optimal growth.";
    }, 1200);
});

// Language Data Object
const translations = {
    'en': {
        'dashboard-title': 'Agri-Vision AI',
        'sub-title': 'AUTONOMOUS CROP HEALTH MONITORING',
        'moisture': 'SOIL MOISTURE',
        'temp': 'TEMPERATURE',
        'humidity': 'HUMIDITY',
        'rain': 'RAIN STATUS',
        'auto-irrigation': '⚡ Auto-Irrigation',
        'pump-status': 'PUMP STATUS',
        'manual-btn': 'MANUAL OVERRIDE',
        'check-health': '🌱 Check Health',
        'mandi-rates': '📍 Mandi Live Rates',
        'moisture-history': '📅 Moisture History (7 Days)',
        'fertilizer-advice': 'ⓘ Fertilizer Advice',
        'sustainability': '⚡ Sustainability Calculator'
    },
    'hi': {
        'dashboard-title': 'एग्री-विज़न AI',
        'sub-title': 'स्वायत्त फसल स्वास्थ्य निगरानी',
        'moisture': 'मिट्टी की नमी',
        'temp': 'तापमान',
        'humidity': 'नमी (ह्यूमिडिटी)',
        'rain': 'बारिश की स्थिति',
        'auto-irrigation': '⚡ ऑटो-सिंचाई',
        'pump-status': 'पंप की स्थिति',
        'manual-btn': 'मैनुअल कंट्रोल',
        'check-health': '🌱 स्वास्थ्य जांचें',
        'mandi-rates': '📍 मंडी लाइव भाव',
        'moisture-history': '📅 नमी का इतिहास (7 दिन)',
        'fertilizer-advice': 'ⓘ उर्वरक (खाद) सलाह',
        'sustainability': '⚡ स्थिरता कैलकुलेटर'
    }
};

const langBtn = document.getElementById('lang-toggle');
let currentLang = 'en';

langBtn.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'hi' : 'en';
    
    // Button text badlein
    langBtn.innerText = currentLang === 'en' ? 'A/文 Hindi' : 'A/文 English';

    // Sabhi elements ko update karein jinka humne class/ID diya hai
    document.querySelector('header h1').innerText = translations[currentLang]['dashboard-title'];
    document.querySelector('.logo-section p').innerText = translations[currentLang]['sub-title'];
    
    // Stats update karein
    const statCards = document.querySelectorAll('.card p');
    statCards[0].innerText = translations[currentLang]['moisture'];
    statCards[1].innerText = translations[currentLang]['temp'];
    statCards[2].innerText = translations[currentLang]['humidity'];
    statCards[3].innerText = translations[currentLang]['rain'];

    // Irrigation sections update karein
    document.querySelector('.irrigation-header h3').innerText = translations[currentLang]['auto-irrigation'];
    document.querySelector('.pump-status p').innerText = translations[currentLang]['pump-status'];
    document.querySelector('.manual-btn p').innerText = translations[currentLang]['manual-btn'];
    
    // Bottom Panel Headers
    document.querySelector('.mandi-panel h3').innerText = translations[currentLang]['mandi-rates'];
    document.querySelector('.chart-card h3').innerText = translations[currentLang]['moisture-history'];
    document.querySelector('.advice-header h3').innerText = translations[currentLang]['fertilizer-advice'];
    document.querySelector('.sustainability-card h3').innerText = translations[currentLang]['sustainability'];
    
    // Buttons
    document.getElementById('check-health-btn').innerText = translations[currentLang]['check-health'];
});

// --- Weather API Logic ---
const weatherKey = 'c1013e1f85bd49f595e134849261304'; 
const locationCity = 'Ludhiana'; 
async function fetchLiveWeather() {
    try {
        const response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=${weatherKey}&q=${locationCity}&days=5&aqi=no`);
        const data = await response.json();

        // 1. Basic Stats Update 
        if(document.getElementById('live-temp')) document.getElementById('live-temp').innerText = `${data.current.temp_c}°C`;
        if(document.getElementById('live-humidity')) document.getElementById('live-humidity').innerText = `${data.current.humidity}%`;
        if(document.getElementById('live-rain')) {
            document.getElementById('live-rain').innerText = data.current.precip_mm > 0 ? "Raining" : "No Rain";
        }

        // --- NAYA WIND LOGIC ---
        const windSpeed = data.current.wind_kph; // WeatherAPI se direct km/h milta hai
        const windDeg = data.current.wind_degree; // Direction in degrees
        const windDirText = data.current.wind_dir; // Direction name (e.g., "NW")

        // UI Update: Speed aur Text
        if(document.getElementById('wind-speed')) document.getElementById('wind-speed').innerText = `${windSpeed} km/h`;
        if(document.getElementById('wind-dir-text')) document.getElementById('wind-dir-text').innerText = windDirText;

        // Arrow Rotation
        const arrow = document.getElementById('wind-arrow');
        if(arrow) {
            // Arrow ➤ by default right (90deg) point karta hai, 
            // isliye hum degree adjust karte hain taaki 0° North dikhaye
            arrow.style.transform = `rotate(${windDeg - 90}deg)`; 
        }
        // -----------------------

        // 2. Forecast Update 
        const forecastGrid = document.getElementById('forecast-container');
        if(forecastGrid) {
            forecastGrid.innerHTML = ''; 
            data.forecast.forecastday.forEach(day => {
                const dayName = new Date(day.date).toLocaleDateString('en-US', {weekday: 'short'});
                forecastGrid.innerHTML += `
                    <div class="day">
                        <span>${dayName}</span><br>
                        <img src="https:${day.day.condition.icon}" width="25px"><br>
                        <strong>${Math.round(day.day.avgtemp_c)}°</strong>
                    </div>`;
            });
        }
    } catch (error) {
        console.error("Weather fetch karne mein error:", error);
    }
}

// Call function
fetchLiveWeather();
// Har 15 minute mein auto-refresh (Optional)
setInterval(fetchLiveWeather, 900000);








// script.js ke end mein ye function rakhein
function updateMandiToOfficialRates() {
    const officialData = {
        wheat: 2425,   // Official MSP for Wheat (2025-26)
        paddy: 2320,   // Official MSP for Paddy (Common)
        potato: 1450,  // Avg Punjab Mandi Wholesale Rate
        tomato: 2100   // Avg Punjab Mandi Wholesale Rate
    };

    try {
        // IDs ka use karke rates update ho rahe hain
        document.getElementById('rate-wheat').innerText = `₹${officialData.wheat} (MSP) / Quintal`;
        document.getElementById('rate-potato').innerText = `₹${officialData.potato} (Avg) / Quintal`;
        document.getElementById('rate-tomato').innerText = `₹${officialData.tomato} (Avg) / Quintal`;
        document.getElementById('rate-rice').innerText = `₹${officialData.paddy} (MSP) / Quintal`;
    } catch (e) {
        console.log("Mandi update error: " + e);
    }
}

// Function call
updateMandiToOfficialRates();

// --- Agri-Vision AI: Voice Control System (Hinglish Support) ---

const voiceBtn = document.getElementById('voice-btn');
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.lang = 'hi-IN'; // Hindi + English dono ke liye best setting
    recognition.interimResults = false;
    recognition.continuous = false;

    voiceBtn.onclick = () => {
        recognition.start();
        voiceBtn.style.transition = "0.3s";
        voiceBtn.style.color = "#ff4d4d"; // Mic active hone par red ho jayega
        console.log("Listening for command...");
    };

    recognition.onresult = (event) => {
        voiceBtn.style.color = "inherit";
        const command = event.results[0][0].transcript.toLowerCase();
        console.log("Final Command Received:", command);

        // 1. Keywords Definitions (RegExp for better matching)
        const onKeywords = /on|chalao|start|chalu|चालू|चलाओ|चला|ओन/;
        const offKeywords = /off|band|stop|बन्द|बंद|ऑफ/;
        const langKeywords = /language|bhasha|भाषा|बोली/;

        const manualBtn = document.getElementById('manual-override-btn');

        // 2.  Pump ON
        if (onKeywords.test(command)) {
            console.log("Action Triggered: PUMP ON");
            // Agar button pehle se 'START' par hai (yani motor OFF hai), tabhi click kare
            if (manualBtn && manualBtn.innerText.includes("START")) {
                manualBtn.click();
            }
        } 
        // 3. Pump OFF
        else if (offKeywords.test(command)) {
            console.log("Action Triggered: PUMP OFF");
            // Agar button pehle se 'STOP' par hai (yani motor ON hai), tabhi click kare
            if (manualBtn && manualBtn.innerText.includes("STOP")) {
                manualBtn.click();
            }
        }
        // 4. Language Toggle
        else if (langKeywords.test(command)) {
            console.log("Action Triggered: LANGUAGE TOGGLE");
            const langBtn = document.getElementById('lang-toggle');
            if (langBtn) langBtn.click();
        }
    };

    recognition.onspeechend = () => {
        recognition.stop();
        voiceBtn.style.color = "inherit";
    };

    recognition.onerror = (event) => {
        console.error("Speech Recognition Error:", event.error);
        voiceBtn.style.color = "inherit";
    };

} else {
    console.error("Browser does not support Web Speech API.");
    alert("Voice control is not supported in this browser. Please use Chrome.");
}

async function uploadAndAnalyze(file) {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch('http://127.0.0.1:5000/predict', {
        method: 'POST',
        body: formData
    });

    const data = await response.json();
    
    // Result ko UI mein dikhao
    alert(`AI Result: ${data.prediction} (Confidence: ${data.confidence})`);
}

// Dashboard par live value update karne ke liye
function updateDashboardMoisture(value) {
    const moistureText = document.querySelector('.stat-card-blue h2'); //
    if (moistureText) {
        moistureText.innerText = value + "%";
        
        // Agar 30% se kam hai toh alert color dikhao
        if (value < 30) {
            moistureText.parentElement.classList.add('alert');
        } else {
            moistureText.parentElement.classList.remove('alert');
        }
    }
}
