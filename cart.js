let cartOpen = false;
let numberOfProducts = 0;

// Toggle cart open/close
document.querySelectorAll('.js-toggle-cart').forEach(btn => btn.addEventListener('click', toggleCart));
document.querySelector('.cart-toggle').addEventListener('click', openCart);
document.querySelectorAll('.add-to-cart').forEach(btn => btn.addEventListener('click', addProduct));
document.querySelector('.js-cart-products').addEventListener('click', e => {
    if (e.target.classList.contains('js-remove-product')) removeProduct(e);
});

function toggleCart(e) {
    e?.preventDefault();
    cartOpen ? closeCart() : openCart();
}

function openCart() { cartOpen = true; document.body.classList.add('open'); }
function closeCart() { cartOpen = false; document.body.classList.remove('open'); }

function addProduct(e) {
    e.preventDefault();
    openCart();

    const button = e.currentTarget;
    const name = button.dataset.name;
    const price = button.dataset.price;
    const image = button.dataset.image;

    const cartProducts = document.querySelector('.js-cart-products');
    const cartEmpty = document.querySelector('.js-cart-empty');

    if (cartEmpty) cartEmpty.classList.add('hide');

    // Check if product already exists
    let existingProduct = [...cartProducts.querySelectorAll('.js-cart-product')]
        .find(p => p.querySelector('.cart__product-name').textContent === name);

    if (existingProduct) {
        let quantityElem = existingProduct.querySelector('.cart__product-quantity');
        if (!quantityElem) {
            quantityElem = document.createElement('span');
            quantityElem.classList.add('cart__product-quantity');
            quantityElem.textContent = ' x2';
            existingProduct.querySelector('.cart__product-name').appendChild(quantityElem);
        } else {
            let currentQty = parseInt(quantityElem.textContent.replace('x',''));
            quantityElem.textContent = ` x${currentQty + 1}`;
        }
    } else {
        const template = document.querySelector('.js-cart-product-template');
        const newProduct = template.cloneNode(true);
        newProduct.style.display = 'flex';
        newProduct.classList.remove('js-cart-product-template');
        newProduct.classList.add('js-cart-product');

        newProduct.querySelector('.cart__product-image').src = image;
        newProduct.querySelector('.cart__product-image').alt = name;
        newProduct.querySelector('.cart__product-name').textContent = name;
        newProduct.querySelector('.cart__product-price strong').textContent = `€${price}`;

        cartProducts.prepend(newProduct);
    }

    numberOfProducts++;
    updateCartTotal();
}

function removeProduct(e) {
    e.preventDefault();
    const product = e.target.closest('.js-cart-product');
    if (!product) return;

    let quantityElem = product.querySelector('.cart__product-quantity');

    if (quantityElem) {
        let currentQty = parseInt(quantityElem.textContent.replace('x',''));
        if (currentQty > 1) {
            quantityElem.textContent = ` x${currentQty - 1}`;
            numberOfProducts--;
            updateCartTotal();
            return;
        }
    }

    product.remove();
    numberOfProducts--;

    if (numberOfProducts === 0) {
        const cartEmpty = document.querySelector('.js-cart-empty');
        if (cartEmpty) cartEmpty.classList.remove('hide');
    }

    updateCartTotal();
}

function updateCartTotal() {
    const cartProducts = document.querySelectorAll('.js-cart-product');
    let total = 0;
    cartProducts.forEach(p => {
        const price = parseFloat(p.querySelector('.cart__product-price strong').textContent.replace('€',''));
        const quantity = p.querySelector('.cart__product-quantity') 
            ? parseInt(p.querySelector('.cart__product-quantity').textContent.replace('x','')) 
            : 1;
        total += price * quantity;
    });
    document.querySelector('.cart__footer .button').textContent = `Checkout (€${total.toFixed(2)})`;
}