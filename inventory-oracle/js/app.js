// js/app.js - Main Application Logic, Navigation & Global Functions

// ============================================
// GLOBAL STATE MANAGEMENT
// ============================================

// Current user and language state
let currentUser = null;
let currentLanguage = localStorage.getItem('user_language') || 'en';
let voiceEnabled = localStorage.getItem('voice_enabled') !== 'false';
let autoSpeakEnabled = localStorage.getItem('auto_speak_enabled') === 'true';

// Language names for display
const languageNames = {
    en: { name: "English", native: "English", flag: "🇬🇧" },
    hi: { name: "Hindi", native: "हिन्दी", flag: "🇮🇳" },
    kn: { name: "Kannada", native: "ಕನ್ನಡ", flag: "🇮🇳" }
};

// ============================================
// TRANSLATIONS DATABASE
// ============================================

const translations = {
    en: {
        // Common
        app_name: "Inventory Oracle",
        loading: "Loading...",
        save: "Save",
        cancel: "Cancel",
        delete: "Delete",
        edit: "Edit",
        yes: "Yes",
        no: "No",
        ok: "OK",
        close: "Close",
        
        // Navigation
        home: "Home",
        dashboard: "Dashboard",
        business: "Business",
        farmers: "Farmers",
        fashion: "Fashion",
        pharma: "Pharma",
        profile: "Profile",
        logout: "Logout",
        
        // Messages
        welcome_back: "Welcome back",
        login_success: "Login successful",
        logout_success: "Logged out successfully",
        data_saved: "Data saved successfully",
        data_loaded: "Data loaded successfully",
        error_occurred: "An error occurred",
        network_error: "Network error. Please check your connection.",
        
        // Voice
        voice_ready: "Voice assistant ready",
        listening: "Listening...",
        not_heard: "Sorry, I could not hear you",
        processing: "Processing your request",
        
        // Business
        select_product: "Select Product",
        forecast_demand: "Forecast Demand",
        stockout_risk: "Stockout Risk",
        reorder_quantity: "Reorder Quantity",
        confidence_interval: "Confidence Interval",
        
        // Farmers
        weather_info: "Weather Information",
        storage_advice: "Storage Advice",
        market_price: "Market Price",
        sell_timing: "Best Time to Sell",
        
        // Fashion
        select_festival: "Select Festival",
        weather_condition: "Weather Condition",
        product_category: "Product Category",
        demand_prediction: "Demand Prediction",
        
        // Pharma
        expiry_tracker: "Expiry Tracker",
        reorder_alerts: "Reorder Alerts",
        waste_reduction: "Waste Reduction Tips",
        critical_expiry: "Critical Expiry"
    },
    
    hi: {
        // Common
        app_name: "इन्वेंटरी ओरेकल",
        loading: "लोड हो रहा है...",
        save: "सहेजें",
        cancel: "रद्द करें",
        delete: "हटाएं",
        edit: "संपादित करें",
        yes: "हाँ",
        no: "नहीं",
        ok: "ठीक है",
        close: "बंद करें",
        
        // Navigation
        home: "होम",
        dashboard: "डैशबोर्ड",
        business: "व्यवसाय",
        farmers: "किसान",
        fashion: "फैशन",
        pharma: "फार्मा",
        profile: "प्रोफाइल",
        logout: "लॉगआउट",
        
        // Messages
        welcome_back: "वापसी पर स्वागत है",
        login_success: "लॉगिन सफल रहा",
        logout_success: "सफलतापूर्वक लॉगआउट किया गया",
        data_saved: "डेटा सफलतापूर्वक सहेजा गया",
        data_loaded: "डेटा सफलतापूर्वक लोड किया गया",
        error_occurred: "एक त्रुटि हुई",
        network_error: "नेटवर्क त्रुटि। कृपया अपना कनेक्शन जांचें।",
        
        // Voice
        voice_ready: "वॉयस असिस्टेंट तैयार है",
        listening: "सुन रहा हूँ...",
        not_heard: "क्षमा करें, मैं आपको सुन नहीं सका",
        processing: "आपका अनुरोध संसाधित किया जा रहा है",
        
        // Business
        select_product: "उत्पाद चुनें",
        forecast_demand: "मांग का पूर्वानुमान",
        stockout_risk: "स्टॉकआउट जोखिम",
        reorder_quantity: "पुनः ऑर्डर मात्रा",
        confidence_interval: "विश्वास अंतराल",
        
        // Farmers
        weather_info: "मौसम जानकारी",
        storage_advice: "भंडारण सलाह",
        market_price: "बाजार भाव",
        sell_timing: "बेचने का सही समय",
        
        // Fashion
        select_festival: "त्योहार चुनें",
        weather_condition: "मौसम की स्थिति",
        product_category: "उत्पाद श्रेणी",
        demand_prediction: "मांग पूर्वानुमान",
        
        // Pharma
        expiry_tracker: "समाप्ति ट्रैकर",
        reorder_alerts: "पुनः ऑर्डर अलर्ट",
        waste_reduction: "अपशिष्ट कमी युक्तियाँ",
        critical_expiry: "गंभीर समाप्ति"
    },
    
    kn: {
        // Common
        app_name: "ಇನ್ವೆಂಟರಿ ಒರಾಕಲ್",
        loading: "ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
        save: "ಉಳಿಸಿ",
        cancel: "ರದ್ದುಮಾಡಿ",
        delete: "ಅಳಿಸಿ",
        edit: "ಸಂಪಾದಿಸಿ",
        yes: "ಹೌದು",
        no: "ಇಲ್ಲ",
        ok: "ಸರಿ",
        close: "ಮುಚ್ಚಿ",
        
        // Navigation
        home: "ಮುಖಪುಟ",
        dashboard: "ಡ್ಯಾಶ್ಬೋರ್ಡ್",
        business: "ವ್ಯಾಪಾರ",
        farmers: "ರೈತರು",
        fashion: "ಫ್ಯಾಷನ್",
        pharma: "ಫಾರ್ಮಾ",
        profile: "ಪ್ರೊಫೈಲ್",
        logout: "ಲಾಗೌಟ್",
        
        // Messages
        welcome_back: "ಮರಳಿ ಸ್ವಾಗತ",
        login_success: "ಲಾಗಿನ್ ಯಶಸ್ವಿಯಾಗಿದೆ",
        logout_success: "ಯಶಸ್ವಿಯಾಗಿ ಲಾಗೌಟ್ ಮಾಡಲಾಗಿದೆ",
        data_saved: "ಡೇಟಾವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಉಳಿಸಲಾಗಿದೆ",
        data_loaded: "ಡೇಟಾವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಲೋಡ್ ಮಾಡಲಾಗಿದೆ",
        error_occurred: "ದೋಷ ಸಂಭವಿಸಿದೆ",
        network_error: "ನೆಟ್ವರ್ಕ್ ದೋಷ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಸಂಪರ್ಕವನ್ನು ಪರಿಶೀಲಿಸಿ.",
        
        // Voice
        voice_ready: "ಧ್ವನಿ ಸಹಾಯಕ ಸಿದ್ಧವಾಗಿದೆ",
        listening: "ಆಲಿಸುತ್ತಿದ್ದೇನೆ...",
        not_heard: "ಕ್ಷಮಿಸಿ, ನಾನು ನಿಮ್ಮನ್ನು ಕೇಳಲಿಲ್ಲ",
        processing: "ನಿಮ್ಮ ವಿನಂತಿಯನ್ನು ಸಂಸ್ಕರಿಸಲಾಗುತ್ತಿದೆ",
        
        // Business
        select_product: "ಉತ್ಪನ್ನವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        forecast_demand: "ಬೇಡಿಕೆ ಮುನ್ಸೂಚನೆ",
        stockout_risk: "ಸ್ಟಾಕ್ ಔಟ್ ಅಪಾಯ",
        reorder_quantity: "ಮರು-ಆರ್ಡರ್ ಪ್ರಮಾಣ",
        confidence_interval: "ವಿಶ್ವಾಸಾರ್ಹ ಅಂತರ",
        
        // Farmers
        weather_info: "ಹವಾಮಾನ ಮಾಹಿತಿ",
        storage_advice: "ಸಂಗ್ರಹಣಾ ಸಲಹೆ",
        market_price: "ಮಾರುಕಟ್ಟೆ ಬೆಲೆ",
        sell_timing: "ಮಾರಾಟದ ಸೂಕ್ತ ಸಮಯ",
        
        // Fashion
        select_festival: "ಹಬ್ಬವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        weather_condition: "ಹವಾಮಾನ ಸ್ಥಿತಿ",
        product_category: "ಉತ್ಪನ್ನ ವರ್ಗ",
        demand_prediction: "ಬೇಡಿಕೆ ಮುನ್ಸೂಚನೆ",
        
        // Pharma
        expiry_tracker: "ಅವಧಿ ಮುಕ್ತಾಯ ಟ್ರ್ಯಾಕರ್",
        reorder_alerts: "ಮರು-ಆರ್ಡರ್ ಎಚ್ಚರಿಕೆಗಳು",
        waste_reduction: "ತ್ಯಾಜ್ಯ ಕಡಿತ ಸಲಹೆಗಳು",
        critical_expiry: "ಗಂಭೀರ ಅವಧಿ ಮುಕ್ತಾಯ"
    }
};

