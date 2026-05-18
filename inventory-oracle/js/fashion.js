// js/fashion.js - Complete Fashion Logic with Festival & Weather Integration

// ============================================
// FASHION DATA MANAGER
// ============================================

class FashionManager {
    constructor() {
        this.festivals = [];
        this.products = [];
        this.salesHistory = {};
        this.weatherMultipliers = {};
        this.seasonalTrends = {};
        this.init();
    }

    // Initialize fashion manager
    async init() {
        await this.loadFestivals();
        await this.loadProducts();
        await this.loadWeatherMultipliers();
        await this.loadSeasonalTrends();
        await this.loadSalesHistory();
    }

    // Load festival data for 2026
    async loadFestivals() {
        this.festivals = [
            { id: 1, name: "Makar Sankranti", name_hi: "मकर संक्रांति", name_kn: "ಮಕರ ಸಂಕ್ರಾಂತಿ", date: "2026-01-14", multiplier: 1.8, categories: { ethnic: 2.2, western: 1.2, footwear: 1.5, accessories: 1.8, kids: 1.6 } },
            { id: 2, name: "Republic Day", name_hi: "गणतंत्र दिवस", name_kn: "ಗಣರಾಜ್ಯ ದಿನ", date: "2026-01-26", multiplier: 1.4, categories: { ethnic: 1.5, western: 1.3, footwear: 1.2, accessories: 1.4, kids: 1.3 } },
            { id: 3, name: "Maha Shivaratri", name_hi: "महा शिवरात्रि", name_kn: "ಮಹಾ ಶಿವರಾತ್ರಿ", date: "2026-02-15", multiplier: 1.6, categories: { ethnic: 2.0, western: 1.1, footwear: 1.4, accessories: 1.6, kids: 1.4 } },
            { id: 4, name: "Holi", name_hi: "होली", name_kn: "ಹೋಳಿ", date: "2026-03-04", multiplier: 2.2, categories: { ethnic: 1.8, western: 2.5, footwear: 2.0, accessories: 2.2, kids: 2.0 } },
            { id: 5, name: "Ugadi", name_hi: "उगादी", name_kn: "ಯುಗಾದಿ", date: "2026-03-19", multiplier: 1.9, categories: { ethnic: 2.3, western: 1.3, footwear: 1.6, accessories: 1.9, kids: 1.7 } },
            { id: 6, name: "Ramadan (Eid)", name_hi: "ईद उल-फितर", name_kn: "ಈದ್ ಉಲ್-ಫಿತರ್", date: "2026-03-31", multiplier: 2.0, categories: { ethnic: 2.5, western: 1.4, footwear: 1.8, accessories: 2.0, kids: 1.9 } },
            { id: 7, name: "Ambedkar Jayanti", name_hi: "अंबेडकर जयंती", name_kn: "ಅಂಬೇಡ್ಕರ್ ಜಯಂತಿ", date: "2026-04-14", multiplier: 1.3, categories: { ethnic: 1.4, western: 1.2, footwear: 1.1, accessories: 1.3, kids: 1.2 } },
            { id: 8, name: "Akshaya Tritiya", name_hi: "अक्षय तृतीया", name_kn: "ಅಕ್ಷಯ ತೃತೀಯ", date: "2026-04-19", multiplier: 1.7, categories: { ethnic: 2.0, western: 1.3, footwear: 1.5, accessories: 2.0, kids: 1.5 } },
            { id: 9, name: "Independence Day", name_hi: "स्वतंत्रता दिवस", name_kn: "ಸ್ವಾತಂತ್ರ್ಯ ದಿನ", date: "2026-08-15", multiplier: 1.6, categories: { ethnic: 1.7, western: 1.5, footwear: 1.3, accessories: 1.6, kids: 1.4 } },
            { id: 10, name: "Ganesh Chaturthi", name_hi: "गणेश चतुर्थी", name_kn: "ಗಣೇಶ ಚತುರ್ಥಿ", date: "2026-08-27", multiplier: 2.1, categories: { ethnic: 2.4, western: 1.5, footwear: 1.7, accessories: 2.1, kids: 1.8 } },
            { id: 11, name: "Navratri", name_hi: "नवरात्रि", name_kn: "ನವರಾತ್ರಿ", date: "2026-10-10", multiplier: 2.5, categories: { ethnic: 3.0, western: 1.6, footwear: 2.0, accessories: 2.5, kids: 2.0 } },
            { id: 12, name: "Dussehra", name_hi: "दशहरा", name_kn: "ದಸರಾ", date: "2026-10-19", multiplier: 2.0, categories: { ethnic: 2.2, western: 1.5, footwear: 1.8, accessories: 2.0, kids: 1.7 } },
            { id: 13, name: "Diwali", name_hi: "दिवाली", name_kn: "ದೀಪಾವಳಿ", date: "2026-11-08", multiplier: 3.0, categories: { ethnic: 3.5, western: 2.0, footwear: 2.2, accessories: 3.0, kids: 2.5 } },
            { id: 14, name: "Karnataka Rajyotsava", name_hi: "कर्नाटक राज्योत्सव", name_kn: "ಕರ್ನಾಟಕ ರಾಜ್ಯೋತ್ಸವ", date: "2026-11-01", multiplier: 1.5, categories: { ethnic: 1.8, western: 1.2, footwear: 1.3, accessories: 1.5, kids: 1.4 } },
            { id: 15, name: "Christmas", name_hi: "क्रिसमस", name_kn: "ಕ್ರಿಸ್ಮಸ್", date: "2026-12-25", multiplier: 2.2, categories: { ethnic: 1.6, western: 2.8, footwear: 2.0, accessories: 2.2, kids: 2.4 } },
            { id: 16, name: "New Year Eve", name_hi: "नव वर्ष की पूर्व संध्या", name_kn: "ನವ ವರ್ಷದ ಸಂಜೆ", date: "2026-12-31", multiplier: 2.0, categories: { ethnic: 1.5, western: 2.5, footwear: 2.0, accessories: 2.0, kids: 1.8 } }
        ];
    }

