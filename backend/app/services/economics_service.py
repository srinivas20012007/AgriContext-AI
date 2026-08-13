from typing import Dict, Any, Optional

class FarmEconomicsService:
    # Benchmark cost per acre (INR) and market price per ton (INR) by crop
    CROP_FINANCIALS = {
        'tomato': {'seed': 2500, 'fertilizer': 4500, 'irrigation': 3000, 'labor': 6000, 'protection': 2000, 'price_per_ton': 18000},
        'maize': {'seed': 1800, 'fertilizer': 3200, 'irrigation': 2000, 'labor': 3500, 'protection': 1200, 'price_per_ton': 22000},
        'wheat': {'seed': 1500, 'fertilizer': 3000, 'irrigation': 2200, 'labor': 3000, 'protection': 1000, 'price_per_ton': 24000},
        'rice': {'seed': 2000, 'fertilizer': 4000, 'irrigation': 4500, 'labor': 5000, 'protection': 1800, 'price_per_ton': 23000},
        'cotton': {'seed': 2200, 'fertilizer': 5000, 'irrigation': 3500, 'labor': 5500, 'protection': 2500, 'price_per_ton': 60000},
        'watermelon': {'seed': 2800, 'fertilizer': 3800, 'irrigation': 2800, 'labor': 4000, 'protection': 1500, 'price_per_ton': 12000},
        'muskmelon': {'seed': 2600, 'fertilizer': 3600, 'irrigation': 2600, 'labor': 4200, 'protection': 1600, 'price_per_ton': 15000},
        'chickpea': {'seed': 1400, 'fertilizer': 2200, 'irrigation': 1500, 'labor': 2800, 'protection': 800, 'price_per_ton': 52000},
        'default': {'seed': 2000, 'fertilizer': 3500, 'irrigation': 2500, 'labor': 4000, 'protection': 1500, 'price_per_ton': 20000}
    }

    def calculate_economics(
        self,
        crop: str,
        farm_area: float,
        expected_yield: float,
        custom_seed: Optional[float] = None,
        custom_fertilizer: Optional[float] = None,
        custom_irrigation: Optional[float] = None,
        custom_labor: Optional[float] = None
    ) -> Dict[str, Any]:
        crop_key = crop.lower()
        benchmarks = self.CROP_FINANCIALS.get(crop_key, self.CROP_FINANCIALS['default'])

        seed_per_acre = custom_seed if custom_seed is not None else benchmarks['seed']
        fert_per_acre = custom_fertilizer if custom_fertilizer is not None else benchmarks['fertilizer']
        irrig_per_acre = custom_irrigation if custom_irrigation is not None else benchmarks['irrigation']
        labor_per_acre = custom_labor if custom_labor is not None else benchmarks['labor']
        protection_per_acre = benchmarks['protection']

        cost_breakdown = {
            'seed_costs': round(seed_per_acre * farm_area, 2),
            'fertilizer_costs': round(fert_per_acre * farm_area, 2),
            'irrigation_costs': round(irrig_per_acre * farm_area, 2),
            'labor_costs': round(labor_per_acre * farm_area, 2),
            'crop_protection_costs': round(protection_per_acre * farm_area, 2)
        }

        total_cost = round(sum(cost_breakdown.values()), 2)
        price_per_ton = benchmarks['price_per_ton']
        total_tonnage = expected_yield * farm_area
        gross_revenue = round(total_tonnage * price_per_ton, 2)
        net_profit = round(gross_revenue - total_cost, 2)

        roi_percentage = round((net_profit / total_cost) * 100.0, 2) if total_cost > 0 else 0.0
        breakeven_yield_tons = round(total_cost / (price_per_ton * farm_area), 2) if price_per_ton > 0 and farm_area > 0 else 0.0

        return {
            'total_cost': total_cost,
            'estimated_price_per_ton': price_per_ton,
            'gross_revenue': gross_revenue,
            'net_profit': net_profit,
            'roi_percentage': roi_percentage,
            'breakeven_yield_tons': breakeven_yield_tons,
            'cost_breakdown': cost_breakdown,
            'currency': 'INR'
        }

economics_service = FarmEconomicsService()