// ============================================
// VOICE ASSISTANT
// ============================================

class VoiceAssistant {
    constructor() {
        this.synth = window.speechSynthesis;
        this.recognition = null;
        this.isListening = false;
        this.initRecognition();
    }
    
    initRecognition() {
        if ('webkitSpeechRecognition' in window) {
            this.recognition = new webkitSpeechRecognition();
            this.recognition.continuous = false;
            this.recognition.interimResults = false;
            
            this.recognition.onstart = () => {
                this.isListening = true;
                this.showListeningFeedback();
            };
            
            this.recognition.onend = () => {
                this.isListening = false;
                this.hideListeningFeedback();
            };
            
            this.recognition.onerror = (event) => {
                console.error('Recognition error:', event.error);
                this.speak(this.getTranslation('not_heard'));
            };
        }
    }
    
    speak(text, lang = currentLanguage) {
        if (!voiceEnabled) return;
        if (!this.synth) {
            console.log('Speech synthesis not supported');
            return;
        }
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang === 'en' ? 'en-US' : (lang === 'hi' ? 'hi-IN' : 'kn-IN');
        utterance.rate = 0.9;
        utterance.pitch = 1;
        
        this.synth.cancel();
        this.synth.speak(utterance);
    }
    
    startListening(callback) {
        if (!this.recognition) {
            this.speak(this.getTranslation('voice_ready'));
            return;
        }
        
        const langMap = { en: 'en-US', hi: 'hi-IN', kn: 'kn-IN' };
        this.recognition.lang = langMap[currentLanguage] || 'en-US';
        this.recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            if (callback) callback(transcript);
        };
        
