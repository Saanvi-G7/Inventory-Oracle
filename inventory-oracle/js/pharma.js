// js/pharma.js - Complete Pharma Logic with Expiry Tracking & Reorder Alerts

// ============================================
// PHARMA DATA MANAGER
// ============================================

class PharmaManager {
    constructor() {
        this.medicines = [];
        this.salesHistory = {};
        this.reorderHistory = [];
        this.expiryAlerts = [];
        this.init();
    }

    // Initialize pharma manager
    async init() {
        await this.loadMedicines();
        await this.loadSalesHistory();
        await this.checkExpiryAlerts();
    }

    // Load medicine inventory
    async loadMedicines() {
        this.medicines = [
            { id: 1, name: "Paracetamol 500mg", name_hi: "पैरासिटामोल 500मिग्रा", name_kn: "ಪ್ಯಾರಾಸಿಟಮಾಲ್ 500ಮಿಗ್ರಾಂ", category: "analgesic", stock: 500, unit: "tablets", price: 25, reorderPoint: 100, expiryDate: "2026-12-31", manufacturer: "Cipla", batchNo: "PAR-2401" },
            { id: 2, name: "Amoxicillin 250mg", name_hi: "एमोक्सिसिलिन 250मिग्रा", name_kn: "ಅಮೋಕ್ಸಿಸಿಲಿನ್ 250ಮಿಗ್ರಾಂ", category: "antibiotic", stock: 200, unit: "capsules", price: 45, reorderPoint: 50, expiryDate: "2026-08-15", manufacturer: "Glaxo", batchNo: "AMX-2402" },
            { id: 3, name: "Cetirizine 10mg", name_hi: "सेटीरिज़िन 10मिग्रा", name_kn: "ಸೆಟಿರಿಜಿನ್ 10ಮಿಗ್ರಾಂ", category: "antihistamine", stock: 150, unit: "tablets", price: 30, reorderPoint: 40, expiryDate: "2026-10-20", manufacturer: "Sun Pharma", batchNo: "CET-2403" },
            { id: 4, name: "Omeprazole 20mg", name_hi: "ओमेप्राजोल 20मिग्रा", name_kn: "ಒಮೆಪ್ರಜೋಲ್ 20ಮಿಗ್ರಾಂ", category: "antacid", stock: 80, unit: "capsules", price: 55, reorderPoint: 30, expiryDate: "2026-09-10", manufacturer: "Dr Reddy's", batchNo: "OME-2404" },
            { id: 5, name: "Vitamin D3 60K", name_hi: "विटामिन डी3 60के", name_kn: "ವಿಟಮಿನ್ ಡಿ3 60ಕೆ", category: "vitamin", stock: 300, unit: "capsules", price: 120, reorderPoint: 50, expiryDate: "2026-11-05", manufacturer: "Abbott", batchNo: "VIT-2405" },
            { id: 6, name: "Insulin Pen", name_hi: "इंसुलिन पेन", name_kn: "ಇನ್ಸುಲಿನ್ ಪೆನ್", category: "diabetes", stock: 25, unit: "pens", price: 350, reorderPoint: 20, expiryDate: "2026-05-30", manufacturer: "Novo Nordisk", batchNo: "INS-2406" },
            { id: 7, name: "Azithromycin 500mg", name_hi: "एज़िथ्रोमाइसिन 500मिग्रा", name_kn: "ಅಜಿಥ್ರೋಮೈಸಿನ್ 500ಮಿಗ್ರಾಂ", category: "antibiotic", stock: 120, unit: "tablets", price: 85, reorderPoint: 30, expiryDate: "2026-07-25", manufacturer: "Cipla", batchNo: "AZI-2407" },
            { id: 8, name: "Dolo 650mg", name_hi: "डोलो 650मिग्रा", name_kn: "ಡೋಲೋ 650ಮಿಗ್ರಾಂ", category: "analgesic", stock: 400, unit: "tablets", price: 28, reorderPoint: 80, expiryDate: "2026-12-15", manufacturer: "Micro Labs", batchNo: "DOL-2408" },
            { id: 9, name: "Cough Syrup", name_hi: "कफ सीरप", name_kn: "ಕಫ್ ಸಿರಪ್", category: "respiratory", stock: 60, unit: "bottles", price: 95, reorderPoint: 25, expiryDate: "2026-06-10", manufacturer: "Mankind", batchNo: "COU-2409" },
            { id: 10, name: "ORS Packets", name_hi: "ओआरएस पैकेट", name_kn: "ಓಆರ್ಎಸ್ ಪ್ಯಾಕೆಟ್", category: "electrolyte", stock: 1000, unit: "packets", price: 5, reorderPoint: 200, expiryDate: "2027-01-20", manufacturer: "Various", batchNo: "ORS-2410" },
            { id: 11, name: "Metformin 500mg", name_hi: "मेटफॉर्मिन 500मिग्रा", name_kn: "ಮೆಟ್ಫಾರ್ಮಿನ್ 500ಮಿಗ್ರಾಂ", category: "diabetes", stock: 180, unit: "tablets", price: 35, reorderPoint: 60, expiryDate: "2026-09-30", manufacturer: "USV", batchNo: "MET-2411" },
            { id: 12, name: "Amlodipine 5mg", name_hi: "एम्लोडिपिन 5मिग्रा", name_kn: "ಅಮ್ಲೋಡಿಪೈನ್ 5ಮಿಗ್ರಾಂ", category: "bp", stock: 120, unit: "tablets", price: 40, reorderPoint: 40, expiryDate: "2026-11-20", manufacturer: "Torrent", batchNo: "AML-2412" },
            { id: 13, name: "Losartan 50mg", name_hi: "लॉसार्टन 50मिग्रा", name_kn: "ಲೋಸಾರ್ಟನ್ 50ಮಿಗ್ರಾಂ", category: "bp", stock: 90, unit: "tablets", price: 45, reorderPoint: 35, expiryDate: "2026-10-10", manufacturer: "Cipla", batchNo: "LOS-2413" },
            { id: 14, name: "Atorvastatin 10mg", name_hi: "एटोरवास्टेटिन 10मिग्रा", name_kn: "ಅಟೊರ್ವಾಸ್ಟಾಟಿನ್ 10ಮಿಗ್ರಾಂ", category: "cholesterol", stock: 150, unit: "tablets", price: 60, reorderPoint: 45, expiryDate: "2026-12-05", manufacturer: "Dr Reddy's", batchNo: "ATO-2414" },
            { id: 15, name: "Pantoprazole 40mg", name_hi: "पैंटोप्राजोल 40मिग्रा", name_kn: "ಪ್ಯಾಂಟೋಪ್ರಜೋಲ್ 40ಮಿಗ್ರಾಂ", category: "antacid", stock: 100, unit: "tablets", price: 50, reorderPoint: 35, expiryDate: "2026-08-25", manufacturer: "Sun Pharma", batchNo: "PAN-2415" }
        ];
    }

