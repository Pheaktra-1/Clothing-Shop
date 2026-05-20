    let cart = [];
let currentLocationLink = null; // អថេរសម្រាប់រក្សាទុក Link ផែនទី

alert("សូមស្វាគមន៍មកកាន់ហាងលក់សម្លៀកបំពាក់របស់យើង! សូមរីករាយក្នុងការជ្រើសរើសទំនិញ និងទិញអ្វីដែលអ្នកចូលចិត្ត។ ប្រសិនបើមានសំណួរឬត្រូវការជំនួយ សូមកុំស្ទាក់ស្ទើរក្នុងការទាក់ទងមកយើង។ សូមអរគុណដែលបានជ្រើសរើសហាងរបស់យើង ហើយសូមឱ្យមានថ្ងៃល្អ! 🌟🛍️");

function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('active');
    document.getElementById('cart-overlay').classList.toggle('active');
}

function addToCart(name, price) {
    const item = cart.find(i => i.name === name);
    if (item) item.qty++; else cart.push({ name, price, qty: 1 });
    updateCartUI();
    
    const badge = document.getElementById('cart-count');
    badge.style.transform = 'scale(1.4)';
    setTimeout(() => { badge.style.transform = 'scale(1)'; }, 200);
}

function updateQty(name, amount) {
    const item = cart.find(i => i.name === name);
    if (item) {
        item.qty += amount;
        if (item.qty <= 0) cart = cart.filter(i => i.name !== name);
    }
    updateCartUI();
}

function updateCartUI() {
    const list = document.getElementById('cart-items-list');
    const totalDisplay = document.getElementById('cart-total-price');
    const countDisplay = document.getElementById('cart-count');
    let total = 0, itemCount = 0;
    list.innerHTML = "";
    cart.forEach(item => {
        total += item.price * item.qty;
        itemCount += item.qty;
        list.innerHTML += `
            <div style="padding:15px; border-bottom:1px solid #f1f5f9; display:flex; justify-content:space-between; align-items:center;" class="fade-in-item">
                <div><h4>${item.name}</h4><span style="color:var(--primary-color)">$${item.price.toFixed(2)}</span></div>
                <div style="display:flex; gap:10px; background:#f8fafc; padding:5px 10px; border-radius:8px;">
                    <button onclick="updateQty('${item.name}', -1)" style="border:none; cursor:pointer;">-</button>
                    <span>${item.qty}</span>
                    <button onclick="updateQty('${item.name}', 1)" style="border:none; cursor:pointer;">+</button>
                </div>
            </div>`;
    });
    if(cart.length === 0) list.innerHTML = '<p style="text-align:center; padding:20px; color:#999;">កន្ត្រកទទេ</p>';
    countDisplay.innerText = itemCount;
    totalDisplay.innerText = `$${total.toFixed(2)}`;
}

function openCheckout() {
    if(cart.length === 0) return alert("កន្ត្រកទទេ!");
    document.getElementById('checkout-modal').style.display = 'flex';
    document.getElementById('order-summary').innerHTML = `សរុបត្រូវទូទាត់៖ <strong>${document.getElementById('cart-total-price').innerText}</strong>`;
}

function closeCheckout() { 
    document.getElementById('checkout-modal').style.display = 'none'; 
}

// Function ចាប់ទីតាំងថ្មី (Fast & Easy)
function getCurrentLocation() {

    const addressField = document.getElementById('cust-address');
    const locationBtn = document.getElementById('get-location-btn');

    // Loading Button
    locationBtn.innerHTML =
    `<i class="fas fa-spinner fa-spin"></i> កំពុងចាប់ទីតាំង...`;

    locationBtn.disabled = true;

    // Check Browser Support
    if (!navigator.geolocation) {

        alert("Browser របស់អ្នកមិនគាំទ្រ GPS ទេ!");

        resetLocationBtn();

        return;
    }

    navigator.geolocation.getCurrentPosition(

        // SUCCESS
        (position) => {

            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            // Save Google Map Link
            currentLocationLink =
            `https://www.google.com/maps?q=${lat},${lon}`;

            // Show Fast Result
            addressField.value =
            `📍 Latitude: ${lat}, Longitude: ${lon}`;

            // Success Message
            alert("✅ ចាប់ទីតាំងបានជោគជ័យ!");

            resetLocationBtn();
        },

        // ERROR
        (error) => {

            switch(error.code) {

                case error.PERMISSION_DENIED:
                    alert("សូម Allow Location ជាមុនសិន!");
                    break;

                case error.TIMEOUT:
                    alert("ចាប់ទីតាំងយូរពេក!");
                    break;

                default:
                    alert("មិនអាចចាប់ទីតាំងបានទេ!");
            }

            resetLocationBtn();
        },

        // OPTIONS
        {
            enableHighAccuracy: true,
            timeout: 5000,
            maximumAge: 0
        }
    );
}

// Reset Button
function resetLocationBtn() {

    const locationBtn =
    document.getElementById('get-location-btn');

    locationBtn.innerHTML =
    `<i class="fas fa-crosshairs"></i>
    ចាប់យកទីតាំងបច្ចុប្បន្នរបស់អ្នក`;

    locationBtn.disabled = false;
}

async function submitOrder() {
    const token = "8696903756:AAErFrmp76XO8gfp83UNnk1G7aCnkxJfQ20"; 
    const cid = "2016075387";
    const name = document.getElementById('cust-name').value;
    const phone = document.getElementById('cust-phone').value;
    const addr = document.getElementById('cust-address').value;
    const total = document.getElementById('cart-total-price').innerText;

    if(!name || !phone || !addr) {
        alert("សូមបំពេញព័ត៌មានឱ្យបានគ្រប់គ្រាន់!");
        return;
    }

    let msg = `🛒 *ការកម្ម៉ង់ថ្មី (មិនទាន់បង់ប្រាក់)*\n\n`;
    msg += `👤 ឈ្មោះ: ${name}\n`;
    msg += `📞 លេខ: ${phone}\n`;
    msg += `📍 ទីតាំង: ${addr}\n`;
    
    if (currentLocationLink) {
        msg += `🗺️ ផែនទី៖ [ចុចទីនេះដើម្បីមើលលើផែនទី](${currentLocationLink})\n`;
    }
    msg += `\n📦 *បញ្ជីទំនិញ:*\n`;
    
    cart.forEach((i, idx) => {
        msg += `${idx + 1}. ${i.name} (x${i.qty})\n`;
    });
    
    msg += `\n💰 *សរុបដែលត្រូវបង់: ${total}*`;

    try {
        const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ chat_id: cid, text: msg, parse_mode: 'Markdown' })
        });

        if (res.ok) {
            alert("🎉 ការបញ្ជាទិញរបស់លោកអ្នកត្រូវបានផ្ញើជូនបុគ្គលិករួចរាល់ហើយ!");
            cart = []; 
            currentLocationLink = null;
            updateCartUI(); 
            closeCheckout();
            if(document.getElementById('cart-sidebar').classList.contains('active')) {
                toggleCart();
            }
        } else {
            alert("មានបញ្ហាក្នុងការផ្ញើសារទៅកាន់ Telegram! សូមពិនិត្យមើល Token ឬ Chat ID ម្តងទៀត។");
        }
    } catch (e) {
        alert("មិនអាចភ្ជាប់ទៅកាន់ប្រព័ន្ធបានទេ!");
    }
}