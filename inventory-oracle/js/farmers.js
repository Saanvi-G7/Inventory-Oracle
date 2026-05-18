// js/farmers.js - Complete Farmer Logic with Voice & Weather Integration

// ============================================
// FARMER DATA MANAGER
// ============================================

class FarmerManager {
    constructor() {
        this.currentWeather = null;
        this.crops = [];
        this.storageTips = {};
        this.marketPrices = {};
        this.chatHistory = [];
        this.init();
    }

    // Initialize farmer manager
    async init() {
        await this.loadCrops();
        await this.loadMarketPrices();
        await this.loadStorageTips();
        await this.fetchWeather();
    }

    // Load crop data for Hulkoti, Gadag region
    async loadCrops() {
        this.crops = [
            { id: 1, name: "Tomato", name_hi: "टमाटर", name_kn: "ಟೊಮೇಟೊ", season: "Kharif", storageLife: 7, unit: "kg", basePrice: 30 },
            { id: 2, name: "Onion", name_hi: "प्याज", name_kn: "ಈರುಳ್ಳಿ", season: "Rabi", storageLife: 60, unit: "kg", basePrice: 25 },
            { id: 3, name: "Chilli", name_hi: "मिर्च", name_kn: "ಮೆಣಸಿನಕಾಯಿ", season: "Kharif", storageLife: 30, unit: "kg", basePrice: 80 },
            { id: 4, name: "Wheat", name_hi: "गेहूं", name_kn: "ಗೋಧಿ", season: "Rabi", storageLife: 365, unit: "quintal", basePrice: 2500 },
            { id: 5, name: "Rice", name_hi: "चावल", name_kn: "ಅಕ್ಕಿ", season: "Kharif", storageLife: 365, unit: "quintal", basePrice: 3500 },
            { id: 6, name: "Jowar", name_hi: "ज्वार", name_kn: "ಜೋಳ", season: "Kharif", storageLife: 300, unit: "quintal", basePrice: 2800 },
            { id: 7, name: "Cotton", name_hi: "कपास", name_kn: "ಹತ್ತಿ", season: "Kharif", storageLife: 365, unit: "quintal", basePrice: 6500 },
            { id: 8, name: "Groundnut", name_hi: "मूंगफली", name_kn: "ಕಡಲೆಕಾಯಿ", season: "Kharif", storageLife: 180, unit: "quintal", basePrice: 5500 }
        ];
    }

    // Load market prices (simulated with real-time trends)
    async loadMarketPrices() {
        // Base prices with seasonal variations
        const today = new Date();
        const month = today.getMonth();
        
        for (const crop of this.crops) {
            let multiplier = 1.0;
            
            // Seasonal price variations
            if (crop.name === "Tomato" && (month === 5 || month === 6)) multiplier = 1.5;
            if (crop.name === "Onion" && (month === 2 || month === 3)) multiplier = 1.4;
            if (crop.name === "Chilli" && (month === 10 || month === 11)) multiplier = 1.6;
            if (crop.name === "Wheat" && month === 3) multiplier = 0.8;
            if (crop.name === "Cotton" && (month === 9 || month === 10)) multiplier = 1.3;
            
            // Add random variation
            const variation = 0.9 + Math.random() * 0.2;
            const finalPrice = Math.round(crop.basePrice * multiplier * variation);
            
            this.marketPrices[crop.id] = {
                price: finalPrice,
                unit: crop.unit,
                trend: multiplier > 1 ? "up" : (multiplier < 0.9 ? "down" : "stable"),
                lastUpdated: new Date().toISOString()
            };
        }
    }

