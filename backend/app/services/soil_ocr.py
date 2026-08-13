import re
import os
from typing import Dict, Any, Tuple

class SoilOCRService:
    @staticmethod
    def extract_from_file(file_path: str) -> Dict[str, Any]:
        text_content = ""
        filename = os.path.basename(file_path)
        
        # 1. Try pypdf / pdfplumber for PDF files
        if filename.lower().endswith(".pdf"):
            try:
                import pypdf
                reader = pypdf.PdfReader(file_path)
                for page in reader.pages:
                    text_content += page.extract_text() or ""
            except Exception as e:
                print(f"pypdf failed: {e}")
                try:
                    import pdfplumber
                    with pdfplumber.open(file_path) as pdf:
                        for page in pdf.pages:
                            text_content += page.extract_text() or ""
                except Exception as e2:
                    print(f"pdfplumber failed: {e2}")

        # 2. Extract values via Regex pattern matching from text
        extracted_data, warnings = SoilOCRService.parse_text_fields(text_content)
        extracted_data['report_filename'] = filename
        extracted_data['extracted_via_ocr'] = 1
        extracted_data['warnings'] = warnings
        return extracted_data

    @staticmethod
    def parse_text_fields(text: str) -> Tuple[Dict[str, Any], list]:
        warnings = []
        
        # Regex patterns for soil parameters
        ph_match = re.search(r'pH[\s:]*([0-9\.]+)', text, re.IGNORECASE)
        n_match = re.search(r'(?:Nitrogen|N)[\s:]*([0-9\.]+)', text, re.IGNORECASE)
        p_match = re.search(r'(?:Phosphorus|P)[\s:]*([0-9\.]+)', text, re.IGNORECASE)
        k_match = re.search(r'(?:Potassium|K)[\s:]*([0-9\.]+)', text, re.IGNORECASE)
        moisture_match = re.search(r'(?:Moisture|Water)[\s:]*([0-9\.]+)', text, re.IGNORECASE)
        oc_match = re.search(r'(?:Organic Carbon|OC)[\s:]*([0-9\.]+)', text, re.IGNORECASE)
        ec_match = re.search(r'(?:Electrical Conductivity|EC)[\s:]*([0-9\.]+)', text, re.IGNORECASE)

        ph = float(ph_match.group(1)) if ph_match else None
        n = float(n_match.group(1)) if n_match else None
        p = float(p_match.group(1)) if p_match else None
        k = float(k_match.group(1)) if k_match else None
        moisture = float(moisture_match.group(1)) if moisture_match else None
        oc = float(oc_match.group(1)) if oc_match else None
        ec = float(ec_match.group(1)) if ec_match else None

        if ph is None:
            warnings.append("pH level missing in uploaded document.")
        if n is None:
            warnings.append("Nitrogen (N) value missing in uploaded document.")
        if p is None:
            warnings.append("Phosphorus (P) value missing in uploaded document.")
        if k is None:
            warnings.append("Potassium (K) value missing in uploaded document.")

        return {
            'ph': round(ph, 2) if ph is not None else None,
            'nitrogen': round(n, 2) if n is not None else None,
            'phosphorus': round(p, 2) if p is not None else None,
            'potassium': round(k, 2) if k is not None else None,
            'moisture': round(moisture, 2) if moisture is not None else None,
            'organic_carbon': round(oc, 2) if oc is not None else None,
            'electrical_conductivity': round(ec, 2) if ec is not None else None
        }, warnings


soil_ocr_service = SoilOCRService()
