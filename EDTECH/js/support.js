// js/support.js
document.addEventListener('DOMContentLoaded', () => {
  if (!document.getElementById('notesBoard')) return;

  const messages = [
    "Ты молодец! 💫", "Ты справишься! 🌟", "Ты важен! 💖",
    "Ты умница! 🧠", "Ты делаешь всё правильно! 👍", "Мы тобой гордимся! 🌈"
  ];

  const board = document.getElementById('notesBoard');
  messages.forEach(msg => {
    const note = document.createElement('div');
    note.className = 'note';
    note.textContent = msg;
    note.setAttribute('tabindex', '0');
    note.setAttribute('role', 'button');
    
    note.addEventListener('click', () => {
      note.style.transform = 'translateY(-6px)';
      setTimeout(() => note.style.transform = '', 200);
      if ('speechSynthesis' in window) {
        const u = new SpeechSynthesisUtterance(msg);
        u.lang = 'ru-RU'; u.rate = 0.9;
        speechSynthesis.speak(u);
      }
    });

    note.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        note.click();
      }
    });

    board.appendChild(note);
  });
});