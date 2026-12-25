function closeProductModal(modal) {
    if (!modal) return;
    if (typeof modal.hidePopover === 'function' && modal.matches(':popover-open')) modal.hidePopover();
    modal.classList.remove('open');
}

function openProduct(id) {
    const card = document.querySelector(`[data-product-id="${id}"]`);
    const modal = document.querySelector('#product-modal');

    if (!card || !modal) return;

    modal.querySelector('[data-modal-image]').src = card.dataset.image;
    modal.querySelector('[data-modal-image]').alt = card.dataset.name;
    modal.querySelector('[data-modal-title]').textContent = card.dataset.name;
    modal.querySelector('[data-modal-description]').textContent = card.dataset.description;
    modal.querySelector('[data-modal-price]').textContent = money(Number(card.dataset.price));

    const colorSelect = modal.querySelector('[data-modal-color]');
    const colors = (card.dataset.colors || 'رنگ پیش‌فرض').split('|');
    colorSelect.innerHTML = colors.map(color => `<option value="${color}">${color}</option>`).join('');

    modal.querySelector('[data-modal-add]').onclick = () => {
        addToCart(id, colorSelect.value);
        closeProductModal(modal);
    };

    modal.classList.add('open');
    if (typeof modal.showPopover === 'function') modal.showPopover();
}

function filterProducts() {
    const searchInput = document.querySelector('[data-search]');
    const query = searchInput ? searchInput.value.trim().toLocaleLowerCase('fa') : '';
    const activeFilter = document.querySelector('[data-filter].active')?.dataset.filter || 'all';

    document.querySelectorAll('#all-products .product-card, .home-products .product-card').forEach(card => {
        const searchableName = (card.dataset.name || '').trim().toLocaleLowerCase('fa');
        const matchesSearch = !query || searchableName.includes(query);
        const matchesCategory = activeFilter === 'all' || card.dataset.category === activeFilter;
        card.hidden = !(matchesSearch && matchesCategory);
    });

    const emptyMessage = document.querySelector('#search-empty');
    if (emptyMessage) {
        emptyMessage.hidden = document.querySelectorAll('#all-products .product-card:not([hidden])').length > 0;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const modal = document.querySelector('#product-modal');

    if (modal) {
        modal.querySelector('.modal-close').addEventListener('click', () => closeProductModal(modal));
        modal.addEventListener('click', event => {
            if (event.target === modal) closeProductModal(modal);
        });
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape') closeProductModal(modal);
        });
    }

    document.querySelectorAll('[data-filter]').forEach(button => {
        button.addEventListener('click', () => {
            document.querySelectorAll('[data-filter]').forEach(item => item.classList.remove('active'));
            button.classList.add('active');
            filterProducts();
        });
    });

    const searchInput = document.querySelector('[data-search]');

    if (searchInput) {
        searchInput.addEventListener('input', () => {
            if (document.querySelector('#all-products, .home-products')) {
                filterProducts();
            }
        });

    }

});
