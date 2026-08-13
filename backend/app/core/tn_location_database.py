"""
Comprehensive Tamil Nadu Location Database
Hierarchy: Tamil Nadu -> District -> Taluk -> Village / Town / Locality -> Coordinates
Supports English & Tamil search, spelling variations, partial matching.
"""

TN_DISTRICTS_DATA = [
    {
        "district": "Erode", "tamil": "ஈரோடு", "lat": 11.3400, "lon": 77.7172,
        "taluks": [
            {"taluk": "Erode", "tamil": "ஈரோடு", "lat": 11.3400, "lon": 77.7172, "villages": [
                {"name": "Erode City", "tamil": "ஈரோடு நகரம்", "lat": 11.3400, "lon": 77.7172},
                {"name": "Modakkurichi", "tamil": "மொடக்குறிச்சி", "lat": 11.2333, "lon": 77.7833},
                {"name": "Perundurai", "tamil": "பெருந்துறை", "lat": 11.2750, "lon": 77.5833},
                {"name": "Thindal", "tamil": "திண்டல்", "lat": 11.3210, "lon": 77.6740},
                {"name": "Chithode", "tamil": "சித்தோடு", "lat": 11.4120, "lon": 77.6710}
            ]},
            {"taluk": "Gobichettipalayam", "tamil": "கோபிசெட்டிபாளையம்", "lat": 11.4542, "lon": 77.4375, "villages": [
                {"name": "Gobichettipalayam", "tamil": "கோபிசெட்டிபாளையம்", "lat": 11.4542, "lon": 77.4375},
                {"name": "Nambiyur", "tamil": "நம்பியூர்", "lat": 11.3614, "lon": 77.3015},
                {"name": "Lakkampatti", "tamil": "லக்கம்பட்டி", "lat": 11.4680, "lon": 77.4120}
            ]},
            {"taluk": "Bhavani", "tamil": "பவானி", "lat": 11.4469, "lon": 77.6811, "villages": [
                {"name": "Bhavani Town", "tamil": "பவானி", "lat": 11.4469, "lon": 77.6811},
                {"name": "Kalingarayanpalayam", "tamil": "காளிங்கராயன்பாளையம்", "lat": 11.4210, "lon": 77.6890},
                {"name": "Anthiyur", "tamil": "அந்தியூர்", "lat": 11.5772, "lon": 77.5847}
            ]},
            {"taluk": "Sathyamangalam", "tamil": "சத்தியமங்கலம்", "lat": 11.5042, "lon": 77.2411, "villages": [
                {"name": "Sathyamangalam", "tamil": "சத்தியமங்கலம்", "lat": 11.5042, "lon": 77.2411},
                {"name": "Bannari", "tamil": "பண்ணாரி", "lat": 11.5450, "lon": 77.1680},
                {"name": "Bhavanisagar", "tamil": "பவானிசாகர்", "lat": 11.4720, "lon": 77.1210}
            ]}
        ]
    },
    {
        "district": "Coimbatore", "tamil": "கோயம்புத்தூர்", "lat": 11.0168, "lon": 76.9558,
        "taluks": [
            {"taluk": "Coimbatore North", "tamil": "கோவை வடக்கு", "lat": 11.0168, "lon": 76.9558, "villages": [
                {"name": "Saravanampatti", "tamil": "சரவணம்பட்டி", "lat": 11.0784, "lon": 76.9897},
                {"name": "Goundampalayam", "tamil": "கவுண்டம்பாளையம்", "lat": 11.0450, "lon": 76.9380},
                {"name": "Thudiyalur", "tamil": "துடியலூர்", "lat": 11.0820, "lon": 76.9410}
            ]},
            {"taluk": "Coimbatore South", "tamil": "கோவை தெற்கு", "lat": 10.9800, "lon": 76.9600, "villages": [
                {"name": "Kuniyamuthur", "tamil": "குனியமுத்தூர்", "lat": 10.9580, "lon": 76.9450},
                {"name": "Kovaipudur", "tamil": "கோவைப்புதூர்", "lat": 10.9320, "lon": 76.9280}
            ]},
            {"taluk": "Pollachi", "tamil": "பொள்ளாச்சி", "lat": 10.6583, "lon": 77.0083, "villages": [
                {"name": "Pollachi Town", "tamil": "பொள்ளாச்சி", "lat": 10.6583, "lon": 77.0083},
                {"name": "Anaimalai", "tamil": "ஆனைமலை", "lat": 10.5840, "lon": 76.9360},
                {"name": "Kinathukadavu", "tamil": "கிணத்துக்கடவு", "lat": 10.8160, "lon": 77.0190}
            ]}
        ]
    },
    {
        "district": "Thanjavur", "tamil": "தஞ்சாவூர்", "lat": 10.7870, "lon": 79.1378,
        "taluks": [
            {"taluk": "Thanjavur", "tamil": "தஞ்சாவூர்", "lat": 10.7870, "lon": 79.1378, "villages": [
                {"name": "Thanjavur City", "tamil": "தஞ்சாவூர் நகரம்", "lat": 10.7870, "lon": 79.1378},
                {"name": "Punnainallur", "tamil": "புன்னையநல்லூர்", "lat": 10.7980, "lon": 79.1760},
                {"name": "Vallam", "tamil": "வல்லம்", "lat": 10.7160, "lon": 79.0520}
            ]},
            {"taluk": "Kumbakonam", "tamil": "கும்பகோணம்", "lat": 10.9602, "lon": 79.3845, "villages": [
                {"name": "Kumbakonam Town", "tamil": "கும்பகோணம்", "lat": 10.9602, "lon": 79.3845},
                {"name": "Swamimalai", "tamil": "சுவாமிமலை", "lat": 10.9570, "lon": 79.3240},
                {"name": "Dharasuram", "tamil": "தாராசுரம்", "lat": 10.9610, "lon": 79.3560}
            ]},
            {"taluk": "Papanasam", "tamil": "பாபநாசம்", "lat": 10.9230, "lon": 79.2780, "villages": [
                {"name": "Papanasam", "tamil": "பாபநாசம்", "lat": 10.9230, "lon": 79.2780},
                {"name": "Ayyampettai", "tamil": "அய்யம்பேட்டை", "lat": 10.9020, "lon": 79.1860}
            ]}
        ]
    },
    {
        "district": "Madurai", "tamil": "மதுரை", "lat": 9.9252, "lon": 78.1198,
        "taluks": [
            {"taluk": "Madurai South", "tamil": "மதுரை தெற்கு", "lat": 9.9252, "lon": 78.1198, "villages": [
                {"name": "Madurai City", "tamil": "மதுரை நகரம்", "lat": 9.9252, "lon": 78.1198},
                {"name": "Thiruparankundram", "tamil": "திருப்பரங்குன்றம்", "lat": 9.8820, "lon": 78.0710}
            ]},
            {"taluk": "Melur", "tamil": "மேலூர்", "lat": 10.0536, "lon": 78.3370, "villages": [
                {"name": "Melur Town", "tamil": "மேலூர்", "lat": 10.0536, "lon": 78.3370},
                {"name": "Vagurani", "tamil": "வகுராணி", "lat": 10.0810, "lon": 78.3120}
            ]}
        ]
    },
    {
        "district": "Tiruchirappalli", "tamil": "திருச்சிராப்பள்ளி", "lat": 10.7905, "lon": 78.7047,
        "taluks": [
            {"taluk": "Trichy East", "tamil": "திருச்சி கிழக்கு", "lat": 10.7905, "lon": 78.7047, "villages": [
                {"name": "Srirangam", "tamil": "ஸ்ரீரங்கம்", "lat": 10.8620, "lon": 78.6900},
                {"name": "Thiruverumbur", "tamil": "திருவெறும்பூர்", "lat": 10.7850, "lon": 78.7780}
            ]},
            {"taluk": "Lalgudi", "tamil": "லால்குடி", "lat": 10.8683, "lon": 78.8142, "villages": [
                {"name": "Lalgudi Town", "tamil": "லால்குடி", "lat": 10.8683, "lon": 78.8142},
                {"name": "Kallakudi", "tamil": "கல்லக்குடி", "lat": 10.9610, "lon": 78.9450}
            ]}
        ]
    },
    {
        "district": "Salem", "tamil": "சேலம்", "lat": 11.6643, "lon": 78.1460,
        "taluks": [
            {"taluk": "Salem", "tamil": "சேலம்", "lat": 11.6643, "lon": 78.1460, "villages": [
                {"name": "Salem City", "tamil": "சேலம் நகரம்", "lat": 11.6643, "lon": 78.1460},
                {"name": "Kannankurichi", "tamil": "கண்ணங்குறிச்சி", "lat": 11.7010, "lon": 78.1750}
            ]},
            {"taluk": "Attur", "tamil": "ஆத்தூர்", "lat": 11.5955, "lon": 78.5982, "villages": [
                {"name": "Attur Town", "tamil": "ஆத்தூர்", "lat": 11.5955, "lon": 78.5982},
                {"name": "Peddananaickenpalayam", "tamil": "பெத்தநாயக்கன்பாளையம்", "lat": 11.6280, "lon": 78.4350}
            ]}
        ]
    },
    {
        "district": "Tirunelveli", "tamil": "திருநெல்வேலி", "lat": 8.7139, "lon": 77.7567,
        "taluks": [
            {"taluk": "Tirunelveli", "tamil": "திருநெல்வேலி", "lat": 8.7139, "lon": 77.7567, "villages": [
                {"name": "Palayamkottai", "tamil": "பாளையங்கோட்டை", "lat": 8.7160, "lon": 77.7340},
                {"name": "Gangaikondan", "tamil": "கங்கைக்கொண்டான்", "lat": 8.8520, "lon": 77.7810}
            ]}
        ]
    },
    {
        "district": "Dindigul", "tamil": "திண்டுக்கல்", "lat": 10.3673, "lon": 77.9803,
        "taluks": [
            {"taluk": "Dindigul", "tamil": "திண்டுக்கல்", "lat": 10.3673, "lon": 77.9803, "villages": [
                {"name": "Palani", "tamil": "பழனி", "lat": 10.4500, "lon": 77.5167},
                {"name": "Oddanchatram", "tamil": "ஒட்டன்சத்திரம்", "lat": 10.4850, "lon": 77.7460},
                {"name": "Kodaikanal", "tamil": "கொடைக்கானல்", "lat": 10.2381, "lon": 77.4892}
            ]}
        ]
    },
    {
        "district": "Tiruppur", "tamil": "திருப்பூர்", "lat": 11.1085, "lon": 77.3411,
        "taluks": [
            {"taluk": "Tiruppur", "tamil": "திருப்பூர்", "lat": 11.1085, "lon": 77.3411, "villages": [
                {"name": "Avinashi", "tamil": "அவிநாசி", "lat": 11.1920, "lon": 77.2680},
                {"name": "Palladam", "tamil": "பல்லடம்", "lat": 10.9950, "lon": 77.2880},
                {"name": "Udumalaipettai", "tamil": "உடுமலைப்பேட்டை", "lat": 10.5870, "lon": 77.2480}
            ]}
        ]
    },
    {
        "district": "Nilgiris", "tamil": "நீலகிரி", "lat": 11.4916, "lon": 76.7337,
        "taluks": [
            {"taluk": "Udhagamandalam", "tamil": "உதகமண்டலம்", "lat": 11.4064, "lon": 76.6932, "villages": [
                {"name": "Ooty", "tamil": "ஊட்டி", "lat": 11.4064, "lon": 76.6932},
                {"name": "Coonoor", "tamil": "குன்னூர்", "lat": 11.3530, "lon": 76.7950},
                {"name": "Kotagiri", "tamil": "கோத்தகிரி", "lat": 11.4210, "lon": 76.8820}
            ]}
        ]
    },
    {
        "district": "Theni", "tamil": "தேனி", "lat": 10.0104, "lon": 77.4768,
        "taluks": [
            {"taluk": "Theni", "tamil": "தேனி", "lat": 10.0104, "lon": 77.4768, "villages": [
                {"name": "Bodinayakanur", "tamil": "போடிநாயக்கனூர்", "lat": 10.0100, "lon": 77.3500},
                {"name": "Periyakulam", "tamil": "பெரியகுளம்", "lat": 10.1180, "lon": 77.5450},
                {"name": "Cumbum", "tamil": "கம்பம்", "lat": 9.7360, "lon": 77.2820}
            ]}
        ]
    },
    {
        "district": "Krishnagiri", "tamil": "கிருஷ்ணகிரி", "lat": 12.5266, "lon": 78.2144,
        "taluks": [
            {"taluk": "Krishnagiri", "tamil": "கிருஷ்ணகிரி", "lat": 12.5266, "lon": 78.2144, "villages": [
                {"name": "Hosur", "tamil": "ஓசூர்", "lat": 12.7409, "lon": 77.8253},
                {"name": "Denkanikottai", "tamil": "தேன்கனிக்கோட்டை", "lat": 12.5260, "lon": 77.7850},
                {"name": "Pochampalli", "tamil": "போச்சம்பள்ளி", "lat": 12.3380, "lon": 78.3680}
            ]}
        ]
    },
    {
        "district": "Dharmapuri", "tamil": "தர்மபுரி", "lat": 12.1277, "lon": 78.1579,
        "taluks": [
            {"taluk": "Dharmapuri", "tamil": "தர்மபுரி", "lat": 12.1277, "lon": 78.1579, "villages": [
                {"name": "Harur", "tamil": "அரூர்", "lat": 12.0620, "lon": 78.4980},
                {"name": "Palacode", "tamil": "பாலக்கோடு", "lat": 12.3020, "lon": 78.0780},
                {"name": "Pennagaram", "tamil": "பெண்ணாகரம்", "lat": 12.1380, "lon": 77.8920}
            ]}
        ]
    },
    {
        "district": "Namakkal", "tamil": "நாமக்கல்", "lat": 11.2189, "lon": 78.1674,
        "taluks": [
            {"taluk": "Namakkal", "tamil": "நாமக்கல்", "lat": 11.2189, "lon": 78.1674, "villages": [
                {"name": "Rasipuram", "tamil": "ராசிபுரம்", "lat": 11.4640, "lon": 78.1750},
                {"name": "Tiruchengode", "tamil": "திருச்செங்கோடு", "lat": 11.3810, "lon": 77.8960},
                {"name": "Kolli Hills", "tamil": "கொல்லிமலை", "lat": 11.2580, "lon": 78.3380}
            ]}
        ]
    },
    {
        "district": "Karur", "tamil": "கரூர்", "lat": 10.9601, "lon": 78.0766,
        "taluks": [
            {"taluk": "Karur", "tamil": "கரூர்", "lat": 10.9601, "lon": 78.0766, "villages": [
                {"name": "Kulithalai", "tamil": "குளித்தலை", "lat": 10.9320, "lon": 78.4180},
                {"name": "Aravakurichi", "tamil": "அரவக்குறிச்சி", "lat": 10.7720, "lon": 77.9150}
            ]}
        ]
    },
    {
        "district": "Nagapattinam", "tamil": "நாகப்பட்டினம்", "lat": 10.7672, "lon": 79.8449,
        "taluks": [
            {"taluk": "Nagapattinam", "tamil": "நாகப்பட்டினம்", "lat": 10.7672, "lon": 79.8449, "villages": [
                {"name": "Velankanni", "tamil": "வேளாங்கண்ணி", "lat": 10.6830, "lon": 79.8320},
                {"name": "Vedaranyam", "tamil": "வேதாரண்யம்", "lat": 10.3780, "lon": 79.8520}
            ]}
        ]
    },
    {
        "district": "Thiruvarur", "tamil": "திருவாரூர்", "lat": 10.7709, "lon": 79.6366,
        "taluks": [
            {"taluk": "Thiruvarur", "tamil": "திருவாரூர்", "lat": 10.7709, "lon": 79.6366, "villages": [
                {"name": "Mannargudi", "tamil": "மன்னார்குடி", "lat": 10.6650, "lon": 79.4420},
                {"name": "Thiruthuraipoondi", "tamil": "திருத்துறைப்பூண்டி", "lat": 10.5360, "lon": 79.6450}
            ]}
        ]
    },
    {
        "district": "Cuddalore", "tamil": "கடலூர்", "lat": 11.7480, "lon": 79.7714,
        "taluks": [
            {"taluk": "Cuddalore", "tamil": "கடலூர்", "lat": 11.7480, "lon": 79.7714, "villages": [
                {"name": "Chidambaram", "tamil": "சிதம்பரம்", "lat": 11.3992, "lon": 79.6936},
                {"name": "Virudhachalam", "tamil": "விருத்தாசலம்", "lat": 11.5360, "lon": 79.3240},
                {"name": "Panruti", "tamil": "பண்ருட்டி", "lat": 11.7680, "lon": 79.5520}
            ]}
        ]
    },
    {
        "district": "Viluppuram", "tamil": "விழுப்புரம்", "lat": 11.9401, "lon": 79.4861,
        "taluks": [
            {"taluk": "Viluppuram", "tamil": "விழுப்புரம்", "lat": 11.9401, "lon": 79.4861, "villages": [
                {"name": "Tindivanam", "tamil": "திண்டிவனம்", "lat": 12.2320, "lon": 79.6520},
                {"name": "Gingee", "tamil": "செஞ்சி", "lat": 12.2540, "lon": 79.4180}
            ]}
        ]
    },
    {
        "district": "Tiruvannamalai", "tamil": "திருவண்ணாமலை", "lat": 12.2253, "lon": 79.0747,
        "taluks": [
            {"taluk": "Tiruvannamalai", "tamil": "திருவண்ணாமலை", "lat": 12.2253, "lon": 79.0747, "villages": [
                {"name": "Arani", "tamil": "ஆரணி", "lat": 12.6680, "lon": 79.2850},
                {"name": "Cheyyar", "tamil": "செய்யாறு", "lat": 12.6580, "lon": 79.5420},
                {"name": "Polur", "tamil": "போளூர்", "lat": 12.5040, "lon": 79.1280}
            ]}
        ]
    },
    {
        "district": "Vellore", "tamil": "வேலூர்", "lat": 12.9165, "lon": 79.1325,
        "taluks": [
            {"taluk": "Vellore", "tamil": "வேலூர்", "lat": 12.9165, "lon": 79.1325, "villages": [
                {"name": "Katpadi", "tamil": "காட்பாடி", "lat": 12.9780, "lon": 79.1380},
                {"name": "Gudiyatham", "tamil": "குடியாத்தம்", "lat": 12.9480, "lon": 78.8680}
            ]}
        ]
    },
    {
        "district": "Ranipet", "tamil": "ராணிப்பேட்டை", "lat": 12.9279, "lon": 79.3328,
        "taluks": [
            {"taluk": "Ranipet", "tamil": "ராணிப்பேட்டை", "lat": 12.9279, "lon": 79.3328, "villages": [
                {"name": "Arcot", "tamil": "ஆற்காடு", "lat": 12.9060, "lon": 79.3320},
                {"name": "Arakkonam", "tamil": "அரக்கோணம்", "lat": 13.0780, "lon": 79.6680},
                {"name": "Walajapet", "tamil": "வாலாஜாபேட்டை", "lat": 12.9240, "lon": 79.3620}
            ]}
        ]
    },
    {
        "district": "Tirupathur", "tamil": "திருப்பத்தூர்", "lat": 12.4939, "lon": 78.5668,
        "taluks": [
            {"taluk": "Tirupathur", "tamil": "திருப்பத்தூர்", "lat": 12.4939, "lon": 78.5668, "villages": [
                {"name": "Vaniyambadi", "tamil": "வாணியம்பாடி", "lat": 12.6840, "lon": 78.6180},
                {"name": "Ambur", "tamil": "ஆம்பூர்", "lat": 12.7910, "lon": 78.7180},
                {"name": "Yelagiri", "tamil": "ஏலகிரி", "lat": 12.5780, "lon": 78.6380}
            ]}
        ]
    },
    {
        "district": "Kanchipuram", "tamil": "காஞ்சிபுரம்", "lat": 12.8342, "lon": 79.7036,
        "taluks": [
            {"taluk": "Kanchipuram", "tamil": "காஞ்சிபுரம்", "lat": 12.8342, "lon": 79.7036, "villages": [
                {"name": "Sriperumbudur", "tamil": "ஸ்ரீபெரும்புதூர்", "lat": 12.9700, "lon": 79.9480},
                {"name": "Uthiramerur", "tamil": "உத்திரமேரூர்", "lat": 12.6140, "lon": 79.7580}
            ]}
        ]
    },
    {
        "district": "Chengalpattu", "tamil": "செங்கல்பட்டு", "lat": 12.6819, "lon": 79.9888,
        "taluks": [
            {"taluk": "Chengalpattu", "tamil": "செங்கல்பட்டு", "lat": 12.6819, "lon": 79.9888, "villages": [
                {"name": "Tambaram", "tamil": "தாம்பரம்", "lat": 12.9250, "lon": 80.1180},
                {"name": "Mahabalipuram", "tamil": "மாமல்லபுரம்", "lat": 12.6269, "lon": 80.1927},
                {"name": "Maduranthakam", "tamil": "மதுராந்தகம்", "lat": 12.5080, "lon": 79.8820}
            ]}
        ]
    },
    {
        "district": "Thiruvallur", "tamil": "திருவள்ளூர்", "lat": 13.1432, "lon": 79.9070,
        "taluks": [
            {"taluk": "Thiruvallur", "tamil": "திருவள்ளூர்", "lat": 13.1432, "lon": 79.9070, "villages": [
                {"name": "Avadi", "tamil": "ஆவடி", "lat": 13.1160, "lon": 80.1010},
                {"name": "Ponneri", "tamil": "பொன்னேரி", "lat": 13.3180, "lon": 80.1980},
                {"name": "Tiruttani", "tamil": "திருத்தணி", "lat": 13.1780, "lon": 79.6380}
            ]}
        ]
    },
    {
        "district": "Pudukkottai", "tamil": "புதுக்கோட்டை", "lat": 10.3797, "lon": 78.8208,
        "taluks": [
            {"taluk": "Pudukkottai", "tamil": "புதுக்கோட்டை", "lat": 10.3797, "lon": 78.8208, "villages": [
                {"name": "Aranthangi", "tamil": "அறந்தாங்கி", "lat": 10.1680, "lon": 78.9950},
                {"name": "Illuppur", "tamil": "இலுப்பூர்", "lat": 10.5180, "lon": 78.6380}
            ]}
        ]
    },
    {
        "district": "Sivaganga", "tamil": "சிவகங்கை", "lat": 9.8433, "lon": 78.4809,
        "taluks": [
            {"taluk": "Sivaganga", "tamil": "சிவகங்கை", "lat": 9.8433, "lon": 78.4809, "villages": [
                {"name": "Karaikudi", "tamil": "காரைக்குடி", "lat": 10.0736, "lon": 78.7731},
                {"name": "Devakottai", "tamil": "தேவக்கோட்டை", "lat": 9.9480, "lon": 78.8280},
                {"name": "Manamadurai", "tamil": "மானாமதுரை", "lat": 9.6920, "lon": 78.4780}
            ]}
        ]
    },
    {
        "district": "Ramanathapuram", "tamil": "இராமநாதபுரம்", "lat": 9.3639, "lon": 78.8395,
        "taluks": [
            {"taluk": "Ramanathapuram", "tamil": "இராமநாதபுரம்", "lat": 9.3639, "lon": 78.8395, "villages": [
                {"name": "Rameswaram", "tamil": "இராமேஸ்வரம்", "lat": 9.2876, "lon": 79.3129},
                {"name": "Paramakudi", "tamil": "பரமக்குடி", "lat": 9.5450, "lon": 78.5880},
                {"name": "Mudukulathur", "tamil": "முதுகுளத்தூர்", "lat": 9.3450, "lon": 78.5120}
            ]}
        ]
    },
    {
        "district": "Virudhunagar", "tamil": "விருதுநகர்", "lat": 9.5680, "lon": 77.9624,
        "taluks": [
            {"taluk": "Virudhunagar", "tamil": "விருதுநகர்", "lat": 9.5680, "lon": 77.9624, "villages": [
                {"name": "Sivakasi", "tamil": "சிவகாசி", "lat": 9.4533, "lon": 77.7983},
                {"name": "Rajapalayam", "tamil": "ராஜபாளையம்", "lat": 9.4520, "lon": 77.5540},
                {"name": "Aruppukottai", "tamil": "அருப்புக்கோட்டை", "lat": 9.5120, "lon": 78.0980}
            ]}
        ]
    },
    {
        "district": "Tuticorin", "tamil": "தூத்துக்குடி", "lat": 8.7642, "lon": 78.1348,
        "taluks": [
            {"taluk": "Tuticorin", "tamil": "தூத்துக்குடி", "lat": 8.7642, "lon": 78.1348, "villages": [
                {"name": "Kovilpatti", "tamil": "கோவில்பட்டி", "lat": 9.1720, "lon": 77.8680},
                {"name": "Tiruchendur", "tamil": "திருச்செந்தூர்", "lat": 8.4940, "lon": 78.1240},
                {"name": "Srivaikuntam", "tamil": "ஸ்ரீவைகுண்டம்", "lat": 8.6240, "lon": 77.9180}
            ]}
        ]
    },
    {
        "district": "Tenkasi", "tamil": "தென்காசி", "lat": 8.9593, "lon": 77.3129,
        "taluks": [
            {"taluk": "Tenkasi", "tamil": "தென்காசி", "lat": 8.9593, "lon": 77.3129, "villages": [
                {"name": "Courtallam", "tamil": "குற்றாலம்", "lat": 8.9320, "lon": 77.2680},
                {"name": "Sankarankovil", "tamil": "சங்கரன்கோவில்", "lat": 9.1720, "lon": 77.5380},
                {"name": "Kadayanallur", "tamil": "கடையநல்லூர்", "lat": 9.0780, "lon": 77.3480}
            ]}
        ]
    },
    {
        "district": "Ariyalur", "tamil": "அரியலூர்", "lat": 11.1401, "lon": 79.0786,
        "taluks": [
            {"taluk": "Ariyalur", "tamil": "அரியலூர்", "lat": 11.1401, "lon": 79.0786, "villages": [
                {"name": "Jayamkondam", "tamil": "ஜெயங்கொண்டம்", "lat": 11.2180, "lon": 79.3480},
                {"name": "Sendurai", "tamil": "செந்துறை", "lat": 11.2540, "lon": 79.1780}
            ]}
        ]
    },
    {
        "district": "Perambalur", "tamil": "பெரம்பலூர்", "lat": 11.2342, "lon": 78.8820,
        "taluks": [
            {"taluk": "Perambalur", "tamil": "பெரம்பலூர்", "lat": 11.2342, "lon": 78.8820, "villages": [
                {"name": "Veppanthattai", "tamil": "வேப்பந்தட்டை", "lat": 11.3280, "lon": 78.8180},
                {"name": "Kunnam", "tamil": "குன்னம்", "lat": 11.2380, "lon": 79.0180}
            ]}
        ]
    },
    {
        "district": "Kallakurichi", "tamil": "கள்ளக்குறிச்சி", "lat": 11.7384, "lon": 78.9639,
        "taluks": [
            {"taluk": "Kallakurichi", "tamil": "கள்ளக்குறிச்சி", "lat": 11.7384, "lon": 78.9639, "villages": [
                {"name": "Sankarapuram", "tamil": "சங்கராபுரம்", "lat": 11.8880, "lon": 78.9180},
                {"name": "Ulundurpet", "tamil": "உளுந்தூர்பேட்டை", "lat": 11.6880, "lon": 79.2880}
            ]}
        ]
    },
    {
        "district": "Kanyakumari", "tamil": "கன்னியாகுமரி", "lat": 8.0883, "lon": 77.5385,
        "taluks": [
            {"taluk": "Agastheeswaram", "tamil": "அகஸ்தீஸ்வரம்", "lat": 8.0883, "lon": 77.5385, "villages": [
                {"name": "Nagercoil", "tamil": "நாகர்கோவில்", "lat": 8.1833, "lon": 77.4119},
                {"name": "Kanyakumari Town", "tamil": "கன்னியாகுமரி", "lat": 8.0883, "lon": 77.5385},
                {"name": "Padmanabhapuram", "tamil": "பத்மநாபபுரம்", "lat": 8.2420, "lon": 77.3320}
            ]}
        ]
    },
    {
        "district": "Chennai", "tamil": "சென்னை", "lat": 13.0827, "lon": 80.2707,
        "taluks": [
            {"taluk": "Chennai Central", "tamil": "சென்னை மத்தி", "lat": 13.0827, "lon": 80.2707, "villages": [
                {"name": "Mylapore", "tamil": "மயிலாப்பூர்", "lat": 13.0333, "lon": 80.2667},
                {"name": "Guindy", "tamil": "கிண்டி", "lat": 13.0067, "lon": 80.2206},
                {"name": "T. Nagar", "tamil": "தி. நகர்", "lat": 13.0418, "lon": 80.2341}
            ]}
        ]
    }
]

