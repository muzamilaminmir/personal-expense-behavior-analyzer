import numpy as np

def generate_projections(current_savings, net_monthly_savings, months=6):
    projections = {}
    for m in range(1, months + 1):
        future_savings = current_savings + (net_monthly_savings * m)
        projections[f"{m}_month_projection"] = future_savings
        
    return projections

def get_forecast_data(current_savings, net_monthly_savings):
    # Standard linear growth forecast
    p3 = current_savings + (net_monthly_savings * 3)
    p6 = current_savings + (net_monthly_savings * 6)
    
    # Generate data for a chart (0 to 6 months)
    chart_data = []
    for m in range(7):
        chart_data.append({
            "month": m,
            "savings": current_savings + (net_monthly_savings * m)
        })
        
    return {
        "3_month_projection": p3,
        "6_month_projection": p6,
        "projection_chart_data": chart_data
    }
