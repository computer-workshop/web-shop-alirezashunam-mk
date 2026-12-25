document.addEventListener('DOMContentLoaded', () => {
    const host = document.querySelector('#success-payment-summary');
    if (!host) return;
    const orders = getOrders();
    const order = orders[0];
    if (!order) return;
    host.hidden = false;
    if (order.paymentMethod === 'installment') {
        host.textContent = `پیش‌پرداخت این سفارش: ${money(order.initialPayment)} (۲۵٪ مبلغ کل). مانده ${money(order.remainingAmount)} در سه قسط ماهانه تسویه می‌شود.`;
    } else {
        host.textContent = `مبلغ ثبت‌شده برای پرداخت مستقیم: ${money(order.initialPayment || order.total)}.`;
    }
});