    // Load storage tips based on crop and weather
    async loadStorageTips() {
        this.storageTips = {
            default: {
                en: "Store in cool, dry place away from direct sunlight. Use proper containers to prevent pest infestation.",
                hi: "ठंडी, सूखी जगह पर धूप से दूर रखें। कीटों से बचाने के लिए उचित कंटेनर का उपयोग करें।",
                kn: "ತಂಪಾದ, ಶುಷ್ಕ ಸ್ಥಳದಲ್ಲಿ ನೇರ ಸೂರ್ಯನ ಬೆಳಕಿನಿಂದ ದೂರವಿರಿಸಿ. ಕೀಟಗಳನ್ನು ತಡೆಯಲು ಸೂಕ್ತವಾದ ಕಂಟೇನರ್ಗಳನ್ನು ಬಳಸಿ."
            },
            high_humidity: {
                en: "High humidity detected! Use moisture-absorbing materials like silica gel. Ensure proper ventilation. Consider using neem leaves to prevent fungal growth.",
                hi: "उच्च आर्द्रता! सिलिका जेल जैसी नमी सोखने वाली सामग्री का उपयोग करें। उचित वेंटिलेशन सुनिश्चित करें। फंगल वृद्धि को रोकने के लिए नीम के पत्तों का उपयोग करें।",
                kn: "ಹೆಚ್ಚಿನ ತೇವಾಂಶ ಪತ್ತೆಯಾಗಿದೆ! ಸಿಲಿಕಾ ಜೆಲ್ ನಂತಹ ತೇವಾಂಶ-ಹೀರಿಕೊಳ್ಳುವ ವಸ್ತುಗಳನ್ನು ಬಳಸಿ. ಸರಿಯಾದ ವಾತಾಯನವನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ. ಶಿಲೀಂಧ್ರ ಬೆಳವಣಿಗೆಯನ್ನು ತಡೆಯಲು ಬೇವಿನ ಎಲೆಗಳನ್ನು ಬಳಸಿ."
            },
            high_temp: {
                en: "High temperature! Store in a cooler location. Consider evaporative cooling methods. Reduce storage time for perishable crops.",
                hi: "उच्च तापमान! ठंडे स्थान पर स्टोर करें। बाष्पीकरणीय शीतलन विधियों पर विचार करें। नाशपाती फसलों के लिए भंडारण समय कम करें।",
                kn: "ಹೆಚ್ಚಿನ ತಾಪಮಾನ! ತಂಪಾದ ಸ್ಥಳದಲ್ಲಿ ಸಂಗ್ರಹಿಸಿ. ಆವಿಯಾಗುವ ತಂಪಾಗಿಸುವ ವಿಧಾನಗಳನ್ನು ಪರಿಗಣಿಸಿ. ಹಾಳಾಗುವ ಬೆಳೆಗಳಿಗೆ ಸಂಗ್ರಹಣಾ ಸಮಯವನ್ನು ಕಡಿಮೆ ಮಾಡಿ."
            },
            grains: {
                en: "For grains: Store in airtight containers. Use fumigation tablets if storing long-term. Keep away from walls to prevent moisture absorption.",
                hi: "अनाज के लिए: एयरटाइट कंटेनर में स्टोर करें। लंबे समय तक भंडारण के लिए फ्यूमिगेशन टैबलेट का उपयोग करें। नमी अवशोषण से बचाने के लिए दीवारों से दूर रखें।",
                kn: "ಧಾನ್ಯಗಳಿಗೆ: ಗಾಳಿಯಾಡದ ಕಂಟೇನರ್ಗಳಲ್ಲಿ ಸಂಗ್ರಹಿಸಿ. ದೀರ್ಘಕಾಲ ಸಂಗ್ರಹಿಸಲು ಫ್ಯೂಮಿಗೇಷನ್ ಮಾತ್ರೆಗಳನ್ನು ಬಳಸಿ. ತೇವಾಂಶ ಹೀರಿಕೊಳ್ಳುವಿಕೆಯನ್ನು ತಡೆಯಲು ಗೋಡೆಗಳಿಂದ ದೂರವಿರಿಸಿ."
            },
            vegetables: {
                en: "For vegetables: Store in ventilated crates. Remove damaged produce immediately. Use within 5-7 days for best quality.",
                hi: "सब्जियों के लिए: हवादार टोकरियों में स्टोर करें। क्षतिग्रस्त उपज को तुरंत हटा दें। सर्वोत्तम गुणवत्ता के लिए 5-7 दिनों के भीतर उपयोग करें।",
                kn: "ತರಕಾರಿಗಳಿಗೆ: ಗಾಳಿ ಇರುವ ಕ್ರೇಟ್ಗಳಲ್ಲಿ ಸಂಗ್ರಹಿಸಿ. ಹಾನಿಗೊಳಗಾದ ಉತ್ಪನ್ನಗಳನ್ನು ತಕ್ಷಣ ತೆಗೆದುಹಾಕಿ. ಉತ್ತಮ ಗುಣಮಟ್ಟಕ್ಕಾಗಿ 5-7 ದಿನಗಳಲ್ಲಿ ಬಳಸಿ."
            }
        };
    }

