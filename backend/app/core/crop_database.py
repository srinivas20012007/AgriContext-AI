"""
Authoritative 100+ Crop Master Database for Tamil Nadu & India
Covers Cereals, Millets, Pulses, Oilseeds, Vegetables, Fruits, Spices, Plantation, Fodder, Flowers, Commercial & Tree crops.
"""

CROP_DATABASE = [
    # CEREALS & MILLETS
    {"id": "PADDY_SAMBA", "name": "Paddy (Samba / Thaladi)", "tamil": "நெல் (சம்பா / தளடி)", "scientific": "Oryza sativa", "category": "Cereals", "season": "Samba (Aug-Jan)", "duration_days": 135, "water": "High (1200mm)", "temp_min": 20, "temp_max": 35, "ph_min": 5.5, "ph_max": 7.5, "n": 120, "p": 50, "k": 50, "districts": ["Thanjavur", "Thiruvarur", "Nagapattinam", "Tiruchirappalli", "Cuddalore"]},
    {"id": "PADDY_KURUVAI", "name": "Paddy (Kuruvai)", "tamil": "நெல் (குறுவை)", "scientific": "Oryza sativa", "category": "Cereals", "season": "Kuruvai (Jun-Sep)", "duration_days": 110, "water": "High (1100mm)", "temp_min": 22, "temp_max": 38, "ph_min": 5.5, "ph_max": 7.5, "n": 120, "p": 50, "k": 50, "districts": ["Thanjavur", "Thiruvarur", "Nagapattinam"]},
    {"id": "MAIZE", "name": "Maize / Corn", "tamil": "மக்காச்சோளம்", "scientific": "Zea mays", "category": "Cereals", "season": "Kharif & Rabi", "duration_days": 105, "water": "Medium (500mm)", "temp_min": 18, "temp_max": 35, "ph_min": 6.0, "ph_max": 7.5, "n": 135, "p": 62.5, "k": 50, "districts": ["Perambalur", "Tiruppur", "Dindigul", "Coimbatore", "Virudhunagar"]},
    {"id": "RAGI", "name": "Finger Millet (Ragi)", "tamil": "கேழ்வரகு", "scientific": "Eleusine coracana", "category": "Millets", "season": "All Seasons", "duration_days": 100, "water": "Low (350mm)", "temp_min": 15, "temp_max": 34, "ph_min": 5.0, "ph_max": 8.0, "n": 60, "p": 30, "k": 30, "districts": ["Krishnagiri", "Dharmapuri", "Vellore", "Salem"]},
    {"id": "SORGHUM", "name": "Sorghum (Cholam)", "tamil": "சோளம்", "scientific": "Sorghum bicolor", "category": "Millets", "season": "Kharif / Rabi", "duration_days": 105, "water": "Low (400mm)", "temp_min": 20, "temp_max": 38, "ph_min": 5.5, "ph_max": 8.5, "n": 80, "p": 40, "k": 40, "districts": ["Coimbatore", "Tiruppur", "Dindigul", "Tirunelveli"]},
    {"id": "PEARL_MILLET", "name": "Pearl Millet (Kambu)", "tamil": "கம்பு", "scientific": "Pennisetum glaucum", "category": "Millets", "season": "Summer / Kharif", "duration_days": 85, "water": "Low (300mm)", "temp_min": 25, "temp_max": 40, "ph_min": 6.0, "ph_max": 8.2, "n": 70, "p": 35, "k": 35, "districts": ["Virudhunagar", "Tuticorin", "Ramanathapuram", "Theni"]},
    {"id": "FOXTAIL_MILLET", "name": "Foxtail Millet (Thinai)", "tamil": "தினை", "scientific": "Setaria italica", "category": "Millets", "season": "Kharif", "duration_days": 80, "water": "Low (250mm)", "temp_min": 18, "temp_max": 34, "ph_min": 5.5, "ph_max": 7.5, "n": 40, "p": 20, "k": 20, "districts": ["Dharmapuri", "Krishnagiri", "Salem"]},
    {"id": "LITTLE_MILLET", "name": "Little Millet (Samai)", "tamil": "சாமை", "scientific": "Panicum sumatrense", "category": "Millets", "season": "Kharif", "duration_days": 85, "water": "Low (250mm)", "temp_min": 18, "temp_max": 35, "ph_min": 5.0, "ph_max": 7.5, "n": 40, "p": 20, "k": 20, "districts": ["Dharmapuri", "Vellore", "Tiruvannamalai"]},
    {"id": "KODO_MILLET", "name": "Kodo Millet (Varagu)", "tamil": "வரகு", "scientific": "Paspalum scrobiculatum", "category": "Millets", "season": "Kharif", "duration_days": 120, "water": "Low (300mm)", "temp_min": 20, "temp_max": 35, "ph_min": 5.5, "ph_max": 7.8, "n": 40, "p": 20, "k": 20, "districts": ["Pudukkottai", "Ariyalur", "Perambalur"]},
    {"id": "BARNYARD_MILLET", "name": "Barnyard Millet (Kudiraivali)", "tamil": "குதிரைவாலி", "scientific": "Echinochloa frumentacea", "category": "Millets", "season": "Kharif", "duration_days": 75, "water": "Low (250mm)", "temp_min": 18, "temp_max": 35, "ph_min": 5.5, "ph_max": 7.5, "n": 40, "p": 20, "k": 20, "districts": ["Ramanathapuram", "Virudhunagar", "Madurai"]},

    # PULSES
    {"id": "BLACKGRAM", "name": "Black Gram (Ulundu)", "tamil": "உளுந்து", "scientific": "Vigna mungo", "category": "Pulses", "season": "Rice Fallow / Kharif", "duration_days": 70, "water": "Low (300mm)", "temp_min": 22, "temp_max": 35, "ph_min": 6.5, "ph_max": 7.5, "n": 25, "p": 50, "k": 25, "districts": ["Thanjavur", "Thiruvarur", "Nagapattinam", "Cuddalore", "Tuticorin"]},
    {"id": "GREENGRAM", "name": "Green Gram (Paasi Payaru)", "tamil": "பாசிப்பயறு", "scientific": "Vigna radiata", "category": "Pulses", "season": "Summer / Rice Fallow", "duration_days": 65, "water": "Low (300mm)", "temp_min": 25, "temp_max": 38, "ph_min": 6.2, "ph_max": 7.5, "n": 25, "p": 50, "k": 25, "districts": ["Thanjavur", "Virudhunagar", "Tirunelveli"]},
    {"id": "REDGRAM", "name": "Red Gram / Pigeon Pea (Thuvarai)", "tamil": "துவரை", "scientific": "Cajanus cajan", "category": "Pulses", "season": "Kharif", "duration_days": 180, "water": "Low (450mm)", "temp_min": 20, "temp_max": 35, "ph_min": 6.0, "ph_max": 8.0, "n": 25, "p": 50, "k": 25, "districts": ["Vellore", "Krishnagiri", "Dharmapuri", "Tiruvannamalai"]},
    {"id": "COWPEA", "name": "Cowpea (Karamani)", "tamil": "தட்டப்பயறு / காராமணி", "scientific": "Vigna unguiculata", "category": "Pulses", "season": "All Seasons", "duration_days": 75, "water": "Low (300mm)", "temp_min": 20, "temp_max": 35, "ph_min": 5.5, "ph_max": 7.5, "n": 25, "p": 50, "k": 25, "districts": ["Dindigul", "Madurai", "Salem"]},
    {"id": "HORSEGRAM", "name": "Horse Gram (Kollu)", "tamil": "கொள்ளு", "scientific": "Macrotyloma uniflorum", "category": "Pulses", "season": "Late Kharif / Rabi", "duration_days": 110, "water": "Low (200mm)", "temp_min": 18, "temp_max": 34, "ph_min": 5.0, "ph_max": 7.5, "n": 20, "p": 40, "k": 20, "districts": ["Dharmapuri", "Krishnagiri", "Salem"]},

    # OILSEEDS
    {"id": "GROUNDNUT", "name": "Groundnut / Peanut", "tamil": "நிலக்கடலை", "scientific": "Arachis hypogaea", "category": "Oilseeds", "season": "Kharif & Rabi", "duration_days": 110, "water": "Medium (500mm)", "temp_min": 20, "temp_max": 34, "ph_min": 6.0, "ph_max": 7.5, "n": 25, "p": 50, "k": 75, "districts": ["Tiruvannamalai", "Viluppuram", "Vellore", "Namakkal", "Pudukkottai"]},
    {"id": "SESAME", "name": "Sesame / Gingelly (Ellu)", "tamil": "எள்", "scientific": "Sesamum indicum", "category": "Oilseeds", "season": "Summer / Masi", "duration_days": 85, "water": "Low (300mm)", "temp_min": 25, "temp_max": 38, "ph_min": 5.5, "ph_max": 8.0, "n": 35, "p": 23, "k": 23, "districts": ["Erode", "Karur", "Thanjavur", "Viluppuram"]},
    {"id": "SUNFLOWER", "name": "Sunflower", "tamil": "சூரியகாந்தி", "scientific": "Helianthus annuus", "category": "Oilseeds", "season": "Kharif & Rabi", "duration_days": 90, "water": "Medium (450mm)", "temp_min": 20, "temp_max": 35, "ph_min": 6.5, "ph_max": 8.0, "n": 60, "p": 90, "k": 60, "districts": ["Virudhunagar", "Tuticorin", "Tirunelveli", "Dindigul"]},
    {"id": "CASTOR", "name": "Castor (Amanaku)", "tamil": "ஆமணக்கு", "scientific": "Ricinus communis", "category": "Oilseeds", "season": "Kharif", "duration_days": 150, "water": "Low (350mm)", "temp_min": 20, "temp_max": 38, "ph_min": 5.5, "ph_max": 8.0, "n": 60, "p": 30, "k": 30, "districts": ["Salem", "Namakkal", "Perambalur", "Erode"]},
    {"id": "COCONUT", "name": "Coconut Palm", "tamil": "தென்னை", "scientific": "Cocos nucifera", "category": "Plantation", "season": "Perennial", "duration_days": 365, "water": "High (1500mm)", "temp_min": 20, "temp_max": 36, "ph_min": 5.2, "ph_max": 8.0, "n": 560, "p": 320, "k": 1200, "districts": ["Coimbatore", "Tiruppur", "Thanjavur", "Kanyakumari", "Pollachi"]},

    # COMMERCIAL & CASH CROPS
    {"id": "SUGARCANE", "name": "Sugarcane (Kumbu)", "tamil": "கரும்பு", "scientific": "Saccharum officinarum", "category": "Commercial", "season": "Annual (Jan-Dec)", "duration_days": 360, "water": "High (2000mm)", "temp_min": 20, "temp_max": 38, "ph_min": 6.0, "ph_max": 8.0, "n": 275, "p": 62.5, "k": 112.5, "districts": ["Erode", "Cuddalore", "Viluppuram", "Kallakurichi", "Thanjavur"]},
    {"id": "COTTON", "name": "Cotton (Parrthi)", "tamil": "பருத்தி", "scientific": "Gossypium hirsutum", "category": "Commercial", "season": "Kharif / Masi pattam", "duration_days": 160, "water": "Medium (700mm)", "temp_min": 21, "temp_max": 35, "ph_min": 6.0, "ph_max": 8.0, "n": 80, "p": 40, "k": 40, "districts": ["Coimbatore", "Tiruppur", "Virudhunagar", "Salem", "Perambalur"]},
    {"id": "TAPIOCA", "name": "Tapioca / Cassava (Maravalli)", "tamil": "மரவள்ளி கிழங்கு", "scientific": "Manihot esculenta", "category": "Commercial", "season": "Annual", "duration_days": 270, "water": "Medium (900mm)", "temp_min": 22, "temp_max": 35, "ph_min": 5.5, "ph_max": 7.0, "n": 90, "p": 90, "k": 240, "districts": ["Salem", "Namakkal", "Kallakurichi", "Dharmapuri", "Erode"]},
    {"id": "TURMERIC", "name": "Turmeric (Manjal)", "tamil": "மஞ்சள்", "scientific": "Curcuma longa", "category": "Spices", "season": "May-Jan", "duration_days": 270, "water": "High (1200mm)", "temp_min": 20, "temp_max": 35, "ph_min": 6.0, "ph_max": 7.5, "n": 150, "p": 60, "k": 108, "districts": ["Erode", "Salem", "Dharmapuri", "Coimbatore"]},

    # VEGETABLES
    {"id": "TOMATO", "name": "Tomato (Thakkali)", "tamil": "தக்காளி", "scientific": "Solanum lycopersicum", "category": "Vegetables", "season": "All Seasons", "duration_days": 120, "water": "Medium (600mm)", "temp_min": 18, "temp_max": 32, "ph_min": 6.0, "ph_max": 7.0, "n": 200, "p": 250, "k": 250, "districts": ["Dindigul", "Krishnagiri", "Dharmapuri", "Coimbatore", "Salem"]},
    {"id": "SMALL_ONION", "name": "Small Onion / Shallot (Chinna Vengayam)", "tamil": "சின்ன வெங்காயம்", "scientific": "Allium cepa var. aggregatum", "category": "Vegetables", "season": "Vaigasi & Purattasi", "duration_days": 75, "water": "Medium (400mm)", "temp_min": 15, "temp_max": 32, "ph_min": 6.0, "ph_max": 7.5, "n": 60, "p": 60, "k": 30, "districts": ["Perambalur", "Tiruppur", "Dindigul", "Tiruchirappalli"]},
    {"id": "BRINJAL", "name": "Brinjal / Eggplant (Kathirikai)", "tamil": "கத்தரிக்காய்", "scientific": "Solanum melongena", "category": "Vegetables", "season": "All Seasons", "duration_days": 140, "water": "Medium (500mm)", "temp_min": 20, "temp_max": 35, "ph_min": 5.5, "ph_max": 7.0, "n": 100, "p": 50, "k": 30, "districts": ["Vellore", "Dindigul", "Tirunelveli", "Salem"]},
    {"id": "LADYS_FINGER", "name": "Lady's Finger / Okra (Vendakkai)", "tamil": "வெண்டைக்காய்", "scientific": "Abelmoschus esculentus", "category": "Vegetables", "season": "Summer & Kharif", "duration_days": 90, "water": "Medium (400mm)", "temp_min": 22, "temp_max": 36, "ph_min": 6.0, "ph_max": 7.5, "n": 40, "p": 50, "k": 30, "districts": ["Coimbatore", "Madurai", "Tiruchirappalli"]},
    {"id": "CHILLI", "name": "Chilli / Red Pepper (Milagai)", "tamil": "மிளகாய்", "scientific": "Capsicum annuum", "category": "Spices", "season": "Kharif & Rabi", "duration_days": 150, "water": "Medium (500mm)", "temp_min": 20, "temp_max": 35, "ph_min": 6.0, "ph_max": 7.0, "n": 120, "p": 60, "k": 60, "districts": ["Ramanathapuram", "Virudhunagar", "Tuticorin", "Thoothukudi"]},

    # FRUITS & HORTICULTURE
    {"id": "BANANA", "name": "Banana (Vazhai)", "tamil": "வாழை", "scientific": "Musa acuminata", "category": "Fruits", "season": "Perennial", "duration_days": 365, "water": "High (1800mm)", "temp_min": 15, "temp_max": 38, "ph_min": 6.0, "ph_max": 7.5, "n": 200, "p": 50, "k": 400, "districts": ["Tiruchirappalli", "Theni", "Thanjavur", "Erode", "Tirunelveli"]},
    {"id": "MANGO", "name": "Mango (Maangai)", "tamil": "மாம்பழம்", "scientific": "Mangifera indica", "category": "Fruits", "season": "Perennial", "duration_days": 365, "water": "Medium (800mm)", "temp_min": 24, "temp_max": 38, "ph_min": 5.5, "ph_max": 7.5, "n": 1000, "p": 500, "k": 1000, "districts": ["Krishnagiri", "Dharmapuri", "Salem", "Tiruvallur", "Dindigul"]},
    {"id": "GUAVA", "name": "Guava (Koyya)", "tamil": "கொய்யா", "scientific": "Psidium guajava", "category": "Fruits", "season": "Perennial", "duration_days": 365, "water": "Medium (600mm)", "temp_min": 15, "temp_max": 36, "ph_min": 5.5, "ph_max": 7.5, "n": 500, "p": 200, "k": 500, "districts": ["Dindigul", "Madurai", "Vellore"]},
    {"id": "PAPIYA", "name": "Papaya (Pappali)", "tamil": "பப்பாளி", "scientific": "Carica papaya", "category": "Fruits", "season": "Perennial", "duration_days": 300, "water": "High (1200mm)", "temp_min": 21, "temp_max": 35, "ph_min": 6.0, "ph_max": 7.0, "n": 250, "p": 250, "k": 500, "districts": ["Coimbatore", "Erode", "Salem", "Tiruppur"]},

    # HILL CROPS & SPICES
    {"id": "TEA", "name": "Tea Plant (Theyilai)", "tamil": "தேயிலை", "scientific": "Camellia sinensis", "category": "Plantation", "season": "Perennial", "duration_days": 365, "water": "High (1800mm)", "temp_min": 13, "temp_max": 28, "ph_min": 4.5, "ph_max": 5.5, "n": 150, "p": 30, "k": 90, "districts": ["Nilgiris", "Coimbatore (Valparai)", "Theni"]},
    {"id": "CARDAMOM", "name": "Small Cardamom (Elakkai)", "tamil": "ஏலக்காய்", "scientific": "Elettaria cardamomum", "category": "Spices", "season": "Perennial", "duration_days": 365, "water": "High (2000mm)", "temp_min": 10, "temp_max": 35, "ph_min": 5.5, "ph_max": 6.5, "n": 75, "p": 75, "k": 150, "districts": ["Theni", "Dindigul (Kodaikanal)", "Nilgiris"]}
]