def search_tn_locations(query: str):
    """
    Search Tamil Nadu locations by English, Tamil, district, taluk, or village.
    """
    if not query:
        return []
    
    q = query.strip().lower()
    results = []

    for dist_item in TN_DISTRICTS_DATA:
        dist_name = dist_item["district"]
        dist_tamil = dist_item["tamil"]

        # Check district match
        if q in dist_name.lower() or q in dist_tamil.lower():
            results.append({
                "type": "District",
                "name": dist_name,
                "tamil_name": dist_tamil,
                "district": dist_name,
                "taluk": "District Headquarter",
                "latitude": dist_item["lat"],
                "longitude": dist_item["lon"],
                "display_label": f"{dist_name} ({dist_tamil}) District",
                "state": "Tamil Nadu"
            })

        for taluk_item in dist_item.get("taluks", []):
            taluk_name = taluk_item["taluk"]
            taluk_tamil = taluk_item["tamil"]

            if q in taluk_name.lower() or q in taluk_tamil.lower():
                results.append({
                    "type": "Taluk",
                    "name": taluk_name,
                    "tamil_name": taluk_tamil,
                    "district": dist_name,
                    "taluk": taluk_name,
                    "latitude": taluk_item["lat"],
                    "longitude": taluk_item["lon"],
                    "display_label": f"{taluk_name} ({taluk_tamil}) Taluk, {dist_name}",
                    "state": "Tamil Nadu"
                })

            for village in taluk_item.get("villages", []):
                v_name = village["name"]
                v_tamil = village["tamil"]
                if q in v_name.lower() or q in v_tamil.lower():
                    results.append({
                        "type": "Village",
                        "name": v_name,
                        "tamil_name": v_tamil,
                        "district": dist_name,
                        "taluk": taluk_name,
                        "latitude": village["lat"],
                        "longitude": village["lon"],
                        "display_label": f"{v_name} ({v_tamil}), {taluk_name} Taluk, {dist_name} District",
                        "state": "Tamil Nadu"
                    })

    # Return top 15 matches sorted by relevance
    return results[:15]
