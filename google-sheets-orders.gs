const SPREADSHEET_ID = '1loHE5eZifS4iMNjqHdYIlUulmMcEn7LSBLUl2_u1z_A';
const ORDERS_SHEET_NAME = 'Orders';
const CHECKOUTS_SHEET_NAME = 'Checkouts';
const ACTIVITY_SHEET_NAME = 'Activity';

const ORDER_HEADERS = [
  'Order ID', 'Date', 'Customer name', 'Phone', 'Governorate',
  'Address', 'Notes', 'Items', 'Total (EGP)', 'Shipping (EGP)',
  'Checkout ID', 'Status', 'Subtotal (EGP)', 'Payment method'
];
const CHECKOUT_HEADERS = [
  'Checkout ID', 'Status', 'Started At', 'Updated At', 'Abandoned At',
  'Submitted At', 'Customer Name', 'Phone', 'Governorate', 'Address',
  'Notes', 'Items', 'Subtotal (EGP)', 'Shipping (EGP)', 'Total (EGP)',
  'Last Event', 'Visitor ID', 'Version'
];
const ACTIVITY_HEADERS = [
  'Event ID', 'Date', 'Event', 'Visitor ID', 'Checkout ID',
  'Products', 'Value (EGP)', 'Page', 'Details'
];
const ALLOWED_EVENTS = [
  'PageView', 'ViewContent', 'CategorySelected', 'AddToCart',
  'ProductVariantSelected', 'ChangeQuantity', 'RemoveFromCart',
  'CouponApplied', 'CouponRemoved', 'InitiateCheckout',
  'CheckoutDetailsUpdated', 'CheckoutAbandoned', 'PlaceAnOrder',
  'OrderStatusCheckFailed', 'DesignRequestSubmitted',
  'NewsletterSubscribed', 'WhatsAppClick'
];