    // Fetch weather from OpenWeatherMap API
    async fetchWeather() {
        const city = 'Gadag';
        const apiKey = '8dc3ae81add7476d788d1a87f44594f0';
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
        
        try {
            const response = await fetch(url);
            const data = await response.json();
            
            if (data.cod === 200) {
                this.currentWeather = {
                    temp: Math.round(data.main.temp),
                    humidity: data.main.humidity,
                    condition: data.weather[0].main,
                    description: data.weather[0].description,
                    windSpeed: data.wind.speed,
                    icon: data.weather[0].icon,
                    feelsLike: Math.round(data.main.feels_like)
                };
            } else {
                throw new Error('Weather API error');
            }
        } catch (error) {
            console.error('Weather fetch failed:', error);
            // Fallback weather data for Hulkoti, Gadag
            this.currentWeather = {
                temp: 28,
                humidity: 65,
                condition: "Clear",
                description: "clear sky",
                windSpeed: 12,
                feelsLike: 27
            };
        }
        
        return this.currentWeather;
    }

    // Get weather-based storage advice
    getStorageAdvice(cropId = null) {
        const weather = this.currentWeather;
        let adviceKey = "default";
        
        if (weather.humidity > 75) {
            adviceKey = "high_humidity";
        } else if (weather.temp > 35) {
            adviceKey = "high_temp";
        }
        
        const crop = cropId ? this.crops.find(c => c.id === cropId) : null;
        if (crop && (crop.name === "Wheat" || crop.name === "Rice" || crop.name === "Jowar")) {
            adviceKey = "grains";
        } else if (crop && (crop.name === "Tomato" || crop.name === "Onion" || crop.name === "Chilli")) {
            adviceKey = "vegetables";
        }
        
        return {
            advice: this.storageTips[adviceKey],
            weather: weather,
            cropSpecific: crop ? this.getCropSpecificAdvice(crop) : null
        };
    }