    // Load fashion products
    async loadProducts() {
        this.products = [
            { id: 1, name: "Kurtas", name_hi: "कुर्ते", name_kn: "ಕುರ್ತಾ", category: "ethnic", baseDemand: 500, unit: "pieces", price: 800 },
            { id: 2, name: "Sarees", name_hi: "साड़ियाँ", name_kn: "ಸೀರೆಗಳು", category: "ethnic", baseDemand: 300, unit: "pieces", price: 1500 },
            { id: 3, name: "Lehengas", name_hi: "लेहंगा", name_kn: "ಲೆಹೆಂಗಾ", category: "ethnic", baseDemand: 200, unit: "pieces", price: 2500 },
            { id: 4, name: "T-Shirts", name_hi: "टी-शर्ट", name_kn: "ಟಿ-ಶರ್ಟ್", category: "western", baseDemand: 800, unit: "pieces", price: 500 },
            { id: 5, name: "Jeans", name_hi: "जींस", name_kn: "ಜೀನ್ಸ್", category: "western", baseDemand: 600, unit: "pieces", price: 1200 },
            { id: 6, name: "Dresses", name_hi: "ड्रेसेस", name_kn: "ಡ್ರೆಸ್ಗಳು", category: "western", baseDemand: 400, unit: "pieces", price: 1800 },
            { id: 7, name: "Shoes", name_hi: "जूते", name_kn: "ಶೂಗಳು", category: "footwear", baseDemand: 400, unit: "pairs", price: 1000 },
            { id: 8, name: "Sandals", name_hi: "चप्पल", name_kn: "ಸ್ಯಾಂಡಲ್", category: "footwear", baseDemand: 350, unit: "pairs", price: 600 },
            { id: 9, name: "Jewelry", name_hi: "आभूषण", name_kn: "ಆಭರಣ", category: "accessories", baseDemand: 300, unit: "pieces", price: 500 },
            { id: 10, name: "Bags", name_hi: "बैग", name_kn: "ಬ್ಯಾಗ್", category: "accessories", baseDemand: 250, unit: "pieces", price: 800 },
            { id: 11, name: "Kids Wear", name_hi: "बच्चों के कपड़े", name_kn: "ಮಕ್ಕಳ ಉಡುಪು", category: "kids", baseDemand: 350, unit: "pieces", price: 600 }
        ];
    }

