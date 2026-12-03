// Atualiza o ano automaticamente no rodapé
const yearEl = document.getElementById('year');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}

// Modo escuro 
const themeToggle = document.getElementById('theme-toggle');

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('darkmode');

        // Verifica se o botão foi clicado
        if (document.body.classList.contains('darkmode')) {
            localStorage.setItem('tema', 'dark');
            themeToggle.textContent = '☀️';
        } else {
            localStorage.setItem('tema', 'light');
            themeToggle.textContent = '🌙';
        }
    });
}

// Salva o status do modo escuro ao carregar a página
window.onload = function () {
    if (localStorage.getItem('tema') === 'dark') {
        document.body.classList.add('darkmode');
        if (themeToggle) themeToggle.textContent = '☀️';
    }
};

// Copiar E-mail
const copyBtn = document.getElementById('copy-email');
if (copyBtn) {
    copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText('cadu.medeiros.santos@gmail.com');
        copyBtn.innerHTML = '<i class="fa-solid fa-check"></i> E-mail copiado!';
        setTimeout(() => {
            copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i> Copiar e-mail';
        }, 2000);
    });
}

// responsividade para dispositivos móveis
const menuToggle = document.getElementById('menu-toggle');
const nav = document.querySelector('.nav');
if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
        const aberto = nav.classList.toggle('nav-open');
        menuToggle.setAttribute('aria-expanded', aberto);
        menuToggle.textContent = aberto ? '✕' : '☰';
    });
    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('nav-open');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.textContent = '☰';
        });
    });
}
