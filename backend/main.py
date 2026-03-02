from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from analyzer import calculate_financials
from forecast import get_forecast_data

app = FastAPI(title="Personal Expense Behavior Analyzer")

# Enable CORS for frontend interaction
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class AnalysisInput(BaseModel):
    income: float
    fixed_expenses: float
    variable_expenses: float
    current_savings: float
    debt: float = 0

@app.post("/analyze")
async def analyze_finances(data: AnalysisInput):
    try:
        financials = calculate_financials(
            data.income, 
            data.fixed_expenses, 
            data.variable_expenses, 
            data.current_savings, 
            data.debt
        )
        
        forecasts = get_forecast_data(
            data.current_savings, 
            financials["net_monthly_savings"]
        )
        
        return {**financials, **forecasts}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