    // Load weather multipliers
    async loadWeatherMultipliers() {
        this.weatherMultipliers = {
            sunny: { name: "Sunny / Hot", name_hi: "धूप / गर्म", name_kn: "ಬಿಸಿಲು / ಬಿಸಿ", multiplier: 1.0,
                categoryEffects: { ethnic: 1.0, western: 1.4, footwear: 1.2, accessories: 1.3, kids: 1.1 } },
            rainy: { name: "Rainy / Monsoon", name_hi: "बरसात / मानसून", name_kn: "ಮಳೆ / ಮಾನ್ಸೂನ್", multiplier: 0.9,
                categoryEffects: { ethnic: 0.8, western: 1.0, footwear: 1.5, accessories: 1.2, kids: 0.9 } },
            cold: { name: "Cold / Winter", name_hi: "ठंड / सर्दी", name_kn: "ಚಳಿ / ಚಳಿಗಾಲ", multiplier: 1.2,
                categoryEffects: { ethnic: 1.2, western: 1.6, footwear: 1.4, accessories: 1.5, kids: 1.4 } },
            moderate: { name: "Moderate / Spring", name_hi: "सामान्य / बसंत", name_kn: "ಸಾಮಾನ್ಯ / ವಸಂತ", multiplier: 1.1,
                categoryEffects: { ethnic: 1.1, western: 1.2, footwear: 1.1, accessories: 1.1, kids: 1.1 } }
        };
    }

    // Load seasonal trends
    async loadSeasonalTrends() {
        this.seasonalTrends = {
            "January": { multiplier: 1.2, topCategories: ["ethnic", "winter_wear"] },
            "February": { multiplier: 1.1, topCategories: ["ethnic"] },
            "March": { multiplier: 1.3, topCategories: ["ethnic", "spring_wear"] },
            "April": { multiplier: 1.0, topCategories: ["summer_wear"] },
            "May": { multiplier: 0.9, topCategories: ["summer_wear"] },
            "June": { multiplier: 0.8, topCategories: ["rainwear"] },
            "July": { multiplier: 0.9, topCategories: ["rainwear"] },
            "August": { multiplier: 1.1, topCategories: ["ethnic", "festive"] },
            "September": { multiplier: 1.2, topCategories: ["ethnic", "festive"] },
            "October": { multiplier: 1.4, topCategories: ["ethnic", "festive"] },
            "November": { multiplier: 1.6, topCategories: ["ethnic", "festive", "winter_wear"] },
            "December": { multiplier: 1.5, topCategories: ["ethnic", "winter_wear", "party_wear"] }
        };
    }

    // Load sales history (generated data)
    async loadSalesHistory() {
        for (const product of this.products) {
            this.salesHistory[product.id] = this.generateSalesHistory(product);
        }
    }

    // Generate realistic sales history
    generateSalesHistory(product, days = 180) {
        const history = [];
        const today = new Date();
        
        for (let i = days; i >= 0; i--) {
            const date = new Date();
            date.setDate(today.getDate() - i);
            const month = date.toLocaleString('default', { month: 'long' });
            
            let demand = product.baseDemand / 30; // Daily base
            
            // Apply seasonal trend
            const seasonal = this.seasonalTrends[month];
            if (seasonal) {
                demand *= seasonal.multiplier;
            }
            
            // Apply day of week effect (weekends 30% higher)
            const dayOfWeek = date.getDay();
            if (dayOfWeek === 0 || dayOfWeek === 6) {
                demand *= 1.3;
            }
            
            // Add random variation
            const randomFactor = 0.7 + Math.random() * 0.6;
            demand = Math.round(demand * randomFactor);
            
            // Check if near any festival
            for (const festival of this.festivals) {
                const festivalDate = new Date(festival.date);
                const daysToFestival = Math.ceil((festivalDate - date) / (1000 * 60 * 60 * 24));
                if (daysToFestival >= 0 && daysToFestival <= 15) {
                    const festivalMultiplier = festival.categories[product.category] || festival.multiplier;
                    const boost = 1 + (festivalMultiplier - 1) * (1 - daysToFestival / 15);
                    demand *= boost;
                }
            }
            
            history.push({
                date: date.toISOString().split('T')[0],
                quantity: Math.max(1, Math.round(demand)),
                product_id: product.id
            });
        }
        
        return history;
    }

