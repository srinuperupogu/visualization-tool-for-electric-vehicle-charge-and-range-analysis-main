document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const header = document.getElementById('mainHeader');
  const modeToggle = document.getElementById('modeToggle');
  const navToggle = document.querySelector('.navbar-toggler');
  const backTop = document.getElementById('backTop');
  const progressBar = document.getElementById('progressBar');
  const spinner = document.getElementById('spinnerOverlay');
  const embedFrames = document.querySelectorAll('.embed-frame');
  const counters = document.querySelectorAll('.stat-counter');
  const refreshButtons = document.querySelectorAll('.refresh-embed');
  const fullscreenButtons = document.querySelectorAll('.fullscreen-embed');

  const currentTheme = localStorage.getItem('evThemeMode') || 'dark';

  const applyTheme = (theme) => {
    const isLight = theme === 'light';
    body.classList.toggle('light-mode', isLight);
    body.classList.toggle('theme-dark', !isLight);
    if (modeToggle) {
      modeToggle.innerHTML = isLight ? '<i class="bi bi-sun-fill"></i> Light' : '<i class="bi bi-moon-fill"></i> Dark';
    }
  };

  const updateHeader = () => {
    if (!header) return;
    if (window.scrollY > 32) {
      header.classList.add('scrolled');
      header.classList.remove('transparent');
    } else {
      header.classList.remove('scrolled');
      header.classList.add('transparent');
    }
  };

  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.body.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = `${progress}%`;
  };

  const toggleBackTop = () => {
    if (!backTop) return;
    if (window.scrollY > 400) {
      backTop.classList.add('visible');
    } else {
      backTop.classList.remove('visible');
    }
  };

  const startCounters = () => {
    counters.forEach((counter) => {
      const value = Number(counter.dataset.value) || 0;
      const count = new countUp.CountUp(counter, value, {
        duration: 2.2,
        separator: ',',
      });
      if (!count.error) count.start();
    });
  };

  const bindEmbedLoading = () => {
    if (!spinner) return;
    if (embedFrames.length === 0) {
      spinner.classList.remove('active');
      return;
    }
    spinner.classList.add('active');
    embedFrames.forEach((frame) => {
      frame.addEventListener('load', () => spinner.classList.remove('active'));
      frame.addEventListener('error', () => {
        spinner.classList.remove('active');
        console.error('Embedded iframe failed to load.');
      });
    });
    setTimeout(() => spinner.classList.remove('active'), 12000);
  };

  const toggleFullscreen = (frameId) => {
    const frame = document.getElementById(frameId);
    if (frame && frame.requestFullscreen) {
      frame.requestFullscreen();
    }
  };

  const bindButtons = () => {
    refreshButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const frameId = button.dataset.target;
        const frame = document.getElementById(frameId);
        if (frame) frame.src = frame.src;
      });
    });

    fullscreenButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const frameId = button.dataset.target;
        toggleFullscreen(frameId);
      });
    });
  };

  const bindToggler = () => {
    if (!navToggle) return;
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
    });
  };

  applyTheme(currentTheme);

  if (modeToggle) {
    modeToggle.addEventListener('click', () => {
      const nextTheme = body.classList.contains('light-mode') ? 'dark' : 'light';
      localStorage.setItem('evThemeMode', nextTheme);
      applyTheme(nextTheme);
    });
  }

  window.addEventListener('scroll', () => {
    updateHeader();
    updateProgress();
    toggleBackTop();
  });

  if (backTop) {
    backTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  if (header) updateHeader();
  bindToggler();
  bindEmbedLoading();
  bindButtons();
  AOS.init({ duration: 900, once: true, easing: 'ease-out-cubic' });
  startCounters();

  const typedText = document.getElementById('typedText');
  if (typedText && typeof Typed !== 'undefined') {
    new Typed(typedText, {
      strings: ['Fast charge predictions.', 'Range-optimized routes.', 'Data-backed EV decisions.', 'Premium analytics experience.'],
      typeSpeed: 60,
      backSpeed: 30,
      backDelay: 2000,
      loop: true,
      smartBackspace: true,
    });
  }

  const chartCanvas = document.getElementById('evAnalyticsChart');
  if (chartCanvas) {
    new Chart(chartCanvas, {
      type: 'line',
      data: {
        labels: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'],
        datasets: [
          {
            label: 'Range (km)',
            data: [320, 340, 360, 380, 400, 420],
            borderColor: 'rgba(108, 140, 245, 1)',
            backgroundColor: 'rgba(108, 140, 245, 0.18)',
            borderWidth: 3,
            fill: true,
            tension: 0.35,
            pointRadius: 4,
          },
          {
            label: 'Price (€)',
            data: [28000, 31000, 34500, 38000, 42000, 46500],
            borderColor: 'rgba(56, 189, 248, 1)',
            backgroundColor: 'rgba(56, 189, 248, 0.14)',
            borderWidth: 3,
            fill: true,
            tension: 0.35,
            pointRadius: 4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: {
              color: getComputedStyle(document.body).color,
            },
          },
        },
        scales: {
          x: {
            ticks: {
              color: getComputedStyle(document.body).color,
            },
            grid: {
              color: 'rgba(255,255,255,0.08)',
            },
          },
          y: {
            ticks: {
              color: getComputedStyle(document.body).color,
            },
            grid: {
              color: 'rgba(255,255,255,0.08)',
            },
          },
        },
      },
    });
  }
});
