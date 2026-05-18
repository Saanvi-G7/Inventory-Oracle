// js/database.js - Complete IndexedDB Database Manager for Inventory Oracle

// ============================================
// DATABASE CONFIGURATION
// ============================================

const DB_CONFIG = {
    name: 'InventoryOracleDB',
    version: 2,
    stores: {
        users: { keyPath: 'id', autoIncrement: true, indexes: ['email', 'created_at'] },
        products: { keyPath: 'id', autoIncrement: true, indexes: ['user_id', 'category', 'name'] },
        sales_history: { keyPath: 'id', autoIncrement: true, indexes: ['product_id', 'sale_date', 'user_id'] },
        inventory: { keyPath: 'id', autoIncrement: true, indexes: ['product_id', 'user_id', 'stock_level'] },
        predictions: { keyPath: 'id', autoIncrement: true, indexes: ['product_id', 'prediction_date', 'user_id'] },
        farmers_data: { keyPath: 'id', autoIncrement: true, indexes: ['user_id', 'crop_type', 'date'] },
        fashion_data: { keyPath: 'id', autoIncrement: true, indexes: ['user_id', 'festival', 'category'] },
        pharma_data: { keyPath: 'id', autoIncrement: true, indexes: ['user_id', 'medicine_id', 'expiry_date'] },
        user_settings: { keyPath: 'user_id', indexes: ['language', 'voice_enabled'] }
    }
};

// ============================================
// DATABASE MANAGER CLASS
// ============================================

class DatabaseManager {
    constructor() {
        this.db = null;
        this.isInitialized = false;
        this.initPromise = null;
    }

    // Initialize database connection
    async init() {
        if (this.isInitialized && this.db) {
            return this.db;
        }

        if (this.initPromise) {
            return this.initPromise;
        }

        this.initPromise = new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_CONFIG.name, DB_CONFIG.version);

            request.onerror = (event) => {
                console.error('Database error:', event.target.error);
                reject(event.target.error);
            };

            request.onsuccess = (event) => {
                this.db = event.target.result;
                this.isInitialized = true;
                console.log('Database initialized successfully');
                resolve(this.db);
            };

            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                const oldVersion = event.oldVersion;
                
                console.log(`Upgrading database from version ${oldVersion} to ${DB_CONFIG.version}`);
                
                // Create all object stores
                for (const [storeName, config] of Object.entries(DB_CONFIG.stores)) {
                    if (!db.objectStoreNames.contains(storeName)) {
                        const store = db.createObjectStore(storeName, config);
                        
                        // Create indexes
                        if (config.indexes) {
                            config.indexes.forEach(index => {
                                store.createIndex(index, index, { unique: false });
                            });
                        }
                        
                        console.log(`Created store: ${storeName}`);
                    }
                }
                