    // Get festival by ID or name
    getFestival(festivalId) {
        if (typeof festivalId === 'string') {
            return this.festivals.find(f => f.name === festivalId);
        }
        return this.festivals.find(f => f.id === festivalId);
    }

    // Get all festivals
    getAllFestivals() {
        return this.festivals;
    }

    // Get upcoming festivals
    getUpcomingFestivals(days = 90) {
        const today = new Date();
        const upcoming = this.festivals.filter(f => {
            const festivalDate = new Date(f.date);
            const daysUntil = Math.ceil((festivalDate - today) / (1000 * 60 * 60 * 24));
            return daysUntil >= 0 && daysUntil <= days;
        });
        return upcoming.sort((a, b) => new Date(a.date) - new Date(b.date));
    }

    // Get products by category
    getProductsByCategory(category) {
        return this.products.filter(p => p.category === category);
    }

    // Get all products
    getAllProducts() {
        return this.products;
    }

    // Get weather type by condition
    getWeatherType(condition) {
        const weatherMap = {
            'Clear': 'sunny',
            'Sunny': 'sunny',
            'Clouds': 'moderate',
            'Rain': 'rainy',
            'Drizzle': 'rainy',
            'Thunderstorm': 'rainy',
            'Snow': 'cold',
            'Mist': 'moderate',
            'Fog': 'moderate'
        };
        return weatherMap[condition] || 'moderate';
    }

    // Predict demand based on festival, weather, and category
    predictDemand(festivalId, weatherType, category, customMultiplier = null) {
        const festival = this.getFestival(festivalId);
        if (!festival) return null;
        
        const weather = this.weatherMultipliers[weatherType];
        if (!weather) return null;
        
        // Get base demand for category
        const categoryProducts = this.products.filter(p => p.category === category);
        const totalBaseDemand = categoryProducts.reduce((sum, p) => sum + p.baseDemand, 0);
        
        // Calculate multipliers
        const festivalMultiplier = festival.categories[category] || festival.multiplier;
        const weatherMultiplier = weather.categoryEffects[category] || weather.multiplier;
        const customFactor = customMultiplier || 1.0;
        const seasonalMultiplier = this.getSeasonalMultiplier();
        
        const totalMultiplier = festivalMultiplier * weatherMultiplier * customFactor * seasonalMultiplier;
        const predictedDemand = Math.round(totalBaseDemand * totalMultiplier);
        const normalDemand = totalBaseDemand;
        const growthPercent = Math.round((totalMultiplier - 1) * 100);
        
        // Calculate category-wise breakdown
        const breakdown = {};
        for (const product of categoryProducts) {
            const productMultiplier = festival.categories[category] || festival.multiplier;
            const productDemand = Math.round(product.baseDemand * productMultiplier * weatherMultiplier * customFactor * seasonalMultiplier);
            breakdown[product.name] = productDemand;
        }
        
        // Calculate recommended stock (with safety margin)
        const recommendedStock = Math.round(predictedDemand * 1.2);
        
        return {
            festival: festival,
            weather: weather,
            category: category,
            predictedDemand: predictedDemand,
            normalDemand: normalDemand,
            growthPercent: growthPercent,
            totalMultiplier: totalMultiplier,
            recommendedStock: recommendedStock,
            breakdown: breakdown,
            confidence: 0.85 + (Math.random() * 0.1)
        };
    }

    // Get seasonal multiplier for current month
    getSeasonalMultiplier() {
        const month = new Date().toLocaleString('default', { month: 'long' });
        const seasonal = this.seasonalTrends[month];
        return seasonal ? seasonal.multiplier : 1.0;
    }