    // Get crop-specific advice
    getCropSpecificAdvice(crop) {
        const advice = {
            Tomato: {
                en: `Tomatoes last ${crop.storageLife} days in good condition. Store at room temperature, not in refrigerator. Remove stems before storage.`,
                hi: `टमाटर अच्छी स्थिति में ${crop.storageLife} दिनों तक चलते हैं। रेफ्रिजरेटर में नहीं, कमरे के तापमान पर स्टोर करें। भंडारण से पहले तने हटा दें।`,
                kn: `ಟೊಮೇಟೊಗಳು ಉತ್ತಮ ಸ್ಥಿತಿಯಲ್ಲಿ ${crop.storageLife} ದಿನಗಳವರೆಗೆ ಇರುತ್ತವೆ. ರೆಫ್ರಿಜರೇಟರ್ನಲ್ಲಿ ಅಲ್ಲ, ಕೋಣೆಯ ಉಷ್ಣಾಂಶದಲ್ಲಿ ಸಂಗ್ರಹಿಸಿ. ಸಂಗ್ರಹಿಸುವ ಮೊದಲು ಕಾಂಡಗಳನ್ನು ತೆಗೆದುಹಾಕಿ.`
            },
            Onion: {
                en: `Onions can be stored for ${crop.storageLife} days. Keep in mesh bags in a dry, dark place. Don't store with potatoes.`,
                hi: `प्याज को ${crop.storageLife} दिनों तक संग्रहीत किया जा सकता है। सूखी, अंधेरी जगह में जाली बैग में रखें। आलू के साथ स्टोर न करें।`,
                kn: `ಈರುಳ್ಳಿಯನ್ನು ${crop.storageLife} ದಿನಗಳವರೆಗೆ ಸಂಗ್ರಹಿಸಬಹುದು. ಒಣ, ಕತ್ತಲೆಯ ಸ್ಥಳದಲ್ಲಿ ಜಾಲರಿ ಚೀಲಗಳಲ್ಲಿ ಇರಿಸಿ. ಆಲೂಗಡ್ಡೆಯೊಂದಿಗೆ ಸಂಗ್ರಹಿಸಬೇಡಿ.`
            },
            default: {
                en: `${crop.name} can be stored for approximately ${crop.storageLife} days under optimal conditions. Check regularly for signs of spoilage.`,
                hi: `${crop.name_hi} को इष्टतम स्थितियों में लगभग ${crop.storageLife} दिनों तक संग्रहीत किया जा सकता है। खराब होने के संकेतों के लिए नियमित रूप से जांच करें।`,
                kn: `${crop.name_kn} ಅನ್ನು ಸೂಕ್ತ ಪರಿಸ್ಥಿತಿಗಳಲ್ಲಿ ಸರಿಸುಮಾರು ${crop.storageLife} ದಿನಗಳವರೆಗೆ ಸಂಗ್ರಹಿಸಬಹುದು. ಹಾಳಾಗುವಿಕೆಯ ಚಿಹ್ನೆಗಳಿಗಾಗಿ ನಿಯಮಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ.`
            }
        };
        
        return advice[crop.name] || advice.default;
    }

    // Get market price for a crop
    getMarketPrice(cropId) {
        const price = this.marketPrices[cropId];
        const crop = this.crops.find(c => c.id === cropId);
        
        if (!price || !crop) return null;
        
        let trendText = "";
        if (price.trend === "up") trendText = "prices are rising";
        else if (price.trend === "down") trendText = "prices are falling";
        else trendText = "prices are stable";
        
        return {
            crop: crop,
            price: price.price,
            unit: price.unit,
            trend: price.trend,
            trendText: trendText,
            lastUpdated: price.lastUpdated
        };
    }

    // Get best selling time advice
    getBestSellingTime(cropId) {
        const crop = this.crops.find(c => c.id === cropId);
        const price = this.marketPrices[cropId];
        const month = new Date().getMonth();
        
        let advice = "";
        let urgency = "normal";
        
        if (crop.name === "Tomato" && price.trend === "up") {
            advice = "Sell in the next 3-5 days for best prices";
            urgency = "high";
        } else if (crop.name === "Onion" && month >= 1 && month <= 3) {
            advice = "Hold for 2-3 weeks, prices expected to rise";
            urgency = "low";
        } else if (crop.name === "Chilli" && price.trend === "down") {
            advice = "Sell immediately to avoid further price drop";
            urgency = "high";
        } else if (price.trend === "up") {
            advice = "Prices are rising. Consider holding for 1 week";
            urgency = "medium";
        } else if (price.trend === "down") {
            advice = "Prices are falling. Sell within 1 week";
            urgency = "high";
        } else {
            advice = "Market is stable. You can sell now or hold for 2 weeks";
            urgency = "low";
        }
        
        return {
            crop: crop,
            advice: advice,
            urgency: urgency,
            currentPrice: price.price,
            unit: price.unit
        };
    }

