// js/business.js - Complete Business Intelligence Logic with ARIMA

// ============================================
// BUSINESS DATA MANAGER
// ============================================

class BusinessManager {
    constructor() {
        this.currentProduct = null;
        this.products = [];
        this.salesHistory = {};
        this.predictions = {};
        this.charts = {};
        this.init();
    }

    // Initialize business manager
    async init() {
        await this.loadProducts();
        await this.loadSalesHistory();
    }

    // Load products from database or use defaults
    async loadProducts() {
        // Try to load from database first
        if (window.dbManager) {
            try {
                const userId = localStorage.getItem('user_id') || 1;
                const dbProducts = await dbManager.getByIndex('products', 'user_id', userId);
                if (dbProducts && dbProducts.length > 0) {
                    this.products = dbProducts;
                    return;
                }
            } catch (e) {
                console.log('Loading from DB failed, using default products');
            }
        }

        // Default products for Hulkoti, Gadag region
        this.products = [
            { id: 1, name: "Wheat Flour", category: "groceries", current_stock: 500, unit: "kg", price: 35, reorder_point: 100, lead_time: 3 },
            { id: 2, name: "Rice (Sona Masoori)", category: "groceries", current_stock: 800, unit: "kg", price: 55, reorder_point: 150, lead_time: 5 },
            { id: 3, name: "Groundnut Oil", category: "groceries", current_stock: 200, unit: "L", price: 120, reorder_point: 50, lead_time: 4 },
            { id: 4, name: "Jaggery", category: "groceries", current_stock: 150, unit: "kg", price: 60, reorder_point: 40, lead_time: 3 },
            { id: 5, name: "Toor Dal", category: "groceries", current_stock: 300, unit: "kg", price: 110, reorder_point: 80, lead_time: 4 },
            { id: 6, name: "Red Chilli Powder", category: "spices", current_stock: 100, unit: "kg", price: 250, reorder_point: 30, lead_time: 5 },
            { id: 7, name: "Turmeric Powder", category: "spices", current_stock: 120, unit: "kg", price: 80, reorder_point: 35, lead_time: 4 },
            { id: 8, name: "Coriander Powder", category: "spices", current_stock: 90, unit: "kg", price: 70, reorder_point: 25, lead_time: 3 }
        ];
    }

    // Load sales history for all products
    async loadSalesHistory() {
        // Generate realistic sales data for past 180 days
        for (const product of this.products) {
            this.salesHistory[product.id] = this.generateSalesHistory(product.id);
        }
    }

    // Generate realistic sales history with seasonality
    generateSalesHistory(productId, days = 180) {
        const history = [];
        const baseDemand = this.getBaseDemand(productId);
        const today = new Date();
        
        for (let i = days; i >= 0; i--) {
            const date = new Date();
            date.setDate(today.getDate() - i);
            
            // Base demand
            let demand = baseDemand;
            
            // Day of week effect (weekends 30% higher)
            const dayOfWeek = date.getDay();
            if (dayOfWeek === 0 || dayOfWeek === 6) {
                demand *= 1.3;
            }
            
            // Month effect (festival months have higher demand)
            const month = date.getMonth();
            if (month === 10) { // November (Diwali season)
                demand *= 2.0;
            } else if (month === 2 || month === 3) { // March-April (harvest season)
                demand *= 1.4;
            } else if (month === 7 || month === 8) { // August-September (festivals)
                demand *= 1.5;
            }
            
            // Add random variation (±15%)
            const randomFactor = 0.85 + Math.random() * 0.3;
            demand = Math.round(demand * randomFactor);
            
            history.push({
                date: date.toISOString().split('T')[0],
                quantity: Math.max(5, demand),
                product_id: productId
            });
        }
        
        return history;
    }

    // Get base demand for product
    getBaseDemand(productId) {
        const baseDemands = {
            1: 45,   // Wheat Flour
            2: 55,   // Rice
            3: 18,   // Groundnut Oil
            4: 12,   // Jaggery
            5: 25,   // Toor Dal
            6: 8,    // Red Chilli Powder
            7: 10,   // Turmeric Powder
            8: 9     // Coriander Powder
        };
        return baseDemands[productId] || 20;
    }

