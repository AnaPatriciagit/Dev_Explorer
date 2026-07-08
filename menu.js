
const menuToggle = document.getElementById('menuToggle');
const sidebarMenu = document.getElementById('sidebarMenu');
const sidebarOverlay = document.getElementById('sidebarOverlay');

// Abrir menu
function alternarMenu() {
    sidebarMenu.classList.toggle('active');
    sidebarOverlay.classList.toggle('active');
}


menuToggle.addEventListener('click', alternarMenu);


sidebarOverlay.addEventListener('click', alternarMenu);