    // Process voice command
    processVoiceCommand(command, language = 'en') {
        const lowerCommand = command.toLowerCase();
        let response = "";
        let crop = null;
        let quantity = null;
        
        // Extract crop name
        for (const c of this.crops) {
            if (lowerCommand.includes(c.name.toLowerCase()) || 
                (language === 'hi' && lowerCommand.includes(c.name_hi.toLowerCase())) ||
                (language === 'kn' && lowerCommand.includes(c.name_kn.toLowerCase()))) {
                crop = c;
                break;
            }
        }
        
        // Extract quantity
        const numbers = command.match(/\d+/g);
        if (numbers) {
            quantity = parseInt(numbers[0]);
        }
        
        // Determine intent
        if (lowerCommand.includes('storage') || lowerCommand.includes('store') || 
            lowerCommand.includes('भंडारण') || lowerCommand.includes('ಸಂಗ್ರಹ')) {
            const storageAdvice = this.getStorageAdvice(crop ? crop.id : null);
            response = storageAdvice.advice[language];
            if (crop && storageAdvice.cropSpecific) {
                response += " " + storageAdvice.cropSpecific[language];
            }
        }
        else if (lowerCommand.includes('price') || lowerCommand.includes('rate') || 
                 lowerCommand.includes('भाव') || lowerCommand.includes('ದರ')) {
            if (crop) {
                const priceInfo = this.getMarketPrice(crop.id);
                if (priceInfo) {
                    response = `${crop[`name_${language}`]} price is ₹${priceInfo.price} per ${priceInfo.unit}. ${priceInfo.trendText}.`;
                } else {
                    response = `Sorry, price information for ${crop.name} is not available.`;
                }
            } else {
                response = "Which crop price would you like to know?";
            }
        }
        else if (lowerCommand.includes('sell') || lowerCommand.includes('बेच') || lowerCommand.includes('ಮಾರಾಟ')) {
            if (crop) {
                const sellAdvice = this.getBestSellingTime(crop.id);
                response = `For ${crop[`name_${language}`]}: ${sellAdvice.advice}. Current price is ₹${sellAdvice.currentPrice} per ${sellAdvice.unit}.`;
            } else {
                response = "Tell me which crop you want to sell.";
            }
        }
        else if (lowerCommand.includes('weather') || lowerCommand.includes('मौसम') || lowerCommand.includes('ಹವಾಮಾನ')) {
            const weather = this.currentWeather;
            response = `Current weather: ${weather.description}, temperature ${weather.temp}°C, feels like ${weather.feelsLike}°C, humidity ${weather.humidity}%.`;
        }
        else {
            response = `I can help with crop storage advice, market prices, and selling timing. Try saying "${crop ? crop.name : 'tomato'} storage advice" or "${crop ? crop.name : 'onion'} price".`;
        }
        
        // Add quantity information if provided
        if (quantity && crop) {
            response += ` You mentioned ${quantity} ${crop.unit} of ${crop[`name_${language}`]}.`;
        }
        
        // Store in chat history
        this.chatHistory.push({
            user: command,
            response: response,
            timestamp: new Date().toISOString(),
            language: language
        });
        
        return response;
    }

    // Get chat history
    getChatHistory(limit = 50) {
        return this.chatHistory.slice(-limit);
    }

    // Clear chat history
    clearChatHistory() {
        this.chatHistory = [];
    }

    // Get all crops
    getAllCrops() {
        return this.crops;
    }

    // Get current weather
    getCurrentWeather() {
        return this.currentWeather;
    }

    // Refresh weather data
    async refreshWeather() {
        await this.fetchWeather();
        return this.currentWeather;
    }

    // Refresh market prices
    async refreshMarketPrices() {
        await this.loadMarketPrices();
        return this.marketPrices;
    }
}

// ============================================
// EXPORT AND INITIALIZE
// ============================================

const farmerManager = new FarmerManager();

// Export for use in pages
window.farmerManager = farmerManager;