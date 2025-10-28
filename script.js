// Atualizar data atual
function updateCurrentDate() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    document.getElementById('current-date').textContent = 
        now.toLocaleDateString('pt-BR', options);
}

// Inicializar gráficos
function initializeCharts() {
    // Gráfico de Linha - Receita Mensal
    const lineCtx = document.getElementById('lineChart').getContext('2d');
    new Chart(lineCtx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
            datasets: [{
                label: 'Receita (R$)',
                data: [85000, 92000, 78000, 105000, 115000, 98000, 125000, 132000, 118000, 140000, 128000, 155000],
                borderColor: '#3498db',
                backgroundColor: 'rgba(52, 152, 219, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: 'Evolução da Receita'
                }
            }
        }
    });

    // Gráfico de Barras - Vendas por Categoria
    const barCtx = document.getElementById('barChart').getContext('2d');
    new Chart(barCtx, {
        type: 'bar',
        data: {
            labels: ['Eletrônicos', 'Roupas', 'Livros', 'Casa', 'Esportes', 'Beleza'],
            datasets: [{
                label: 'Vendas',
                data: [65, 59, 80, 81, 56, 55],
                backgroundColor: [
                    '#3498db', '#2ecc71', '#e74c3c', '#f39c12', '#9b59b6', '#1abc9c'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });

    // Gráfico de Pizza - Distribuição de Tráfego
    const pieCtx = document.getElementById('pieChart').getContext('2d');
    new Chart(pieCtx, {
        type: 'pie',
        data: {
            labels: ['Direto', 'Redes Sociais', 'Busca', 'Email', 'Referência'],
            datasets: [{
                data: [30, 25, 20, 15, 10],
                backgroundColor: [
                    '#3498db', '#2ecc71', '#e74c3c', '#f39c12', '#9b59b6'
                ],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'right'
                }
            }
        }
    });

    // Gráfico de Rosca - Metas do Trimestre
    const doughnutCtx = document.getElementById('doughnutChart').getContext('2d');
    new Chart(doughnutCtx, {
        type: 'doughnut',
        data: {
            labels: ['Concluído', 'Em Andamento', 'Pendente'],
            datasets: [{
                data: [65, 25, 10],
                backgroundColor: [
                    '#2ecc71', '#f39c12', '#e74c3c'
                ],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            cutout: '70%',
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// Simular atualização de dados em tempo real
function simulateRealTimeUpdates() {
    setInterval(() => {
        // Atualizar cards aleatoriamente (simulação)
        const cards = document.querySelectorAll('.card-value');
        cards.forEach(card => {
            const currentValue = parseInt(card.textContent.replace(/\D/g, ''));
            const change = Math.floor(Math.random() * 100) - 30;
            const newValue = Math.max(0, currentValue + change);
            
            if (card.textContent.includes('R$')) {
                card.textContent = `R$ ${newValue.toLocaleString()}`;
            } else if (card.textContent.includes('%')) {
                card.textContent = `${(Math.random() * 5).toFixed(1)}%`;
            } else {
                card.textContent = newValue.toLocaleString();
            }
        });
    }, 5000); // Atualiza a cada 5 segundos
}

// Inicializar dashboard
document.addEventListener('DOMContentLoaded', function() {
    updateCurrentDate();
    initializeCharts();
    simulateRealTimeUpdates();
    
    // Atualizar data a cada minuto
    setInterval(updateCurrentDate, 60000);
});