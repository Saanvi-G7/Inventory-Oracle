// js/weather.js - Weather API Integration for Hulkoti, Gadag

// ============================================
// WEATHER API CONFIGURATION
// ============================================

const WEATHER_CONFIG = {
    apiKey: '8dc3ae81add7476d788d1a87f44594f0',
    baseUrl: 'https://api.openweathermap.org/data/2.5',
    city: 'Gadag',
    state: 'Karnataka',
    country: 'IN',
    units: 'metric'
};

// ============================================
// WEATHER MANAGER CLASS
// ============================================

class WeatherManager {
    constructor() {
        this.currentWeather = null;
        this.forecast = [];
        this.lastUpdated = null;
        this.isLoading = false;
        this.error = null;
        this.init();
    }

    // Initialize weather manager
    async init() {
        await this.fetchCurrentWeather();
        await this.fetchForecast();
        this.startAutoRefresh();
    }

    // Fetch current weather
    async fetchCurrentWeather() {
        this.isLoading = true;
        this.error = null;
        
        try {
            const url = `${WEATHER_CONFIG.baseUrl}/weather?q=${WEATHER_CONFIG.city},${WEATHER_CONFIG.country}&appid=${WEATHER_CONFIG.apiKey}&units=${WEATHER_CONFIG.units}`;
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(`Weather API error: ${response.status}`);
            }
            
            const data = await response.json();
            
            this.currentWeather = {
                temp: Math.round(data.main.temp),
                feelsLike: Math.round(data.main.feels_like),
                tempMin: Math.round(data.main.temp_min),
                tempMax: Math.round(data.main.temp_max),
                humidity: data.main.humidity,
                pressure: data.main.pressure,
                windSpeed: data.wind.speed,
                windDeg: data.wind.deg,
                condition: data.weather[0].main,
                description: data.weather[0].description,
                icon: data.weather[0].icon,
                sunrise: new Date(data.sys.sunrise * 1000),
                sunset: new Date(data.sys.sunset * 1000),
                city: data.name,
                country: data.sys.country
            };
            
            this.lastUpdated = new Date();
            this.isLoading = false;
            
            // Trigger weather update event
            this.dispatchWeatherEvent('weather-updated', this.currentWeather);
            
            return this.currentWeather;
        } catch (error) {
            console.error('Failed to fetch weather:', error);
            this.error = error.message;
            this.isLoading = false;
            
            // Return fallback weather data for Hulkoti, Gadag
            this.currentWeather = this.getFallbackWeather();
            return this.currentWeather;
        }
    }

    // Fetch 5-day forecast
    async fetchForecast() {
        try {
            const url = `${WEATHER_CONFIG.baseUrl}/forecast?q=${WEATHER_CONFIG.city},${WEATHER_CONFIG.country}&appid=${WEATHER_CONFIG.apiKey}&units=${WEATHER_CONFIG.units}`;
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(`Forecast API error: ${response.status}`);
            }
            
            const data = await response.json();
            
            // Process forecast (group by day)
            const dailyForecast = {};
            for (const item of data.list) {
                const date = new Date(item.dt * 1000);
                const dateKey = date.toISOString().split('T')[0];
                
                if (!dailyForecast[dateKey]) {
                    dailyForecast[dateKey] = {
                        date: dateKey,
                        temps: [],
                        humidity: [],
                        conditions: [],
                        icons: []
                    };
                }
                
                dailyForecast[dateKey].temps.push(item.main.temp);
                dailyForecast[dateKey].humidity.push(item.main.humidity);
                dailyForecast[dateKey].conditions.push(item.weather[0].main);
                dailyForecast[dateKey].icons.push(item.weather[0].icon);
            }
            
            // Calculate daily averages
            this.forecast = Object.values(dailyForecast).slice(0, 5).map(day => ({
                date: day.date,
                tempMin: Math.round(Math.min(...day.temps)),
                tempMax: Math.round(Math.max(...day.temps)),
                tempAvg: Math.round(day.temps.reduce((a, b) => a + b, 0) / day.temps.length),
                humidity: Math.round(day.humidity.reduce((a, b) => a + b, 0) / day.humidity.length),
                condition: this.getMostFrequent(day.conditions),
                icon: day.icons[0]
            }));
            
            this.dispatchWeatherEvent('forecast-updated', this.forecast);
            return this.forecast;
        } catch (error) {
            console.error('Failed to fetch forecast:', error);
            this.forecast = this.getFallbackForecast();
            return this.forecast;
        }
    }

    // Get most frequent item in array
    getMostFrequent(arr) {
        const counts = {};
        arr.forEach(item => counts[item] = (counts[item] || 0) + 1);
        let maxCount = 0;
        let mostFrequent = arr[0];
        for (const [item, count] of Object.entries(counts)) {
            if (count > maxCount) {
                maxCount = count;
                mostFrequent = item;
            }
        }
        return mostFrequent;
    }

    // Fallback weather data for Hulkoti, Gadag region
    getFallbackWeather() {
        return {
            temp: 28,
            feelsLike: 27,
            tempMin: 22,
            tempMax: 34,
            humidity: 65,
            pressure: 1012,
            windSpeed: 12,
            windDeg: 120,
            condition: "Clear",
            description: "clear sky",
            icon: "01d",
            sunrise: new Date(),
            sunset: new Date(new Date().setHours(18, 30, 0, 0)),
            city: "Gadag",
            country: "IN"
        };
    }

    // Fallback forecast
    getFallbackForecast() {
        const today = new Date();
        return [
            { date: today.toISOString().split('T')[0], tempMin: 22, tempMax: 34, tempAvg: 28, humidity: 65, condition: "Clear", icon: "01d" },
            { date: new Date(today.setDate(today.getDate() + 1)).toISOString().split('T')[0], tempMin: 23, tempMax: 33, tempAvg: 28, humidity: 68, condition: "Clouds", icon: "03d" },
            { date: new Date(today.setDate(today.getDate() + 1)).toISOString().split('T')[0], tempMin: 22, tempMax: 32, tempAvg: 27, humidity: 70, condition: "Clouds", icon: "03d" },
            { date: new Date(today.setDate(today.getDate() + 1)).toISOString().split('T')[0], tempMin: 23, tempMax: 34, tempAvg: 28, humidity: 66, condition: "Clear", icon: "01d" },
            { date: new Date(today.setDate(today.getDate() + 1)).toISOString().split('T')[0], tempMin: 24, tempMax: 35, tempAvg: 29, humidity: 62, condition: "Clear", icon: "01d" }
        ];
    }

    // Get weather-based advice for farmers
    getFarmerAdvice() {
        if (!this.currentWeather) return null;
        
        const weather = this.currentWeather;
        let advice = [];
        
        if (weather.humidity > 75) {
            advice.push({
                type: "warning",
                message: "High humidity! Store crops in well-ventilated areas. Use neem leaves to prevent fungal growth.",
                message_hi: "उच्च आर्द्रता! फसलों को हवादार क्षेत्रों में रखें। फंगल वृद्धि को रोकने के लिए नीम के पत्तों का उपयोग करें।",
                message_kn: "ಹೆಚ್ಚಿನ ತೇವಾಂಶ! ಬೆಳೆಗಳನ್ನು ಚೆನ್ನಾಗಿ ಗಾಳಿ ಇರುವ ಪ್ರದೇಶಗಳಲ್ಲಿ ಸಂಗ್ರಹಿಸಿ. ಶಿಲೀಂಧ್ರ ಬೆಳವಣಿಗೆಯನ್ನು ತಡೆಯಲು ಬೇವಿನ ಎಲೆಗಳನ್ನು ಬಳಸಿ."
            });
        }
        
        if (weather.temp > 35) {
            advice.push({
                type: "warning",
                message: "High temperature! Consider evaporative cooling for storage. Water crops early morning or evening.",
                message_hi: "उच्च तापमान! भंडारण के लिए बाष्पीकरणीय शीतलन पर विचार करें। सुबह या शाम को फसलों में पानी दें।",
                message_kn: "ಹೆಚ್ಚಿನ ತಾಪಮಾನ! ಸಂಗ್ರಹಣೆಗಾಗಿ ಆವಿಯಾಗುವ ತಂಪಾಗಿಸುವಿಕೆಯನ್ನು ಪರಿಗಣಿಸಿ. ಬೆಳೆಗಳಿಗೆ ಮುಂಜಾನೆ ಅಥವಾ ಸಂಜೆ ನೀರು ಹಾಕಿ."
            });
        }
        
        if (weather.condition === 'Rain' || weather.condition === 'Drizzle') {
            advice.push({
                type: "info",
                message: "Rain detected! Cover harvested crops. Delay fertilizer application.",
                message_hi: "बारिश का पता चला! कटी हुई फसलों को ढक दें। उर्वरक का प्रयोग स्थगित करें।",
                message_kn: "ಮಳೆ ಪತ್ತೆಯಾಗಿದೆ! ಕೊಯ್ಲು ಮಾಡಿದ ಬೆಳೆಗಳನ್ನು ಮುಚ್ಚಿ. ಗೊಬ್ಬರ ಹಾಕುವುದನ್ನು ವಿಳಂಬಗೊಳಿಸಿ."
            });
        }
        
        if (weather.windSpeed > 20) {
            advice.push({
                type: "warning",
                message: "Strong winds! Secure loose structures. Protect young plants.",
                message_hi: "तेज़ हवाएँ! ढीली संरचनाओं को सुरक्षित करें। युवा पौधों की रक्षा करें।",
                message_kn: "ಬಲವಾದ ಗಾಳಿ! ಸಡಿಲ ರಚನೆಗಳನ್ನು ಸುರಕ್ಷಿತಗೊಳಿಸಿ. ಎಳೆಯ ಸಸ್ಯಗಳನ್ನು ರಕ್ಷಿಸಿ."
            });
        }
        
        return advice;
    }

    // Get weather-based fashion advice
    getFashionAdvice() {
        if (!this.currentWeather) return null;
        
        const weather = this.currentWeather;
        let advice = [];
        
        if (weather.temp > 30) {
            advice.push({
                type: "summer",
                message: "Hot weather! Promote summer collection: cotton, linen, light colors.",
                message_hi: "गर्म मौसम! समर कलेक्शन को बढ़ावा दें: कॉटन, लिनन, हल्के रंग।",
                message_kn: "ಬಿಸಿ ವಾತಾವರಣ! ಬೇಸಿಗೆ ಸಂಗ್ರಹವನ್ನು ಪ್ರೋತ್ಸಾಹಿಸಿ: ಹತ್ತಿ, ಲಿನಿನ್, ತಿಳಿ ಬಣ್ಣಗಳು."
            });
        } else if (weather.temp < 20) {
            advice.push({
                type: "winter",
                message: "Cool weather! Push winter wear: sweaters, jackets, warm accessories.",
                message_hi: "ठंडा मौसम! विंटर वियर को बढ़ावा दें: स्वेटर, जैकेट, गर्म एक्सेसरीज़।",
                message_kn: "ತಂಪಾದ ವಾತಾವರಣ! ಚಳಿಗಾಲದ ಉಡುಪುಗಳನ್ನು ತಳ್ಳಿರಿ: ಸ್ವೆಟರ್ಗಳು, ಜಾಕೆಟ್ಗಳು, ಬೆಚ್ಚಗಿನ ಪರಿಕರಗಳು."
            });
        }
        
        if (weather.condition === 'Rain' || weather.condition === 'Drizzle') {
            advice.push({
                type: "rainy",
                message: "Rainy season! Feature raincoats, umbrellas, waterproof footwear.",
                message_hi: "बरसात का मौसम! रेनकोट, छाते, वाटरप्रूफ फुटवियर फीचर करें।",
                message_kn: "ಮಳೆಗಾಲ! ರೇನ್ ಕೋಟ್‌ಗಳು, ಛತ್ರಿಗಳು, ಜಲನಿರೋಧಕ ಪಾದರಕ್ಷೆಗಳನ್ನು ಪ್ರದರ್ಶಿಸಿ."
            });
        }
        
        return advice;
    }

    // Get weather type for demand prediction
    getWeatherType() {
        if (!this.currentWeather) return 'moderate';
        
        const condition = this.currentWeather.condition;
        const temp = this.currentWeather.temp;
        
        if (condition === 'Rain' || condition === 'Drizzle' || condition === 'Thunderstorm') {
            return 'rainy';
        } else if (temp < 20) {
            return 'cold';
        } else if (temp > 30) {
            return 'sunny';
        } else {
            return 'moderate';
        }
    }

    // Refresh weather data
    async refresh() {
        await this.fetchCurrentWeather();
        await this.fetchForecast();
        return this.currentWeather;
    }

    // Start auto-refresh every 30 minutes
    startAutoRefresh() {
        setInterval(() => {
            this.refresh();
        }, 30 * 60 * 1000); // 30 minutes
    }

    // Dispatch custom event
    dispatchWeatherEvent(eventName, data) {
        const event = new CustomEvent(eventName, { detail: data });
        window.dispatchEvent(event);
    }

    // Get current weather
    getCurrentWeather() {
        return this.currentWeather || this.getFallbackWeather();
    }

    // Get forecast
    getForecast() {
        return this.forecast.length ? this.forecast : this.getFallbackForecast();
    }

    // Get loading state
    isLoading() {
        return this.isLoading;
    }

    // Get error
    getError() {
        return this.error;
    }

    // Format temperature for display
    formatTemp(temp) {
        return `${Math.round(temp)}°C`;
    }

    // Get weather icon URL
    getWeatherIconUrl(iconCode) {
        return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    }

    // Get human-readable wind direction
    getWindDirection(deg) {
        const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
        const index = Math.round(deg / 45) % 8;
        return directions[index];
    }
}

// ============================================
// EXPORT AND INITIALIZE
// ============================================

const weatherManager = new WeatherManager();

// Export for use in pages
window.weatherManager = weatherManager;