    // Get sales history for a product
    getSalesHistory(productId, days = 90) {
        const history = this.salesHistory[productId] || [];
        const cutoff = new Date();
        cutoff.setDate(cutoff.getDate() - days);
        
        return history
            .filter(h => new Date(h.date) >= cutoff)
            .map(h => h.quantity);
    }

    // Get dates for chart labels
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

    // Run ARIMA prediction for a product
    async runPrediction(productId, days = 30) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return null;
        
        const salesHistory = this.getSalesHistory(productId, 180);
        
        // Use AutoARIMA for best parameters
        let model;
        if (window.AutoARIMA) {
            const autoArima = new AutoARIMA(salesHistory, 5, 1, 5);
            model = autoArima.fit();
        } else if (window.ARIMA) {
            model = new ARIMA(salesHistory, [5, 1, 0]);
            model.fit();
        } else {
            // Fallback simple forecasting
            return this.simpleForecast(salesHistory, days);
        }
        
        const forecast = model.forecast(days, 0.95);
        
        // Store prediction
        this.predictions[productId] = {
            product_id: productId,
            forecast: forecast.forecast,
            lower: forecast.lower,
            upper: forecast.upper,
            generated_at: new Date().toISOString(),
            model_params: forecast.modelParams
        };
        
        // Save to database if available
        if (window.dbManager) {
            const userId = localStorage.getItem('user_id') || 1;
            await dbManager.savePrediction(userId, productId, this.predictions[productId]);
        }
        