function doPost(event) {
  try {
    if (!event || !event.postData || typeof event.postData.contents !== 'string') {
      throw new Error('Missing request body.');
    }
    if (event.postData.contents.length > 20000) {
      throw new Error('Request body is too large.');
    }

    const data = JSON.parse(event.postData.contents);
    if (data.action === 'activity_event') {
      saveActivityEvent(data);
    } else if (data.action === 'checkout_draft') {
      saveCheckoutDraft(data);
    } else {
      validateOrder(data);
      saveOrder(data);
    }

    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    console.error('Tracking data could not be saved:', error);
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: error.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(event) {
  const parameters = event && event.parameter ? event.parameter : {};
  const callback = parameters.callback;
  if (typeof callback !== 'string' || !/^[A-Za-z_$][A-Za-z0-9_$]{0,80}$/.test(callback)) {
    return ContentService.createTextOutput('Invalid callback.')
      .setMimeType(ContentService.MimeType.TEXT);
  }

  try {
    if (parameters.action !== 'checkout_status') throw new Error('Unsupported status request.');
    validateId(parameters.checkoutId, 'checkoutId');
    const status = getCheckoutStatus(parameters.checkoutId);
    return ContentService.createTextOutput(callback + '(' + JSON.stringify({ ok: true, status: status }) + ');')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  } catch (error) {
    console.error('Checkout status could not be read:', error);
    return ContentService.createTextOutput(callback + '(' + JSON.stringify({ ok: false }) + ');')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
}

function saveActivityEvent(data) {
  validateId(data.eventId, 'eventId');
  validateId(data.visitorId, 'visitorId');
  if (data.checkoutId) validateId(data.checkoutId, 'checkoutId');
  if (ALLOWED_EVENTS.indexOf(data.eventName) === -1) {
    throw new Error('Unsupported activity event.');
  }
  if (!Array.isArray(data.products) || data.products.length > 20) {
    throw new Error('Invalid activity products.');
  }
  if (!Number.isFinite(Number(data.value)) || Number(data.value) < 0) {
    throw new Error('Invalid activity value.');
  }
  if (typeof data.page !== 'string' || data.page.length > 300) {
    throw new Error('Invalid activity page.');
  }
  if (typeof data.details !== 'string' || data.details.length > 500) {
    throw new Error('Invalid activity details.');
  }

  const products = data.products.map(validateProduct).map(product => ({
    id: product.id,
    name: product.name,
    size: product.size,
    color: product.color,
    quantity: product.quantity,
    price: product.price
  }));

  withScriptLock(function () {
    const sheet = getSheetWithHeaders(ACTIVITY_SHEET_NAME, ACTIVITY_HEADERS);
    appendMappedRow(sheet, {
      'Event ID': data.eventId,
      'Date': new Date(),
      'Event': data.eventName,
      'Visitor ID': data.visitorId,
      'Checkout ID': data.checkoutId || '',
      'Products': JSON.stringify(products),
      'Value (EGP)': Number(data.value),
      'Page': data.page,
      'Details': data.details
    });
  });
}

function saveCheckoutDraft(data) {
  validateCheckout(data);
  withScriptLock(function () {
    upsertCheckout(data, data.status);
  });
}

function saveOrder(order) {
  validateOrder(order);
  withScriptLock(function () {
    if (order.checkoutId && getCheckoutStatus(order.checkoutId) === 'submitted') return;

    const sheet = getSheetWithHeaders(ORDERS_SHEET_NAME, ORDER_HEADERS);
    appendMappedRow(sheet, {
      'Order ID': order.orderId,
      'Date': new Date(),
      'Customer name': order.customer.name,
      'Phone': order.customer.phone,
      'Governorate': order.customer.governorate,
      'Address': order.customer.address,
      'Notes': order.customer.notes || '',
      'Items': describeOrderItems(order.items),
      'Total (EGP)': Number(order.total),
      'Shipping (EGP)': Number(order.shippingFee || 0),
      'Checkout ID': order.checkoutId || '',
      'Status': 'received',
      'Subtotal (EGP)': Number(order.subtotal || 0),
      'Payment method': order.paymentMethod || ''
    });

    if (order.checkoutId) {
      upsertCheckout({
        checkoutId: order.checkoutId,
        version: Number(order.checkoutVersion) || 0,
        visitorId: order.visitorId || '',
        customer: order.customer,
        items: order.items.map(function (item) {
          return {
            id: item.id,
            name: item.name,
            size: item.size,
            color: item.color || '',
            price: Number(item.price),
            quantity: Number(item.quantity)
          };
        }),
        subtotal: Number(order.subtotal || 0),
        shippingFee: Number(order.shippingFee || 0),
        total: Number(order.total),
        lastEvent: 'PlaceAnOrder'
      }, 'submitted');
    }
  });
}

function getCheckoutStatus(checkoutId) {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = spreadsheet.getSheetByName(CHECKOUTS_SHEET_NAME);
  if (!sheet || sheet.getLastRow() < 2) return 'not_found';

  const headers = getHeaders(sheet);
  const checkoutIdColumn = headers.indexOf('Checkout ID') + 1;
  const statusColumn = headers.indexOf('Status') + 1;
  if (!checkoutIdColumn || !statusColumn) return 'not_found';

  const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, headers.length).getValues();
  const checkout = rows.find(function (row) {
    return String(row[checkoutIdColumn - 1]) === checkoutId;
  });
  return checkout ? String(checkout[statusColumn - 1]) : 'not_found';
}

function upsertCheckout(data, status) {
  const sheet = getSheetWithHeaders(CHECKOUTS_SHEET_NAME, CHECKOUT_HEADERS);
  const headers = getHeaders(sheet);
  const checkoutIdColumn = headers.indexOf('Checkout ID') + 1;
  const lastRow = sheet.getLastRow();
  let rowNumber = 0;
  let previous = null;

  if (lastRow > 1) {
    const ids = sheet.getRange(2, checkoutIdColumn, lastRow - 1, 1).getValues();
    const index = ids.findIndex(function (row) {
      return String(row[0]) === data.checkoutId;
    });
    if (index !== -1) {
      rowNumber = index + 2;
      previous = sheet.getRange(rowNumber, 1, 1, headers.length).getValues()[0];
    }
  }

  const previousStatus = previous
    ? String(previous[headers.indexOf('Status')])
    : '';
  if (status !== 'submitted' && previousStatus === 'submitted') return;

  const versionColumn = headers.indexOf('Version');
  const previousVersion = previous ? Number(previous[versionColumn]) || 0 : 0;
  if (status !== 'submitted' && Number(data.version) <= previousVersion) return;

  const now = new Date();
  const customer = data.customer || {};
  const row = {
    'Checkout ID': data.checkoutId,
    'Status': status,
    'Started At': previous ? previous[headers.indexOf('Started At')] : now,
    'Updated At': now,
    'Abandoned At': status === 'abandoned' ? now : '',
    'Submitted At': status === 'submitted'
      ? now
      : (previous ? previous[headers.indexOf('Submitted At')] : ''),
    'Customer Name': customer.name || '',
    'Phone': customer.phone || '',
    'Governorate': customer.governorate || '',
    'Address': customer.address || '',
    'Notes': customer.notes || '',
    'Items': describeCheckoutItems(data.items || []),
    'Subtotal (EGP)': Number(data.subtotal) || 0,
    'Shipping (EGP)': Number(data.shippingFee) || 0,
    'Total (EGP)': Number(data.total) || 0,
    'Last Event': data.lastEvent || (status === 'abandoned' ? 'CheckoutAbandoned' : 'CheckoutDetailsUpdated'),
    'Visitor ID': data.visitorId || (previous ? previous[headers.indexOf('Visitor ID')] : ''),
    'Version': status === 'submitted' ? Math.max(previousVersion, Number(data.version) || 0) : Number(data.version)
  };
  const values = headers.map(function (header) {
    const value = row[header] === undefined ? '' : row[header];
    return typeof value === 'string' ? safeCell(value) : value;
  });

  if (rowNumber) {
    sheet.getRange(rowNumber, 1, 1, values.length).setValues([values]);
  } else {
    sheet.appendRow(values);
  }
}

function validateCheckout(data) {
  validateId(data.checkoutId, 'checkoutId');
  validateId(data.visitorId, 'visitorId');
  if (data.status !== 'in_progress' && data.status !== 'abandoned') {
    throw new Error('Invalid checkout status.');
  }
  if (!Number.isInteger(Number(data.version)) || Number(data.version) < 1) {
    throw new Error('Invalid checkout version.');
  }
  if (!data.customer || typeof data.customer !== 'object') {
    throw new Error('Invalid checkout customer.');
  }
  ['name', 'phone', 'governorate', 'address', 'notes'].forEach(function (field) {
    if (data.customer[field] !== undefined &&
        (typeof data.customer[field] !== 'string' || data.customer[field].length > 500)) {
      throw new Error('Invalid checkout customer ' + field + '.');
    }
  });
  if (!Array.isArray(data.items) || data.items.length > 20) {
    throw new Error('Invalid checkout items.');
  }
  data.items.forEach(validateProduct);
  ['subtotal', 'shippingFee', 'total'].forEach(function (field) {
    if (!Number.isFinite(Number(data[field])) || Number(data[field]) < 0) {
      throw new Error('Invalid checkout ' + field + '.');
    }
  });
}

function validateOrder(order) {
  if (!order || !order.customer || !Array.isArray(order.items) ||
      order.items.length === 0 || order.items.length > 20) {
    throw new Error('Invalid order data.');
  }
  if (!Number.isFinite(Number(order.total)) || Number(order.total) < 0) {
    throw new Error('Invalid order total.');
  }
  ['name', 'phone', 'governorate', 'address'].forEach(function (field) {
    if (typeof order.customer[field] !== 'string' || !order.customer[field].trim() ||
        order.customer[field].length > 500) {
      throw new Error('Missing or invalid customer ' + field + '.');
    }
  });
  if (order.checkoutId) validateId(order.checkoutId, 'checkoutId');
  order.items.forEach(validateProduct);
  ['total', 'subtotal', 'shippingFee'].forEach(function (field) {
    if (order[field] !== undefined &&
        (!Number.isFinite(Number(order[field])) || Number(order[field]) < 0)) {
      throw new Error('Invalid order ' + field + '.');
    }
  });
}

function validateProduct(product) {
  if (!product || typeof product.name !== 'string' || product.name.length > 200 ||
      !Number.isFinite(Number(product.price)) || Number(product.price) < 0 ||
      !Number.isInteger(Number(product.quantity)) || Number(product.quantity) < 1 ||
      Number(product.quantity) > 100) {
    throw new Error('Invalid product data.');
  }
  return {
    id: String(product.id || ''),
    name: product.name,
    size: String(product.size || ''),
    color: String(product.color || ''),
    price: Number(product.price),
    quantity: Number(product.quantity)
  };
}

function validateId(value, field) {
  if (typeof value !== 'string' || !/^[A-Za-z0-9_-]{1,100}$/.test(value)) {
    throw new Error('Invalid ' + field + '.');
  }
}

function describeOrderItems(items) {
  return items.map(function (item) {
    return item.name + ' | color ' + (item.color || 'غير محدد') +
      ' | size ' + item.size + ' | qty ' + item.quantity +
      ' | ' + (Number(item.price) * Number(item.quantity)) + ' EGP';
  }).join('\n');
}

function describeCheckoutItems(items) {
  return items.map(function (item) {
    return item.name + ' | color ' + (item.color || 'غير محدد') +
      ' | size ' + (item.size || '') + ' | qty ' + item.quantity +
      ' | ' + (Number(item.price) * Number(item.quantity)) + ' EGP';
  }).join('\n');
}

function getSheetWithHeaders(name, requiredHeaders) {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = spreadsheet.getSheetByName(name) || spreadsheet.insertSheet(name);
  if (sheet.getLastColumn() === 0) {
    sheet.appendRow(requiredHeaders);
    return sheet;
  }

  const headers = getHeaders(sheet);
  requiredHeaders.forEach(function (header) {
    if (headers.indexOf(header) === -1) {
      sheet.getRange(1, sheet.getLastColumn() + 1).setValue(header);
      headers.push(header);
    }
  });
  return sheet;
}

function getHeaders(sheet) {
  return sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(String);
}

function appendMappedRow(sheet, fields) {
  const headers = getHeaders(sheet);
  const values = headers.map(function (header) {
    const value = Object.prototype.hasOwnProperty.call(fields, header) ? fields[header] : '';
    return typeof value === 'string' ? safeCell(value) : value;
  });
  sheet.appendRow(values);
}

function withScriptLock(callback) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    return callback();
  } finally {
    lock.releaseLock();
  }
}

function safeCell(value) {
  const text = String(value);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}