                // Seed initial data if needed
                this.seedInitialData(db);
            };
        });

        return this.initPromise;
    }

    // Seed initial data for demo
    async seedInitialData(db) {
        // Check if users store is empty
        const transaction = db.transaction(['users'], 'readonly');
        const store = transaction.objectStore('users');
        const countRequest = store.count();
        
        countRequest.onsuccess = () => {
            if (countRequest.result === 0) {
                this.insertDemoData(db);
            }
        };
    }

    // Insert demo data
    async insertDemoData(db) {
        const demoUser = {
            email: 'demo@inventoryoracle.com',
            name: 'Demo User',
            created_at: new Date().toISOString(),
            language: 'en',
            voice_enabled: true
        };
        
        const transaction = db.transaction(['users'], 'readwrite');
        const store = transaction.objectStore('users');
        store.add(demoUser);
        
        console.log('Demo data seeded');
    }

    // ============================================
    // GENERIC CRUD OPERATIONS
    // ============================================

    // Add a record
    async add(storeName, data) {
        await this.init();
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([storeName], 'readwrite');
            const store = transaction.objectStore(storeName);
            const request = store.add(data);
            
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    // Get a record by ID
    async get(storeName, id) {
        await this.init();
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([storeName], 'readonly');
            const store = transaction.objectStore(storeName);
            const request = store.get(id);
            
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    // Get all records from a store
    async getAll(storeName) {
        await this.init();
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([storeName], 'readonly');
            const store = transaction.objectStore(storeName);
            const request = store.getAll();
            
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    // Update a record
    async update(storeName, id, data) {
        await this.init();
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([storeName], 'readwrite');
            const store = transaction.objectStore(storeName);
            const request = store.put({ ...data, id });
            
            request.onsuccess = () => resolve(true);
            request.onerror = () => reject(request.error);
        });
    }

    // Delete a record
    async delete(storeName, id) {
        await this.init();
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([storeName], 'readwrite');
            const store = transaction.objectStore(storeName);
            const request = store.delete(id);
            
            request.onsuccess = () => resolve(true);
            request.onerror = () => reject(request.error);
        });
    }

    // Clear all records from a store
    async clear(storeName) {
        await this.init();
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([storeName], 'readwrite');
            const store = transaction.objectStore(storeName);
            const request = store.clear();
            
            request.onsuccess = () => resolve(true);
            request.onerror = () => reject(request.error);
        });
    }

    // ============================================
    // QUERY OPERATIONS
    // ============================================

    // Get records by index
    async getByIndex(storeName, indexName, value) {
        await this.init();
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([storeName], 'readonly');
            const store = transaction.objectStore(storeName);
            const index = store.index(indexName);
            const request = index.getAll(value);
            
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    // Get records by range
    async getByRange(storeName, indexName, lower, upper, lowerOpen = false, upperOpen = false) {
        await this.init();
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([storeName], 'readonly');
            const store = transaction.objectStore(storeName);
            const index = store.index(indexName);
            const range = IDBKeyRange.bound(lower, upper, lowerOpen, upperOpen);
            const request = index.getAll(range);
            
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    // ============================================
    // BUSINESS-SPECIFIC METHODS
    // ============================================

    // Save sales history from CSV or manual entry
    async saveSalesHistory(userId, salesData) {
        await this.init();
        
        const transaction = this.db.transaction(['sales_history'], 'readwrite');
        const store = transaction.objectStore('sales_history');
        
        for (const sale of salesData) {
            store.add({
                ...sale,
                user_id: userId,
                created_at: new Date().toISOString()
            });
        }
        
        return new Promise((resolve, reject) => {
            transaction.oncomplete = () => resolve(true);
            transaction.onerror = () => reject(transaction.error);
        });
    }

    // Get sales history for a product
    async getProductSalesHistory(userId, productId, days = 90) {
        await this.init();
        
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - days);
        
        const allSales = await this.getByIndex('sales_history', 'user_id', userId);
        
        return allSales.filter(sale => 
            sale.product_id === productId && 
            new Date(sale.sale_date) >= cutoffDate
        ).sort((a, b) => new Date(a.sale_date) - new Date(b.sale_date));
    }

    // Save prediction results
    async savePrediction(userId, productId, predictionData) {
        return await this.add('predictions', {
            user_id: userId,
            product_id: productId,
            prediction_date: new Date().toISOString(),
            forecast: predictionData.forecast,
            lower_bound: predictionData.lower_bound,
            upper_bound: predictionData.upper_bound,
            model_used: predictionData.model_used || 'ARIMA'
        });
    }

    // Get recent predictions
    async getRecentPredictions(userId, limit = 10) {
        const allPredictions = await this.getByIndex('predictions', 'user_id', userId);
        return allPredictions.sort((a, b) => 
            new Date(b.prediction_date) - new Date(a.prediction_date)
        ).slice(0, limit);
    }

    // Save farmer crop data
    async saveFarmerCropData(userId, cropData) {
        return await this.add('farmers_data', {
            user_id: userId,
            crop_type: cropData.crop,
            quantity: cropData.quantity,
            harvest_date: cropData.harvest_date || new Date().toISOString(),
            storage_location: cropData.storage_location,
            notes: cropData.notes,
            created_at: new Date().toISOString()
        });
    }

    // Get farmer's crop history
    async getFarmerCropHistory(userId, cropType = null) {
        let allCrops = await this.getByIndex('farmers_data', 'user_id', userId);
        if (cropType) {
            allCrops = allCrops.filter(crop => crop.crop_type === cropType);
        }
        return allCrops.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    }

    // Save fashion product inventory
    async saveFashionProduct(userId, productData) {
        return await this.add('fashion_data', {
            user_id: userId,
            product_name: productData.name,
            category: productData.category,
            festival_multiplier: productData.festival_multiplier || {},
            base_demand: productData.base_demand,
            current_stock: productData.current_stock,
            created_at: new Date().toISOString()
        });
    }

    // Get fashion products by category
    async getFashionProductsByCategory(userId, category) {
        const allProducts = await this.getByIndex('fashion_data', 'user_id', userId);
        return allProducts.filter(p => p.category === category);
    }

    // Save pharma medicine data
    async saveMedicine(userId, medicineData) {
        return await this.add('pharma_data', {
            user_id: userId,
            medicine_name: medicineData.name,
            batch_number: medicineData.batch_number,
            stock_quantity: medicineData.stock,
            expiry_date: medicineData.expiry_date,
            reorder_point: medicineData.reorder_point,
            price: medicineData.price,
            created_at: new Date().toISOString()
        });
    }

    // Get expiring medicines (within N days)
    async getExpiringMedicines(userId, days = 30) {
        const allMedicines = await this.getByIndex('pharma_data', 'user_id', userId);
        const today = new Date();
        const futureDate = new Date();
        futureDate.setDate(today.getDate() + days);
        
        return allMedicines.filter(med => {
            const expiryDate = new Date(med.expiry_date);
            return expiryDate >= today && expiryDate <= futureDate;
        });
    }

    // Get low stock medicines
    async getLowStockMedicines(userId) {
        const allMedicines = await this.getByIndex('pharma_data', 'user_id', userId);
        return allMedicines.filter(med => med.stock_quantity <= med.reorder_point);
    }

    // Save user settings
    async saveUserSettings(userId, settings) {
        const existing = await this.get('user_settings', userId);
        if (existing) {
            await this.update('user_settings', userId, { ...existing, ...settings });
        } else {
            await this.add('user_settings', { user_id: userId, ...settings });
        }
    }

    // Get user settings
    async getUserSettings(userId) {
        return await this.get('user_settings', userId);
    }

    // ============================================
    // UTILITY METHODS
    // ============================================

    // Export all data for a user
    async exportUserData(userId) {
        const stores = ['products', 'sales_history', 'predictions', 'farmers_data', 'fashion_data', 'pharma_data', 'user_settings'];
        const exportData = {};
        
        for (const storeName of stores) {
            const items = await this.getByIndex(storeName, 'user_id', userId);
            exportData[storeName] = items;
        }
        
        return exportData;
    }

    // Clear all user data
    async clearUserData(userId) {
        const stores = ['products', 'sales_history', 'predictions', 'farmers_data', 'fashion_data', 'pharma_data'];
        
        for (const storeName of stores) {
            const items = await this.getByIndex(storeName, 'user_id', userId);
            for (const item of items) {
                await this.delete(storeName, item.id);
            }
        }
        
        console.log(`Cleared all data for user ${userId}`);
        return true;
    }

    // Get database statistics
    async getStats() {
        await this.init();
        const stats = {};
        
        for (const storeName of Object.keys(DB_CONFIG.stores)) {
            const count = await this.getCount(storeName);
            stats[storeName] = count;
        }
        
        return stats;
    }

    // Get count of records in a store
    async getCount(storeName) {
        await this.init();
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([storeName], 'readonly');
            const store = transaction.objectStore(storeName);
            const request = store.count();
            
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }
}

// ============================================
// EXPORT AND INITIALIZE
// ============================================

// Create singleton instance
const dbManager = new DatabaseManager();

// Initialize on page load
document.addEventListener('DOMContentLoaded', async () => {
    try {
        await dbManager.init();
        console.log('Database manager ready');
    } catch (error) {
        console.error('Failed to initialize database:', error);
    }
});

// Export for use in other files
window.dbManager = dbManager;
window.DB_CONFIG = DB_CONFIG;