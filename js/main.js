// ===== Toy Story Shop - Main JavaScript =====

// Загрузка корзины из localStorage
function loadCart() {
    try {
        const cart = localStorage.getItem('toy-story-cart');
        return cart ? JSON.parse(cart) : {};
    } catch (error) {
        console.error('Ошибка загрузки корзины:', error);
        return {};
    }
}

// Сохранение корзины в localStorage
function saveCart(cart) {
    try {
        localStorage.setItem('toy-story-cart', JSON.stringify(cart));
    } catch (error) {
        console.error('Ошибка сохранения корзины:', error);
    }
}

// Обновление бейджа корзины
function updateCartBadge() {
    const cart = loadCart();
    const totalItems = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
    
    const badge = document.getElementById('cart-badge');
    if (badge) {
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? 'block' : 'none';
    }
}

// Форматирование цены в рублях
function formatRUB(amount) {
    return new Intl.NumberFormat('ru-RU', {
        style: 'currency',
        currency: 'RUB',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    initHeroBackground();
});

// Инициализация эффектов фонового изображения
function initHeroBackground() {
    const heroBg = document.getElementById('hero-bg');
    if (!heroBg) return;
    
    // Эффект параллакса при движении мыши
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth) * 20 - 10;
        const y = (e.clientY / window.innerHeight) * 20 - 10;
        
        heroBg.style.transform = `translate(${x}px, ${y}px) scale(1.05)`;
    });
    
    // Эффект пульсации
    setInterval(() => {
        heroBg.style.filter = `brightness(${1 + Math.sin(Date.now() / 2000) * 0.1}) saturate(${1.2 + Math.sin(Date.now() / 3000) * 0.1})`;
    }, 50);
    
    // Эффект появления при загрузке
    heroBg.style.opacity = '0';
    heroBg.style.transform = 'scale(1.2)';
    
    setTimeout(() => {
        heroBg.style.transition = 'opacity 2s ease, transform 2s ease';
        heroBg.style.opacity = '0.8';
        heroBg.style.transform = 'scale(1)';
    }, 500);
}
