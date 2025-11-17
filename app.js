// Data
const timelineData = [
  {
    month: 'Ноябрь 2025',
    phase: 'Подготовка и запуск',
    color: '#FF6B6B',
    tasks: [
      'Интеграция Telegram Stars',
      'Запуск 3 ботов-сателлитов',
      'Создание Telegram-канала',
      'Настройка аналитики'
    ],
    metrics: {
      users: 500,
      revenue: 3000,
      profit: -17000,
      roi: -85
    }
  },
  {
    month: 'Декабрь 2025',
    phase: 'Рост трафика',
    color: '#FFA500',
    tasks: [
      'Запуск еще 2 ботов',
      'Система push-уведомлений',
      'Закупка рекламы в каналах',
      'Партнерская программа'
    ],
    metrics: {
      users: 1500,
      revenue: 21500,
      profit: -5500,
      roi: -20.4
    }
  },
  {
    month: 'Январь 2026',
    phase: 'Масштабирование',
    color: '#FFD700',
    tasks: [
      'Флагманское приложение',
      'Единая экосистема',
      'Увеличение бюджета на рекламу',
      'Коллаборации с блогерами'
    ],
    metrics: {
      users: 3000,
      revenue: 56000,
      profit: 11000,
      roi: 24.4
    }
  },
  {
    month: 'Февраль 2026',
    phase: 'Оптимизация монетизации',
    color: '#90EE90',
    tasks: [
      'A/B тестирование цен',
      'Запуск консультаций',
      'Система лояльности',
      'Реферальная программа'
    ],
    metrics: {
      users: 5000,
      revenue: 102500,
      profit: 39500,
      roi: 62.7
    }
  },
  {
    month: 'Март 2026',
    phase: 'Расширение линейки',
    color: '#87CEEB',
    tasks: [
      'AI-толкователь снов',
      'Психологические тесты',
      'Трекер привычек',
      'Создание комьюнити'
    ],
    metrics: {
      users: 7000,
      revenue: 152500,
      profit: 66500,
      roi: 77.3
    }
  },
  {
    month: 'Апрель 2026',
    phase: 'Автоматизация',
    color: '#9370DB',
    tasks: [
      'Автоматизация контента',
      'Внедрение CRM',
      'Запуск подкаста',
      'Обучающие курсы'
    ],
    metrics: {
      users: 10000,
      revenue: 217500,
      profit: 112500,
      roi: 107.1
    }
  }
];

// Navigation
function showSection(sectionId) {
  // Hide all sections
  const sections = document.querySelectorAll('.section');
  sections.forEach(section => section.classList.remove('active'));
  
  // Show selected section
  const selectedSection = document.getElementById(sectionId);
  if (selectedSection) {
    selectedSection.classList.add('active');
  }
  
  // Update nav items
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => item.classList.remove('active'));
  event.currentTarget.classList.add('active');
  
  // Close sidebar on mobile
  if (window.innerWidth <= 768) {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.remove('open');
  }
}

// Mobile menu toggle
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  sidebar.classList.toggle('open');
}

// Render timeline
function renderTimeline() {
  const container = document.getElementById('timelineContainer');
  if (!container) return;
  
  container.innerHTML = timelineData.map(item => `
    <div class="timeline-item" style="border-left-color: ${item.color};">
      <div class="timeline-header">
        <div>
          <div class="timeline-month">${item.month}</div>
          <div class="timeline-phase">${item.phase}</div>
        </div>
      </div>
      <div class="timeline-metrics">
        <div class="timeline-metric">
          <span class="timeline-metric-label">Пользователи:</span>
          <div class="timeline-metric-value">${item.metrics.users.toLocaleString()}</div>
        </div>
        <div class="timeline-metric">
          <span class="timeline-metric-label">Выручка:</span>
          <div class="timeline-metric-value">${item.metrics.revenue.toLocaleString()} ₽</div>
        </div>
        <div class="timeline-metric">
          <span class="timeline-metric-label">Прибыль:</span>
          <div class="timeline-metric-value" style="color: ${item.metrics.profit >= 0 ? 'var(--color-success)' : 'var(--color-error)'}">${item.metrics.profit.toLocaleString()} ₽</div>
        </div>
        <div class="timeline-metric">
          <span class="timeline-metric-label">ROI:</span>
          <div class="timeline-metric-value" style="color: ${item.metrics.roi >= 0 ? 'var(--color-success)' : 'var(--color-error)'}">${item.metrics.roi}%</div>
        </div>
      </div>
      <div class="timeline-tasks">
        <strong style="font-size: var(--font-size-sm); color: var(--color-text-secondary);">Ключевые задачи:</strong>
        <ul class="timeline-tasks">
          ${item.tasks.map(task => `<li>${task}</li>`).join('')}
        </ul>
      </div>
    </div>
  `).join('');
}

// Initialize Charts
function initCharts() {
  // Revenue Chart
  const revenueCtx = document.getElementById('revenueChart');
  if (revenueCtx) {
    new Chart(revenueCtx, {
      type: 'line',
      data: {
        labels: timelineData.map(item => item.month),
        datasets: [{
          label: 'Выручка (₽)',
          data: timelineData.map(item => item.metrics.revenue),
          borderColor: '#1FB8CD',
          backgroundColor: 'rgba(31, 184, 205, 0.1)',
          tension: 0.4,
          fill: true
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'top'
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: function(value) {
                return value.toLocaleString() + ' ₽';
              }
            }
          }
        }
      }
    });
  }

  // Revenue Sources Chart
  const revenueSourcesCtx = document.getElementById('revenueSourcesChart');
  if (revenueSourcesCtx) {
    new Chart(revenueSourcesCtx, {
      type: 'doughnut',
      data: {
        labels: ['Telegram Stars', 'Дополнительные источники'],
        datasets: [{
          data: [70, 30],
          backgroundColor: ['#1FB8CD', '#FFC185'],
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'bottom'
          }
        }
      }
    });
  }

  // Profit and ROI Chart
  const profitCtx = document.getElementById('profitChart');
  if (profitCtx) {
    new Chart(profitCtx, {
      type: 'bar',
      data: {
        labels: timelineData.map(item => item.month),
        datasets: [
          {
            label: 'Прибыль (₽)',
            data: timelineData.map(item => item.metrics.profit),
            backgroundColor: '#1FB8CD',
            yAxisID: 'y'
          },
          {
            label: 'ROI (%)',
            data: timelineData.map(item => item.metrics.roi),
            type: 'line',
            borderColor: '#FFC185',
            backgroundColor: 'rgba(255, 193, 133, 0.2)',
            yAxisID: 'y1',
            tension: 0.4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'index',
          intersect: false
        },
        scales: {
          y: {
            type: 'linear',
            display: true,
            position: 'left',
            ticks: {
              callback: function(value) {
                return value.toLocaleString() + ' ₽';
              }
            }
          },
          y1: {
            type: 'linear',
            display: true,
            position: 'right',
            grid: {
              drawOnChartArea: false
            },
            ticks: {
              callback: function(value) {
                return value + '%';
              }
            }
          }
        }
      }
    });
  }
}

// Initialize app
function init() {
  renderTimeline();
  initCharts();
}

// Run on load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}