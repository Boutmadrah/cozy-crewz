emailjs.init('kJWiZCSiI3wWZxQdF');

const GOOGLE_SHEETS_WEB_APP_URL = 'PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE';

const PRODUCTS = [
  
  { id:1, name:'spider man', type:'HOODIES · dtf', cat:'Hoodies', price:549, badge:'New Winter', image:'h1.jpg', bg:'linear-gradient(135deg,#250d12,#1a0a0e)', colors:['#0d0508'], sizes:['M','L','XL','XXL'] },
  { id:2, name:'Gojo saturo', type:'HOODIES · dtf', cat:'Hoodies', price:549, badge:'New Winter', image:'h2.jpg', bg:'linear-gradient(135deg,#250d12,#1a0a0e)', colors:['#0d0508'], sizes:['M','L','XL','XXL'] },
  { id:3, name:'Toji', type:'HOODIES · dtf', cat:'Hoodies', price:549, badge:'New Winter', image:'h3.jpg', bg:'linear-gradient(135deg,#250d12,#1a0a0e)', colors:['#0d0508'], sizes:['M','L','XL','XXL'] },
  { id:4, name:'Skona', type:'HOODIES · dtf', cat:'Hoodies', price:549, badge:'New Winter', image:'h4.jpg', bg:'linear-gradient(135deg,#250d12,#1a0a0e)', colors:['#0d0508'], sizes:['M','L','XL','XXL'] },
  { id:5, name:'Chamber', type:'HOODIES · dtf', cat:'Hoodies', price:549, badge:'New Winter', image:'CHAMBER.png', bg:'linear-gradient(135deg,#250d12,#1a0a0e)', colors:['#0d0508'], sizes:['M','L','XL','XXL'] },
  { id:5, name:'Berserk', type:'HOODIES · dtf', cat:'Hoodies', price:549, badge:'out of stock', image:'Berserk.jpeg', bg:'linear-gradient(135deg,#250d12,#1a0a0e)', colors:['#0d0508'], sizes:['M','L','XL','XXL'] },
  { id:5, name:'Eyes Never LIE', type:'HOODIES · dtf', cat:'Hoodies', price:549, badge:'New Winter', image:'Eyes Never LIE.jpg', bg:'linear-gradient(135deg,#250d12,#1a0a0e)', colors:['#0d0508'], sizes:['M','L','XL','XXL'] },
  { id:5, name:'Flower Ending', type:'HOODIES · dtf', cat:'Hoodies', price:549, badge:'New Winter', image:'Flower Ending.jpg', bg:'linear-gradient(135deg,#250d12,#1a0a0e)', colors:['#0d0508'], sizes:['M','L','XL','XXL'] },
  { id:5, name:'Ending Night', type:'HOODIES · dtf', cat:'Hoodies', price:549, badge:'New Winter', image:'Ending Night.jpg', bg:'linear-gradient(135deg,#250d12,#1a0a0e)', colors:['#0d0508'], sizes:['M','L','XL','XXL'] },
  { id:5, name:'Trust your Muse', type:'HOODIES · dtf', cat:'Hoodies', price:549, badge:'New Winter', image:'Trust your Muse.jpg', bg:'linear-gradient(135deg,#250d12,#1a0a0e)', colors:['#0d0508'], sizes:['M','L','XL','XXL'] },
  { id:13, name:'wide leg White', type:'PANTS · relaxed', cat:'Pants', price:599, badge:'out of stock', image:'g1.png', bg:'linear-gradient(135deg,#250d12,#1a0a0e)', colors:['#fffafc'], sizes:['32','34','36','38'] },
  { id:13, name:'wide leg dark', type:'PANTS · relaxed', cat:'Pants', price:599, badge:'out of stock', image:'g2.jpg', bg:'linear-gradient(135deg,#250d12,#1a0a0e)', colors:['#050505'], sizes:['32','34','36','38'] },
  { id:10, name:'White TS ', type:'T-SHIRT · COMFORT FIT', cat:'T-Shirts', price:329, badge:'out of stock', image:'1S (4).png', bg:'linear-gradient(135deg,#1a0a0e,#2d0f15)', colors:['#fff09e'], sizes:['M','L','XL','XXL'] },
  { id:11, name:'capishow TS ', type:'T-SHIRT · BOX FIT', cat:'T-Shirts', price:399, badge:'out of stock', image:'1S (6).png', bg:'linear-gradient(135deg,#120608,#1a0a0e)', colors:['#0d0508'], sizes:['M','L','XL','XXL'] },
  { id:8, name:'Tribal Sweatpants ', type:'SWEATPANTS  · RELAXED FIT', cat:'SWEATPANTS', price:349, badge:'out of stock', image:'1S (5).png', bg:'linear-gradient(135deg,#0d0508,#250d12)', colors:['#F5F0EB'], sizes:['M','L','XL','XXL'] },
  { id:6, name:'Red Line Sweatpants ', type:'SWEATPANTS · SOFT FLEECE', cat:'SWEATPANTS', price:449, badge:'out of stock', image:'1S (3).png', bg:'linear-gradient(135deg,#1a0a0e,#0d0508)', colors:['#0d0508','#8B0032'], sizes:['M','L','XL','XXL'] },
  { id:7, name:'white Line Sweatpants ', type:'SWEATPANTS · GRAPHIC', cat:'SWEATPANTS', price:699, badge:'out of stock', image:'1S (1).png', bg:'linear-gradient(135deg,#250d12,#1a0a0e)', colors:['#0d0508','#F5F0EB'], sizes:['M','L','XL','XXL'] },
  { id:5, name:'egypt national teem red ', type:' T-SHIRT· GRAPHIC', cat:'T-Shirts', price:299, badge:'out of stock', image:'red eg.png', bg:'linear-gradient(135deg,#250d12,#1a0a0e)', colors:['#ff0000'], sizes:['M','L','XL','XXL'] },
  { id:12, name:'egypt national teem dark ', type:'T-SHIRT · GRAPHIC', cat:'T-Shirts', price:299, badge:'out of stock', image:'dark eg.png', bg:'linear-gradient(135deg,#250d12,#1a0a0e)', colors:['#0d0508'], sizes:['M','L','XL','XXL'] },
   { id:9, name:'Black TS ', type:'T-SHIRT · OVERSIZED', cat:'T-Shirts', price:299, badge:'out of stock', image:'1S (2).png', bg:'linear-gradient(135deg,#1a0a0e,#2d0f15)', colors:['#0d0508','#F5F0EB','#8B0032'], sizes:['M','L','XL','XXL'] },
   
]

