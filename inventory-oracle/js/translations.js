// js/translations.js - Complete Translation Maps for English, Hindi, Kannada

// ============================================
// MASTER TRANSLATION DATABASE
// ============================================

const TRANSLATIONS = {
    en: {
        // App metadata
        app_name: "Inventory Oracle",
        app_tagline: "AI-Powered Inventory Intelligence",
        
        // Navigation
        nav_home: "Home",
        nav_dashboard: "Dashboard",
        nav_business: "Business",
        nav_farmers: "Farmers",
        nav_fashion: "Fashion",
        nav_pharma: "Pharma",
        nav_profile: "Profile",
        nav_logout: "Logout",
        nav_language: "Language",
        
        // Common actions
        submit: "Submit",
        cancel: "Cancel",
        save: "Save",
        delete: "Delete",
        edit: "Edit",
        update: "Update",
        close: "Close",
        back: "Back",
        next: "Next",
        confirm: "Confirm",
        yes: "Yes",
        no: "No",
        ok: "OK",
        
        // Messages
        loading: "Loading...",
        success: "Success!",
        error: "Error",
        warning: "Warning",
        info: "Information",
        no_data: "No data available",
        network_error: "Network error. Please check your connection.",
        session_expired: "Session expired. Please login again.",
        save_success: "Data saved successfully",
        delete_success: "Data deleted successfully",
        update_success: "Data updated successfully",
        
        // Login page
        login_title: "Welcome to Inventory Oracle",
        login_subtitle: "Sign in to access your dashboard",
        email: "Email address",
        password: "Password",
        login_btn: "Sign In",
        forgot_password: "Forgot password?",
        no_account: "Don't have an account?",
        sign_up: "Sign up",
        demo_info: "Demo Mode: Use any email/password",
        
        // Dashboard
        welcome_back: "Welcome back",
        total_products: "Total Products",
        forecast_accuracy: "Forecast Accuracy",
        stockout_risk: "Stockout Risk",
        waste_avoided: "Waste Avoided",
        recent_activity: "Recent Activity",
        view_all: "View All",
        
        // Business section
        business_title: "Small Business Intelligence",
        business_subtitle: "AI-powered demand forecasting using ARIMA time-series analysis",
        select_product: "Select Product",
        forecast_demand: "Forecast Demand (30 days)",
        stockout_risk_label: "Stockout Risk",
        reorder_quantity: "Reorder Quantity",
        confidence_interval: "Confidence Interval",
        historical_sales: "Historical Sales",
        forecast_chart: "AI Forecast",
        run_prediction: "Run AI Prediction",
        download_report: "Download Report",
        listen_insights: "Listen to Insights",
        optimization_recommendations: "Inventory Optimization Recommendations",
        safety_stock: "Safety Stock",
        eoq: "Economic Order Quantity (EOQ)",
        reorder_point: "Reorder Point",
        inventory_turnover: "Inventory Turnover",
        
        // Farmers section
        farmers_title: "Farmers - KisaanGPT",
        farmers_subtitle: "Voice-first AI assistant for crop storage and market prices",
        weather_info: "Weather Information",
        location: "Hulkoti, Gadag, Karnataka",
        temperature: "Temperature",
        humidity: "Humidity",
        wind_speed: "Wind Speed",
        condition: "Condition",
        voice_assistant: "Voice Assistant",
        click_mic: "Click mic and speak",
        example_commands: "Example commands",
        conversation: "Conversation",
        storage_tips: "Storage Tips for Current Weather",
        market_prices: "Market Prices",
        best_selling_time: "Best Time to Sell",
        crop_advice: "Crop-Specific Advice",
        
        // Fashion section
        fashion_title: "Fashion Retail Intelligence",
        fashion_subtitle: "Festival & weather-based demand prediction",
        select_festival: "Select Festival 2026",
        weather_condition: "Weather Condition",
        product_category: "Product Category",
        demand_prediction: "AI Demand Prediction",
        units_expected: "units expected",
        vs_normal: "vs Normal Month",
        recommended_stock: "Recommended Stock",
        category_breakdown: "Category-wise Demand Split",
        actionable_insights: "Actionable Insights",
        pre_order: "Launch pre-orders 30 days before festival",
        early_bird: "Offer early bird discounts",
        
        // Pharma section
        pharma_title: "Pharma Inventory Intelligence",
        pharma_subtitle: "Expiry tracking, reorder alerts, and waste reduction",
        total_medicines: "Total Medicines",
        expiring_soon: "Expiring in 30 days",
        low_stock: "Low Stock Items",
        potential_waste: "Potential Waste Value",
        medicine_inventory: "Medicine Inventory",
        medicine_name: "Medicine",
        stock: "Stock",
        expiry_date: "Expiry Date",
        days_left: "Days Left",
        status: "Status",
        action: "Action",
        reorder_recommendations: "Reorder Recommendations",
        expiry_distribution: "Expiry Distribution",
        waste_tips: "Waste Reduction Tips",
        discount: "Discount",
        place_order: "Place Order",
        
        // Profile section
        profile_title: "Profile Settings",
        language_settings: "Language Settings",
        preferences: "Preferences",
        voice_feedback: "Voice Feedback",
        voice_desc: "Enable voice responses on all pages",
        animations: "Animations",
        animations_desc: "Enable smooth animations and transitions",
        auto_speak: "Auto-Speak Results",
        auto_speak_desc: "Automatically read prediction results aloud",
        account_info: "Account Information",
        member_since: "Member Since",
        total_predictions: "Total Predictions Run",
        inventory_items: "Inventory Items Tracked",
        waste_saved: "Total Waste Saved",
        export_data: "Export My Data",
        
        // Voice assistant
        voice_ready: "Voice assistant ready",
        listening: "Listening...",
        not_heard: "Sorry, I could not hear you",
        processing: "Processing your request",
        help_text: "You can ask me about inventory, sales forecasts, crop storage, medicine expiry, or festival demand.",
        
        // Status labels
        status_critical: "Critical",
        status_warning: "Warning",
        status_good: "Good",
        status_expired: "Expired",
        risk_low: "Low",
        risk_medium: "Medium",
        risk_high: "High",
        risk_critical: "Critical",
        
        // Units
        unit_kg: "kg",
        unit_l: "L",
        unit_pieces: "pieces",
        unit_tablets: "tablets",
        unit_capsules: "capsules",
        unit_bottles: "bottles",
        unit_pairs: "pairs",
        
        // Weather types
        weather_sunny: "Sunny / Hot",
        weather_rainy: "Rainy / Monsoon",
        weather_cold: "Cold / Winter",
        weather_moderate: "Moderate / Spring"
    },
    
    hi: {
        // App metadata
        app_name: "इन्वेंटरी ओरेकल",
        app_tagline: "एआई-संचालित इन्वेंट्री इंटेलिजेंस",
        
        // Navigation
        nav_home: "होम",
        nav_dashboard: "डैशबोर्ड",
        nav_business: "व्यवसाय",
        nav_farmers: "किसान",
        nav_fashion: "फैशन",
        nav_pharma: "फार्मा",
        nav_profile: "प्रोफाइल",
        nav_logout: "लॉगआउट",
        nav_language: "भाषा",
        
        // Common actions
        submit: "जमा करें",
        cancel: "रद्द करें",
        save: "सहेजें",
        delete: "हटाएं",
        edit: "संपादित करें",
        update: "अपडेट करें",
        close: "बंद करें",
        back: "वापस",
        next: "अगला",
        confirm: "पुष्टि करें",
        yes: "हाँ",
        no: "नहीं",
        ok: "ठीक है",
        
        // Messages
        loading: "लोड हो रहा है...",
        success: "सफलता!",
        error: "त्रुटि",
        warning: "चेतावनी",
        info: "जानकारी",
        no_data: "कोई डेटा उपलब्ध नहीं",
        network_error: "नेटवर्क त्रुटि। कृपया अपना कनेक्शन जांचें।",
        session_expired: "सत्र समाप्त हो गया। कृपया पुनः लॉगिन करें।",
        save_success: "डेटा सफलतापूर्वक सहेजा गया",
        delete_success: "डेटा सफलतापूर्वक हटा दिया गया",
        update_success: "डेटा सफलतापूर्वक अपडेट किया गया",
        
        // Login page
        login_title: "इन्वेंटरी ओरेकल में आपका स्वागत है",
        login_subtitle: "अपने डैशबोर्ड तक पहुंचने के लिए साइन इन करें",
        email: "ईमेल पता",
        password: "पासवर्ड",
        login_btn: "साइन इन करें",
        forgot_password: "पासवर्ड भूल गए?",
        no_account: "खाता नहीं है?",
        sign_up: "साइन अप करें",
        demo_info: "डेमो मोड: किसी भी ईमेल/पासवर्ड का उपयोग करें",
        
        // Dashboard
        welcome_back: "वापसी पर स्वागत है",
        total_products: "कुल उत्पाद",
        forecast_accuracy: "पूर्वानुमान सटीकता",
        stockout_risk: "स्टॉकआउट जोखिम",
        waste_avoided: "बचाई गई बर्बादी",
        recent_activity: "हाल की गतिविधि",
        view_all: "सभी देखें",
        
        // Business section
        business_title: "छोटे व्यवसाय इंटेलिजेंस",
        business_subtitle: "एरिमा टाइम-सीरीज विश्लेषण का उपयोग कर एआई-संचालित मांग पूर्वानुमान",
        select_product: "उत्पाद चुनें",
        forecast_demand: "पूर्वानुमानित मांग (30 दिन)",
        stockout_risk_label: "स्टॉकआउट जोखिम",
        reorder_quantity: "पुनः ऑर्डर मात्रा",
        confidence_interval: "विश्वास अंतराल",
        historical_sales: "ऐतिहासिक बिक्री",
        forecast_chart: "एआई पूर्वानुमान",
        run_prediction: "एआई पूर्वानुमान चलाएं",
        download_report: "रिपोर्ट डाउनलोड करें",
        listen_insights: "जानकारी सुनें",
        optimization_recommendations: "इन्वेंट्री अनुकूलन सिफारिशें",
        safety_stock: "सुरक्षा स्टॉक",
        eoq: "आर्थिक ऑर्डर मात्रा",
        reorder_point: "पुनः ऑर्डर बिंदु",
        inventory_turnover: "इन्वेंट्री टर्नओवर",
        
        // Farmers section
        farmers_title: "किसान - किसानGPT",
        farmers_subtitle: "फसल भंडारण और बाजार भाव के लिए वॉयस-फर्स्ट एआई सहायक",
        weather_info: "मौसम जानकारी",
        location: "हुलकोटी, गडग, कर्नाटक",
        temperature: "तापमान",
        humidity: "आर्द्रता",
        wind_speed: "हवा की गति",
        condition: "स्थिति",
        voice_assistant: "वॉयस असिस्टेंट",
        click_mic: "माइक पर क्लिक करें और बोलें",
        example_commands: "उदाहरण कमांड",
        conversation: "बातचीत",
        storage_tips: "वर्तमान मौसम के लिए भंडारण सुझाव",
        market_prices: "बाजार भाव",
        best_selling_time: "बेचने का सही समय",
        crop_advice: "फसल-विशिष्ट सलाह",
        
        // Fashion section
        fashion_title: "फैशन रिटेल इंटेलिजेंस",
        fashion_subtitle: "त्योहार और मौसम-आधारित मांग पूर्वानुमान",
        select_festival: "त्योहार चुनें 2026",
        weather_condition: "मौसम की स्थिति",
        product_category: "उत्पाद श्रेणी",
        demand_prediction: "एआई मांग पूर्वानुमान",
        units_expected: "इकाइयों की उम्मीद",
        vs_normal: "सामान्य माह से",
        recommended_stock: "अनुशंसित स्टॉक",
        category_breakdown: "श्रेणी-वार मांग विभाजन",
        actionable_insights: "क्रियाशील जानकारी",
        pre_order: "त्योहार से 30 दिन पहले प्री-ऑर्डर लॉन्च करें",
        early_bird: "अर्ली बर्ड डिस्काउंट प्रदान करें",
        
        // Pharma section
        pharma_title: "फार्मा इन्वेंट्री इंटेलिजेंस",
        pharma_subtitle: "समाप्ति ट्रैकिंग, पुनः ऑर्डर अलर्ट और अपशिष्ट में कमी",
        total_medicines: "कुल दवाएं",
        expiring_soon: "30 दिनों में समाप्त हो रही",
        low_stock: "कम स्टॉक वाली वस्तुएं",
        potential_waste: "संभावित अपशिष्ट मूल्य",
        medicine_inventory: "दवा इन्वेंट्री",
        medicine_name: "दवा",
        stock: "स्टॉक",
        expiry_date: "समाप्ति तिथि",
        days_left: "शेष दिन",
        status: "स्थिति",
        action: "कार्रवाई",
        reorder_recommendations: "पुनः ऑर्डर सिफारिशें",
        expiry_distribution: "समाप्ति वितरण",
        waste_tips: "अपशिष्ट कमी युक्तियाँ",
        discount: "छूट",
        place_order: "ऑर्डर दें",
        
        // Profile section
        profile_title: "प्रोफाइल सेटिंग्स",
        language_settings: "भाषा सेटिंग्स",
        preferences: "प्राथमिकताएँ",
        voice_feedback: "वॉयस फीडबैक",
        voice_desc: "सभी पृष्ठों पर वॉयस प्रतिक्रियाएँ सक्षम करें",
        animations: "एनिमेशन",
        animations_desc: "स्मूथ एनिमेशन और ट्रांज़िशन सक्षम करें",
        auto_speak: "ऑटो-स्पीक परिणाम",
        auto_speak_desc: "पूर्वानुमान परिणाम स्वचालित रूप से पढ़ें",
        account_info: "खाता जानकारी",
        member_since: "सदस्यता तिथि",
        total_predictions: "कुल पूर्वानुमान",
        inventory_items: "ट्रैक किए गए उत्पाद",
        waste_saved: "कुल बचाई गई बर्बादी",
        export_data: "मेरा डेटा निर्यात करें",
        
        // Voice assistant
        voice_ready: "वॉयस असिस्टेंट तैयार है",
        listening: "सुन रहा हूँ...",
        not_heard: "क्षमा करें, मैं आपको सुन नहीं सका",
        processing: "आपका अनुरोध संसाधित किया जा रहा है",
        help_text: "आप मुझसे इन्वेंट्री, बिक्री पूर्वानुमान, फसल भंडारण, दवा समाप्ति, या त्योहार मांग के बारे में पूछ सकते हैं।",
        
        // Status labels
        status_critical: "गंभीर",
        status_warning: "चेतावनी",
        status_good: "अच्छा",
        status_expired: "समाप्त",
        risk_low: "कम",
        risk_medium: "मध्यम",
        risk_high: "उच्च",
        risk_critical: "गंभीर",
        
        // Units
        unit_kg: "किलो",
        unit_l: "लीटर",
        unit_pieces: "टुकड़े",
        unit_tablets: "गोलियाँ",
        unit_capsules: "कैप्सूल",
        unit_bottles: "बोतलें",
        unit_pairs: "जोड़े",
        
        // Weather types
        weather_sunny: "धूप / गर्म",
        weather_rainy: "बारिश / मानसून",
        weather_cold: "ठंड / सर्दी",
        weather_moderate: "सामान्य / बसंत"
    },
    
    kn: {
        // App metadata
        app_name: "ಇನ್ವೆಂಟರಿ ಒರಾಕಲ್",
        app_tagline: "ಎಐ-ಚಾಲಿತ ಇನ್ವೆಂಟರಿ ಇಂಟೆಲಿಜೆನ್ಸ್",
        
        // Navigation
        nav_home: "ಮುಖಪುಟ",
        nav_dashboard: "ಡ್ಯಾಶ್ಬೋರ್ಡ್",
        nav_business: "ವ್ಯಾಪಾರ",
        nav_farmers: "ರೈತರು",
        nav_fashion: "ಫ್ಯಾಷನ್",
        nav_pharma: "ಫಾರ್ಮಾ",
        nav_profile: "ಪ್ರೊಫೈಲ್",
        nav_logout: "ಲಾಗೌಟ್",
        nav_language: "ಭಾಷೆ",
        
        // Common actions
        submit: "ಸಲ್ಲಿಸಿ",
        cancel: "ರದ್ದುಮಾಡಿ",
        save: "ಉಳಿಸಿ",
        delete: "ಅಳಿಸಿ",
        edit: "ಸಂಪಾದಿಸಿ",
        update: "ಅಪ್ಡೇಟ್ ಮಾಡಿ",
        close: "ಮುಚ್ಚಿ",
        back: "ಹಿಂದೆ",
        next: "ಮುಂದೆ",
        confirm: "ದೃಢೀಕರಿಸಿ",
        yes: "ಹೌದು",
        no: "ಇಲ್ಲ",
        ok: "ಸರಿ",
        
        // Messages
        loading: "ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
        success: "ಯಶಸ್ಸು!",
        error: "ದೋಷ",
        warning: "ಎಚ್ಚರಿಕೆ",
        info: "ಮಾಹಿತಿ",
        no_data: "ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ",
        network_error: "ನೆಟ್ವರ್ಕ್ ದೋಷ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಸಂಪರ್ಕವನ್ನು ಪರಿಶೀಲಿಸಿ.",
        session_expired: "ಸೆಶನ್ ಅವಧಿ ಮುಗಿದಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಲಾಗಿನ್ ಮಾಡಿ.",
        save_success: "ಮಾಹಿತಿಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಉಳಿಸಲಾಗಿದೆ",
        delete_success: "ಮಾಹಿತಿಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಅಳಿಸಲಾಗಿದೆ",
        update_success: "ಮಾಹಿತಿಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಅಪ್ಡೇಟ್ ಮಾಡಲಾಗಿದೆ",
        
        // Login page
        login_title: "ಇನ್ವೆಂಟರಿ ಒರಾಕಲ್ ಗೆ ಸುಸ್ವಾಗತ",
        login_subtitle: "ನಿಮ್ಮ ಡ್ಯಾಶ್ಬೋರ್ಡ್ ಅನ್ನು ಪ್ರವೇಶಿಸಲು ಸೈನ್ ಇನ್ ಮಾಡಿ",
        email: "ಇಮೇಲ್ ವಿಳಾಸ",
        password: "ಪಾಸ್ವರ್ಡ್",
        login_btn: "ಸೈನ್ ಇನ್",
        forgot_password: "ಪಾಸ್ವರ್ಡ್ ಮರೆತಿರಾ?",
        no_account: "ಖಾತೆ ಇಲ್ಲವೇ?",
        sign_up: "ಸೈನ್ ಅಪ್",
        demo_info: "ಡೆಮೋ ಮೋಡ್: ಯಾವುದೇ ಇಮೇಲ್/ಪಾಸ್ವರ್ಡ್ ಬಳಸಿ",
        
        // Dashboard
        welcome_back: "ಮರಳಿ ಸ್ವಾಗತ",
        total_products: "ಒಟ್ಟು ಉತ್ಪನ್ನಗಳು",
        forecast_accuracy: "ಮುನ್ಸೂಚನೆ ನಿಖರತೆ",
        stockout_risk: "ಸ್ಟಾಕ್ ಔಟ್ ಅಪಾಯ",
        waste_avoided: "ತ್ಯಾಜ್ಯ ತಪ್ಪಿಸಲಾಗಿದೆ",
        recent_activity: "ಇತ್ತೀಚಿನ ಚಟುವಟಿಕೆ",
        view_all: "ಎಲ್ಲವನ್ನೂ ನೋಡಿ",
        
        // Business section
        business_title: "ಸಣ್ಣ ವ್ಯಾಪಾರ ಇಂಟೆಲಿಜೆನ್ಸ್",
        business_subtitle: "ಏರಿಮಾ ಟೈಮ್-ಸೀರೀಸ್ ವಿಶ್ಲೇಷಣೆಯನ್ನು ಬಳಸಿಕೊಂಡು ಎಐ-ಚಾಲಿತ ಬೇಡಿಕೆ ಮುನ್ಸೂಚನೆ",
        select_product: "ಉತ್ಪನ್ನವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        forecast_demand: "ಮುನ್ಸೂಚಿತ ಬೇಡಿಕೆ (30 ದಿನಗಳು)",
        stockout_risk_label: "ಸ್ಟಾಕ್ ಔಟ್ ಅಪಾಯ",
        reorder_quantity: "ಮರು-ಆರ್ಡರ್ ಪ್ರಮಾಣ",
        confidence_interval: "ವಿಶ್ವಾಸಾರ್ಹ ಅಂತರ",
        historical_sales: "ಐತಿಹಾಸಿಕ ಮಾರಾಟ",
        forecast_chart: "ಎಐ ಮುನ್ಸೂಚನೆ",
        run_prediction: "ಎಐ ಮುನ್ಸೂಚನೆ ರನ್ ಮಾಡಿ",
        download_report: "ವರದಿ ಡೌನ್ಲೋಡ್ ಮಾಡಿ",
        listen_insights: "ಒಳನೋಟಗಳನ್ನು ಕೇಳಿ",
        optimization_recommendations: "ಇನ್ವೆಂಟರಿ ಆಪ್ಟಿಮೈಸೇಶನ್ ಶಿಫಾರಸುಗಳು",
        safety_stock: "ಸುರಕ್ಷತಾ ಸ್ಟಾಕ್",
        eoq: "ಆರ್ಥಿಕ ಆರ್ಡರ್ ಪ್ರಮಾಣ",
        reorder_point: "ಮರು-ಆರ್ಡರ್ ಬಿಂದು",
        inventory_turnover: "ಇನ್ವೆಂಟರಿ ವಹಿವಾಟು",
        
        // Farmers section
        farmers_title: "ರೈತರು - ಕಿಸಾನ್GPT",
        farmers_subtitle: "ಬೆಳೆ ಸಂಗ್ರಹಣೆ ಮತ್ತು ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳಿಗಾಗಿ ವಾಯ್ಸ್-ಫಸ್ಟ್ ಎಐ ಸಹಾಯಕ",
        weather_info: "ಹವಾಮಾನ ಮಾಹಿತಿ",
        location: "ಹುಲಕೋಟಿ, ಗಡಗ, ಕರ್ನಾಟಕ",
        temperature: "ತಾಪಮಾನ",
        humidity: "ತೇವಾಂಶ",
        wind_speed: "ಗಾಳಿಯ ವೇಗ",
        condition: "ಸ್ಥಿತಿ",
        voice_assistant: "ಧ್ವನಿ ಸಹಾಯಕ",
        click_mic: "ಮೈಕ್ ಕ್ಲಿಕ್ ಮಾಡಿ ಮತ್ತು ಮಾತನಾಡಿ",
        example_commands: "ಉದಾಹರಣೆ ಆಜ್ಞೆಗಳು",
        conversation: "ಸಂಭಾಷಣೆ",
        storage_tips: "ಪ್ರಸ್ತುತ ಹವಾಮಾನಕ್ಕಾಗಿ ಸಂಗ್ರಹಣಾ ಸಲಹೆಗಳು",
        market_prices: "ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು",
        best_selling_time: "ಮಾರಾಟದ ಸೂಕ್ತ ಸಮಯ",
        crop_advice: "ಬೆಳೆ-ನಿರ್ದಿಷ್ಟ ಸಲಹೆ",
        
        // Fashion section
        fashion_title: "ಫ್ಯಾಷನ್ ರಿಟೇಲ್ ಇಂಟೆಲಿಜೆನ್ಸ್",
        fashion_subtitle: "ಹಬ್ಬ ಮತ್ತು ಹವಾಮಾನ-ಆಧಾರಿತ ಬೇಡಿಕೆ ಮುನ್ಸೂಚನೆ",
        select_festival: "ಹಬ್ಬವನ್ನು ಆಯ್ಕೆಮಾಡಿ 2026",
        weather_condition: "ಹವಾಮಾನ ಸ್ಥಿತಿ",
        product_category: "ಉತ್ಪನ್ನ ವರ್ಗ",
        demand_prediction: "ಎಐ ಬೇಡಿಕೆ ಮುನ್ಸೂಚನೆ",
        units_expected: "ಘಟಕಗಳ ನಿರೀಕ್ಷೆ",
        vs_normal: "ಸಾಮಾನ್ಯ ತಿಂಗಳಿಗೆ ಹೋಲಿಸಿದರೆ",
        recommended_stock: "ಶಿಫಾರಸು ಮಾಡಲಾದ ಸ್ಟಾಕ್",
        category_breakdown: "ವರ್ಗವಾರು ಬೇಡಿಕೆ ವಿಭಜನೆ",
        actionable_insights: "ಕ್ರಿಯಾಶೀಲ ಒಳನೋಟಗಳು",
        pre_order: "ಹಬ್ಬಕ್ಕೆ 30 ದಿನಗಳ ಮೊದಲು ಪ್ರೀ-ಆರ್ಡರ್ ಪ್ರಾರಂಭಿಸಿ",
        early_bird: "ಆರಂಭಿಕ ರಿಯಾಯಿತಿಗಳನ್ನು ನೀಡಿ",
        
        // Pharma section
        pharma_title: "ಫಾರ್ಮಾ ಇನ್ವೆಂಟರಿ ಇಂಟೆಲಿಜೆನ್ಸ್",
        pharma_subtitle: "ಅವಧಿ ಮುಕ್ತಾಯ ಟ್ರ್ಯಾಕಿಂಗ್, ಮರು-ಆರ್ಡರ್ ಎಚ್ಚರಿಕೆಗಳು ಮತ್ತು ತ್ಯಾಜ್ಯ ಕಡಿತ",
        total_medicines: "ಒಟ್ಟು ಔಷಧಿಗಳು",
        expiring_soon: "30 ದಿನಗಳಲ್ಲಿ ಅವಧಿ ಮುಕ್ತಾಯ",
        low_stock: "ಕಡಿಮೆ ಸ್ಟಾಕ್ ಐಟಂಗಳು",
        potential_waste: "ಸಂಭಾವ್ಯ ತ್ಯಾಜ್ಯ ಮೌಲ್ಯ",
        medicine_inventory: "ಔಷಧಿ ಇನ್ವೆಂಟರಿ",
        medicine_name: "ಔಷಧಿ",
        stock: "ಸ್ಟಾಕ್",
        expiry_date: "ಅವಧಿ ಮುಕ್ತಾಯ ದಿನಾಂಕ",
        days_left: "ಉಳಿದ ದಿನಗಳು",
        status: "ಸ್ಥಿತಿ",
        action: "ಕ್ರಿಯೆ",
        reorder_recommendations: "ಮರು-ಆರ್ಡರ್ ಶಿಫಾರಸುಗಳು",
        expiry_distribution: "ಅವಧಿ ಮುಕ್ತಾಯ ವಿತರಣೆ",
        waste_tips: "ತ್ಯಾಜ್ಯ ಕಡಿತ ಸಲಹೆಗಳು",
        discount: "ರಿಯಾಯಿತಿ",
        place_order: "ಆರ್ಡರ್ ಮಾಡಿ",
        
        // Profile section
        profile_title: "ಪ್ರೊಫೈಲ್ ಸೆಟ್ಟಿಂಗ್ಗಳು",
        language_settings: "ಭಾಷಾ ಸೆಟ್ಟಿಂಗ್ಗಳು",
        preferences: "ಆದ್ಯತೆಗಳು",
        voice_feedback: "ಧ್ವನಿ ಪ್ರತಿಕ್ರಿಯೆ",
        voice_desc: "ಎಲ್ಲಾ ಪುಟಗಳಲ್ಲಿ ಧ್ವನಿ ಪ್ರತಿಕ್ರಿಯೆಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ",
        animations: "ಅನಿಮೇಶನ್ಗಳು",
        animations_desc: "ನಯವಾದ ಅನಿಮೇಶನ್ಗಳು ಮತ್ತು ಪರಿವರ್ತನೆಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ",
        auto_speak: "ಸ್ವಯಂ-ಧ್ವನಿ ಫಲಿತಾಂಶಗಳು",
        auto_speak_desc: "ಮುನ್ಸೂಚನೆ ಫಲಿತಾಂಶಗಳನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಓದಿ",
        account_info: "ಖಾತೆ ಮಾಹಿತಿ",
        member_since: "ಸದಸ್ಯರಾಗಿರುವುದು",
        total_predictions: "ಒಟ್ಟು ಮುನ್ಸೂಚನೆಗಳು",
        inventory_items: "ಟ್ರ್ಯಾಕ್ ಮಾಡಲಾದ ಉತ್ಪನ್ನಗಳು",
        waste_saved: "ಒಟ್ಟು ತ್ಯಾಜ್ಯ ಉಳಿತಾಯ",
        export_data: "ನನ್ನ ಡೇಟಾವನ್ನು ರಫ್ತು ಮಾಡಿ",
        
        // Voice assistant
        voice_ready: "ಧ್ವನಿ ಸಹಾಯಕ ಸಿದ್ಧವಾಗಿದೆ",
        listening: "ಆಲಿಸುತ್ತಿದ್ದೇನೆ...",
        not_heard: "ಕ್ಷಮಿಸಿ, ನಾನು ನಿಮ್ಮನ್ನು ಕೇಳಲಿಲ್ಲ",
        processing: "ನಿಮ್ಮ ವಿನಂತಿಯನ್ನು ಸಂಸ್ಕರಿಸಲಾಗುತ್ತಿದೆ",
        help_text: "ನೀವು ನನ್ನನ್ನು ಇನ್ವೆಂಟರಿ, ಮಾರಾಟ ಮುನ್ಸೂಚನೆ, ಬೆಳೆ ಸಂಗ್ರಹಣೆ, ಔಷಧಿ ಅವಧಿ ಮುಕ್ತಾಯ, ಅಥವಾ ಹಬ್ಬದ ಬೇಡಿಕೆಯ ಬಗ್ಗೆ ಕೇಳಬಹುದು.",
        
        // Status labels
        status_critical: "ಗಂಭೀರ",
        status_warning: "ಎಚ್ಚರಿಕೆ",
        status_good: "ಉತ್ತಮ",
        status_expired: "ಅವಧಿ ಮುಕ್ತಾಯ",
        risk_low: "ಕಡಿಮೆ",
        risk_medium: "ಮಧ್ಯಮ",
        risk_high: "ಹೆಚ್ಚು",
        risk_critical: "ಗಂಭೀರ",
        
        // Units
        unit_kg: "ಕೆಜಿ",
        unit_l: "ಲೀ",
        unit_pieces: "ತುಣುಕುಗಳು",
        unit_tablets: "ಮಾತ್ರೆಗಳು",
        unit_capsules: "ಕ್ಯಾಪ್ಸುಲ್ಗಳು",
        unit_bottles: "ಬಾಟಲಿಗಳು",
        unit_pairs: "ಜೋಡಿಗಳು",
        
        // Weather types
        weather_sunny: "ಬಿಸಿಲು / ಬಿಸಿ",
        weather_rainy: "ಮಳೆ / ಮಾನ್ಸೂನ್",
        weather_cold: "ಚಳಿ / ಚಳಿಗಾಲ",
        weather_moderate: "ಸಾಮಾನ್ಯ / ವಸಂತ"
    }
};

