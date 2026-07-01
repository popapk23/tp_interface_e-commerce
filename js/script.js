document.addEventListener('DOMContentLoaded', function () {
    const quantityEl = document.querySelector('.article_content_cart_quantity_number');
    const minusEl = document.querySelector('.article_content_cart_quantity_minus');
    const plusEl = document.querySelector('.article_content_cart_quantity_plus');
    const addBtn = document.querySelector('.article_content_cart_btn');
    const cartIcon = document.querySelector('.nav_icon_pannier');
    const navIcon = document.querySelector('.nav_icon');

    let quantity = 0;
    let cartCount = 0;

    function updateQuantity(value) {
        quantity = Math.max(0, value);
        if (quantityEl) {
            quantityEl.textContent = quantity;
        }
    }

    function updateCartBadge() {
        let badge = document.querySelector('.cart-badge');
        if (!badge) {
            badge = document.createElement('span');
            badge.className = 'cart-badge';
            navIcon.appendChild(badge);
        }
        badge.textContent = cartCount;
        badge.style.display = cartCount > 0 ? 'flex' : 'none';
    }

    if (minusEl) {
        minusEl.addEventListener('click', function () {
            updateQuantity(quantity - 1);
        });
    }

    if (plusEl) {
        plusEl.addEventListener('click', function () {
            updateQuantity(quantity + 1);
        });
    }

    if (addBtn) {
        addBtn.addEventListener('click', function () {
            if (quantity > 0) {
                cartCount += quantity;
                updateCartBadge();

                const oldMessage = document.querySelector('.cart-message');
                if (oldMessage) {
                    oldMessage.remove();
                }

                const message = document.createElement('p');
                message.className = 'cart-message';
                message.textContent = quantity + ' article(s) ajouté(s) au panier';
                addBtn.parentElement.appendChild(message);
            }
        });
    }

    if (cartIcon) {
        cartIcon.addEventListener('click', function () {
            if (cartCount > 0) {
                alert('Vous avez ' + cartCount + ' article(s) dans votre panier.');
            }
        });
    }

    updateQuantity(0);
    updateCartBadge();
});
