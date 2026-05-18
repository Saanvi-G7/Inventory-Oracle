// data/sample_data.js - Preloaded Sample Data for Hulkoti, Gadag Region

const SAMPLE_DATA = {
    // Small Business Products
    products: [
        { id: 1, name: "Wheat Flour", name_hi: "गेहूं का आटा", name_kn: "ಗೋಧಿ ಹಿಟ್ಟು", category: "groceries", current_stock: 500, unit: "kg", price: 35, reorder_point: 100, lead_time: 3 },
        { id: 2, name: "Rice (Sona Masoori)", name_hi: "चावल (सोना मसूरी)", name_kn: "ಅಕ್ಕಿ (ಸೋನಾ ಮಸೂರಿ)", category: "groceries", current_stock: 800, unit: "kg", price: 55, reorder_point: 150, lead_time: 5 },
        { id: 3, name: "Groundnut Oil", name_hi: "मूंगफली का तेल", name_kn: "ಕಡಲೆಕಾಯಿ ಎಣ್ಣೆ", category: "groceries", current_stock: 200, unit: "L", price: 120, reorder_point: 50, lead_time: 4 },
        { id: 4, name: "Jaggery", name_hi: "गुड़", name_kn: "ಬೆಲ್ಲ", category: "groceries", current_stock: 150, unit: "kg", price: 60, reorder_point: 40, lead_time: 3 },
        { id: 5, name: "Toor Dal", name_hi: "तूर दाल", name_kn: "ತೂರ್ ದಾಲ್", category: "groceries", current_stock: 300, unit: "kg", price: 110, reorder_point: 80, lead_time: 4 }
    ],
    
    // Farmer Crops
    crops: [
        { id: 1, name: "Tomato", name_hi: "टमाटर", name_kn: "ಟೊಮೇಟೊ", season: "Kharif", storageLife: 7, unit: "kg", basePrice: 30 },
        { id: 2, name: "Onion", name_hi: "प्याज", name_kn: "ಈರುಳ್ಳಿ", season: "Rabi", storageLife: 60, unit: "kg", basePrice: 25 },
        { id: 3, name: "Chilli", name_hi: "मिर्च", name_kn: "ಮೆಣಸಿನಕಾಯಿ", season: "Kharif", storageLife: 30, unit: "kg", basePrice: 80 },
        { id: 4, name: "Wheat", name_hi: "गेहूं", name_kn: "ಗೋಧಿ", season: "Rabi", storageLife: 365, unit: "quintal", basePrice: 2500 },
        { id: 5, name: "Cotton", name_hi: "कपास", name_kn: "ಹತ್ತಿ", season: "Kharif", storageLife: 365, unit: "quintal", basePrice: 6500 }
    ],
    
    // Fashion Products
    fashionProducts: [
        { id: 1, name: "Kurtas", name_hi: "कुर्ते", name_kn: "ಕುರ್ತಾ", category: "ethnic", baseDemand: 500, unit: "pieces", price: 800 },
        { id: 2, name: "Sarees", name_hi: "साड़ियाँ", name_kn: "ಸೀರೆಗಳು", category: "ethnic", baseDemand: 300, unit: "pieces", price: 1500 },
        { id: 3, name: "T-Shirts", name_hi: "टी-शर्ट", name_kn: "ಟಿ-ಶರ್ಟ್", category: "western", baseDemand: 800, unit: "pieces", price: 500 },
        { id: 4, name: "Jeans", name_hi: "जींस", name_kn: "ಜೀನ್ಸ್", category: "western", baseDemand: 600, unit: "pieces", price: 1200 },
        { id: 5, name: "Shoes", name_hi: "जूते", name_kn: "ಶೂಗಳು", category: "footwear", baseDemand: 400, unit: "pairs", price: 1000 }
    ],
    
    // Pharma Medicines
    medicines: [
        { id: 1, name: "Paracetamol 500mg", name_hi: "पैरासिटामोल 500मिग्रा", name_kn: "ಪ್ಯಾರಾಸಿಟಮಾಲ್ 500ಮಿಗ್ರಾಂ", category: "analgesic", stock: 500, unit: "tablets", price: 25, reorderPoint: 100, expiryDate: "2026-12-31" },
        { id: 2, name: "Amoxicillin 250mg", name_hi: "एमोक्सिसिलिन 250मिग्रा", name_kn: "ಅಮೋಕ್ಸಿಸಿಲಿನ್ 250ಮಿಗ್ರಾಂ", category: "antibiotic", stock: 200, unit: "capsules", price: 45, reorderPoint: 50, expiryDate: "2026-08-15" },
        { id: 3, name: "Cetirizine 10mg", name_hi: "सेटीरिज़िन 10मिग्रा", name_kn: "ಸೆಟಿರಿಜಿನ್ 10ಮಿಗ್ರಾಂ", category: "antihistamine", stock: 150, unit: "tablets", price: 30, reorderPoint: 40, expiryDate: "2026-10-20" },
        { id: 4, name: "Insulin Pen", name_hi: "इंसुलिन पेन", name_kn: "ಇನ್ಸುಲಿನ್ ಪೆನ್", category: "diabetes", stock: 25, unit: "pens", price: 350, reorderPoint: 20, expiryDate: "2026-05-30" },
        { id: 5, name: "Dolo 650mg", name_hi: "डोलो 650मिग्रा", name_kn: "ಡೋಲೋ 650ಮಿಗ್ರಾಂ", category: "analgesic", stock: 400, unit: "tablets", price: 28, reorderPoint: 80, expiryDate: "2026-12-15" }
    ]
};

// Export for use
if (typeof window !== 'undefined') {
    window.SAMPLE_DATA = SAMPLE_DATA;
}