    // Get promotion recommendations
    getPromotionRecommendations(prediction) {
        const recommendations = [];
        
        if (prediction.growthPercent > 100) {
            recommendations.push({
                type: "pre_order",
                message: "Launch pre-orders 30 days before festival to gauge demand",
                priority: "high"
            });
            recommendations.push({
                type: "bundling",
                message: "Create festival gift bundles with complementary products",
                priority: "high"
            });
        } else if (prediction.growthPercent > 50) {
            recommendations.push({
                type: "early_bird",
                message: "Offer early bird discounts for advance purchases",
                priority: "medium"
            });
            recommendations.push({
                type: "social_media",
                message: "Increase social media advertising 2 weeks before festival",
                priority: "medium"
            });
        } else {
            recommendations.push({
                type: "loyalty",
                message: "Target existing customers with personalized offers",
                priority: "low"
            });
        }
        
        // Weather-specific recommendations
        if (prediction.weather.name === "Rainy / Monsoon") {
            recommendations.push({
                type: "weather",
                message: "Promote rainwear and waterproof accessories",
                priority: "high"
            });
        } else if (prediction.weather.name === "Cold / Winter") {
            recommendations.push({
                type: "weather",
                message: "Highlight winter collection and layering pieces",
                priority: "high"
            });
        } else if (prediction.weather.name === "Sunny / Hot") {
            recommendations.push({
                type: "weather",
                message: "Focus on summer fabrics and breathable materials",
                priority: "medium"
            });
        }
        
        return recommendations;
    }

    // Get inventory preparation timeline
    getInventoryTimeline(festival) {
        const festivalDate = new Date(festival.date);
        const today = new Date();
        const daysUntil = Math.ceil((festivalDate - today) / (1000 * 60 * 60 * 24));
        
        let timeline = [];
        
        if (daysUntil > 45) {
            timeline.push({ action: "Plan collection and design", daysBefore: 45, status: "pending" });
            timeline.push({ action: "Place raw material orders", daysBefore: 40, status: "pending" });
        }
        if (daysUntil > 30) {
            timeline.push({ action: "Start production", daysBefore: 30, status: daysUntil <= 30 ? "urgent" : "pending" });
        }
        if (daysUntil > 20) {
            timeline.push({ action: "Complete production", daysBefore: 20, status: daysUntil <= 20 ? "urgent" : "pending" });
        }
        if (daysUntil > 15) {
            timeline.push({ action: "Quality check and packaging", daysBefore: 15, status: daysUntil <= 15 ? "critical" : "pending" });
        }
        if (daysUntil > 10) {
            timeline.push({ action: "Warehouse stocking", daysBefore: 10, status: daysUntil <= 10 ? "critical" : "pending" });
        }
        if (daysUntil > 5) {
            timeline.push({ action: "Marketing campaign launch", daysBefore: 5, status: daysUntil <= 5 ? "critical" : "pending" });
        }
        if (daysUntil <= 5 && daysUntil > 0) {
            timeline.push({ action: "FINAL: Last mile preparation", daysBefore: daysUntil, status: "critical" });
        }
        
        return {
            daysUntil: daysUntil,
            timeline: timeline,
            isPeakSeason: daysUntil <= 30
        };
    }

    // Get sales history for chart
    getSalesHistory(productId, days = 90) {
        const history = this.salesHistory[productId] || [];
        const cutoff = new Date();
        cutoff.setDate(cutoff.getDate() - days);
        
        return history
            .filter(h => new Date(h.date) >= cutoff)
            .map(h => h.quantity);
    }

    // Get dates for chart
    getDateLabels(days = 90) {
        const labels = [];
        const today = new Date();
        for (let i = days; i >= 0; i--) {
            const date = new Date();
            date.setDate(today.getDate() - i);
            labels.push(date.toLocaleDateString());
        }
        return labels;
    }
}

// ============================================
// EXPORT AND INITIALIZE
// ============================================

const fashionManager = new FashionManager();

// Export for use in pages
window.fashionManager = fashionManager;