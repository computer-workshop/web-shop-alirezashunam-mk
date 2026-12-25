const STORE_KEYS = {
    cart: 'cart',
    orders: 'orders'
};

const CURRENT_PRICES = {
    nora: 590000,
    nox: 2890000,
    mugo: 490000,
    oak: 1190000,
    ink: 390000,
    weekly: 690000,
    verde: 790000,
    time: 990000,
    breeze: 1890000,
    arc: 1290000,
    lily: 790000,
    classic: 990000,
    mini: 690000,
    tray: 850000,
    journal: 620000,
    penholder: 540000
};

function readStore(key, fallback = []) {
    try {
        const currentValue = localStorage.getItem(key);
        if (currentValue !== null) return JSON.parse(currentValue) || fallback;

        // Migrate data created by the previous MORI storage-key names.
        const legacyKey = key === STORE_KEYS.cart ? 'mori_cart'
            : key === STORE_KEYS.orders ? 'mori_orders' : null;
        const legacyValue = legacyKey ? localStorage.getItem(legacyKey) : null;
        if (legacyValue === null) return fallback;

        const parsedValue = JSON.parse(legacyValue) || fallback;
        localStorage.setItem(key, JSON.stringify(parsedValue));
        return parsedValue;
    } catch {
        return fallback;
    }
}

function writeStore(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function getCart() {
    return readStore(STORE_KEYS.cart).map(product => ({
        ...product,
        price: CURRENT_PRICES[product.id] || product.price,
        color: product.color || 'کرمی'
    }));
}

function getOrders() {
    return readStore(STORE_KEYS.orders);
}

function saveCart(cart) {
    writeStore(STORE_KEYS.cart, cart);
    updateCartCount();
}

function money(value) {
    return new Intl.NumberFormat('en-US').format(value) + ' تومان';
}

function updateCartCount() {
    const count = getCart().reduce((sum, product) => sum + product.qty, 0);
    document.querySelectorAll('[data-cart-count]').forEach(element => {
        element.textContent = count;
    });
}

function addToCart(id, color) {
    const card = document.querySelector(`[data-product-id="${id}"]`);
    if (!card) return;

    const selectedColor = color || card.dataset.colors?.split('|')[0] || 'رنگ پیش‌فرض';
    const cart = getCart();
    const existingItem = cart.find(product => product.id === id && product.color === selectedColor);

    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({
            id,
            name: card.dataset.name,
            price: Number(card.dataset.price),
            image: card.querySelector('img')?.getAttribute('src') || card.dataset.image,
            color: selectedColor,
            qty: 1
        });
    }

    saveCart(cart);
    toast('محصول به سبد خرید اضافه شد');
}

function toast(message) {
    let element = document.querySelector('.toast');

    if (!element) {
        element = document.createElement('div');
        element.className = 'toast';
        Object.assign(element.style, {
            position: 'fixed',
            bottom: '22px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#252923',
            color: '#fff',
            padding: '12px 20px',
            borderRadius: '30px',
            zIndex: '100',
            fontSize: '12px',
            boxShadow: '0 8px 30px #0002'
        });
        document.body.appendChild(element);
    }

    element.textContent = message;
    element.style.opacity = '1';
    clearTimeout(window.toastTimer);
    window.toastTimer = setTimeout(() => element.style.opacity = '0', 2200);
}

document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();

    document.querySelectorAll('[data-add]').forEach(button => {
        button.addEventListener('click', () => addToCart(button.dataset.add));
    });

    const menuToggle = document.querySelector('#menu-toggle');
    const mainNav = document.querySelector('#main-nav');
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            const isOpen = mainNav.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        });
    }

    document.querySelectorAll('[data-open-product]').forEach(element => {
        element.addEventListener('click', () => openProduct(element.dataset.openProduct));
    });
});
