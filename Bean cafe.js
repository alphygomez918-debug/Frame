const greeting = document.getElementById('greeting');
const year = document.getElementById('year');
const orderForm = document.getElementById('order-form');
const orderMessage = document.getElementById('order-message');

if (greeting) {
    const hour = new Date().getHours();

    if (hour < 12) {
        greeting.textContent = 'Good morning';
    } else if (hour < 18) {
        greeting.textContent = 'Good afternoon';
    } else {
        greeting.textContent = 'Good evening';
    }
}

if (year) {
    year.textContent = new Date().getFullYear();
}

if (orderForm && orderMessage) {
    orderForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = document.getElementById('name').value.trim();
        const item = document.getElementById('item').value;

        if (!name || !item) {
            orderMessage.textContent = 'Please enter your name and choose an item.';
            return;
        }

        orderMessage.textContent =
            `Thanks, ${name}! Your ${item} is on the pretend order list.`;

        orderForm.reset();
    });
}
