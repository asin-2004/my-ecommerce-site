let cartCount = 0;

const addToCartButtons = document.querySelectorAll('.addToCart');
const cartCountDisplay = document.getElementById('cartCount');

addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
        cartCount++;
        cartCountDisplay.textContent = cartCount;
    });
});