let cart = [];
let selectedSizes = {};

function renderProducts(filter='الكل') {
  const grid = document.getElementById('productsGrid');
  const filtered = filter === 'الكل' ? PRODUCTS : PRODUCTS.filter(p => p.cat === filter);
  grid.innerHTML = filtered.map(p => {
    const productIndex = PRODUCTS.indexOf(p);
    const outOfStock = p.badge?.trim().toLowerCase() === 'out of stock';
    return `
    <div class="product-card" data-id="${p.id}">
      <div class="product-img" style="background:${p.bg}">
        ${p.badge ? `<div class="product-badge">${p.badge}</div>` : ''}
        <img class="product-card-img" src="${p.image}" alt="${p.name}">
      </div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-type">${p.type}</div>
        <div class="colors-row">
          ${p.colors.map(c => `<div class="color-dot" style="background:${c};${c==='#F5F0EB'?'border-color:#555':''}"></div>`).join('')}
        </div>
        <div class="size-row" id="sizes-${productIndex}">
          ${p.sizes.map(s => `<button class="size-btn" ${outOfStock ? 'disabled' : ''} onclick="selectSize(${productIndex},'${s}',this)">${s}</button>`).join('')}
        </div>
        <div class="product-footer">
          <div class="product-price">${p.price} <span class="curr">EGP</span></div>
          <button class="add-btn" ${outOfStock ? 'disabled' : ''} onclick="addToCart(${productIndex})">${outOfStock ? 'نفد من المخزون' : '+ أضف للسلة'}</button>
        </div>
      </div>
    </div>
  `;
  }).join('');
}

function filterProducts(cat, btn) {
  renderProducts(cat);
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
}

function selectSize(productIndex, size, btn) {
  const product = PRODUCTS[productIndex];
  if (!product || product.badge?.trim().toLowerCase() === 'out of stock') return;
  selectedSizes[productIndex] = size;
  document.querySelectorAll(`#sizes-${productIndex} .size-btn`).forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}

function addToCart(productIndex) {
  const p = PRODUCTS[productIndex];
  if (!p || p.badge?.trim().toLowerCase() === 'out of stock') return;
  const size = selectedSizes[productIndex];
  if (!size) {
    document.getElementById('sizes-'+productIndex).style.outline = '1px solid #C41E3A';
    setTimeout(() => document.getElementById('sizes-'+productIndex).style.outline = '', 1200);
    return;
  }
  const existing = cart.find(i => i.productIndex === productIndex && i.size === size);
  if (existing) { existing.qty++; } else { cart.push({ ...p, productIndex, size, qty:1 }); }
  updateCartUI();
  openCart();
}

