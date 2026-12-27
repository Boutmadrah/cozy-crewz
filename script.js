if (window.emailjs) {
  emailjs.init('kJWiZCSiI3wWZxQdF');
}

const GOOGLE_SHEETS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbw4slHDNLZlcxdes5BAAlHBTnzd3Z3c__sfZumTereo8B2EXEidkRQ6QE8MP2cxi-BE0g/exec';

const HOODIE_COLORS = [
  { name: 'أسود', value: '#0d0508' },
  { name: 'برجاندى', value: '#8b0032' }
];

// media: ['صورة-رئيسية.jpg', 'صورة-اخرى.jpg', 'فيديو.mp4']
const PRODUCTS = [

  { id:1, name:'spider man', type:'HOODIES · dtf', cat:'Hoodies', price:549, badge:'New Winter', media:['spider man f1.jpg','spider man b1.jpg','spider man f2.jpg','spider man b2.jpg'], bg:'linear-gradient(135deg,#250d12,#1a0a0e)', colors:HOODIE_COLORS, sizes:['M','L','XL','XXL'] },
  { id:2, name:'Gojo satoro', type:'HOODIES · dtf', cat:'Hoodies', price:549, badge:'New Winter', media:['gojo satoro f1.jpg','gojo satoro b1.jpg','gojo satoro f2.jpg','gojo satoro b2.jpg'], bg:'linear-gradient(135deg,#250d12,#1a0a0e)', colors:HOODIE_COLORS, sizes:['M','L','XL','XXL'] },
  { id:3, name:'Toji', type:'HOODIES · dtf', cat:'Hoodies', price:549, badge:'New Winter', media:['toji f1.jpg','toji b1.jpg','toji f2.jpg','toji b2.jpg'], bg:'linear-gradient(135deg,#250d12,#1a0a0e)', colors:HOODIE_COLORS, sizes:['M','L','XL','XXL'] },
  { id:4, name:'Eyes Never LIE', type:'HOODIES · dtf', cat:'Hoodies', price:549, badge:'New Winter', media:['FRONT 1 .jpg','BACK 1.jpg','FRONT 1..jpg','BACK 1..jpg'], bg:'linear-gradient(135deg,#250d12,#1a0a0e)', colors:HOODIE_COLORS, sizes:['M','L','XL','XXL'] },
  { id:5, name:'Flower Ending', type:'HOODIES · dtf', cat:'Hoodies', price:549, badge:'New Winter', media:['FRONT 2.jpg','BACK 2.jpg','FRONT 2..jpg','BACK 2..jpg'], bg:'linear-gradient(135deg,#250d12,#1a0a0e)', colors:HOODIE_COLORS, sizes:['M','L','XL','XXL'] },
  { id:6, name:'Ending Night', type:'HOODIES · dtf', cat:'Hoodies', price:549, badge:'New Winter', media:['the nigte f1.jpg','the nigte b1.jpg','the nigte f2.jpg','the nigte b2.jpg'], bg:'linear-gradient(135deg,#250d12,#1a0a0e)', colors:HOODIE_COLORS, sizes:['M','L','XL','XXL'] },
  { id:7, name:'Trust your Muse', type:'HOODIES · dtf', cat:'Hoodies', price:549, badge:'New Winter', media:['give flower f1.jpg','give flower b1.jpg','give flower f2.jpg','give flower b2.jpg'], bg:'linear-gradient(135deg,#250d12,#1a0a0e)', colors:HOODIE_COLORS, sizes:['M','L','XL','XXL'] },
  { id:8, name:'hodeei box fit', type:'HOODIES', cat:'Hoodies', price:499, badge:'New Winter', media:['Front Black Soled.jpg','Back Black Soled.jpg','Front Brgande Soled.jpg','Back brgande Soled.jpg'], bg:'linear-gradient(135deg,#250d12,#1a0a0e)', colors:HOODIE_COLORS, sizes:['M','L','XL','XXL'] },
  { id:9, name:'2 day and 1 night', type:'HOODIES', cat:'Hoodies', price:549, badge:'New Winter', media:['FRONT 2 DAY AND 1 NIGHT BLACK.jpg','BACK 2 DAY AND 1 NIGHT  BLACK.jpg','FRONT 2 DAY AND 1 NIGHT PERGANDE.jpg','BACK 2 DAY AND 1 NIGHT PERGANDE.jpg'], bg:'linear-gradient(135deg,#250d12,#1a0a0e)', colors:HOODIE_COLORS, sizes:['M','L','XL','XXL'] },
  { id:10, name:'The Mentalist', type:'HOODIES . dtf', cat:'Hoodies', price:549, badge:'New Winter', media:['Front The mentilst black.jpg','back The mentilst black.jpg','Front The mentilst brgande.jpg','back The mentilst brgande.jpg'], bg:'linear-gradient(135deg,#250d12,#1a0a0e)', colors:HOODIE_COLORS, sizes:['M','L','XL','XXL'] },
  { id:11, name:'Dr Doom', type:'HOODIES', cat:'Hoodies . dtf', price:549, badge:'New Winter', media:['front dr doom black.jpg','back dr doom black.jpg','Front dr doom brgande.jpg','back dr doom brgande.jpg'], bg:'linear-gradient(135deg,#250d12,#1a0a0e)', colors:HOODIE_COLORS, sizes:['M','L','XL','XXL'] },
  { id:12, name:'The Punisher', type:'HOODIES', cat:'Hoodies . dtf', price:549, badge:'New Winter', media:['front the punisher black.jpeg','back the punisher black.jpeg','front the punisher brgande.jpeg','back the punisher brgande.jpeg'], bg:'linear-gradient(135deg,#250d12,#1a0a0e)', colors:HOODIE_COLORS, sizes:['M','L','XL','XXL'] }
];