        return this.predictions[productId];
    }

    // Simple fallback forecast (moving average + trend)
    simpleForecast(history, days) {
        const n = history.length;
        const last30 = history.slice(-30);
        const movingAverage = last30.reduce((a, b) => a + b, 0) / last30.length;
        
        // Calculate trend
        const firstAvg = history.slice(-60, -30).reduce((a, b) => a + b, 0) / 30;
        const trend = (movingAverage - firstAvg) / 30;
        
        const forecast = [];
        const lower = [];
        const upper = [];
        
        for (let i = 1; i <= days; i++) {
            const value = Math.max(0, Math.round(movingAverage + trend * i));
            forecast.push(value);
            lower.push(Math.max(0, Math.round(value * 0.7)));
            upper.push(Math.round(value * 1.3));
        }
        
        return { forecast, lower, upper, confidence: 0.95 };
    }

    // Calculate stockout risk
    calculateStockoutRisk(currentStock, forecast30Days) {
        const totalForecast = forecast30Days.reduce((a, b) => a + b, 0);
        const ratio = currentStock / totalForecast;
        
        if (ratio >= 1.5) {
            return { risk: "Low", percent: 15, color: "status-good", message: "Stock levels are healthy" };
        } else if (ratio >= 1.0) {
            return { risk: "Medium", percent: 45, color: "status-warning", message: "Consider increasing order quantity" };
        } else if (ratio >= 0.5) {
            return { risk: "High", percent: 75, color: "status-critical", message: "Order immediately to avoid stockout" };
        } else {
            return { risk: "Critical", percent: 95, color: "status-critical", message: "URGENT: Stockout imminent" };
        }
    }

    // Calculate Economic Order Quantity (EOQ)
    calculateEOQ(demand, orderingCost = 50, holdingCostPercent = 0.2, unitPrice) {
        // EOQ = sqrt(2 * D * S / H)
        // D = annual demand, S = ordering cost per order, H = holding cost per unit per year
        const annualDemand = demand * 12;
        const holdingCost = unitPrice * holdingCostPercent;
        const eoq = Math.sqrt((2 * annualDemand * orderingCost) / holdingCost);
        return Math.ceil(eoq);
    }

    // Calculate Safety Stock
    calculateSafetyStock(demand, leadTime = 5, serviceLevel = 0.95) {
        // Z-score for service level (95% = 1.65)
        const zScore = serviceLevel === 0.95 ? 1.65 : (serviceLevel === 0.99 ? 2.33 : 1.28);
        const demandVariability = demand * 0.2; // Assume 20% variability
        const safetyStock = zScore * demandVariability * Math.sqrt(leadTime);
        return Math.ceil(safetyStock);
    }

    // Calculate Reorder Point
    calculateReorderPoint(dailyDemand, leadTime, safetyStock) {
        return dailyDemand * leadTime + safetyStock;
    }

    // Get comprehensive inventory optimization recommendations
    getOptimizationRecommendations(product, forecast30Days) {
        const totalForecast = forecast30Days.reduce((a, b) => a + b, 0);
        const dailyDemand = totalForecast / 30;
        
        const eoq = this.calculateEOQ(dailyDemand, 50, 0.2, product.price);
        const safetyStock = this.calculateSafetyStock(dailyDemand, product.lead_time || 5);
        const reorderPoint = this.calculateReorderPoint(dailyDemand, product.lead_time || 5, safetyStock);
        const stockoutRisk = this.calculateStockoutRisk(product.current_stock, forecast30Days);
        
        let orderRecommendation = null;
        if (product.current_stock <= reorderPoint) {
            const orderQuantity = Math.ceil(eoq - (product.current_stock - reorderPoint));
            orderRecommendation = {
                needed: true,
                quantity: Math.max(0, orderQuantity),
                urgency: stockoutRisk.risk === "Critical" ? "Immediate" : (stockoutRisk.risk === "High" ? "Today" : "This week")
            };
        } else {
            orderRecommendation = { needed: false, quantity: 0 };
        }
        
        return {
            eoq,
            safetyStock,
            reorderPoint,
            stockoutRisk,
            orderRecommendation,
            totalForecast,
            dailyDemand,
            inventoryTurnover: (totalForecast * 12) / product.current_stock
        };
    }

    // Create forecast chart
    createForecastChart(canvasId, historicalData, forecastData, lowerBound, upperBound, dates) {
        const ctx = document.getElementById(canvasId);
        if (!ctx) return null;
        
        // Destroy existing chart if any
        if (this.charts[canvasId]) {
            this.charts[canvasId].destroy();
        }
        
        // Combine historical and forecast dates
        const allDates = [...dates, ...this.getFutureDates(forecastData.length)];
        
        // Combine data
        const historicalWithNull = [...historicalData, ...new Array(forecastData.length).fill(null)];
        const forecastWithNull = [...new Array(historicalData.length).fill(null), ...forecastData];
        
        this.charts[canvasId] = new Chart(ctx, {
            type: 'line',
            data: {
                labels: allDates,
                datasets: [
                    {
                        label: 'Historical Sales',
                        data: historicalWithNull,
                        borderColor: '#FF6B35',
                        backgroundColor: 'transparent',
                        borderWidth: 2,
                        pointRadius: 0,
                        tension: 0.4
                    },
                    {
                        label: 'Forecast',
                        data: forecastWithNull,
                        borderColor: '#00C9A7',
                        backgroundColor: 'transparent',
                        borderWidth: 2,
                        borderDash: [5, 5],
                        pointRadius: 3,
                        pointBackgroundColor: '#00C9A7',
                        tension: 0.4
                    },
                    {
                        label: 'Confidence Interval (95%)',
                        data: upperBound,
                        borderColor: 'transparent',
                        backgroundColor: 'rgba(0, 201, 167, 0.1)',
                        fill: '+1',
                        type: 'line',
                        pointRadius: 0
                    },
                    {
                        label: 'Lower Bound',
                        data: lowerBound,
                        borderColor: 'transparent',
                        backgroundColor: 'transparent',
                        fill: false,
                        pointRadius: 0
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                interaction: { mode: 'index', intersect: false },
                plugins: {
                    legend: { labels: { color: '#B0B8D0' } },
                    tooltip: { mode: 'index', intersect: false }
                },
                scales: {
                    y: {
                        grid: { color: 'rgba(255,255,255,0.05)' },
                        ticks: { color: '#B0B8D0' },
                        title: { display: true, text: 'Units Sold', color: '#B0B8D0' }
                    },
                    x: {
                        ticks: { color: '#B0B8D0', maxRotation: 45, autoSkip: true, maxTicksLimit: 10 },
                        title: { display: true, text: 'Date', color: '#B0B8D0' }
                    }
                }
            }
        });
        
        return this.charts[canvasId];
    }

    // Get future dates for forecast
    getFutureDates(count) {
        const dates = [];
        const today = new Date();
        for (let i = 1; i <= count; i++) {
            const date = new Date();
            date.setDate(today.getDate() + i);
            dates.push(date.toLocaleDateString());
        }
        return dates;
    }

    // Generate PDF report
    async generateReport(productId, prediction) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;
        
        const optimization = this.getOptimizationRecommendations(product, prediction.forecast);
        
        const reportHtml = `
            <!DOCTYPE html>
            <html>
            <head>
                <title>Inventory Report - ${product.name}</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 40px; }
                    h1 { color: #FF6B35; }
                    .section { margin: 20px 0; padding: 15px; border: 1px solid #ddd; border-radius: 8px; }
                    .metric { margin: 10px 0; }
                    .value { font-weight: bold; color: #00C9A7; }
                </style>
            </head>
            <body>
                <h1>Inventory Oracle - Business Report</h1>
                <p>Generated: ${new Date().toLocaleString()}</p>
                
                <div class="section">
                    <h2>Product Information</h2>
                    <div class="metric">Name: <span class="value">${product.name}</span></div>
                    <div class="metric">Current Stock: <span class="value">${product.current_stock} ${product.unit}</span></div>
                    <div class="metric">Unit Price: <span class="value">₹${product.price}</span></div>
                </div>
                
                <div class="section">
                    <h2>Demand Forecast (Next 30 Days)</h2>
                    <div class="metric">Total Forecast: <span class="value">${optimization.totalForecast} ${product.unit}</span></div>
                    <div class="metric">Daily Average: <span class="value">${Math.round(optimization.dailyDemand)} ${product.unit}</span></div>
                    <div class="metric">Stockout Risk: <span class="value">${optimization.stockoutRisk.risk} (${optimization.stockoutRisk.percent}%)</span></div>
                </div>
                
                <div class="section">
                    <h2>Inventory Optimization</h2>
                    <div class="metric">Economic Order Quantity (EOQ): <span class="value">${optimization.eoq} ${product.unit}</span></div>
                    <div class="metric">Safety Stock: <span class="value">${optimization.safetyStock} ${product.unit}</span></div>
                    <div class="metric">Reorder Point: <span class="value">${Math.round(optimization.reorderPoint)} ${product.unit}</span></div>
                    <div class="metric">Inventory Turnover: <span class="value">${optimization.inventoryTurnover.toFixed(1)}x per year</span></div>
                </div>
                
                ${optimization.orderRecommendation.needed ? `
                <div class="section">
                    <h2>Order Recommendation</h2>
                    <div class="metric">Order Quantity: <span class="value">${optimization.orderRecommendation.quantity} ${product.unit}</span></div>
                    <div class="metric">Urgency: <span class="value">${optimization.orderRecommendation.urgency}</span></div>
                </div>
                ` : ''}
            </body>
            </html>
        `;
        
        // Create download link
        const blob = new Blob([reportHtml], { type: 'text/html' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `inventory_report_${product.name}_${new Date().toISOString().split('T')[0]}.html`;
        link.click();
    }

    // Get product by ID
    getProduct(productId) {
        return this.products.find(p => p.id === productId);
    }

    // Get all products
    getAllProducts() {
        return this.products;
    }
}

// ============================================
// EXPORT AND INITIALIZE
// ============================================

const businessManager = new BusinessManager();

// Export for use in pages
window.businessManager = businessManager;