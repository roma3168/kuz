// Подсветка активного пункта меню при скролле
window.addEventListener('scroll', function() {
    const sections = ['about', 'properties', 'cart', 'support-open-btn'];
    let current = '';
    for (const id of sections) {
        const el = document.getElementById(id);
        if (el && window.scrollY + 80 >= el.offsetTop) {
            current = id;
        }
    }
    document.querySelectorAll('.main-nav .nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});
// Корзина и оплата
let cart = [];

function buy(property) {
    document.getElementById('result').textContent = 'Вы выбрали: ' + property;
    cart.push(property);
    updateCart();
    showPaymentOptions(property);
}

function updateCart() {
    const cartDiv = document.getElementById('cart');
    if (!cartDiv) return;
    if (cart.length === 0) {
        cartDiv.innerHTML = '<p>Корзина пуста</p>';
    } else {
        const items = cart.map((item, idx) => `<li>${item} <button class='cart-remove' onclick='removeFromCart(${idx})' title='Удалить'>✖</button></li>`).join('');
        cartDiv.innerHTML = `<ul>${items}</ul><button onclick=\"clearCart()\">Очистить корзину</button>`;
    }
}

function removeFromCart(idx) {
    cart.splice(idx, 1);
    updateCart();
}

function clearCart() {
    cart = [];
    updateCart();
}

function showPaymentOptions(property) {
        const paymentHtml = `
        <div class='payment-popup-bg' id='payment-popup-bg'>
            <div class='payment-popup'>
                <h3>Выберите способ оплаты для: ${property}</h3>
                <div class='payment-methods'>
                    <button onclick=\"finishPayment('Банковская карта')\">Банковская карта</button>
                    <button onclick=\"finishPayment('Наличные')\">Наличные</button>
                    <button onclick=\"finishPayment('Онлайн-оплата')\">Онлайн-оплата</button>
                </div>
                <button onclick=\"closePaymentPopup()\" class='close-payment'>Отмена</button>
            </div>
        </div>
        <style>
            .payment-popup-bg {position:fixed;top:0;left:0;width:100vw;height:100vh;background:rgba(0,0,0,0.25);z-index:1000;display:flex;align-items:center;justify-content:center;}
            .payment-popup {background:#fff;padding:32px 28px;border-radius:16px;box-shadow:0 4px 24px rgba(45,108,223,0.18);text-align:center;min-width:320px;}
            .payment-popup h3 {color:#2d6cdf;margin-top:0;}
            .payment-popup .payment-methods {display:flex;gap:18px;justify-content:center;margin:18px 0;}
            .payment-popup .payment-methods button {background:#2d6cdf;color:#fff;border:none;border-radius:8px;padding:10px 18px;font-size:1em;cursor:pointer;transition:background 0.2s;box-shadow:0 2px 8px rgba(45,108,223,0.08);}
            .payment-popup .payment-methods button:hover {background:#1a4fa3;}
            .close-payment {margin-top:18px;background:#eee;color:#2d6cdf;}
            .close-payment:hover {background:#dbe7fa;}
        </style>
        `;
        document.body.insertAdjacentHTML('beforeend', paymentHtml);
}

function closePaymentPopup() {
    const popup = document.getElementById('payment-popup-bg');
    if (popup) popup.remove();
}

function finishPayment(method) {
    closePaymentPopup();
    alert('Спасибо за покупку! Вы выбрали способ оплаты: ' + method);
}


// Онлайн поддержка (имитация ИИ)
function openSupportChat() {
    document.getElementById('support-chat').style.display = 'flex';
    setTimeout(() => {
        document.getElementById('support-input').focus();
    }, 200);
}

function closeSupportChat() {
    document.getElementById('support-chat').style.display = 'none';
}

function sendSupportMessage() {
    const input = document.getElementById('support-input');
    const messages = document.getElementById('support-messages');
    const userMsg = input.value.trim();
    if (!userMsg) return false;
    messages.innerHTML += `<div><b>Вы:</b> ${userMsg}</div>`;
    input.value = '';
    setTimeout(() => {
        messages.innerHTML += `<div><b>Поддержка:</b> ${aiSupportReply(userMsg)}</div>`;
        messages.scrollTop = messages.scrollHeight;
    }, 700);
    messages.scrollTop = messages.scrollHeight;
    return false;
}

function aiSupportReply(msg) {
    msg = msg.toLowerCase();
    if (msg.includes('цена') || msg.includes('стоимость')) return 'Цены указаны на карточках объектов. Если нужна скидка — напишите!';
    if (msg.includes('ипотека')) return 'Мы поможем оформить ипотеку на выгодных условиях.';
    if (msg.includes('контакт') || msg.includes('связаться')) return 'Наш телефон: +7 (999) 123-45-67, email: info@realty.ru';
    if (msg.includes('дом')) return 'У нас есть уютные дома в разных районах. Посмотрите раздел "Дом".';
    if (msg.includes('квартира')) return 'В наличии квартиры с современным ремонтом и удобным расположением.';
    if (msg.includes('офис')) return 'Офисы в бизнес-центрах с парковкой и охраной.';
    if (msg.includes('оплата')) return 'Доступны банковская карта, наличные и онлайн-оплата.';
    if (msg.includes('спасибо')) return 'Спасибо за обращение! Если будут вопросы — пишите.';
    return 'Спасибо за ваш вопрос! Наш специалист свяжется с вами в ближайшее время.';
}

window.onload = function() {
    updateCart();
};

function goToPage(page) {
    if (page === 'index') {
        window.location.href = '/index.html';
    } else {
        window.location.href = page + '.html';
    }
}
