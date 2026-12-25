function trashIcon() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3m-9 0 1 13h10l1-13M10 11v5m4-5v5"/></svg>';
}

function renderCart() {
    const host = document.querySelector('#cart-items');
    if (!host) return;

    const cart = getCart();
    const summary = document.querySelector('#cart-summary');

    if (!cart.length) {
        host.innerHTML = '<div id="cart-empty" class="empty-state empty-cart-state"><div class="symbol"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.4L22 8H6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><circle cx="10" cy="20" r="1.3" fill="none" stroke="currentColor" stroke-width="2"></circle><circle cx="18" cy="20" r="1.3" fill="none" stroke="currentColor" stroke-width="2"></circle></svg></div><div class="empty-cart-copy"><h2>سبد خریدت هنوز خالیه</h2><p>برای شروع، سری به محصولات MORI بزن.</p></div><a class="btn" href="products.html">مشاهده محصولات</a></div>';
        summary.hidden = true;
        return;
    }

    summary.hidden = false;
    host.innerHTML = cart.map((product, index) => `
        <div class="cart-item">
            <img src="${product.image}" alt="${product.name}">
            <div>
                <h3>${product.name}</h3>
                <small>${product.color || 'رنگ پیش‌فرض'} · ${money(product.price)}</small>
                <div class="qty">
                    <button data-minus="${index}" aria-label="کاهش تعداد">−</button>
                    <b>${product.qty}</b>
                    <button data-plus="${index}" aria-label="افزایش تعداد">+</button>
                    <button class="remove" data-remove="${index}" aria-label="حذف محصول">${trashIcon()}</button>
                </div>
            </div>
            <strong>${money(product.price * product.qty)}</strong>
        </div>
    `).join('');

    const total = cart.reduce((sum, product) => sum + product.price * product.qty, 0);
    document.querySelector('#subtotal').textContent = money(total);
    document.querySelector('#cart-total').textContent = money(total);

    host.querySelectorAll('[data-plus]').forEach(button => {
        button.addEventListener('click', () => changeQty(Number(button.dataset.plus), 1));
    });
    host.querySelectorAll('[data-minus]').forEach(button => {
        button.addEventListener('click', () => changeQty(Number(button.dataset.minus), -1));
    });
    host.querySelectorAll('[data-remove]').forEach(button => {
        button.addEventListener('click', () => {
            const updatedCart = getCart();
            updatedCart.splice(Number(button.dataset.remove), 1);
            saveCart(updatedCart);
            renderCart();
        });
    });
}

function changeQty(index, delta) {
    const cart = getCart();
    if (!cart[index]) return;

    cart[index].qty = Math.max(1, cart[index].qty + delta);
    saveCart(cart);
    renderCart();
}

document.addEventListener('DOMContentLoaded', renderCart);
