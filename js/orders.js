document.addEventListener('DOMContentLoaded', () => {
    const list = document.querySelector('#orders-list');
    const emptyState = document.querySelector('#orders-empty');
    const tableWrap = document.querySelector('#orders-table-wrap');
    if (!list || !emptyState || !tableWrap) return;

    const orders = getOrders().sort((a, b) => Number(b.id) - Number(a.id));
    if (!orders.length) {
        emptyState.hidden = false;
        emptyState.innerHTML = `
            <div class="empty-state orders-empty-state">
                <div class="orders-empty-logo" aria-hidden="true">
                    <svg viewBox="0 0 64 64" role="img">
                        <path d="M18 9.5h28a4 4 0 0 1 4 4v37a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4v-37a4 4 0 0 1 4-4Z" />
                        <path d="M23 22h18M23 30h18M23 38h9" />
                        <circle cx="45" cy="44" r="5" />
                    </svg>
                </div>
                <h2>شما سفارش ثبت شده ای ندارید</h2>
                <p>بعد از ثبت سفارش، جزئیات آن اینجا نمایش داده می‌شود.</p>
                <a class="btn" href="products.html">رفتن به فروشگاه</a>
            </div>`;
        return;
    }

    tableWrap.hidden = false;
    list.innerHTML = orders.map(order => {
        const items = (order.items || []).map(item => `${item.name} × ${item.qty}`).join('، ');
        return `<tr>
            <td>${order.id}</td>
            <td>${order.date || '—'}</td>
            <td>${items || '—'}</td>
            <td>${money(order.total || 0)}</td>
        </tr>`;
    }).join('');
});
