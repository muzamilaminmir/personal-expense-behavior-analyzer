let expenseChart = null;
let projectionChart = null;

document.getElementById('analyzeForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = {
        income: parseFloat(document.getElementById('income').value),
        fixed_expenses: parseFloat(document.getElementById('fixed_expenses').value),
        variable_expenses: parseFloat(document.getElementById('variable_expenses').value),
        current_savings: parseFloat(document.getElementById('current_savings').value),
        debt: parseFloat(document.getElementById('debt').value || 0)
    };

    try {
        const response = await fetch('http://localhost:8000/analyze', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        if (!response.ok) throw new Error('Analysis failed');

        const result = await response.json();
        updateUI(result, data);
    } catch (error) {
        alert('Error: ' + error.message);
    }
});

function updateUI(result, input) {
    // Show results content, hide placeholder
    document.getElementById('placeholder').classList.add('hidden');
    document.getElementById('resultsContent').classList.remove('hidden');

    // Update summary values
    document.getElementById('netSavingsVal').textContent = `$${result.net_monthly_savings.toLocaleString()}`;
    document.getElementById('savingsRateVal').textContent = `${result.savings_rate}%`;

    const riskBadge = document.getElementById('riskLevelBadge');
    riskBadge.textContent = result.risk_level;
    riskBadge.className = 'px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ' + result.risk_level.replace(' ', '-');

    // Update Emergency Fund Adequacy
    document.getElementById('adequacyVal').textContent = `${result.emergency_fund_adequacy}%`;
    document.getElementById('adequacyBar').style.width = `${result.emergency_fund_adequacy}%`;

    // Update Recommendations
    const recsList = document.getElementById('recommendationsList');
    recsList.innerHTML = '';
    result.recommendations.forEach(rec => {
        const li = document.createElement('li');
        li.className = 'flex items-start';
        li.innerHTML = `<span class="text-blue-400 mr-2">✦</span> <span>${rec}</span>`;
        recsList.appendChild(li);
    });

    if (result.recommendations.length === 0) {
        recsList.innerHTML = '<li class="text-emerald-400">✦ Your financial behavior looks very stable! Keep it up.</li>';
    }

    // Render Charts
    renderCharts(result, input);
}

function renderCharts(result, input) {
    const ctxExpense = document.getElementById('expenseChart').getContext('2d');
    const ctxProjection = document.getElementById('projectionChart').getContext('2d');

    // Destroy existing charts if they exist
    if (expenseChart) expenseChart.destroy();
    if (projectionChart) projectionChart.destroy();

    // Expense Pie Chart
    expenseChart = new Chart(ctxExpense, {
        type: 'doughnut',
        data: {
            labels: ['Fixed', 'Variable', 'Savings'],
            datasets: [{
                data: [input.fixed_expenses, input.variable_expenses, Math.max(0, result.net_monthly_savings)],
                backgroundColor: ['#3b82f6', '#f59e0b', '#10b981'],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: '#94a3b8', padding: 20 }
                }
            },
            cutout: '70%'
        }
    });

    // Savings Projection Line Chart
    const labels = result.projection_chart_data.map(d => `Month ${d.month}`);
    const savingsData = result.projection_chart_data.map(d => d.savings);

    projectionChart = new Chart(ctxProjection, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Projected Savings',
                data: savingsData,
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointRadius: 4,
                pointBackgroundColor: '#10b981'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#94a3b8' }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: '#94a3b8' }
                }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
}
