const ModoEscuro = document.getElementById('theme-toggle');

ModoEscuro.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');

  const isDark = document.body.classList.contains('dark-mode');

  if (isDark) {
    ModoEscuro.textContent = '☀️ Modo Claro';
  } else {
    ModoEscuro.textContent = '🌙 Modo Escuro';
  }
});