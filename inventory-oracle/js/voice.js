// js/voice.js - Complete Voice Assistant with English, Hindi, Kannada Support

// ============================================
// VOICE ASSISTANT CLASS
// ============================================

class VoiceAssistant {
    constructor() {
        this.synth = window.speechSynthesis;
        this.recognition = null;
        this.isListening = false;
        this.currentLanguage = localStorage.getItem('user_language') || 'en';
        this.isEnabled = localStorage.getItem('voice_enabled') !== 'false';
        this.autoSpeak = localStorage.getItem('auto_speak_enabled') === 'true';
        this.voices = [];
        this.init();
    }

    // Initialize voice assistant
    async init() {
        await this.loadVoices();
        this.initRecognition();
        this.setupPageReading();
    }

    // Load available voices
    loadVoices() {
        return new Promise((resolve) => {
            if (this.synth.getVoices().length) {
                this.voices = this.synth.getVoices();
                resolve(this.voices);
            } else {
                this.synth.onvoiceschanged = () => {
                    this.voices = this.synth.getVoices();
                    resolve(this.voices);
                };
            }
        });
    }

    // Initialize speech recognition
    initRecognition() {
        if ('webkitSpeechRecognition' in window) {
            this.recognition = new webkitSpeechRecognition();
            this.recognition.continuous = false;
            this.recognition.interimResults = false;
            this.recognition.maxAlternatives = 1;

            this.recognition.onstart = () => {
                this.isListening = true;
                this.showListeningFeedback(true);
                console.log('Voice recognition started');
            };

            this.recognition.onend = () => {
                this.isListening = false;
                this.showListeningFeedback(false);
                console.log('Voice recognition ended');
            };

            this.recognition.onerror = (event) => {
                console.error('Recognition error:', event.error);
                this.isListening = false;
                this.showListeningFeedback(false);
                let errorMsg = "";
                switch (event.error) {
                    case 'no-speech':
                        errorMsg = this.getTranslation("no_speech");
                        break;
                    case 'audio-capture':
                        errorMsg = this.getTranslation("no_microphone");
                        break;
                    case 'not-allowed':
                        errorMsg = this.getTranslation("mic_not_allowed");
                        break;
                    default:
                        errorMsg = this.getTranslation("voice_error");
                }
                this.speak(errorMsg);
            };

            this.recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                console.log('Recognized:', transcript);
                this.processCommand(transcript);
            };
        } else {
            console.warn('Speech recognition not supported');
        }
    }

    // Get translation for voice messages
    getTranslation(key) {
        const translations = {
            en: {
                listening: "I'm listening...",
                no_speech: "I didn't hear anything. Please try again.",
                no_microphone: "No microphone found. Please check your device.",
                mic_not_allowed: "Microphone access denied. Please allow microphone access.",
                voice_error: "Sorry, I encountered an error. Please try again.",
                processing: "Processing your request...",
                help: "You can ask me about inventory, sales forecasts, crop storage, medicine expiry, or festival demand. Try saying 'show me business dashboard' or 'tomato storage advice'."
            },
            hi: {
                listening: "मैं सुन रहा हूँ...",
                no_speech: "मुझे कुछ सुनाई नहीं दिया। कृपया पुनः प्रयास करें।",
                no_microphone: "कोई माइक्रोफोन नहीं मिला। कृपया अपने डिवाइस की जाँच करें।",
                mic_not_allowed: "माइक्रोफोन एक्सेस अस्वीकृत। कृपया माइक्रोफोन एक्सेस की अनुमति दें।",
                voice_error: "क्षमा करें, एक त्रुटि हुई। कृपया पुनः प्रयास करें।",
                processing: "आपका अनुरोध संसाधित किया जा रहा है...",
                help: "आप मुझसे इन्वेंट्री, बिक्री पूर्वानुमान, फसल भंडारण, दवा समाप्ति, या त्योहार मांग के बारे में पूछ सकते हैं। 'मुझे व्यवसाय डैशबोर्ड दिखाएं' या 'टमाटर भंडारण सलाह' कहकर देखें।"
            },
            kn: {
                listening: "ನಾನು ಕೇಳುತ್ತಿದ್ದೇನೆ...",
                no_speech: "ನನಗೆ ಏನೂ ಕೇಳಿಸಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
                no_microphone: "ಮೈಕ್ರೊಫೋನ್ ಕಂಡುಬಂದಿಲ್ಲ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಸಾಧನವನ್ನು ಪರಿಶೀಲಿಸಿ.",
                mic_not_allowed: "ಮೈಕ್ರೊಫೋನ್ ಪ್ರವೇಶವನ್ನು ನಿರಾಕರಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಮೈಕ್ರೊಫೋನ್ ಪ್ರವೇಶವನ್ನು ಅನುಮತಿಸಿ.",
                voice_error: "ಕ್ಷಮಿಸಿ, ದೋಷ ಸಂಭವಿಸಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
                processing: "ನಿಮ್ಮ ವಿನಂತಿಯನ್ನು ಸಂಸ್ಕರಿಸಲಾಗುತ್ತಿದೆ...",
                help: "ನೀವು ನನ್ನನ್ನು ಇನ್ವೆಂಟರಿ, ಮಾರಾಟ ಮುನ್ಸೂಚನೆ, ಬೆಳೆ ಸಂಗ್ರಹಣೆ, ಔಷಧಿ ಅವಧಿ ಮುಕ್ತಾಯ, ಅಥವಾ ಹಬ್ಬದ ಬೇಡಿಕೆಯ ಬಗ್ಗೆ ಕೇಳಬಹುದು. 'ನನಗೆ ವ್ಯಾಪಾರ ಡ್ಯಾಶ್ಬೋರ್ಡ್ ತೋರಿಸು' ಅಥವಾ 'ಟೊಮೇಟೊ ಸಂಗ್ರಹಣಾ ಸಲಹೆ' ಎಂದು ಪ್ರಯತ್ನಿಸಿ."
            }
        };
        return translations[this.currentLanguage][key] || translations.en[key] || key;
    }

    // Speak text
    speak(text, lang = null, rate = 0.9) {
        if (!this.isEnabled) return;
        if (!this.synth) {
            console.warn('Speech synthesis not supported');
            return;
        }

        const useLang = lang || this.currentLanguage;
        const utterance = new SpeechSynthesisUtterance(text);
        
        // Set language
        switch(useLang) {
            case 'hi':
                utterance.lang = 'hi-IN';
                break;
            case 'kn':
                utterance.lang = 'kn-IN';
                break;
            default:
                utterance.lang = 'en-US';
        }
        
        utterance.rate = rate;
        utterance.pitch = 1;
        
        // Try to find a matching voice
        const voice = this.voices.find(v => v.lang.startsWith(utterance.lang.split('-')[0]));
        if (voice) utterance.voice = voice;
        
        this.synth.cancel();
        this.synth.speak(utterance);
    }

    // Start listening for voice commands
    startListening() {
        if (!this.recognition) {
            this.speak(this.getTranslation("voice_error"));
            return;
        }
        
        if (this.isListening) {
            this.recognition.stop();
            setTimeout(() => this.startListening(), 100);
            return;
        }
        
        // Set recognition language
        switch(this.currentLanguage) {
            case 'hi':
                this.recognition.lang = 'hi-IN';
                break;
            case 'kn':
                this.recognition.lang = 'kn-IN';
                break;
            default:
                this.recognition.lang = 'en-US';
        }
        
        this.recognition.start();
        this.speak(this.getTranslation("listening"));
    }

    // Stop listening
    stopListening() {
        if (this.recognition && this.isListening) {
            this.recognition.stop();
        }
    }

    // Process voice command
    async processCommand(command) {
        const lowerCommand = command.toLowerCase();
        console.log('Processing command:', lowerCommand);
        
        this.speak(this.getTranslation("processing"));
        
        // Navigation commands
        if (lowerCommand.includes('dashboard') || lowerCommand.includes('home')) {
            this.navigateTo('dashboard.html');
            return;
        }
        if (lowerCommand.includes('business') || lowerCommand.includes('sales') || lowerCommand.includes('inventory')) {
            this.navigateTo('business.html');
            return;
        }
        if (lowerCommand.includes('farmer') || lowerCommand.includes('crop') || lowerCommand.includes('kisaan')) {
            this.navigateTo('farmers.html');
            return;
        }
        if (lowerCommand.includes('fashion') || lowerCommand.includes('clothing') || lowerCommand.includes('festival')) {
            this.navigateTo('fashion.html');
            return;
        }
        if (lowerCommand.includes('pharma') || lowerCommand.includes('medicine') || lowerCommand.includes('expiry')) {
            this.navigateTo('pharma.html');
            return;
        }
        if (lowerCommand.includes('profile') || lowerCommand.includes('settings')) {
            this.navigateTo('profile.html');
            return;
        }
        if (lowerCommand.includes('logout') || lowerCommand.includes('sign out')) {
            if (window.logout) window.logout();
            return;
        }
        
        // Help command
        if (lowerCommand.includes('help') || lowerCommand.includes('what can you do')) {
            this.speak(this.getTranslation("help"));
            return;
        }
        
        // Business-specific commands (if on business page)
        if (window.location.pathname.includes('business.html')) {
            this.handleBusinessCommand(command);
            return;
        }
        
        // Farmer-specific commands (if on farmers page)
        if (window.location.pathname.includes('farmers.html')) {
            this.handleFarmerCommand(command);
            return;
        }
        
        // Fashion-specific commands (if on fashion page)
        if (window.location.pathname.includes('fashion.html')) {
            this.handleFashionCommand(command);
            return;
        }
        
        // Pharma-specific commands (if on pharma page)
        if (window.location.pathname.includes('pharma.html')) {
            this.handlePharmaCommand(command);
            return;
        }
        
        // Default response
        this.speak(this.getTranslation("help"));
    }

    // Handle business page commands
    handleBusinessCommand(command) {
        const lowerCommand = command.toLowerCase();
        
        if (lowerCommand.includes('predict') || lowerCommand.includes('forecast')) {
            const predictBtn = document.querySelector('#runPredictionBtn, [onclick*="runPrediction"]');
            if (predictBtn) predictBtn.click();
            else this.speak("Please select a product first");
        } else if (lowerCommand.includes('report') || lowerCommand.includes('download')) {
            const reportBtn = document.querySelector('#downloadReportBtn, [onclick*="downloadReport"]');
            if (reportBtn) reportBtn.click();
        } else {
            this.speak("On the business page, you can say 'predict' to run forecast, or 'download report' to save the report.");
        }
    }

    // Handle farmer page commands
    handleFarmerCommand(command) {
        // This will be handled by the farmers page's own voice processor
        if (window.farmerManager) {
            const response = farmerManager.processVoiceCommand(command, this.currentLanguage);
            this.speak(response);
        } else {
            this.speak("Farmer assistant is ready. You can ask about crop storage, prices, or weather.");
        }
    }

    // Handle fashion page commands
    handleFashionCommand(command) {
        const lowerCommand = command.toLowerCase();
        
        if (lowerCommand.includes('diwali') || lowerCommand.includes('festival')) {
            const festivalSelect = document.querySelector('#festivalSelect, select');
            if (festivalSelect && lowerCommand.includes('diwali')) {
                festivalSelect.value = 'Diwali';
                festivalSelect.dispatchEvent(new Event('change'));
                this.speak("Selected Diwali festival");
            }
        } else if (lowerCommand.includes('predict') || lowerCommand.includes('forecast')) {
            const predictBtn = document.querySelector('#predictBtn, [onclick*="updatePrediction"]');
            if (predictBtn) predictBtn.click();
        } else {
            this.speak("On the fashion page, you can ask about specific festivals like Diwali, or say 'predict' to get demand forecast.");
        }
    }

    // Handle pharma page commands
    handlePharmaCommand(command) {
        const lowerCommand = command.toLowerCase();
        
        if (lowerCommand.includes('expiry') || lowerCommand.includes('expiring')) {
            const expirySection = document.querySelector('#expiryAlerts, .expiry-card');
            if (expirySection) {
                this.speak("Showing medicines that are expiring soon.");
                expirySection.scrollIntoView({ behavior: 'smooth' });
            }
        } else if (lowerCommand.includes('reorder') || lowerCommand.includes('low stock')) {
            const reorderSection = document.querySelector('#reorderList, .reorder-section');
            if (reorderSection) {
                this.speak("Showing medicines that need reorder.");
                reorderSection.scrollIntoView({ behavior: 'smooth' });
            }
        } else {
            this.speak("On the pharma page, you can ask about expiring medicines or low stock items.");
        }
    }

    // Navigate to page
    navigateTo(page) {
        this.speak(`Opening ${page.replace('.html', '')}`);
        setTimeout(() => {
            window.location.href = page;
        }, 500);
    }

    // Show/hide listening feedback
    showListeningFeedback(isListening) {
        const micButton = document.querySelector('.voice-btn, .mic-button, [onclick*="startVoiceInput"]');
        if (micButton) {
            if (isListening) {
                micButton.classList.add('listening');
                micButton.style.animation = 'pulseGlow 1.5s infinite';
            } else {
                micButton.classList.remove('listening');
                micButton.style.animation = '';
            }
        }
        
        // Also update status text if exists
        const statusEl = document.getElementById('voiceStatus');
        if (statusEl) {
            statusEl.innerHTML = isListening ? 
                '<i class="fas fa-circle text-red-500 text-xs animate-pulse"></i> Listening...' : 
                '<i class="fas fa-circle text-green-500 text-xs"></i> Ready';
        }
    }

    // Setup automatic reading of page content
    setupPageReading() {
        if (!this.autoSpeak) return;
        
        // Read page title and main heading on load
        setTimeout(() => {
            const title = document.querySelector('h1, .page-title');
            if (title) {
                this.speak(title.innerText);
            }
        }, 500);
    }

    // Read prediction results automatically
    readPredictionResult(text) {
        if (this.autoSpeak) {
            this.speak(text);
        }
    }

    // Set language
    setLanguage(lang) {
        this.currentLanguage = lang;
        localStorage.setItem('user_language', lang);
    }

    // Enable/disable voice
    setEnabled(enabled) {
        this.isEnabled = enabled;
        localStorage.setItem('voice_enabled', enabled);
    }

    // Enable/disable auto-speak
    setAutoSpeak(enabled) {
        this.autoSpeak = enabled;
        localStorage.setItem('auto_speak_enabled', enabled);
    }
}

// ============================================
// GLOBAL VOICE BUTTON HANDLER
// ============================================

// Initialize voice assistant
const voiceAssistant = new VoiceAssistant();

// Add voice to all buttons (optional)
function addVoiceToButtons() {
    const buttons = document.querySelectorAll('button, .clickable-card, [role="button"]');
    buttons.forEach(button => {
        if (!button.hasAttribute('data-voice-added')) {
            button.setAttribute('data-voice-added', 'true');
            const originalOnClick = button.onclick;
            button.onclick = function(e) {
                const text = button.getAttribute('data-voice-text') || 
                            button.innerText || 
                            button.getAttribute('aria-label');
                if (text && text.length < 50 && voiceAssistant.isEnabled) {
                    voiceAssistant.speak(text);
                }
                if (originalOnClick) originalOnClick.call(this, e);
            };
        }
    });
}

// Export for use in pages
window.voiceAssistant = voiceAssistant;
window.addVoiceToButtons = addVoiceToButtons;

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    addVoiceToButtons();
});