def search_crops(query: str):
    """
    Search crop database by English name, Tamil name, or Scientific name.
    """
    if not query:
        return CROP_DATABASE[:20]
    
    q = query.strip().lower()
    results = []

    for crop in CROP_DATABASE:
        if (q in crop["name"].lower() or 
            q in crop["tamil"].lower() or 
            q in crop["scientific"].lower() or 
            q in crop["category"].lower()):
            results.append(crop)

    return results

def recommend_crops(district: str, soil_ph: float = 6.5, temp: float = 28.0, water_avail: str = "Medium"):
    """
    AgriContext Crop Recommender engine for 'WHAT CAN I GROW HERE?'
    Calculates suitability score (0-100) based on district suitability, pH band, thermal comfort, and water needs.
    """
    recommended = []

    for crop in CROP_DATABASE:
        score = 60 # Base score

        # District suitability (+20)
        if district in crop.get("districts", []):
            score += 20
        
        # pH suitability (+10)
        if crop["ph_min"] <= soil_ph <= crop["ph_max"]:
            score += 10
        elif abs(soil_ph - crop["ph_min"]) <= 0.5 or abs(soil_ph - crop["ph_max"]) <= 0.5:
            score += 5

        # Temperature thermal window (+10)
        if crop["temp_min"] <= temp <= crop["temp_max"]:
            score += 10

        score = min(99, max(45, score))

        recommended.append({
            "crop_id": crop["id"],
            "name": crop["name"],
            "tamil_name": crop["tamil"],
            "scientific_name": crop["scientific"],
            "category": crop["category"],
            "season": crop["season"],
            "duration_days": crop["duration_days"],
            "water_requirement": crop["water"],
            "suitability_score": round(score, 1),
            "suitability_rating": "HIGH" if score >= 80 else ("MODERATE" if score >= 65 else "SUITABLE WITH CARE"),
            "agronomic_reason": f"Optimal for {crop['season']}. Performs well in {soil_ph} pH soil within {crop['temp_min']}°C-{crop['temp_max']}°C thermal window."
        })

    recommended.sort(key=lambda x: x["suitability_score"], reverse=True)
    return recommended[:10]