function updateCartUI() {
  const total = cart.reduce((s,i) => s + i.price * i.qty, 0);
  const count = cart.reduce((s,i) => s + i.qty, 0);
  document.getElementById('cartCountBadge').textContent = count;
  document.getElementById('cartTotal').textContent = total;
  const itemsEl = document.getElementById('cartItems');
  if (cart.length === 0) {
    itemsEl.innerHTML = '<div class="cart-empty"><span style="font-size:2.5rem">🛒</span><span>السلة فاضية — ابدأ تتسوق!</span></div>';
    return;
  }
  itemsEl.innerHTML = cart.map((item,idx) => `
    <div class="cart-item">
      <div class="cart-item-icon"><img src="${item.image}" alt="${item.name}"></div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-meta">المقاس: ${item.size}</div>
        <div class="cart-qty">
          <button class="qty-btn" onclick="changeQty(${idx},-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${idx},1)">+</button>
        </div>
        <div class="cart-item-price">${item.price * item.qty} EGP</div>
      </div>
      <button class="cart-item-remove" onclick="removeItem(${idx})">🗑</button>
    </div>
  `).join('');
}

function changeQty(idx, delta) {
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  updateCartUI();
}
function removeItem(idx) { cart.splice(idx,1); updateCartUI(); }

function openCart() { document.getElementById('cartSidebar').classList.add('open'); document.getElementById('cartOverlay').classList.add('open'); }
function closeCart() { document.getElementById('cartSidebar').classList.remove('open'); document.getElementById('cartOverlay').classList.remove('open'); }

function openOrderModal() {
  if (cart.length === 0) return;
  closeCart();
  const total = cart.reduce((s,i) => s + i.price * i.qty, 0);
  document.getElementById('orderSummaryItems').innerHTML = cart.map(i => `<div class="order-summary-item"><span>${i.name} (${i.size}) ×${i.qty}</span><span>${i.price * i.qty}</span></div>`).join('');
  document.getElementById('orderSummaryTotal').textContent = total + ' EGP';
  document.getElementById('modalBody').style.display = '';
  document.getElementById('successScreen').classList.remove('show');
  document.getElementById('orderModal').classList.add('open');
}
function closeOrderModal() { document.getElementById('orderModal').classList.remove('open'); }

async function submitOrder() {
  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const gov = document.getElementById('custGov').value;
  const address = document.getElementById('custAddress').value.trim();
  const notes = document.getElementById('custNotes').value.trim();
  if (!name || !phone || !gov || !address) { alert('من فضلك اكمل جميع البيانات المطلوبة (*)'); return; }
  if (GOOGLE_SHEETS_WEB_APP_URL === 'PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE') {
    alert('قبل استقبال الطلبات، اربط الموقع بـ Google Sheets حسب ملف google-sheets-setup.txt.');
    return;
  }

  const total = cart.reduce((s,i) => s + i.price * i.qty, 0);
  const deposit = total / 2;
  const remaining = total - deposit;
  const itemsText = cart.map(i => `• ${i.name} - مقاس ${i.size} × ${i.qty} = ${i.price * i.qty} EGP`).join('\n');
  const msg = `🛒 *طلب جديد - Cuzy Crewz*\n\n` + `👤 *الاسم:* ${name}\n📞 *الموبايل:* ${phone}\n🏙️ *المحافظة:* ${gov}\n📍 *العنوان:* ${address}\n\n` + `*المنتجات:*\n${itemsText}\n\n` + `💰 *الإجمالي:* ${total} EGP\n` + `💳 *العربون (50%):* ${deposit} EGP\n` + `💳 *المتبقي قبل الشحن:* ${remaining} EGP\n` + `📸 هنبعتلك صورة للتصميم أثناء الطباعة.\n` + (notes ? `📝 *ملاحظات:* ${notes}` : '');
  const waUrl = `https://wa.me/201133284656?text=${encodeURIComponent(msg)}`;
  const whatsappWindow = window.open('about:blank', '_blank');
  const submitButton = document.querySelector('.whatsapp-btn');
  const originalButtonText = submitButton.textContent;
  submitButton.disabled = true;
  submitButton.textContent = '⏳ جاري حفظ الطلب...';

  const order = {
    orderId: `CC-${Date.now()}`,
    customer: { name, phone, governorate: gov, address, notes },
    items: cart.map(({ id, name, size, price, qty }) => ({ id, name, size, price, quantity: qty })),
    total
  };

  try {
    await fetch(GOOGLE_SHEETS_WEB_APP_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(order)
    });
  } catch (error) {
    console.error('Google Sheets order submission failed:', error);
    alert('ماقدرناش نحفظ الطلب في Google Sheets. حاول تاني بعد التأكد من الاتصال.');
    if (whatsappWindow) whatsappWindow.close();
    return;
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = originalButtonText;
  }

  if (whatsappWindow) whatsappWindow.location.href = waUrl;
  document.getElementById('modalBody').style.display = 'none';
  document.getElementById('successScreen').classList.add('show');
  cart = [];
  updateCartUI();
}