        this.recognition.start();
        this.speak(this.getTranslation('listening'));
    }
    
    showListeningFeedback() {
        const micButton = document.querySelector('.voice-btn, .mic-button');
        if (micButton) {
            micButton.classList.add('listening');
        }
    }
    
    hideListeningFeedback() {
        const micButton = document.querySelector('.voice-btn, .mic-button');
        if (micButton) {
            micButton.classList.remove('listening');
        }
    }
    
    getTranslation(key) {
        return translations[currentLanguage][key] || translations.en[key] || key;
    }
}

// Initialize voice assistant
const voiceAssistant = new VoiceAssistant();

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Get translation
function t(key) {
    return translations[currentLanguage][key] || translations.en[key] || key;
}

// Show toast notification
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <div class="flex items-center gap-3">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : (type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle')}"></i>
            <span>${message}</span>
        </div>
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Format date
function formatDate(date, format = 'short') {
    const d = new Date(date);
    if (format === 'short') {
        return d.toLocaleDateString(currentLanguage === 'en' ? 'en-US' : 'hi-IN');
    }
    return d.toLocaleString();
}

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0
    }).format(amount);
}

// Format number with commas
function formatNumber(num) {
    return new Intl.NumberFormat('en-IN').format(num);
}

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ============================================
// NAVIGATION FUNCTIONS
// ============================================

// Navigate to page with animation
function navigateTo(page, animate = true) {
    if (animate) {
        document.body.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            window.location.href = page;
        }, 300);
    } else {
        window.location.href = page;
    }
}

