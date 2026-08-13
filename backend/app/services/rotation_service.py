from typing import Dict, Any, List

class CropRotationService:
    # Agronomic crop rotation taxonomy & nitrogen fixation dynamics
    ROTATION_KNOWLEDGE = {
        'tomato': {
            'family': 'Solanaceae (Heavy Feeder)',
            'nitrogen_impact': 'Depleting (-45 kg N/ha)',
            'plan': [
                {'season': 'Season 1 (Upcoming)', 'crop': 'Chickpea / Legume', 'crop_family': 'Fabaceae', 'purpose': 'Biological Nitrogen Fixation & Soil Restoration', 'expected_nitrogen_fixation_kg': 40.0},
                {'season': 'Season 2 (Mid-term)', 'crop': 'Maize / Millet', 'crop_family': 'Poaceae', 'purpose': 'Break Solanaceae Wilt Pathogens & Biomass Addition', 'expected_nitrogen_fixation_kg': 0.0},
                {'season': 'Season 3 (Long-term)', 'crop': 'Tomato / Pepper', 'crop_family': 'Solanaceae', 'purpose': 'High-value Cash Crop Return to Restored Soil', 'expected_nitrogen_fixation_kg': 0.0}
            ],
            'recovery_index': 88.5,
            'benefits': [
                'Disrupts bacterial wilt (Ralstonia solanacearum) and nematode lifecycles',
                'Adds ~40 kg/ha atmospheric Nitrogen via Rhizobia nodulation in Season 1',
                'Improves topsoil structure and organic carbon through deep millet rooting'
            ]
        },
        'maize': {
            'family': 'Poaceae (Heavy Feeder)',
            'nitrogen_impact': 'Depleting (-50 kg N/ha)',
            'plan': [
                {'season': 'Season 1 (Upcoming)', 'crop': 'Mungbean / Blackgram', 'crop_family': 'Fabaceae', 'purpose': 'Short-duration Nitrogen Fixation', 'expected_nitrogen_fixation_kg': 35.0},
                {'season': 'Season 2 (Mid-term)', 'crop': 'Mustard / Rapeseed', 'crop_family': 'Brassicaceae', 'purpose': 'Biofumigation against soil pests & Oilseed yield', 'expected_nitrogen_fixation_kg': 0.0},
                {'season': 'Season 3 (Long-term)', 'crop': 'Wheat', 'crop_family': 'Poaceae', 'purpose': 'Stable cereal rotation with residual organic matter', 'expected_nitrogen_fixation_kg': 0.0}
            ],
            'recovery_index': 92.0,
            'benefits': [
                'Suppresses corn rootworm and stem borer populations',
                'Biofumigation from mustard glucosinolates cleanses soil pathogens',
                'Restores soil C:N balance for sustainable long-term yield'
            ]
        },
        'wheat': {
            'family': 'Poaceae (Moderate Feeder)',
            'nitrogen_impact': 'Moderate Depleting (-30 kg N/ha)',
            'plan': [
                {'season': 'Season 1 (Upcoming)', 'crop': 'Cotton / Groundnut', 'crop_family': 'Malvaceae / Fabaceae', 'purpose': 'Kharif Cash Crop & Nitrogen Enrichment', 'expected_nitrogen_fixation_kg': 30.0},
                {'season': 'Season 2 (Mid-term)', 'crop': 'Lentil', 'crop_family': 'Fabaceae', 'purpose': 'Rabi Pulse Crop for Soil Carbon Enhancement', 'expected_nitrogen_fixation_kg': 25.0},
                {'season': 'Season 3 (Long-term)', 'crop': 'Rice / Maize', 'crop_family': 'Poaceae', 'purpose': 'High-yield grain cycle', 'expected_nitrogen_fixation_kg': 0.0}
            ],
            'recovery_index': 85.0,
            'benefits': [
                'Reduces Phalaris minor weed infestation through broadleaf rotation',
                'Replenishes depleted micro-nutrients (Zinc & Iron)',
                'Enhances water infiltration and earthworm activity'
            ]
        },
        'default': {
            'family': 'General Agriculture',
            'nitrogen_impact': 'Standard Depleting (-25 kg N/ha)',
            'plan': [
                {'season': 'Season 1 (Upcoming)', 'crop': 'Legume / Cowpea', 'crop_family': 'Fabaceae', 'purpose': 'Nitrogen Fixation & Green Manure', 'expected_nitrogen_fixation_kg': 35.0},
                {'season': 'Season 2 (Mid-term)', 'crop': 'Cover Crop / Radish', 'crop_family': 'Brassicaceae', 'purpose': 'Soil Compaction Break & Weed Suppression', 'expected_nitrogen_fixation_kg': 0.0},
                {'season': 'Season 3 (Long-term)', 'crop': 'Primary Target Crop', 'crop_family': 'Target Family', 'purpose': 'Optimized Re-entry to Fertile Soil', 'expected_nitrogen_fixation_kg': 0.0}
            ],
            'recovery_index': 86.0,
            'benefits': [
                'Interrupts monoculture pest cycles and weed seedbanks',
                'Fixes atmospheric nitrogen naturally to reduce synthetic fertilizer dependency',
                'Prevents subsoil hardpan formation and improves aeration'
            ]
        }
    }

    def generate_rotation_plan(self, current_crop: str) -> Dict[str, Any]:
        crop_key = current_crop.lower()
        info = self.ROTATION_KNOWLEDGE.get(crop_key, self.ROTATION_KNOWLEDGE['default'])
        
        return {
            'current_crop': current_crop,
            'recovery_index': info['recovery_index'],
            'rotation_plan': info['plan'],
            'benefits': info['benefits']
        }

rotation_service = CropRotationService()
