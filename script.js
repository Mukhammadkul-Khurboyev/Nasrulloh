// 1. Katta Mahsulotlar Bazasi (12 ta)
const productData = [
    { id: 1, name: "ISO-Whey Protein 2kg", price: "750,000", tag: "Xit", img: "https://images.unsplash.com/photo-1593095183571-20598a12d19f?w=400" },
    { id: 2, name: "Nike Air Zoom Pegasus", price: "1,200,000", tag: "Yangi", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400" },
    { id: 3, name: "Smart Kettlebell 16kg", price: "450,000", tag: "-20%", img: "https://images.unsplash.com/photo-1583454110551-21f2fa20946d?w=400" },
    { id: 4, name: "Gym Shark Training Set", price: "680,000", tag: "Premium", img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400" },
    { id: 5, name: "BCAA Energy Powder", price: "320,000", tag: "Xit", img: "https://images.unsplash.com/photo-1594498653385-d5172c532c00?w=400" },
    { id: 6, name: "Adidas Ultraboost", price: "1,450,000", tag: "Yangi", img: "https://images.unsplash.com/photo-1552066440-62283e164102?w=400" },
    { id: 7, name: "Professional Yoga Mat", price: "180,000", tag: "Sale", img: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=400" },
    { id: 8, name: "Dumbbell Set 20kg", price: "950,000", tag: "Zaxirada", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400" },
    { id: 9, name: "Water Bottle 2.2L", price: "85,000", tag: "Best", img: "https://images.unsplash.com/photo-1602143399827-705904ef233c?w=400" },
    { id: 10, name: "Lifting Straps Pro", price: "120,000", tag: "Top", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400" },
    { id: 11, name: "Pre-Workout C4", price: "410,000", tag: "Hot", img: "https://images.unsplash.com/photo-1593095183571-20598a12d19f?w=400" },
    { id: 12, name: "Compression Leggings", price: "240,000", tag: "Yangi", img: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400" }
];

// 2. Mahsulotlarni chiqarish
const grid = document.getElementById('mainGrid');

productData.forEach(prod => {
    const card = `
        <div class="p-card">
            <span class="p-badge">${prod.tag}</span>
            <div class="p-img"><img src="${prod.img}" alt="${prod.name}"></div>
            <h4>${prod.name}</h4>
            <div class="p-price">${prod.price} UZS</div>
            <button class="add-btn" onclick="addToCart()">SAVATGA QO'SHISH</button>
        </div>
    `;
    grid.innerHTML += card;
});

// 3. Funksionalliklar
let count = 0;
function addToCart() {
    count++;
    document.getElementById('cart-count').innerText = count;
    // Animatsiya effekti
    const cart = document.querySelector('.cart-wrapper');
    cart.style.transform = 'scale(1.2)';
    setTimeout(() => cart.style.transform = 'scale(1)', 200);
}

function toggleModal() {
    const modal = document.getElementById('authModal');
    modal.style.display = (modal.style.display === 'flex') ? 'none' : 'flex';
}

// 4. Scroll effektlari
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.style.background = '#000';
        nav.style.height = '70px';
    } else {
        nav.style.background = 'rgba(0,0,0,0.95)';
        nav.style.height = '90px';
    }
});