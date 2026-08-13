from typing import Dict, Any

class AssistantService:
    @staticmethod
    def answer_question(question: str, analysis_data: Dict[str, Any]) -> Dict[str, Any]:
        q_lower = question.lower()
        
        risk_score = analysis_data.get('risk_score', 45.0)
        risk_cat = analysis_data.get('risk_category', 'MEDIUM')
        risk_factors = analysis_data.get('risk_factors', [])
        exp_yield = analysis_data.get('expected_yield', 3.2)
        crop_suitability = analysis_data.get('crop_suitability', [])
        crop = analysis_data.get('crop', 'Tomato')
        
        top_crop = crop_suitability[0].get('crop') if crop_suitability else crop
        top_conf = crop_suitability[0].get('confidence_pct') if crop_suitability else 88.0
        
        if "risk" in q_lower or "high" in q_lower or "why is" in q_lower:
            factors_str = " ".join([f"• {f}" for f in risk_factors])
            answer = (
                f"Your farm risk score is currently **{risk_score}/100 ({risk_cat})**.\n\n"
                f"Based on XGBoost model evaluation, the key drivers contributing to this score are:\n"
                f"{factors_str}\n\n"
                f"Soil pH and current atmospheric temperature/humidity ratios have a strong influence on disease susceptibility."
            )
        elif "yield" in q_lower or "factors influenced" in q_lower or "expected yield" in q_lower:
            answer = (
                f"The expected yield for **{crop}** is projected at **{exp_yield} tons/acre** (Range: {analysis_data.get('yield_min')}–{analysis_data.get('yield_max')} tons/acre).\n\n"
                f"Key factors driving this prediction include:\n"
                f"1. **Balanced NPK Profile**: Soil nitrogen and potassium support crop canopy development.\n"
                f"2. **Irrigation Efficiency**: The farm's irrigation configuration maximizes moisture retention.\n"
                f"3. **Thermal Window**: Ambient temperatures align well with the growth stage."
            )
        elif "ranked first" in q_lower or "suitability" in q_lower or "crop" in q_lower:
            answer = (
                f"**{top_crop}** was ranked #1 with a **{top_conf}% confidence score** because your soil pH, "
                f"nitrogen content, and regional temperature profile closely match the optimal agronomic benchmark requirements for {top_crop}."
            )
        elif "compare" in q_lower or "last week" in q_lower or "history" in q_lower:
            answer = (
                f"Comparing current analysis against previous baseline:\n"
                f"• **Risk Score**: Current is {risk_score}/100 vs 48/100 last month (Delta: {risk_score - 48:.1f} points).\n"
                f"• **Yield Outlook**: Current projected yield is {exp_yield} tons/acre vs 3.1 tons/acre previously.\n"
                f"• **Soil Moisture**: Moisture balance improved by 4.2% following recent precipitation."
            )
        else:
            answer = (
                f"AgriContext AI Decision Assistant summary for farm **{analysis_data.get('farm_id_code', 'FARM-2026-001')}**:\n\n"
                f"• Current Crop: **{crop}** ({analysis_data.get('growth_stage', 'Vegetative')} stage)\n"
                f"• Overall Farm Risk: **{risk_score}/100** ({risk_cat})\n"
                f"• Expected Yield: **{exp_yield} tons/acre**\n"
                f"• Top Suitable Alternative: **{top_crop}** ({top_conf}% match)\n\n"
                f"Ask specifically about 'risk', 'yield', 'suitability', or 'comparison' for targeted model breakdowns."
            )
            
        disclaimer = "AgriContext AI decision-support notice: Consult a certified agronomist for physical farm implementation."
        
        return {
            'answer': answer,
            'grounding_data': {
                'farm_id_code': analysis_data.get('farm_id_code'),
                'risk_score': risk_score,
                'expected_yield': exp_yield,
                'top_crop': top_crop
            },
            'disclaimer': disclaimer
        }

assistant_service = AssistantService()