// ============================================
// TRANSLATION HELPER FUNCTIONS
// ============================================

// Get translation for current language
function t(key, lang = null) {
    const useLang = lang || (localStorage.getItem('user_language') || 'en');
    const translation = TRANSLATIONS[useLang]?.[key];
    if (translation) return translation;
    
    // Fallback to English
    const fallback = TRANSLATIONS.en[key];
    if (fallback) return fallback;
    
    // Return key if no translation found
    console.warn(`Translation missing for key: ${key}`);
    return key;
}

// Apply translations to all elements with data-i18n attribute
function applyTranslations(lang = null) {
    const useLang = lang || localStorage.getItem('user_language') || 'en';
    const elements = document.querySelectorAll('[data-i18n]');
    
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translation = t(key, useLang);
        
        if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
            if (element.getAttribute('data-i18n-placeholder')) {
                element.placeholder = translation;
            } else {
                element.value = translation;
            }
        } else {
            element.textContent = translation;
        }
    });
}

// Get all supported languages
function getSupportedLanguages() {
    return [
        { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
        { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
        { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🇮🇳' }
    ];
}

// Export for use in pages
window.TRANSLATIONS = TRANSLATIONS;
window.t = t;
window.applyTranslations = applyTranslations;
window.getSupportedLanguages = getSupportedLanguages;

// Auto-apply translations on page load
document.addEventListener('DOMContentLoaded', () => {
    applyTranslations();
});