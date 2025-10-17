// js/levels.js
document.addEventListener('DOMContentLoaded', () => {
  if (!document.getElementById('levelsGrid')) return;

  const sections = {
    emotions: {
      levels: [
        { id: 1, task: "Нажми на улыбающееся лицо" },
        { id: 2, task: "Найди лицо со слезой" },
        { id: 3, task: "Выбери хмурое лицо" },
        { id: 4, task: "Найди лицо с большими глазами" },
        { id: 5, task: "Выбери лицо с открытым ртом" },
        { id: 6, task: "Найди лицо с закрытыми глазами" },
        { id: 13, task: "Повтори все эмоции по памяти", bonus: true }
      ]
    },
    colors: {
      levels: [
        { id: 7, task: "Перетащи красный круг сюда" },
        { id: 8, task: "Нажми на синий квадрат" },
        { id: 9, task: "Найди жёлтый треугольник" },
        { id: 10, task: "Выбери зелёную звезду" },
        { id: 11, task: "Найди оранжевый овал" },
        { id: 12, task: "Выбери фиолетовое сердце" },
        { id: 14, task: "Собери все цвета в радугу", bonus: true }
      ]
    }
  };

  let completedLevels = JSON.parse(localStorage.getItem('completedLevels')) || [];
  let currentSection = 'emotions';

  function isLevelUnlocked(id) {
    if (id === 1 || id === 7) return true;
    if (id > 1 && id <= 6) return completedLevels.includes(id - 1);
    if (id > 7 && id <= 12) return completedLevels.includes(id - 1);
    if (id === 13) return [1,2,3,4,5,6].every(l => completedLevels.includes(l));
    if (id === 14) return [7,8,9,10,11,12].every(l => completedLevels.includes(l));
    return false;
  }

  function renderLevels(sectionKey) {
    const grid = document.getElementById('levelsGrid');
    grid.innerHTML = '';
    const levels = sections[sectionKey].levels;

    levels.forEach(level => {
      const card = document.createElement('div');
      card.className = 'level-card';
      card.dataset.levelId = level.id;
      
      if (completedLevels.includes(level.id)) {
        card.classList.add('completed');
      } else if (isLevelUnlocked(level.id)) {
        card.classList.add('unlocked');
      } else {
        card.classList.add('locked');
      }

      card.innerHTML = `<span class="number">${level.id}</span>`;
      card.title = level.task;

      if (!card.classList.contains('locked')) {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.addEventListener('click', () => completeLevel(level.id, level.task));
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            completeLevel(level.id, level.task);
          }
        });
      }

      grid.appendChild(card);
    });
  }

  function completeLevel(id, task) {
    if (!completedLevels.includes(id)) {
      completedLevels.push(id);
      localStorage.setItem('completedLevels', JSON.stringify(completedLevels));
      
      const praises = ["Вау! Ты справился!", "Как здорово! Ты умница!", "Отличная работа!", "Ты герой!", "Супер! Так держать!"];
      const praise = praises[Math.floor(Math.random() * praises.length)];
      
      if ('speechSynthesis' in window) {
        const u = new SpeechSynthesisUtterance(praise + " " + task);
        u.lang = 'ru-RU'; u.rate = 0.9;
        speechSynthesis.speak(u);
      }
      alert(`✨ ${praise}\nЗадание: ${task}`);
    } else {
      alert('Этот уровень уже пройден! Молодец!');
    }
    renderLevels(currentSection);
  }

  // Переключение разделов
  document.querySelectorAll('.section-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.section-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentSection = btn.dataset.section;
      renderLevels(currentSection);
    });
  });

  renderLevels(currentSection);
});