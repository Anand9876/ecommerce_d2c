const pushEvent = (event, ecommerce) => {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ ecommerce: null });
  const payload = { event, ecommerce };
  window.dataLayer.push(payload);
  window.dispatchEvent(new CustomEvent('getit:datalayer', { detail: payload }));
  return payload;
};

const itemFor = (product, quantity = 1) => ({
  item_id: product.id,
  item_name: product.name,
  item_category: product.category,
  item_variant: product.variant || product.color || undefined,
  price: Number(product.price),
  quantity
});

export const analytics = {
  viewItemList: (products, listName = 'All products') => pushEvent('view_item_list', { item_list_name: listName, items: products.map((product) => itemFor(product)) }),
  viewItem: (product) => pushEvent('view_item', { currency: 'INR', value: Number(product.price), items: [itemFor(product)] }),
  addToCart: (product, quantity = 1) => pushEvent('add_to_cart', { currency: 'INR', value: Number(product.price) * quantity, items: [itemFor(product, quantity)] }),
  removeFromCart: (product, quantity = 1) => pushEvent('remove_from_cart', { currency: 'INR', value: Number(product.price) * quantity, items: [itemFor(product, quantity)] }),
  beginCheckout: (items, value, coupon = undefined) => pushEvent('begin_checkout', { currency: 'INR', value: Number(value), coupon, items: items.map(({ product, quantity }) => itemFor(product, quantity)) }),
  purchase: ({ orderId, value, tax, shipping, coupon, items }) => pushEvent('purchase', { transaction_id: orderId, currency: 'INR', value: Number(value), tax: Number(tax), shipping: Number(shipping), coupon, client_id: document.cookie.match(/(?:^|; )_ga=([^;]+)/)?.[1] || undefined, items: items.map(({ product, quantity }) => itemFor(product, quantity)) })
};
