import pandas as pd

def calculate_financials(income, fixed_expenses, variable_expenses, current_savings, debt=0):
    total_expenses = fixed_expenses + variable_expenses
    net_monthly_savings = income - total_expenses
    
    # Financial Risk Score logic
    savings_rate = (net_monthly_savings / income) if income > 0 else 0
    
    if net_monthly_savings < 0:
        risk_level = "High Risk"
    elif savings_rate < 0.20:
        risk_level = "Moderate Risk"
    else:
        risk_level = "Stable"
        
    # Recommendations based on data
    recommendations = []
    if net_monthly_savings < 0:
        recommendations.append("Your expenses exceed your income. Immediate action is needed to reduce variable spending.")
    if savings_rate < 0.20:
        recommendations.append("Consider reducing variable expenses to reach at least a 20% savings rate.")
    if debt > 0:
        recommendations.append(f"Consider prioritizing your {debt} debt to reduce long-term interest costs.")
    if current_savings < (total_expenses * 3):
        recommendations.append("Your current savings are below the recommended 3-month emergency fund buffer.")
    
    # Emergency Fund Adequacy Score (0-100)
    # Target: 6 months of total expenses
    target_emergency_fund = total_expenses * 6
    if target_emergency_fund > 0:
        adequacy_score = min(100, (current_savings / target_emergency_fund) * 100)
    else:
        adequacy_score = 100

    return {
        "net_monthly_savings": net_monthly_savings,
        "total_expenses": total_expenses,
        "savings_rate": round(savings_rate * 100, 2),
        "risk_level": risk_level,
        "recommendations": recommendations,
        "emergency_fund_adequacy": round(adequacy_score, 2)
    }
