document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('#payment-form');
    if (!form) return;

    const cart = getCart();
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const shippingOptions = document.querySelectorAll('input[name="shipping"]');
    const paymentSelect = document.querySelector('#payment-method');
    const shippingFee = () => subtotal >= 2000000 ? 0 : (document.querySelector('input[name="shipping"]:checked')?.value === 'courier' ? 120000 : 70000);
    const totalAmount = () => subtotal + shippingFee();
    const installmentFirstPayment = amount => Math.floor(amount / 4);

    function renderSummary() {
        const total = totalAmount();
        const installment = paymentSelect.value === 'installment';
        const firstPayment = installment ? installmentFirstPayment(total) : total;
        document.querySelector('#payment-subtotal').textContent = money(subtotal);
        document.querySelector('#shipping-cost').textContent = shippingFee() === 0 ? 'رایگان' : money(shippingFee());
        document.querySelector('#payment-total').textContent = money(total);
        document.querySelector('#due-label').textContent = installment ? 'پیش‌پرداخت امروز (۲۵٪)' : 'مبلغ قابل پرداخت';
        document.querySelector('#amount-due').textContent = money(firstPayment);
        document.querySelector('#remaining-row').hidden = !installment;
        document.querySelector('#remaining-amount').textContent = money(total - firstPayment);
        document.querySelector('#payment-explanation').textContent = installment
            ? `امروز ${money(firstPayment)} (یک‌چهارم مبلغ کل) پرداخت می‌شود و ${money(total - firstPayment)} باقی‌مانده در سه قسط ماهانه برابر تسویه خواهد شد.`
            : 'در پرداخت مستقیم، مبلغ نهایی سفارش به‌صورت کامل پرداخت می‌شود.';
    }

    if (!cart.length) {
        toast('سبد خرید خالی است');
        form.querySelector('button[type="submit"]').disabled = true;
    }

    renderSummary();
    shippingOptions.forEach(option => option.addEventListener('change', renderSummary));
    paymentSelect.addEventListener('change', renderSummary);

    form.addEventListener('submit', event => {
        event.preventDefault();
        if (!cart.length) { toast('سبد خرید خالی است'); return; }
        if (!form.reportValidity()) return;

        const data = Object.fromEntries(new FormData(form).entries());
        const total = totalAmount();
        const isInstallment = data.payment === 'installment';
        const initialPayment = isInstallment ? installmentFirstPayment(total) : total;
        const remainingAmount = total - initialPayment;
        const orders = getOrders();
        orders.unshift({
            id: Date.now(),
            date: new Date().toLocaleDateString('fa-IR'),
            items: cart.map(item => ({ name: item.name, qty: item.qty })),
            subtotal,
            total,
            shippingCost: shippingFee(),
            paymentMethod: data.payment,
            initialPayment,
            remainingAmount,
            installmentAmount: isInstallment ? Math.ceil(remainingAmount / 3) : 0,
            installmentsCount: isInstallment ? 3 : 0,
            status: 'ثبت شده',
            customer: data
        });
        writeStore(STORE_KEYS.orders, orders);
        saveCart([]);
        location.href = 'success.html';
    });
});