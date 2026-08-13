"""
Comprehensive All-India District Database with Focus on 38 Tamil Nadu Districts
Provides Lat/Lon coordinates, major crops, baseline soil profiles, and APMC Mandis.
"""

DISTRICT_DATABASE = {
    "Tamil Nadu": {
        "Thanjavur": {"lat": 10.7870, "lon": 79.1378, "crops": ["Rice (Paddy)", "Sugarcane", "Coconut", "Pulses"], "soil": "Alluvial / Clay", "mandi": "Thanjavur APMC"},
        "Coimbatore": {"lat": 11.0168, "lon": 76.9558, "crops": ["Cotton", "Maize", "Vegetables", "Coconut"], "soil": "Red Loam", "mandi": "Coimbatore Central APMC"},
        "Madurai": {"lat": 9.9252, "lon": 78.1198, "crops": ["Paddy", "Cotton", "Chillies", "Jasmine"], "soil": "Red & Black Soil", "mandi": "Madurai Mattuthavani Mandi"},
        "Tiruchirappalli": {"lat": 10.7905, "lon": 78.7047, "crops": ["Banana", "Paddy", "Sugarcane", "Onion"], "soil": "Alluvial Loam", "mandi": "Trichy Gandhi Market APMC"},
        "Salem": {"lat": 11.6643, "lon": 78.1460, "crops": ["Tapioca", "Mango", "Cotton", "Tomato"], "soil": "Red Gravelly", "mandi": "Salem Leigh Bazaar Mandi"},
        "Erode": {"lat": 11.3400, "lon": 77.7172, "crops": ["Turmeric", "Sugarcane", "Paddy", "Sesame"], "soil": "Red Clay Loam", "mandi": "Erode Turmeric Regulated Market"},
        "Tirunelveli": {"lat": 8.7139, "lon": 77.7567, "crops": ["Paddy", "Banana", "Pulses", "Cotton"], "soil": "Black Alluvial", "mandi": "Tirunelveli Regulated Market"},
        "Cuddalore": {"lat": 11.7480, "lon": 79.7714, "crops": ["Sugarcane", "Cashew", "Paddy", "Jackfruit"], "soil": "Coastal Alluvial", "mandi": "Cuddalore APMC"},
        "Nagapattinam": {"lat": 10.7672, "lon": 79.8449, "crops": ["Rice (Paddy)", "Pulses", "Groundnut"], "soil": "Coastal Clay Alluvium", "mandi": "Nagapattinam APMC"},
        "Kanchipuram": {"lat": 12.8342, "lon": 79.7036, "crops": ["Paddy", "Groundnut", "Sugarcane"], "soil": "Clay & Red Sandy", "mandi": "Kanchipuram Regulated Market"},
        "Tiruppur": {"lat": 11.1085, "lon": 77.3411, "crops": ["Cotton", "Maize", "Tapioca", "Coconut"], "soil": "Red Soil", "mandi": "Tiruppur APMC"},
        "Vellore": {"lat": 12.9165, "lon": 79.1325, "crops": ["Groundnut", "Paddy", "Sugarcane", "Banana"], "soil": "Red Loamy", "mandi": "Vellore APMC"},
        "Dindigul": {"lat": 10.3673, "lon": 77.9803, "crops": ["Tomato", "Onion", "Maize", "Cotton"], "soil": "Red Sandy", "mandi": "Dindigul Vegetable Market"},
        "Ramanathapuram": {"lat": 9.3639, "lon": 78.8395, "crops": ["Chillies", "Paddy", "Cotton", "Sesame"], "soil": "Coastal Saline / Sandy", "mandi": "Ramanathapuram Mandi"},
        "Virudhunagar": {"lat": 9.5680, "lon": 77.9624, "crops": ["Cotton", "Chillies", "Maize", "Groundnut"], "soil": "Black Soil", "mandi": "Virudhunagar Market"},
        "Tuticorin": {"lat": 8.7642, "lon": 78.1348, "crops": ["Pulses", "Paddy", "Chillies", "Cotton"], "soil": "Black Cotton Soil", "mandi": "Tuticorin APMC"},
        "Karur": {"lat": 10.9601, "lon": 78.0766, "crops": ["Paddy", "Sugarcane", "Banana", "Morinda"], "soil": "Red Alluvial", "mandi": "Karur Regulated Market"},
        "Namakkal": {"lat": 11.2189, "lon": 78.1674, "crops": ["Tapioca", "Groundnut", "Poultry Feed Maize"], "soil": "Red Gravelly", "mandi": "Namakkal APMC"},
        "Nilgiris": {"lat": 11.4916, "lon": 76.7337, "crops": ["Tea", "Potato", "Carrot", "Cabbage"], "soil": "Laterite Mountain Soil", "mandi": "Ooty Vegetable Market"},
        "Ariyalur": {"lat": 11.1401, "lon": 79.0786, "crops": ["Paddy", "Sugarcane", "Cashew", "Maize"], "soil": "Red Clay", "mandi": "Ariyalur Mandi"},
        "Perambalur": {"lat": 11.2342, "lon": 78.8820, "crops": ["Small Onion", "Maize", "Cotton", "Paddy"], "soil": "Black Cotton Soil", "mandi": "Perambalur Onion Market"},
        "Pudukkottai": {"lat": 10.3797, "lon": 78.8208, "crops": ["Paddy", "Groundnut", "Sugarcane"], "soil": "Red & Alluvial", "mandi": "Pudukkottai APMC"},
        "Sivaganga": {"lat": 9.8433, "lon": 78.4809, "crops": ["Paddy", "Groundnut", "Sugarcane"], "soil": "Red Sandy", "mandi": "Sivaganga APMC"},
        "Tenkasi": {"lat": 8.9593, "lon": 77.3129, "crops": ["Paddy", "Banana", "Spices", "Lemon"], "soil": "Red Alluvial", "mandi": "Tenkasi APMC"},
        "Theni": {"lat": 10.0104, "lon": 77.4768, "crops": ["Cardamom", "Banana", "Grapes", "Cotton"], "soil": "Red Loam", "mandi": "Theni Grape & Banana Market"},
        "Thiruvallur": {"lat": 13.1432, "lon": 79.9070, "crops": ["Paddy", "Sugarcane", "Groundnut"], "soil": "Clay Alluvium", "mandi": "Thiruvallur APMC"},
        "Thiruvarur": {"lat": 10.7709, "lon": 79.6366, "crops": ["Rice (Paddy)", "Pulses", "Cotton"], "soil": "Deltaic Alluvium", "mandi": "Thiruvarur Paddy APMC"},
        "Tirupathur": {"lat": 12.4939, "lon": 78.5668, "crops": ["Groundnut", "Paddy", "Mango", "Coconut"], "soil": "Red Sandy", "mandi": "Tirupathur APMC"},
        "Tiruvannamalai": {"lat": 12.2253, "lon": 79.0747, "crops": ["Groundnut", "Paddy", "Sugarcane"], "soil": "Red Sandy Loam", "mandi": "Tiruvannamalai APMC"},
        "Viluppuram": {"lat": 11.9401, "lon": 79.4861, "crops": ["Sugarcane", "Paddy", "Groundnut"], "soil": "Red Alluvial", "mandi": "Viluppuram Regulated Market"},
        "Chengalpattu": {"lat": 12.6819, "lon": 79.9888, "crops": ["Paddy", "Vegetables", "Groundnut"], "soil": "Coastal Sandy", "mandi": "Chengalpattu APMC"},
        "Kallakurichi": {"lat": 11.7384, "lon": 78.9639, "crops": ["Sugarcane", "Paddy", "Tapioca", "Maize"], "soil": "Red Soil", "mandi": "Kallakurichi APMC"},
        "Ranipet": {"lat": 12.9279, "lon": 79.3328, "crops": ["Paddy", "Sugarcane", "Groundnut"], "soil": "Red Gravelly", "mandi": "Ranipet APMC"},
        "Krishnagiri": {"lat": 12.5266, "lon": 78.2144, "crops": ["Mango", "Tomato", "Ragi", "Flowers"], "soil": "Red Sandy", "mandi": "Krishnagiri Mango Market"},
        "Dharmapuri": {"lat": 12.1277, "lon": 78.1579, "crops": ["Tomato", "Tapioca", "Maize", "Ragi"], "soil": "Red Gravelly", "mandi": "Dharmapuri APMC"},
        "Kanyakumari": {"lat": 8.0883, "lon": 77.5385, "crops": ["Rubber", "Coconut", "Paddy", "Tapioca"], "soil": "Coastal Alluvial & Red", "mandi": "Nagercoil APMC"},
        "Chennai": {"lat": 13.0827, "lon": 80.2707, "crops": ["Urban Hydroponics", "Vegetables"], "soil": "Coastal Urban Soil", "mandi": "Koyambedu Wholesale Market"}
    },
    "Andhra Pradesh": {
        "Kurnool": {"lat": 15.8281, "lon": 78.0373, "crops": ["Rice (Paddy)", "Cotton", "Groundnut", "Onion"], "soil": "Black Cotton Soil", "mandi": "Kurnool APMC"},
        "Guntur": {"lat": 16.3067, "lon": 80.4365, "crops": ["Chilli", "Cotton", "Paddy", "Tobacco"], "soil": "Black Cotton Soil", "mandi": "Guntur Chilli Yard"},
        "Anantapur": {"lat": 14.6819, "lon": 77.6006, "crops": ["Groundnut", "Sweet Lime", "Pomegranate"], "soil": "Red Sandy Soil", "mandi": "Anantapur APMC"},
        "Chittoor": {"lat": 13.2172, "lon": 79.1003, "crops": ["Tomato", "Mango", "Sugarcane"], "soil": "Red Loam", "mandi": "Madanapalle Market"},
        "Krishna": {"lat": 16.5062, "lon": 80.6480, "crops": ["Paddy", "Sugarcane", "Mango"], "soil": "Delta Alluvial", "mandi": "Vijayawada APMC"}
    },
    "Telangana": {
        "Warangal": {"lat": 17.9689, "lon": 79.5941, "crops": ["Cotton", "Chilli", "Paddy", "Maize"], "soil": "Red & Black Soil", "mandi": "Warangal APMC"},
        "Nizamabad": {"lat": 18.6725, "lon": 78.0941, "crops": ["Turmeric", "Paddy", "Maize", "Sugarcane"], "soil": "Black Cotton", "mandi": "Nizamabad Turmeric Market"},
        "Karimnagar": {"lat": 18.4386, "lon": 79.1288, "crops": ["Paddy", "Cotton", "Maize"], "soil": "Red Sandy Soil", "mandi": "Karimnagar APMC"}
    },
    "Karnataka": {
        "Davangere": {"lat": 14.4644, "lon": 75.9218, "crops": ["Maize", "Paddy", "Cotton", "Sugarcane"], "soil": "Red & Black Soil", "mandi": "Davangere APMC"},
        "Kalaburagi (Gulbarga)": {"lat": 17.3297, "lon": 76.8343, "crops": ["Pigeon Pea (Tur)", "Chickpea", "Cotton"], "soil": "Black Cotton", "mandi": "Gulbarga APMC"},
        "Shimoga": {"lat": 13.9299, "lon": 75.5681, "crops": ["Arecanut", "Paddy", "Maize"], "soil": "Laterite Soil", "mandi": "Shimoga APMC"},
        "Belagavi": {"lat": 15.8497, "lon": 74.4977, "crops": ["Sugarcane", "Paddy", "Maize", "Vegetables"], "soil": "Deep Black Soil", "mandi": "Belagavi APMC"}
    },
    "Punjab": {
        "Ludhiana": {"lat": 30.9010, "lon": 75.8573, "crops": ["Wheat", "Rice (Paddy)", "Maize", "Potato"], "soil": "Alluvial Loam", "mandi": "Ludhiana APMC"},
        "Khanna": {"lat": 30.7027, "lon": 76.2163, "crops": ["Wheat", "Paddy", "Basmati Rice"], "soil": "Alluvial", "mandi": "Khanna Mandi (Asia's Largest Grain Market)"},
        "Amritsar": {"lat": 31.6340, "lon": 74.8723, "crops": ["Basmati Rice", "Wheat", "Maize"], "soil": "Alluvial", "mandi": "Amritsar APMC"}
    },
    "Maharashtra": {
        "Kolhapur": {"lat": 16.7050, "lon": 74.2433, "crops": ["Sugarcane", "Paddy", "Soybean", "Turmeric"], "soil": "Black Cotton Soil", "mandi": "Kolhapur APMC"},
        "Nashik": {"lat": 19.9975, "lon": 73.7898, "crops": ["Onion", "Grapes", "Pomegranate", "Tomato"], "soil": "Black & Medium Red", "mandi": "Lasalgaon Mandi (Asia's Largest Onion Market)"},
        "Nagpur": {"lat": 21.1458, "lon": 79.0882, "crops": ["Orange", "Cotton", "Soybean"], "soil": "Black Cotton Soil", "mandi": "Nagpur Orange Market"}
    }
}
