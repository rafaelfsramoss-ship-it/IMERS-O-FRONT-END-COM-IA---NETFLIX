// ========================
// Dark/Light Mode Toggle
// ========================

const toggle = document.getElementById('theme-toggle');
const body = document.body;

/**
   * Atualiza o ícone do botão toggle
 * @param {boolean} isLight - Indica se está em modo light
 */
function updateToggleIcon(isLight) {
    toggle.textContent = isLight ? '☀️' : '🌙';
}

/**
 * Define o tema (light ou dark)
 * @param {string} theme - 'light' ou 'dark'
 */
function setTheme(theme) {
    if (theme === 'light') {
        body.classList.add('light-theme');
        body.classList.remove('dark-theme');
        updateToggleIcon(true);
    } else {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
        updateToggleIcon(false);
    }
    localStorage.setItem('site-theme', theme);
}

/**
 * Inicializa o tema baseado em preferências salvas ou do sistema
 */
function initTheme() {
    const savedTheme = localStorage.getItem('site-theme');
    
    if (savedTheme === 'light') {
        setTheme('light');
    } else if (savedTheme === 'dark') {
        setTheme('dark');
    } else {
        // Se nenhum tema foi salvo, verifica a preferência do sistema
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        setTheme(prefersDark ? 'dark' : 'light');
    }
}

/**
 * Event listener para alternar tema ao clicar no botão
 */
toggle.addEventListener('click', () => {
    const isLight = body.classList.contains('light-theme');
    setTheme(isLight ? 'dark' : 'light');
});

// Inicializa o tema ao carregar a página
initTheme();

// ========================
// Seleção de perfil
// ========================

const profiles = document.querySelectorAll('.profile-selection .profile');

profiles.forEach((profile) => {
    profile.addEventListener('click', () => {
        const nome = profile.querySelector('p')?.textContent?.trim() || 'Usuário';
        const imagem = profile.querySelector('img')?.src || '';

        localStorage.setItem('perfilAtivoNome', nome);
        localStorage.setItem('perfilAtivoImagem', imagem);

        // Redireciona para a tela do catálogo
        window.location.href = 'catalogo/catalogo.html';
    });
});
