# Personal Expense Behavior Analyzer – Financial Trend & Risk Predictor

An AI-powered financial dashboard that analyzes monthly income and spending behavior to predict future financial states and risk levels.

![Dashboard Preview](https://via.placeholder.com/800x400?text=Personal+Expense+Behavior+Analyzer+Dashboard)

## 🚀 Features

- **Financial Analysis**: Calculates net monthly savings, savings rate, and emergency fund adequacy.
- **Risk Prediction**: Automatically classifies financial risk as **Stable**, **Moderate**, or **High Risk**.
- **6-Month Forecast**: Predicts future savings growth based on current spending habits.
- **Interactive Visualization**: Dynamic charts for expense breakdown and savings projections using Chart.js.
- **Actionable Insights**: Personalized recommendations to improve financial health.

## 🛠️ Tech Stack

- **Backend**: Python, FastAPI, Uvicorn, Pandas, Scikit-learn (optional regression)
- **Frontend**: HTML5, Tailwind CSS, Vanilla JavaScript, Chart.js
- **Design**: Premium Glassmorphism UI

## 📋 Prerequisites

- Python 3.8+
- pip (Python package manager)

## ⚙️ Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/muzamilaminmir/personal-expense-behavior-analyzer.git
cd personal-expense-behavior-analyzer
```

### 2. Setup Backend
```bash
cd backend
pip install fastapi uvicorn pandas scikit-learn requests
```

### 3. Run the Application
Start the FastAPI server:
```bash
python main.py
```
*Note: The server runs on `http://127.0.0.1:8000`*

### 4. Open Frontend
Simply open `frontend/index.html` in any modern web browser.

## 🧠 Core Financial Logic

1. **Net Savings**: `Income - (Fixed Expenses + Variable Expenses)`
2. **Savings Rate**: `(Net Savings / Income) * 100`
3. **Emergency Fund Score**: Based on a target of 6 months of total expenses.
4. **Risk Levels**:
   - 🟢 **Stable**: Savings rate > 30%
   - 🟡 **Moderate**: Savings rate < 20%
   - 🔴 **High Risk**: Negative net savings

## 🤝 Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

## 👤 Author
**Muzamil Amin Mir**
- GitHub: [@muzamilaminmir](https://github.com/muzamilaminmir)

---
*Built as part of the 30 Days 30 Projects Challenge.*