    // Load sales history
    async loadSalesHistory() {
        for (const medicine of this.medicines) {
            this.salesHistory[medicine.id] = this.generateSalesHistory(medicine);
        }
    }

    // Generate realistic sales history
    generateSalesHistory(medicine, days = 180) {
        const history = [];
        const today = new Date();
        const dailyDemand = medicine.stock / 180; // Average daily consumption
        
        for (let i = days; i >= 0; i--) {
            const date = new Date();
            date.setDate(today.getDate() - i);
            
            // Base demand with variation
            let demand = dailyDemand * (0.7 + Math.random() * 0.6);
            
            // Seasonal variation (more in winter for cold/cough meds)
            const month = date.getMonth();
            if (medicine.name.includes("Cough") && (month === 11 || month === 0 || month === 1)) {
                demand *= 1.5;
            }
            if (medicine.category === "antibiotic" && (month === 6 || month === 7)) {
                demand *= 1.3;
            }
            
            history.push({
                date: date.toISOString().split('T')[0],
                quantity: Math.max(1, Math.round(demand)),
                medicine_id: medicine.id
            });
        }
        
        return history;
    }

    // Calculate days until expiry
    getDaysUntilExpiry(expiryDate) {
        const today = new Date();
        const expiry = new Date(expiryDate);
        const diffTime = expiry - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    }

    // Get expiry status
    getExpiryStatus(daysLeft) {
        if (daysLeft < 0) {
            return { text: "Expired", text_hi: "समाप्त", text_kn: "ಅವಧಿ ಮುಕ್ತಾಯ", class: "status-critical", category: "expired", action: "Dispose" };
        } else if (daysLeft <= 30) {
            return { text: "Critical", text_hi: "गंभीर", text_kn: "ಗಂಭೀರ", class: "status-critical", category: "critical", action: "Urgent Sale" };
        } else if (daysLeft <= 90) {
            return { text: "Warning", text_hi: "चेतावनी", text_kn: "ಎಚ್ಚರಿಕೆ", class: "status-warning", category: "warning", action: "Discount" };
        } else {
            return { text: "Good", text_hi: "अच्छा", text_kn: "ಉತ್ತಮ", class: "status-good", category: "good", action: "Normal" };
        }
    }