function submitDesignRequest(event) {
  event.preventDefault();
  const name = document.getElementById('designName').value.trim();
  const phone = document.getElementById('designPhone').value.trim();
  const email = document.getElementById('designEmail').value.trim();
  const service = document.getElementById('designService').value;
  const description = document.getElementById('designDescription').value.trim();

  if (!name || !phone || !email || !service || !description) {
    alert('من فضلك اكمل جميع البيانات المطلوبة.');
    return;
  }

  const message = `👋 مرحباً فريق Cuzy Crewz\n\n` +
    `👤 الاسم: ${name}\n` +
    `📱 رقم الموبايل: ${phone}\n` +
    `✉️ البريد الإلكتروني: ${email}\n` +
    `🎯 نوع الخدمة: ${service}\n` +
    `📝 تفاصيل المشروع: ${description}`;

  const waUrl = `https://wa.me/201133284656?text=${encodeURIComponent(message)}`;
  window.open(waUrl, '_blank');
}

function subscribeNewsletter() {
  const emailInput = document.getElementById('newsletterEmail');
  const btn = document.getElementById('newsletterBtn');
  const msg = document.getElementById('newsletterMsg');
  const email = emailInput.value.trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.style.color = '#ff6b6b'; msg.textContent = '⚠️ من فضلك ادخل إيميل صحيح.'; return; }
  btn.disabled = true;
  btn.textContent = '⏳ جاري الإرسال...';
  msg.textContent = '';
  emailjs.send('service_60c7jn3', 'template_4cddpqj', { email: email, to_email: 'cuzycrewz@gmail.com', subscriber_email: email, message: 'اشتراك جديد في النيوزليتر من: ' + email, })
  .then(() => { msg.style.color = '#4ade80'; msg.textContent = '✅ تم الاشتراك بنجاح! هنبعتلك أحدث العروض.'; emailInput.value = ''; btn.textContent = '✓ تم'; btn.style.background = '#4ade80'; btn.style.color = '#0d0508'; })
  .catch((err) => { console.error('EmailJS error:', err); msg.style.color = '#ff6b6b'; msg.textContent = '❌ حصل خطأ، حاول تاني بعد شوية.'; btn.disabled = false; btn.textContent = 'اشترك'; });
}

document.getElementById('designRequestForm').addEventListener('submit', submitDesignRequest);

renderProducts();
updateCartUI();
document.querySelectorAll('a[href^="#"]').forEach(a => { a.addEventListener('click', e => { const t = document.querySelector(a.getAttribute('href')); if (t) { e.preventDefault(); t.scrollIntoView({ behavior:'smooth' }); } }); });
document.getElementById('orderModal').addEventListener('click', function(e) { if (e.target === this) closeOrderModal(); });
function subscribeNewsletter() {
    const emailInput = document.getElementById('newsletterEmail');
    const msgDiv = document.getElementById('newsletterMsg');
    const email = emailInput.value.trim();

    // التأكد إن الإيميل مش فاضي وبيحتوي على علامة @
    if (email === "" || !email.includes('@')) {
        msgDiv.style.color = "#ff4d4d"; // لون أحمر للخطأ
        msgDiv.innerText = "برجاء إدخال بريد إلكتروني صحيح.";
        return;
    }

    // هنا بتظهر رسالة النجاح في الـ div اللي أنت مجهزه تحت الفورم
    msgDiv.style.color = "#2ecc71"; // لون أخضر للنجاح
    msgDiv.innerText = "تم الاشتراك بنجاح! تابع إيميلك لتصلك أقوى العروض.";
    
    // تفريغ خانة الإيميل بعد الاشتراك
    emailInput.value = "";
}