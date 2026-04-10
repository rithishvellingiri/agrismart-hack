import random
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import uvicorn

app = FastAPI(title="AgriSmart ML Service")

class RecommendationRequest(BaseModel):
    land_size: float
    budget: float
    soil_type: str
    water_availability: str
    risk_preference: str
    location: Optional[str] = "Unknown"

class CropRecommendation(BaseModel):
    crop_name: str
    expected_profit: float
    risk_score: float
    yield_estimate: float
    selling_window: str
    investment_breakdown: dict

class RecommendationResponse(BaseModel):
    recommendations: List[CropRecommendation]
    summary: str

# Mock data and logic
SOIL_CROPS = {
    "Alluvial": ["Rice", "Wheat", "Sugarcane", "Pulses"],
    "Black": ["Cotton", "Sugarcane", "Soybean", "Onion"],
    "Red": ["Groundnut", "Tobacco", "Millets", "Ragi"],
    "Laterite": ["Tea", "Coffee", "Cashew", "Rubber"],
    "Desert": ["Bajra", "Jowar", "Guar"],
    "Mountain": ["Apple", "Peach", "Walnut", "Saffron"]
}

RISK_LEVELS = {
    "Low": 0.2,
    "Medium": 0.5,
    "High": 0.8
}

@app.post("/recommend", response_model=RecommendationResponse)
async def get_recommendation(request: RecommendationRequest):
    soil = request.soil_type
    if soil not in SOIL_CROPS:
        soil = "Alluvial" # Default
    
    potential_crops = SOIL_CROPS.get(soil, ["Wheat", "Rice"])
    
    # Simple logic to filter/rank crops based on budget and risk
    # In a real app, this would be a trained model.predict()
    recommendations = []
    
    for crop in potential_crops[:3]:
        # Randomized but somewhat consistent logic
        base_profit = random.uniform(20000, 50000) * request.land_size
        if request.risk_preference == "High":
            base_profit *= 1.5
            risk_score = random.uniform(0.7, 0.9)
        elif request.risk_preference == "Medium":
            base_profit *= 1.2
            risk_score = random.uniform(0.4, 0.6)
        else:
            base_profit *= 0.9
            risk_score = random.uniform(0.1, 0.3)
            
        recommendations.append(CropRecommendation(
            crop_name=crop,
            expected_profit=round(base_profit, 2),
            risk_score=round(risk_score, 2),
            yield_estimate=round(random.uniform(5, 15), 1), # Tons per acre
            selling_window="Oct - Dec",
            investment_breakdown={
                "Seeds": round(request.budget * 0.2, 2),
                "Fertilizers": round(request.budget * 0.3, 2),
                "Labor": round(request.budget * 0.4, 2),
                "Miscellaneous": round(request.budget * 0.1, 2)
            }
        ))
    
    return RecommendationResponse(
        recommendations=recommendations,
        summary=f"Based on your {soil} soil and {request.budget} budget, we recommend these top 3 crops."
    )

@app.get("/health")
async def health():
    return {"status": "healthy"}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
