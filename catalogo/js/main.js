import { categories } from './data.js';
import { createCarousel } from './components/Carousel.js';

document.addEventListener('DOMContentLoaded', () => {
    const nomePerfil = localStorage.getItem('perfilAtivoNome');
    const imagemPerfil = localStorage.getItem('perfilAtivoImagem');

    if (nomePerfil && imagemPerfil) {
        const kidsLink = document.querySelector('.kids-link');
        const profileIcon = document.querySelector('.profile-icon');
        
        if (kidsLink) kidsLink.textContent = nomePerfil;
        if (profileIcon) profileIcon.src = imagemPerfil;
    }

    const container = document.getElementById('main-content');
    
    if (container) {
        categories.forEach(category => {
            const carousel = createCarousel(category);
            container.appendChild(carousel);
        });
    }

    // Dropdown de perfil (Sair)
    const profileMenu = document.querySelector('.profile-menu');
    const profileDropdown = document.getElementById('profile-dropdown');
    const signOutButton = document.getElementById('sign-out-button');

    if (profileMenu && profileDropdown) {
        profileMenu.addEventListener('click', (event) => {
            event.preventDefault();
            profileDropdown.classList.toggle('show');
        });

        document.addEventListener('click', (event) => {
            if (!event.target.closest('.profile-menu-wrapper')) {
                profileDropdown.classList.remove('show');
            }
        });
    }

    if (signOutButton) {
        signOutButton.addEventListener('click', () => {
            localStorage.removeItem('perfilAtivoNome');
            localStorage.removeItem('perfilAtivoImagem');
            window.location.href = '../index.html';
        });
    }
});