let cart = [];
let selectedSizes = {};
let selectedColors = {};
let currentProductIndex = null;
let activeCoupon = null;
let activeCheckoutId = null;
let activeOrderId = null;
let checkoutVersion = 0;
let checkoutSaveTimer = null;

const COUPON_CODES = {
  CUZY50: 50,
  CUZY100: 100
};

function createTrackingId(prefix) {
  const token = window.crypto?.randomUUID
    ? window.crypto.randomUUID()
    : `${Math.random().toString(36).slice(2)}${Math.random().toString(36).slice(2)}`;
  return `${prefix}-${Date.now()}-${token}`;
}

function getTrackingVisitorId() {
  let visitorId = sessionStorage.getItem('cuzyVisitorId');
  if (!visitorId) {
    visitorId = createTrackingId('visitor');
    sessionStorage.setItem('cuzyVisitorId', visitorId);
  }
  return visitorId;
}

function sendGoogleSheetsAction(payload, keepalive = false) {
  if (GOOGLE_SHEETS_WEB_APP_URL === 'PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE') {
    console.error('Google Sheets tracking is not configured.');
    return;
  }

  const options = {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload)
  };
  if (keepalive) options.keepalive = true;

  fetch(GOOGLE_SHEETS_WEB_APP_URL, options)
    .catch(error => console.error('Google Sheets tracking request failed:', error));
}

