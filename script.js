const MESES = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'];
const CATEGORIAS = ['Eletrônicos', 'Roupas', 'Alimentos', 'Livros'];
const REGIOES = ['Sul', 'Sudeste', 'Nordeste', 'Norte', 'Centro-Oeste'];

function randomData(count, min, max) {
  return Array.from({ length: count }, () => Math.floor(Math.random() * (max - min + 1)) + min);
}

Chart.defaults.color = '#999';
Chart.defaults.borderColor = '#262640';

const barChart = new Chart(document.getElementById('chart-bar'), {
  type: 'bar',
  data: {
    labels: MESES,
    datasets: [{
      label: 'Vendas (R$ mil)',
      data: randomData(6, 20, 100),
      backgroundColor: '#7b2ff7',
      borderRadius: 6
    }]
  },
  options: { responsive: true, plugins: { legend: { display: false } } }
});

const lineChart = new Chart(document.getElementById('chart-line'), {
  type: 'line',
  data: {
    labels: MESES,
    datasets: [{
      label: 'Crescimento acumulado (%)',
      data: randomData(6, 5, 60).sort((a, b) => a - b),
      borderColor: '#a78bfa',
      backgroundColor: 'rgba(167,139,250,0.15)',
      tension: 0.35,
      fill: true
    }]
  },
  options: { responsive: true, plugins: { legend: { display: false } } }
});

const doughnutChart = new Chart(document.getElementById('chart-doughnut'), {
  type: 'doughnut',
  data: {
    labels: CATEGORIAS,
    datasets: [{
      data: randomData(4, 10, 90),
      backgroundColor: ['#7b2ff7', '#a78bfa', '#5b8def', '#f7b731']
    }]
  },
  options: { responsive: true }
});

const radarChart = new Chart(document.getElementById('chart-radar'), {
  type: 'radar',
  data: {
    labels: REGIOES,
    datasets: [{
      label: 'Vendas por região',
      data: randomData(5, 20, 100),
      borderColor: '#7b2ff7',
      backgroundColor: 'rgba(123,47,247,0.2)'
    }]
  },
  options: { responsive: true, plugins: { legend: { display: false } } }
});

document.getElementById('refresh-btn').addEventListener('click', () => {
  barChart.data.datasets[0].data = randomData(6, 20, 100);
  lineChart.data.datasets[0].data = randomData(6, 5, 60).sort((a, b) => a - b);
  doughnutChart.data.datasets[0].data = randomData(4, 10, 90);
  radarChart.data.datasets[0].data = randomData(5, 20, 100);
  barChart.update();
  lineChart.update();
  doughnutChart.update();
  radarChart.update();
});
