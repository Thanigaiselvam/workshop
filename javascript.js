function orderNow() {
  alert("Thanks for choosing Burger Blast! Redirecting to order page...");
  // Simulate redirection (replace with actual URL if needed)
  window.location.href = "https://burgerblast.example.com/order";
}
document.addEventListener('mousemove', function (e) {
  const flower = document.createElement('div');
  flower.classList.add('flower-cursor');
  flower.style.left = e.pageX + 'px';
  flower.style.top = e.pageY + 'px';

  document.body.appendChild();

  setTimeout(() => {
    flower.remove();
  }, 1000); // Remove after animation
});
const icons = ['🌸', '🌼', '🌺', '💮'];

document.addEventListener('mousemove', function (e) {
  const flower = document.createElement('div');
  flower.classList.add('cursor-flower');
  flower.textContent = icons[Math.floor(Math.random() * icons.length)];
  flower.style.left = e.pageX + 'px';
  flower.style.top = e.pageY + 'px';
  flower.style.position = 'absolute';
  flower.style.fontSize = '20px';

  document.body.appendChild(flower);

  setTimeout(() => {
    flower.remove();
  }, 1000);
});
function orderNow() {
  alert("Thank you for choosing Burger Blast! Your order is being prepared.");
}

// Flower cursor trail
document.addEventListener('mousemove', function (e) {
  const flower = document.createElement('div');
  flower.classList.add('cursor-flower');
  flower.style.left = e.pageX + 'px';
  flower.style.top = e.pageY + 'px';

  document.body.appendChild(flower);

  setTimeout(() => {
    flower.remove();
  }, 1000); // Remove after animation
});