function getSavedCheckoutStatus(checkoutId) {
  return new Promise((resolve, reject) => {
    const callbackName = `__cuzyCheckoutStatus_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const statusScript = document.createElement('script');
    let completed = false;
    const cleanup = () => {
      clearTimeout(timeout);
      statusScript.remove();
      delete window[callbackName];
    };
    const finish = (error, result) => {
      if (completed) return;
      completed = true;
      cleanup();
      if (error) reject(error);
      else resolve(result);
    };
    const timeout = setTimeout(() => finish(new Error('Checkout status request timed out.')), 5000);

    window[callbackName] = result => {
      if (!result || !result.ok) {
        finish(new Error('Checkout status request was rejected.'));
        return;
      }
      finish(null, result);
    };
    statusScript.onerror = () => finish(new Error('Checkout status request failed to load.'));
    statusScript.onload = () => {
      if (!completed) finish(new Error('Checkout status callback was not received.'));
    };

    const statusUrl = new URL(GOOGLE_SHEETS_WEB_APP_URL);
    statusUrl.searchParams.set('action', 'checkout_status');
    statusUrl.searchParams.set('checkoutId', checkoutId);
    statusUrl.searchParams.set('callback', callbackName);
    statusScript.src = statusUrl.toString();
    document.head.appendChild(statusScript);
  });
}

async function verifySavedOrder(checkoutId) {
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const result = await getSavedCheckoutStatus(checkoutId);
      if (result.status === 'submitted') return true;
    } catch (error) {
      console.error('Could not verify the order in Google Sheets:', error);
    }
    if (attempt < 3) await new Promise(resolve => setTimeout(resolve, 500));
  }
  return false;
}

function getTrackingProducts(items) {
  return items.map(item => ({
    id: String(item.id),
    name: item.name,
    size: item.size || '',
    color: item.color?.name || item.color || '',
    quantity: Number(item.qty || item.quantity || 1),
    price: Number(item.price)
  }));
}

function recordActivityEvent(eventName, items = [], value = 0, checkoutId = activeCheckoutId, details = '', keepalive = false) {
  sendGoogleSheetsAction({
    action: 'activity_event',
    eventId: createTrackingId('event'),
    eventName,
    visitorId: getTrackingVisitorId(),
    checkoutId: checkoutId || '',
    products: getTrackingProducts(items),
    value: Number(value) || 0,
    page: window.location.pathname.slice(0, 300),
    details
  }, keepalive);
}

function saveCheckoutDraft(status = 'in_progress', keepalive = false) {
  if (!activeCheckoutId || cart.length === 0) return;

  const customer = {
    name: document.getElementById('custName').value.trim(),
    phone: document.getElementById('custPhone').value.trim(),
    governorate: document.getElementById('custGov').value,
    address: document.getElementById('custAddress').value.trim(),
    notes: document.getElementById('custNotes').value.trim()
  };
  const subtotal = cart.reduce((sum, item, index) => sum + getCartItemPricing(item, index).subtotal, 0);
  const shippingFee = customer.governorate ? getShippingFee(customer.governorate) : 0;

  checkoutVersion += 1;
  sendGoogleSheetsAction({
    action: 'checkout_draft',
    checkoutId: activeCheckoutId,
    version: checkoutVersion,
    status,
    visitorId: getTrackingVisitorId(),
    customer,
    items: getTrackingProducts(cart),
    subtotal,
    shippingFee,
    total: subtotal + shippingFee,
    lastEvent: status === 'abandoned' ? 'CheckoutAbandoned' : 'CheckoutDetailsUpdated'
  }, keepalive);
}

function scheduleCheckoutDraftSave() {
  if (!activeCheckoutId) return;
  if (checkoutSaveTimer) clearTimeout(checkoutSaveTimer);
  checkoutSaveTimer = setTimeout(() => {
    checkoutSaveTimer = null;
    saveCheckoutDraft('in_progress');
    recordActivityEvent('CheckoutDetailsUpdated', cart, getCartTotal());
  }, 700);
}

function abandonActiveCheckout() {
  if (!activeCheckoutId) return;
  if (checkoutSaveTimer) {
    clearTimeout(checkoutSaveTimer);
    checkoutSaveTimer = null;
  }
  saveCheckoutDraft('abandoned', true);
  recordActivityEvent('CheckoutAbandoned', cart, getCartTotal(), activeCheckoutId, '', true);
}

function trackTikTokEvent(eventName, items, value) {
  recordActivityEvent(eventName, items, value);
  if (typeof window.ttq?.track !== 'function') return;
  window.ttq.track(eventName, {
    contents: items.map(({ id, name, price, qty }) => ({
      content_id: String(id),
      content_type: 'product',
      content_name: name,
      quantity: qty,
      price
    })),
    value,
    currency: 'EGP'
  });
}

function getProductImages(product) {
  return getProductMedia(product).filter(item => item.type === 'image').map(item => item.src);
}

function getProductMedia(product) {
  const files = Array.isArray(product.media)
    ? product.media
    : (Array.isArray(product.images) ? product.images : (product.image ? [product.image] : []));
  const firstImage = files.find(file => {
    if (typeof file === 'object') return file.type === 'image';
    const extension = String(file).split('.').pop().toLowerCase();
    return !['mp4', 'webm', 'ogg', 'mov'].includes(extension);
  });
  const poster = typeof firstImage === 'object' ? firstImage.src : firstImage;

  return files.map(file => {
    if (typeof file === 'object') {
      return file;
    }

    const extension = String(file).split('.').pop().toLowerCase().split(/[?#]/)[0];
    const isVideo = ['mp4', 'webm', 'ogg', 'mov'].includes(extension);
    return {
      type: isVideo ? 'video' : 'image',
      src: file,
      poster: isVideo ? poster : undefined
    };
  });
}

function getProductMediaForColor(product, colorName) {
  if (!product || !Array.isArray(product.media) || product.media.length < 4) {
    return getProductMedia(product);
  }

  const normalizedColor = String(colorName || '').toLowerCase();
  const useBurgundy = normalizedColor.includes('برجاندى') || normalizedColor.includes('burgundy');
  const files = useBurgundy ? product.media.slice(2, 4) : product.media.slice(0, 2);

  return getProductMedia({ ...product, media: files });
}

function getSelectedProductMedia(productIndex) {
  const product = PRODUCTS[productIndex];
  const colorName = selectedColors[productIndex]?.name;
  return getProductMediaForColor(product, colorName);
}

function getProductDescription(product) {
  return product.description || 'قطعة Streetwear مريحة بتصميم عصري وجودة عالية، مناسبة للاستخدام اليومي ومناسبة لمختلف الأوقات.';
}

const COLOR_NAMES = {
  '#0d0508': 'أسود',
  '#050505': 'أسود داكن',
  '#fffafc': 'أبيض',
  '#f5f0eb': 'اوف وايت',
  '#fff09e': 'بيج',
  '#ff0000': 'أحمر',
  '#8b0032': 'برجاندى'
};

function getColorOptions(product) {
  return (product.colors || []).map(color => {
    if (typeof color === 'object') {
      return {
        name: color.name || COLOR_NAMES[String(color.value || '').toLowerCase()] || 'لون المنتج',
        value: color.value || color.hex || '#0d0508'
      };
    }

    return {
      name: COLOR_NAMES[String(color).toLowerCase()] || 'لون المنتج',
      value: color
    };
  });
}

function renderColorOptions(product, productIndex = null, modal = false) {
  return getColorOptions(product).map(color => `
    <button type="button"
      class="color-option ${productIndex !== null && selectedColors[productIndex]?.name === color.name ? 'selected' : ''}"
      title="${color.name}"
      onclick="${productIndex !== null
        ? `selectProductColor(${productIndex}, '${color.name.replace(/'/g, "\\'")}', '${color.value}', this, ${modal ? 'true' : 'false'}, event)`
        : 'return false'}">
      <span class="color-dot" style="background:${color.value};${color.value.toLowerCase() === '#f5f0eb' ? 'border-color:#555' : ''}"></span>
      <span class="color-name">${color.name}</span>
    </button>
  `).join('');
}

function setupLazyImage(shell) {
  if (!shell) return;
  const img = shell.querySelector('img');
  if (!img) return;

  const markLoaded = () => {
    shell.classList.remove('error');
    shell.classList.add('loaded');
  };
  const markError = () => {
    shell.classList.remove('loaded');
    shell.classList.add('error');
  };

  if (img.complete) {
    img.naturalWidth ? markLoaded() : markError();
  } else {
    img.addEventListener('load', markLoaded, { once: true });
    img.addEventListener('error', markError, { once: true });
  }
}

function setupProductCardHover(card, product) {
  if (!card || !product) return;
  const img = card.querySelector('.product-card-img');
  const productIndex = Number(card.dataset.productIndex);
  if (!img) return;

  card.addEventListener('mouseenter', () => {
    const images = getProductMediaForColor(product, selectedColors[productIndex]?.name);
    const imageSources = images.filter(item => item.type === 'image').map(item => item.src);
    const backImage = imageSources[1];
    if (!backImage) return;
    img.classList.add('switching');
    requestAnimationFrame(() => {
      img.src = backImage;
      img.classList.remove('switching');
    });
  });

  card.addEventListener('mouseleave', () => {
    const images = getProductMediaForColor(product, selectedColors[productIndex]?.name);
    const imageSources = images.filter(item => item.type === 'image').map(item => item.src);
    const frontImage = imageSources[0];
    if (!frontImage) return;
    img.classList.add('switching');
    requestAnimationFrame(() => {
      img.src = frontImage;
      img.classList.remove('switching');
    });
  });
}

function renderProducts(filter='الكل') {
  const grid = document.getElementById('productsGrid');
  const filtered = filter === 'الكل' ? PRODUCTS : PRODUCTS.filter(p => p.cat === filter);
  grid.innerHTML = filtered.map(p => {
    const productIndex = PRODUCTS.indexOf(p);
    const outOfStock = p.badge?.trim().toLowerCase() === 'out of stock';
    const mainImage = getProductImages(p)[0] || '';
    return `
    <div class="product-card" data-id="${p.id}" data-product-index="${productIndex}" onclick="openProductModal(${productIndex}, event)">
      <div class="product-img lazy-image-shell" style="background:${p.bg}">
        ${p.badge ? `<div class="product-badge">${p.badge}</div>` : ''}
        <div class="image-loader" aria-hidden="true"><span></span></div>
        <img class="product-card-img" src="${mainImage}" alt="${p.name}" loading="lazy" decoding="async">
      </div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-type">${p.type}</div>
        <div class="colors-row">
          ${renderColorOptions(p, productIndex)}
        </div>
        <div class="size-row" id="sizes-${productIndex}">
          ${p.sizes.map(s => `<button class="size-btn" ${outOfStock ? 'disabled' : ''} onclick="selectSize(${productIndex},'${s}',this,event)">${s}</button>`).join('')}
        </div>
        ${p.cat === 'Hoodies' ? `<button type="button" class="size-guide-link" onclick="openSizeGuide(event)">📏 تأكد من المقاسات</button>` : ''}
        <div class="product-footer">
          <div class="product-price">${p.price} <span class="curr">EGP</span></div>
          <button class="add-btn" ${outOfStock ? 'disabled' : ''} onclick="addToCart(${productIndex}, event)">${outOfStock ? 'نفد من المخزون' : '+ أضف للسلة'}</button>
        </div>
      </div>
    </div>
  `;
  }).join('');
  grid.querySelectorAll('.lazy-image-shell').forEach(setupLazyImage);
  grid.querySelectorAll('.product-card').forEach(card => {
    const productIndex = Number(card.dataset.productIndex);
    setupProductCardHover(card, PRODUCTS[productIndex]);
  });
}

function filterProducts(cat, btn) {
  renderProducts(cat);
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
  recordActivityEvent('CategorySelected', [], 0, null, cat);
}

function openSizeGuide(event) {
  if (event) event.stopPropagation();
  window.open('cuzy_crewz_size_guide.html#hoodie', '_blank', 'noopener');
}

function openProductModal(productIndex, event) {
  if (event) event.stopPropagation();
  const product = PRODUCTS[productIndex];
  if (!product) return;

  currentProductIndex = productIndex;
  const outOfStock = product.badge?.trim().toLowerCase() === 'out of stock';
  document.getElementById('productModalType').textContent = product.type;
  document.getElementById('productModalName').textContent = product.name;
  document.getElementById('productModalPrice').textContent = `${product.price} EGP`;
  document.getElementById('productModalDescription').textContent = getProductDescription(product);

  const media = getSelectedProductMedia(productIndex);
  const mainShell = document.getElementById('productMainShell');
  const mainImage = document.getElementById('productMainImage');
  const mainVideo = document.getElementById('productMainVideo');
  mainShell.classList.remove('loaded', 'error');
  mainImage.removeAttribute('src');
  mainVideo.pause();
  mainVideo.removeAttribute('src');
  mainVideo.hidden = true;
  mainImage.alt = product.name;

  const thumbnails = document.getElementById('productThumbnails');
  thumbnails.innerHTML = media.map((item, mediaIndex) => `
    <button class="product-thumb ${mediaIndex === 0 ? 'active' : ''}" type="button"
      onclick="setProductMedia(${productIndex}, ${mediaIndex}, this)" aria-label="${item.type === 'video' ? 'فيديو' : 'صورة'} ${mediaIndex + 1}">
      ${item.type === 'video'
        ? `<video src="${item.src}" muted preload="metadata" ${item.poster ? `poster="${item.poster}"` : ''}></video><span class="video-play-icon">▶</span>`
        : `<img src="${item.src}" alt="${product.name} - ${mediaIndex + 1}" loading="lazy" decoding="async">`}
    </button>
  `).join('');

  setProductMedia(productIndex, 0, thumbnails.querySelector('.product-thumb'));

  document.getElementById('productModalSizes').innerHTML = product.sizes.map(size => `
    <button type="button" class="size-btn ${selectedSizes[productIndex] === size ? 'selected' : ''}"
      ${outOfStock ? 'disabled' : ''} onclick="selectModalSize(${productIndex}, '${size}', this)">${size}</button>
  `).join('');
  document.getElementById('productModalSizeGuide').style.display = product.cat === 'Hoodies' ? '' : 'none';
  document.getElementById('productModalColors').innerHTML = renderColorOptions(product, productIndex, true);

  const addButton = document.getElementById('productModalAdd');
  addButton.disabled = outOfStock;
  addButton.textContent = outOfStock ? 'نفد من المخزون' : 'أضف للسلة';
  addButton.onclick = () => addModalProductToCart(productIndex);

  document.getElementById('productModal').classList.add('open');
  document.getElementById('productModal').setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  history.replaceState(null, '', `#product-${productIndex + 1}`);
  trackTikTokEvent('ViewContent', [{ ...product, qty: 1 }], product.price);
}

function setProductMedia(productIndex, mediaIndex, button) {
  const product = PRODUCTS[productIndex];
  if (!product || !button) return;
  const media = getSelectedProductMedia(productIndex);
  const item = media[mediaIndex];
  if (!item) return;
  const mainShell = document.getElementById('productMainShell');
  const mainImage = document.getElementById('productMainImage');
  const mainVideo = document.getElementById('productMainVideo');
  mainShell.classList.remove('loaded', 'error');

  if (item.type === 'video') {
    mainImage.hidden = true;
    mainVideo.hidden = false;
    mainVideo.poster = item.poster || getProductImages(product)[0] || '';
    mainVideo.src = item.src;
    mainVideo.load();
    mainShell.classList.add('loaded');
  } else {
    mainVideo.pause();
    mainVideo.hidden = true;
    mainVideo.removeAttribute('src');
    mainImage.hidden = false;
    mainImage.src = item.src;
    setupLazyImage(mainShell);
  }

  document.querySelectorAll('.product-thumb').forEach(thumb => thumb.classList.remove('active'));
  button.classList.add('active');
}

function selectModalSize(productIndex, size, button) {
  selectedSizes[productIndex] = size;
  document.querySelectorAll('#productModalSizes .size-btn').forEach(btn => btn.classList.remove('selected'));
  button.classList.add('selected');
  const product = PRODUCTS[productIndex];
  if (product) recordActivityEvent('ProductVariantSelected', [{ ...product, size, color: selectedColors[productIndex], qty: 1 }], product.price, null, `size:${size}`);
}

function selectProductColor(productIndex, name, value, button, modal, event) {
  if (event) event.stopPropagation();
  selectedColors[productIndex] = { name, value };

  const containerSelector = modal ? '#productModalColors' : `#sizes-${productIndex}`;
  const container = modal
    ? document.getElementById('productModalColors')
    : button.closest('.product-card')?.querySelector('.colors-row');

  if (container) {
    container.querySelectorAll('.color-option').forEach(option => option.classList.remove('selected'));
  }
  button.classList.add('selected');

  const card = button.closest('.product-card');
  if (card) {
    const cardImage = card.querySelector('.product-card-img');
    const selectedMedia = getProductMediaForColor(PRODUCTS[productIndex], name)
      .filter(item => item.type === 'image');
    if (cardImage && selectedMedia[0]) cardImage.src = selectedMedia[0].src;
  }

  if (modal) {
    const media = getProductMediaForColor(PRODUCTS[productIndex], name);
    const thumbnails = document.getElementById('productThumbnails');
    thumbnails.innerHTML = media.map((item, mediaIndex) => `
      <button class="product-thumb ${mediaIndex === 0 ? 'active' : ''}" type="button"
        onclick="setProductMedia(${productIndex}, ${mediaIndex}, this)" aria-label="${item.type === 'video' ? 'فيديو' : 'صورة'} ${mediaIndex + 1}">
        ${item.type === 'video'
          ? `<video src="${item.src}" muted preload="metadata" ${item.poster ? `poster="${item.poster}"` : ''}></video><span class="video-play-icon">▶</span>`
          : `<img src="${item.src}" alt="${PRODUCTS[productIndex].name} - ${mediaIndex + 1}" loading="lazy" decoding="async">`}
      </button>
    `).join('');
    setProductMedia(productIndex, 0, thumbnails.querySelector('.product-thumb'));
  }
  const product = PRODUCTS[productIndex];
  if (product) {
    recordActivityEvent('ProductVariantSelected', [{
      ...product,
      size: selectedSizes[productIndex] || '',
      color: selectedColors[productIndex],
      qty: 1
    }], product.price, null, `color:${name}`);
  }
}

function addModalProductToCart(productIndex) {
  const size = selectedSizes[productIndex];
  if (!size) {
    const sizes = document.getElementById('productModalSizes');
    sizes.style.outline = '1px solid #C41E3A';
    setTimeout(() => sizes.style.outline = '', 1200);
    return;
  }
  if (!selectedColors[productIndex]) {
    const colors = document.getElementById('productModalColors');
    colors.style.outline = '1px solid #C41E3A';
    setTimeout(() => colors.style.outline = '', 1200);
    return;
  }
  addToCart(productIndex);
  closeProductModal();
}

function closeProductModal() {
  document.getElementById('productModal').classList.remove('open');
  document.getElementById('productModal').setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  currentProductIndex = null;
  if (location.hash.startsWith('#product-')) history.replaceState(null, '', location.pathname + location.search);
}

function selectSize(productIndex, size, btn, event) {
  if (event) event.stopPropagation();
  const product = PRODUCTS[productIndex];
  if (!product || product.badge?.trim().toLowerCase() === 'out of stock') return;
  selectedSizes[productIndex] = size;
  document.querySelectorAll(`#sizes-${productIndex} .size-btn`).forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  recordActivityEvent('ProductVariantSelected', [{
    ...product,
    size,
    color: selectedColors[productIndex],
    qty: 1
  }], product.price, null, `size:${size}`);
}

function addToCart(productIndex, event) {
  if (event) event.stopPropagation();
  const p = PRODUCTS[productIndex];
  if (!p || p.badge?.trim().toLowerCase() === 'out of stock') return;
  const size = selectedSizes[productIndex];
  if (!size) {
    document.getElementById('sizes-'+productIndex).style.outline = '1px solid #C41E3A';
    setTimeout(() => document.getElementById('sizes-'+productIndex).style.outline = '', 1200);
    return;
  }
  const color = selectedColors[productIndex];
  if (!color) {
    const card = document.querySelector(`.product-card[data-id="${p.id}"]`);
    const colorsRow = card?.querySelector('.colors-row');
    if (colorsRow) {
      colorsRow.style.outline = '1px solid #C41E3A';
      setTimeout(() => colorsRow.style.outline = '', 1200);
    }
    return;
  }
  const existing = cart.find(i => i.productIndex === productIndex && i.size === size && i.color?.name === color.name);
  if (existing) { existing.qty++; } else { cart.push({ ...p, productIndex, size, color, qty:1 }); }
  trackTikTokEvent('AddToCart', [{ ...p, size, color, qty: 1 }], p.price);
  updateCartUI();
  openCart();
}

function updateCartUI() {
  const total = getCartTotal();
  const count = cart.reduce((s,i) => s + i.qty, 0);
  document.getElementById('cartCountBadge').textContent = count;
  document.getElementById('cartTotal').textContent = total;
  updateCouponMessage();
  updateShippingProgress();
  updateHoodieProgress();
  const itemsEl = document.getElementById('cartItems');
  if (cart.length === 0) {
    itemsEl.innerHTML = '<div class="cart-empty"><span style="font-size:2.5rem">🛒</span><span>السلة فاضية — ابدأ تتسوق!</span></div>';
    return;
  }
  itemsEl.innerHTML = cart.map((item,idx) => {
    const pricing = getCartItemPricing(item, idx);
    const discountedText = pricing.discountedQty
      ? `<div class="cart-item-discount">خصم 50% على القطعة الرابعة</div>`
      : '';
    const priceText = pricing.discountedQty
      ? `<del>${item.price * item.qty} EGP</del><span>${pricing.subtotal} EGP</span>`
      : `<span>${pricing.subtotal} EGP</span>`;
    return `
    <div class="cart-item">
      <div class="cart-item-icon"><img src="${getProductImages(item)[0] || ''}" alt="${item.name}"></div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-meta">المقاس: ${item.size} · اللون: ${item.color?.name || 'غير محدد'}</div>
        ${discountedText}
        <div class="cart-qty">
          <button class="qty-btn" onclick="changeQty(${idx},-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${idx},1)">+</button>
        </div>
        <div class="cart-item-price">${priceText}</div>
      </div>
      <button class="cart-item-remove" onclick="removeItem(${idx})">🗑</button>
    </div>`;
  }).join('');
}

function getCartItemPricing(item, itemIndex) {
  let hoodieUnitsBeforeItem = 0;
  for (let index = 0; index < itemIndex; index++) {
    if (cart[index].cat === 'Hoodies') hoodieUnitsBeforeItem += cart[index].qty;
  }

  if (item.cat !== 'Hoodies') {
    return { subtotal: item.price * item.qty, discountedQty: 0 };
  }

  const fourthUnitOffset = 4 - hoodieUnitsBeforeItem;
  const discountedQty = fourthUnitOffset >= 1 && fourthUnitOffset <= item.qty ? 1 : 0;
  const subtotal = (item.price * item.qty) - (discountedQty * item.price * 0.5);
  return { subtotal, discountedQty };
}

function getCartTotal() {
  const subtotal = cart.reduce((total, item, index) => {
    return total + getCartItemPricing(item, index).subtotal;
  }, 0);
  const couponDiscount = getActiveCouponDiscount(subtotal);
  return Math.max(subtotal - couponDiscount, 0);
}

function getShippingFee(governorate) {
  const quantity = cart.reduce((count, item) => count + item.qty, 0);
  if (quantity > 2) return 0;
  if (['القاهرة', 'الجيزة'].includes(governorate)) return 65;

  const upperEgyptGovernorates = [
    'الفيوم',
    'بني سويف',
    'المنيا',
    'أسيوط',
    'سوهاج',
    'قنا',
    'الأقصر',
    'أسوان',
    'الوادي الجديد'
  ];

  return upperEgyptGovernorates.includes(governorate) ? 85 : 70;
}

function updateOrderSummary() {
  const governorate = document.getElementById('custGov').value;
  const shippingFee = getShippingFee(governorate);
  const total = getCartTotal() + shippingFee;
  const subtotal = cart.reduce((sum, item, index) => sum + getCartItemPricing(item, index).subtotal, 0);
  const couponDiscount = getActiveCouponDiscount(subtotal);
  document.getElementById('orderSummaryItems').innerHTML = cart.map((item, index) => {
    const pricing = getCartItemPricing(item, index);
    const discountLabel = pricing.discountedQty ? ' — خصم 50% على قطعة واحدة' : '';
    return `<div class="order-summary-item"><span>${item.name} (${item.size} - ${item.color?.name || 'غير محدد'}) ×${item.qty}${discountLabel}</span><span>${pricing.subtotal} EGP</span></div>`;
  }).join('') + (couponDiscount ? `<div class="order-summary-item coupon-summary"><span>كود الخصم (${activeCoupon.code})</span><span>-${couponDiscount} EGP</span></div>` : '');
  document.getElementById('orderSummaryShipping').textContent = governorate
    ? (shippingFee ? `${shippingFee} EGP` : 'مجاني')
    : 'اختر المحافظة';
  document.getElementById('orderSummaryTotal').textContent = governorate ? total + ' EGP' : 'اختر المحافظة';
}

function getActiveCouponDiscount(subtotal = null) {
  if (!activeCoupon) return 0;
  const cartSubtotal = subtotal ?? cart.reduce((total, item, index) => {
    return total + getCartItemPricing(item, index).subtotal;
  }, 0);
  return Math.min(activeCoupon.amount, cartSubtotal);
}

function applyCoupon() {
  const input = document.getElementById('couponCode');
  const message = document.getElementById('couponMessage');
  if (!input || !message) return;

  const code = input.value.trim().toUpperCase();
  if (!code) {
    message.className = 'coupon-message error';
    message.textContent = 'اكتب كود الخصم أولاً';
    return;
  }

  const discount = COUPON_CODES[code];
  if (!discount) {
    activeCoupon = null;
    message.className = 'coupon-message error';
    message.textContent = 'الكود غير صحيح';
    updateCartUI();
    return;
  }

  activeCoupon = { code, amount: discount };
  input.value = code;
  message.className = 'coupon-message success';
  message.textContent = `تم تطبيق خصم ${discount} جنيه`;
  recordActivityEvent('CouponApplied', cart, getCartTotal(), null, code);
  updateCartUI();
}

function removeCoupon() {
  const removedCode = activeCoupon?.code;
  activeCoupon = null;
  const input = document.getElementById('couponCode');
  const message = document.getElementById('couponMessage');
  if (input) input.value = '';
  if (message) {
    message.className = 'coupon-message';
    message.textContent = '';
  }
  if (removedCode) recordActivityEvent('CouponRemoved', cart, getCartTotal(), null, removedCode);
  updateCartUI();
}

function updateCouponMessage() {
  const message = document.getElementById('couponMessage');
  if (!message) return;
  if (activeCoupon) {
    message.className = 'coupon-message success';
    message.innerHTML = `تم تطبيق خصم ${activeCoupon.amount} جنيه <button type="button" class="coupon-remove" onclick="removeCoupon()">إلغاء</button>`;
  } else if (!message.textContent.includes('غير صحيح') && !message.textContent.includes('اكتب كود')) {
    message.className = 'coupon-message';
    message.textContent = '';
  }
}

function updateHoodieProgress() {
  const hoodieCount = cart
    .filter(item => item.cat === 'Hoodies')
    .reduce((sum, item) => sum + item.qty, 0);
  const target = 4;
  const remaining = Math.max(target - hoodieCount, 0);
  const progress = Math.min(hoodieCount / target, 1);
  const progressElement = document.getElementById('hoodieProgress');
  const fillElement = document.getElementById('hoodieProgressFill');
  const textElement = document.getElementById('hoodieProgressText');

  if (!progressElement || !fillElement || !textElement) return;

  fillElement.style.width = `${progress * 100}%`;
  progressElement.classList.toggle('achieved', remaining === 0);

  if (remaining === 0) {
    textElement.textContent = '🎉 تمام! القطعة الرابعة عليها خصم 50%';
  } else if (hoodieCount === 0) {
    textElement.textContent = 'أضف 4 هوديز للسلة لتطبيق خصم 50% على القطعة الرابعة';
  } else {
    textElement.textContent = `أضف ${remaining} ${remaining === 1 ? 'هودي إضافي لتطبيق الخصم على القطعة الرابعة' : 'هوديز إضافيين لتطبيق الخصم على القطعة الرابعة'}`;
  }

  progressElement.classList.remove('progress-pop');
  void progressElement.offsetWidth;
  progressElement.classList.add('progress-pop');
}

function updateShippingProgress() {
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const target = 3;
  const remaining = Math.max(target - itemCount, 0);
  const progress = Math.min(itemCount / target, 1);
  const progressElement = document.getElementById('shippingProgress');
  const fillElement = document.getElementById('shippingProgressFill');
  const textElement = document.getElementById('shippingProgressText');

  if (!progressElement || !fillElement || !textElement) return;

  fillElement.style.width = `${progress * 100}%`;
  progressElement.classList.toggle('achieved', remaining === 0);

  if (remaining === 0) {
    textElement.textContent = '🎉 الشحن مجاني عند طلب أكثر من قطعتين';
  } else {
    const neededItems = remaining === 1 ? 'قطعة واحدة' : remaining === 2 ? 'قطعتين' : `${remaining} قطع`;
    textElement.textContent = `أضف ${neededItems} للحصول على شحن مجاني`;
  }

  progressElement.classList.remove('progress-pop');
  void progressElement.offsetWidth;
  progressElement.classList.add('progress-pop');
}

function changeQty(idx, delta) {
  const item = cart[idx];
  if (!item) return;
  cart[idx].qty += delta;
  const removed = cart[idx].qty <= 0;
  if (removed) cart.splice(idx, 1);
  const trackedItem = removed ? { ...item, qty: 1 } : item;
  recordActivityEvent(removed ? 'RemoveFromCart' : 'ChangeQuantity', [trackedItem], trackedItem.price * trackedItem.qty);
  updateCartUI();
}
function removeItem(idx) {
  const [item] = cart.splice(idx, 1);
  if (item) recordActivityEvent('RemoveFromCart', [item], item.price * item.qty);
  updateCartUI();
}

function openCart() { document.getElementById('cartSidebar').classList.add('open'); document.getElementById('cartOverlay').classList.add('open'); }
function closeCart() { document.getElementById('cartSidebar').classList.remove('open'); document.getElementById('cartOverlay').classList.remove('open'); }

function openOrderModal() {
  if (cart.length === 0) return;
  if (!activeCheckoutId) {
    activeCheckoutId = createTrackingId('checkout');
    checkoutVersion = 0;
  }
  closeCart();
  updateOrderSummary();
  document.getElementById('modalBody').style.display = '';
  document.getElementById('successScreen').classList.remove('show');
  document.getElementById('orderModal').classList.add('open');
  saveCheckoutDraft('in_progress');
  trackTikTokEvent('InitiateCheckout', cart, getCartTotal());
}
function closeOrderModal() {
  abandonActiveCheckout();
  activeCheckoutId = null;
  activeOrderId = null;
  checkoutVersion = 0;
  document.getElementById('orderModal').classList.remove('open');
}

async function submitOrder() {
  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const gov = document.getElementById('custGov').value;
  const address = document.getElementById('custAddress').value.trim();
  const notes = document.getElementById('custNotes').value.trim();
  if (!name || !phone || !gov || !address) {
    saveCheckoutDraft('in_progress');
    alert('من فضلك اكمل جميع البيانات المطلوبة (*)');
    return;
  }
  if (GOOGLE_SHEETS_WEB_APP_URL === 'PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE') {
    alert('قبل استقبال الطلبات، اربط الموقع بـ Google Sheets حسب ملف google-sheets-setup.txt.');
    return;
  }

  const total = getCartTotal();
  const subtotal = cart.reduce((sum, item, index) => sum + getCartItemPricing(item, index).subtotal, 0);
  const couponDiscount = getActiveCouponDiscount(subtotal);
  const shippingFee = getShippingFee(gov);
  const orderTotal = total + shippingFee;
  if (!activeCheckoutId) activeCheckoutId = createTrackingId('checkout');
  if (!activeOrderId) activeOrderId = `CC-${Date.now()}`;
  const submitButton = document.querySelector('.submit-order-btn');
  const originalButtonText = submitButton.textContent;
  submitButton.disabled = true;
  submitButton.textContent = '⏳ جاري حفظ الطلب...';

  const order = {
    orderId: activeOrderId,
    checkoutId: activeCheckoutId,
    checkoutVersion: checkoutVersion + 1,
    visitorId: getTrackingVisitorId(),
    customer: { name, phone, governorate: gov, address, notes },
    items: cart.map(({ id, name, size, color, price, qty }) => ({
      id, name, size, color: color?.name || 'غير محدد', price, quantity: qty
    })),
    subtotal,
    coupon: activeCoupon ? activeCoupon.code : '',
    couponDiscount,
    shippingFee,
    paymentMethod: 'الدفع عند الاستلام',
    total: orderTotal
  };

  let orderSaved = false;
  try {
    await fetch(GOOGLE_SHEETS_WEB_APP_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(order)
    });
    orderSaved = await verifySavedOrder(order.checkoutId);
  } catch (error) {
    console.error('Google Sheets order submission failed:', error);
    alert('ماقدرناش نحفظ الطلب في Google Sheets. حاول تاني بعد التأكد من الاتصال.');
    return;
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = originalButtonText;
  }

  if (!orderSaved) {
    recordActivityEvent('OrderStatusCheckFailed', cart, orderTotal, order.checkoutId, '', true);
    alert('مش قادرين نأكد تسجيل الطلب في الشيت دلوقتي. بياناتك والسلة لسه موجودين؛ حاول تاني بعد شوية.');
    return;
  }

  trackTikTokEvent('PlaceAnOrder', cart, orderTotal);
  document.getElementById('successOrderId').textContent = order.orderId;
  document.getElementById('modalBody').style.display = 'none';
  document.getElementById('successScreen').classList.add('show');
  activeCheckoutId = null;
  activeOrderId = null;
  checkoutVersion = 0;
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
  recordActivityEvent('DesignRequestSubmitted', [], 0, null, '', true);
  window.open(waUrl, '_blank');
}