// Check authentication
function checkAuth() {
    const isLoggedIn = localStorage.getItem('is_logged_in') === 'true';
    const currentPage = window.location.pathname.split('/').pop();
    
    if (!isLoggedIn && currentPage !== 'login.html' && currentPage !== 'index.html') {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

// Logout function
function logout() {
    voiceAssistant.speak(t('logout_success'));
    localStorage.removeItem('is_logged_in');
    localStorage.removeItem('user_email');
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 500);
}

// ============================================
// LANGUAGE MANAGEMENT
// ============================================

// Change application language
function setLanguage(lang) {
    if (!translations[lang]) return;
    
    currentLanguage = lang;
    localStorage.setItem('user_language', lang);
    
    // Update all elements with data-key attribute
    document.querySelectorAll('[data-key]').forEach(el => {
        const key = el.getAttribute('data-key');
        if (translations[lang][key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translations[lang][key];
            } else {
                el.textContent = translations[lang][key];
            }
        }
    });
    
    // Update language display
    const langDisplay = document.getElementById('currentLangDisplay');
    if (langDisplay) {
        langDisplay.textContent = languageNames[lang].native;
    }
    
    // Update active state in language selector
    document.querySelectorAll('.lang-option').forEach(opt => {
        opt.classList.remove('active');
        if (opt.getAttribute('data-lang') === lang) {
            opt.classList.add('active');
        }
    });
    
    voiceAssistant.speak(translations[lang].voice_ready || 'Voice assistant ready');
    showToast(t('data_loaded'), 'success');
}

// ============================================
// ANIMATION CONTROLS
// ============================================

// Add animation to elements when they come into view
function observeAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
}

// ============================================
// THEME MANAGEMENT
// ============================================

// Toggle dark/light mode
function toggleTheme() {
    const isDark = document.body.classList.contains('dark-theme');
    if (isDark) {
        document.body.classList.remove('dark-theme');
        localStorage.setItem('theme', 'light');
    } else {
        document.body.classList.add('dark-theme');
        localStorage.setItem('theme', 'dark');
    }
}

// Load saved theme
function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
    }
}

// ============================================
// DATA MANAGEMENT (LocalStorage/IndexedDB wrapper)
// ============================================

class DataManager {
    constructor() {
        this.dbName = 'InventoryOracle';
        this.dbVersion = 1;
        this.db = null;
        this.initDB();
    }
    
    initDB() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, this.dbVersion);
            
            request.onerror = () => reject(request.error);
            request.onsuccess = () => {
                this.db = request.result;
                resolve(this.db);
            };
            
            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                
                if (!db.objectStoreNames.contains('user_data')) {
                    db.createObjectStore('user_data', { keyPath: 'id' });
                }
                if (!db.objectStoreNames.contains('predictions')) {
                    db.createObjectStore('predictions', { keyPath: 'id', autoIncrement: true });
                }
                if (!db.objectStoreNames.contains('inventory')) {
                    db.createObjectStore('inventory', { keyPath: 'id', autoIncrement: true });
                }
            };
        });
    }
    
    async saveData(storeName, data) {
        await this.initDB();
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(storeName, 'readwrite');
            const store = tx.objectStore(storeName);
            const request = store.put(data);
            
            request.onsuccess = () => resolve(true);
            request.onerror = () => reject(request.error);
        });
    }
    
    async getData(storeName, id) {
        await this.initDB();
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(storeName, 'readonly');
            const store = tx.objectStore(storeName);
            const request = store.get(id);
            
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }
    
    async getAllData(storeName) {
        await this.initDB();
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(storeName, 'readonly');
            const store = tx.objectStore(storeName);
            const request = store.getAll();
            
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }
}

// Initialize data manager
const dataManager = new DataManager();

// ============================================
// PAGE INITIALIZATION
// ============================================

// Run on every page load
document.addEventListener('DOMContentLoaded', () => {
    // Check authentication
    checkAuth();
    
    // Load theme
    loadTheme();
    
    // Initialize animations observer
    observeAnimations();
    
    // Add fade-in animation to body
    document.body.style.animation = 'fadeIn 0.5s ease';
    
    // Initialize all tooltips
    document.querySelectorAll('[data-tooltip]').forEach(el => {
        el.addEventListener('mouseenter', (e) => {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = el.getAttribute('data-tooltip');
            document.body.appendChild(tooltip);
            
            const rect = el.getBoundingClientRect();
            tooltip.style.top = `${rect.top - 30}px`;
            tooltip.style.left = `${rect.left + rect.width / 2 - tooltip.offsetWidth / 2}px`;
            
            el.addEventListener('mouseleave', () => tooltip.remove(), { once: true });
        });
    });
});

// Export for use in other files
window.t = t;
window.speak = (text) => voiceAssistant.speak(text);
window.navigateTo = navigateTo;
window.logout = logout;
window.setLanguage = setLanguage;
window.showToast = showToast;
window.formatCurrency = formatCurrency;
window.formatNumber = formatNumber;
window.formatDate = formatDate;
window.dataManager = dataManager;
window.voiceAssistant = voiceAssistant;