    // Check if reorder is needed
    needsReorder(medicine) {
        const daysUntilExpiry = this.getDaysUntilExpiry(medicine.expiryDate);
        const stockBelowReorder = medicine.stock <= medicine.reorderPoint;
        const notExpired = daysUntilExpiry > 30;
        return stockBelowReorder && notExpired;
    }

    // Calculate reorder quantity (EOQ for pharma)
    calculateReorderQuantity(medicine) {
        const dailyDemand = this.getAverageDailyDemand(medicine.id);
        const leadTime = 7; // Average lead time in days
        const safetyStock = dailyDemand * 3;
        const stockNeeded = dailyDemand * (leadTime + 30) + safetyStock;
        const reorderQty = Math.max(medicine.reorderPoint * 2, Math.ceil(stockNeeded - medicine.stock));
        return Math.max(0, reorderQty);
    }

    // Get average daily demand
    getAverageDailyDemand(medicineId, days = 30) {
        const history = this.salesHistory[medicineId] || [];
        const cutoff = new Date();
        cutoff.setDate(cutoff.getDate() - days);
        
        const recentSales = history.filter(h => new Date(h.date) >= cutoff);
        if (recentSales.length === 0) return 1;
        
        const total = recentSales.reduce((sum, h) => sum + h.quantity, 0);
        return Math.ceil(total / days);
    }

    // Check all expiry alerts
    checkExpiryAlerts() {
        this.expiryAlerts = [];
        for (const medicine of this.medicines) {
            const daysLeft = this.getDaysUntilExpiry(medicine.expiryDate);
            if (daysLeft <= 90 && daysLeft >= 0) {
                this.expiryAlerts.push({
                    medicine: medicine,
                    daysLeft: daysLeft,
                    status: this.getExpiryStatus(daysLeft)
                });
            }
        }
        return this.expiryAlerts;
    }

    // Get low stock medicines
    getLowStockMedicines() {
        return this.medicines.filter(m => m.stock <= m.reorderPoint);
    }

    // Get expiring medicines
    getExpiringMedicines(days = 30) {
        return this.medicines.filter(m => {
            const daysLeft = this.getDaysUntilExpiry(m.expiryDate);
            return daysLeft >= 0 && daysLeft <= days;
        });
    }

    // Get medicines that need reorder
    getReorderNeededMedicines() {
        const reorderNeeded = [];
        for (const medicine of this.medicines) {
            if (this.needsReorder(medicine)) {
                reorderNeeded.push({
                    medicine: medicine,
                    recommendedQty: this.calculateReorderQuantity(medicine),
                    dailyDemand: this.getAverageDailyDemand(medicine.id),
                    daysUntilExpiry: this.getDaysUntilExpiry(medicine.expiryDate)
                });
            }
        }
        return reorderNeeded;
    }

    // Calculate total inventory value
    getTotalInventoryValue() {
        return this.medicines.reduce((total, m) => total + (m.stock * m.price), 0);
    }

    // Calculate potential waste value
    getPotentialWasteValue() {
        let wasteValue = 0;
        for (const medicine of this.medicines) {
            const daysLeft = this.getDaysUntilExpiry(medicine.expiryDate);
            if (daysLeft <= 30 && daysLeft >= 0) {
                wasteValue += medicine.stock * medicine.price;
            }
        }
        return wasteValue;
    }

    // Get category-wise stock summary
    getCategorySummary() {
        const categories = {};
        for (const medicine of this.medicines) {
            if (!categories[medicine.category]) {
                categories[medicine.category] = {
                    totalStock: 0,
                    totalValue: 0,
                    medicines: []
                };
            }
            categories[medicine.category].totalStock += medicine.stock;
            categories[medicine.category].totalValue += medicine.stock * medicine.price;
            categories[medicine.category].medicines.push(medicine);
        }
        return categories;
    }

    // Get expiry distribution for chart
    getExpiryDistribution() {
        const distribution = {
            expired: 0,
            critical: 0,
            warning: 0,
            good: 0
        };
        
        for (const medicine of this.medicines) {
            const daysLeft = this.getDaysUntilExpiry(medicine.expiryDate);
            if (daysLeft < 0) distribution.expired += medicine.stock;
            else if (daysLeft <= 30) distribution.critical += medicine.stock;
            else if (daysLeft <= 90) distribution.warning += medicine.stock;
            else distribution.good += medicine.stock;
        }
        
        return distribution;
    }