function subscribeNewsletter() {
  const emailInput = document.getElementById('newsletterEmail');
  const btn = document.getElementById('newsletterBtn');
  const msg = document.getElementById('newsletterMsg');
  const email = emailInput.value.trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.style.color = '#ff6b6b'; msg.textContent = '⚠️ من فضلك ادخل إيميل صحيح.'; return; }
  if (!window.emailjs) {
    msg.style.color = '#ff6b6b';
    msg.textContent = '❌ خدمة الاشتراك غير متاحة حالياً. حاول تاني بعد شوية.';
    return;
  }
  btn.disabled = true;
  btn.textContent = '⏳ جاري الإرسال...';
  msg.textContent = '';
  emailjs.send('service_60c7jn3', 'template_4cddpqj', { email: email, to_email: 'cuzycrewz@gmail.com', subscriber_email: email, message: 'اشتراك جديد في النيوزليتر من: ' + email, })
  .then(() => { recordActivityEvent('NewsletterSubscribed'); msg.style.color = '#4ade80'; msg.textContent = '✅ تم الاشتراك بنجاح! هنبعتلك أحدث العروض.'; emailInput.value = ''; btn.textContent = '✓ تم'; btn.style.background = '#4ade80'; btn.style.color = '#0d0508'; })
  .catch((err) => { console.error('EmailJS error:', err); msg.style.color = '#ff6b6b'; msg.textContent = '❌ حصل خطأ، حاول تاني بعد شوية.'; btn.disabled = false; btn.textContent = 'اشترك'; });
}

