// Mise à jour du compteur de panier 
function updateCartCounter() { 
const cart = JSON.parse(localStorage.getItem('nexelCart')) || []; 
document.querySelectorAll('#cart-counter').forEach(el => { 
el.textContent = cart.reduce((sum, item) => sum + item.quantity, 
0); 
} 
)}
// Ajouter au panier 
function addToCart(name, quantity = 1) { 
const cart = JSON.parse(localStorage.getItem('nexelCart')) || []; 
const existing = cart.find(item => item.name === name); 
if (existing) { 
existing.quantity += quantity; 
} else { 1000; 
const uniqueId = Date.now().toString() + Math.floor(Math.random() * 
cart.push({ id: uniqueId, name, quantity }) 
)} 
localStorage.setItem('nexelCart', JSON.stringify(cart)); 
updateCartCounter(); 
showNotification(`${name} ajouté au panier`); 
} 
// Supprimer un article 
function removeItem(id) { 
let cart = JSON.parse(localStorage.getItem('nexelCart')) || []; 
cart = cart.filter(item => item.id !== id); 
localStorage.setItem('nexelCart', JSON.stringify(cart)); 
if (typeof renderCart === 'function') renderCart(); 
updateCartCounter(); 
} 
// Mettre à jour la quantité 
function updateQuantity(id, newQty) { 
let cart = JSON.parse(localStorage.getItem('nexelCart')) || []; 
cart = cart.map(item =>  
item.id === id ? {...item, quantity: parseInt(newQty)} : item 
); 
localStorage.setItem('nexelCart', JSON.stringify(cart)); 
updateCartCounter(); 
} 
// Affichage de notification 
function showNotification(message) { 
const notif = document.createElement('div'); 
notif.className = 'cart-notification'; 
notif.textContent = message; 
document.body.appendChild(notif); 
setTimeout(() => notif.remove(), 3000); 
} 