    // Get month-wise expiry forecast
    getExpiryForecast(months = 6) {
        const forecast = [];
        const today = new Date();
        
        for (let i = 1; i <= months; i++) {
            const monthDate = new Date();
            monthDate.setMonth(today.getMonth() + i);
            const monthName = monthDate.toLocaleString('default', { month: 'long' });
            
            let expiringValue = 0;
            let expiringCount = 0;
            
            for (const medicine of this.medicines) {
                const expiryDate = new Date(medicine.expiryDate);
                if (expiryDate.getMonth() === monthDate.getMonth() && 
                    expiryDate.getFullYear() === monthDate.getFullYear()) {
                    expiringValue += medicine.stock * medicine.price;
                    expiringCount += medicine.stock;
                }
            }
            
            forecast.push({
                month: monthName,
                expiringCount: expiringCount,
                expiringValue: expiringValue
            });
        }
        
        return forecast;
    }

    // Generate discount recommendation
    getDiscountRecommendation(medicine) {
        const daysLeft = this.getDaysUntilExpiry(medicine.expiryDate);
        let discountPercent = 0;
        let urgency = "low";
        
        if (daysLeft <= 15) {
            discountPercent = 50;
            urgency = "critical";
        } else if (daysLeft <= 30) {
            discountPercent = 30;
            urgency = "high";
        } else if (daysLeft <= 60) {
            discountPercent = 20;
            urgency = "medium";
        } else if (daysLeft <= 90) {
            discountPercent = 10;
            urgency = "low";
        }
        
        return {
            medicine: medicine,
            discountPercent: discountPercent,
            urgency: urgency,
            suggestedPrice: Math.round(medicine.price * (100 - discountPercent) / 100)
        };
    }

    // Get urgent discount recommendations
    getUrgentDiscountRecommendations() {
        const recommendations = [];
        for (const medicine of this.medicines) {
            const daysLeft = this.getDaysUntilExpiry(medicine.expiryDate);
            if (daysLeft <= 60 && daysLeft >= 0) {
                recommendations.push(this.getDiscountRecommendation(medicine));
            }
        }
        return recommendations.sort((a, b) => a.medicine.expiryDate.localeCompare(b.medicine.expiryDate));
    }

    // Update stock after sale
    updateStock(medicineId, quantitySold) {
        const medicine = this.medicines.find(m => m.id === medicineId);
        if (medicine) {
            medicine.stock = Math.max(0, medicine.stock - quantitySold);
            
            // Record sale
            const sale = {
                medicine_id: medicineId,
                quantity: quantitySold,
                date: new Date().toISOString(),
                price: medicine.price
            };
            
            if (!this.salesHistory[medicineId]) {
                this.salesHistory[medicineId] = [];
            }
            this.salesHistory[medicineId].push(sale);
            
            return true;
        }
        return false;
    }

    // Process reorder
    processReorder(medicineId, quantity) {
        const medicine = this.medicines.find(m => m.id === medicineId);
        if (medicine) {
            medicine.stock += quantity;
            this.reorderHistory.push({
                medicine_id: medicineId,
                quantity: quantity,
                date: new Date().toISOString(),
                cost: quantity * medicine.price
            });
            return true;
        }
        return false;
    }

    // Get reorder history
    getReorderHistory(limit = 20) {
        return this.reorderHistory.slice(-limit);
    }

    // Get sales history for chart
    getSalesHistory(medicineId, days = 90) {
        const history = this.salesHistory[medicineId] || [];
        const cutoff = new Date();
        cutoff.setDate(cutoff.getDate() - days);
        
        const dailySales = {};
        
        for (const sale of history) {
            const date = new Date(sale.date).toISOString().split('T')[0];
            if (new Date(date) >= cutoff) {
                dailySales[date] = (dailySales[date] || 0) + sale.quantity;
            }
        }
        
        const result = [];
        for (let i = days; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            const dateStr = date.toISOString().split('T')[0];
            result.push(dailySales[dateStr] || 0);
        }
        
        return result;
    }

    // Get date labels for chart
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

    // Get medicine by ID
    getMedicine(medicineId) {
        return this.medicines.find(m => m.id === medicineId);
    }

    // Get all medicines
    getAllMedicines() {
        return this.medicines;
    }

    // Search medicines
    searchMedicines(query) {
        const lowerQuery = query.toLowerCase();
        return this.medicines.filter(m => 
            m.name.toLowerCase().includes(lowerQuery) ||
            m.name_hi.includes(lowerQuery) ||
            m.name_kn.includes(lowerQuery) ||
            m.category.toLowerCase().includes(lowerQuery)
        );
    }
}

// ============================================
// EXPORT AND INITIALIZE
// ============================================

const pharmaManager = new PharmaManager();

// Export for use in pages
window.pharmaManager = pharmaManager;