document.getElementById('designRequestForm').addEventListener('submit', submitDesignRequest);
document.getElementById('custGov').addEventListener('change', updateOrderSummary);
document.querySelectorAll('#orderModal .form-input, #custGov').forEach(field => {
  field.addEventListener('input', scheduleCheckoutDraftSave);
  field.addEventListener('change', scheduleCheckoutDraftSave);
});

renderProducts();
updateCartUI();
recordActivityEvent('PageView');
document.querySelectorAll('a[href^="#"]').forEach(a => { a.addEventListener('click', e => { const t = document.querySelector(a.getAttribute('href')); if (t) { e.preventDefault(); t.scrollIntoView({ behavior:'smooth' }); } }); });
document.querySelectorAll('a[href^="https://wa.me/"]').forEach(link => {
  link.addEventListener('click', () => recordActivityEvent('WhatsAppClick', [], 0, null, '', true));
});
document.getElementById('orderModal').addEventListener('click', function(e) { if (e.target === this) closeOrderModal(); });
window.addEventListener('pagehide', () => {
  if (activeCheckoutId && document.getElementById('orderModal').classList.contains('open')) {
    abandonActiveCheckout();
  }
});
function hidePageLoader() {
  const loader = document.getElementById('pageLoader');
  if (loader) {
    setTimeout(() => loader.classList.add('done'), 350);
  }
}

if (document.readyState === 'complete') {
  hidePageLoader();
} else {
  window.addEventListener('load', hidePageLoader, { once: true });
}

document.getElementById('productModal').addEventListener('click', function(event) {
  if (event.target === this) closeProductModal();
});

const couponInput = document.getElementById('couponCode');
if (couponInput) {
  couponInput.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
      event.preventDefault();
      applyCoupon();
    }
  });
}

document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape' && document.getElementById('productModal').classList.contains('open')) {
    closeProductModal();
  }
});

const productHashMatch = location.hash.match(/^#product-(\d+)$/);
if (productHashMatch) {
  const productIndex = Number(productHashMatch[1]) - 1;
  if (PRODUCTS[productIndex]) openProductModal(productIndex);
}