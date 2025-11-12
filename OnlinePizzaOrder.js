const menu = {
  pizzas: [
    { id: 'pizza1', name: 'Margherita', price: 12.99 },
    { id: 'pizza2', name: 'Pepperoni', price: 14.99 },
    { id: 'pizza3', name: 'Veggie Delight', price: 13.99 },
    { id: 'pizza4', name: 'Meat Lover’s', price: 16.99 }
  ],
  wings: [
    { id: 'wings1', name: 'Buffalo Wings (10 pc)', price: 9.99 },
    { id: 'wings2', name: 'BBQ Wings (10 pc)', price: 9.99 },
    { id: 'wings3', name: 'Boneless Wings (12 pc)', price: 10.99 }
  ],
  sandwiches: [
    { id: 'sand1', name: 'Chicken Parmesan Sandwich', price: 8.99 },
    { id: 'sand2', name: 'Meatball Sub', price: 8.49 },
    { id: 'sand3', name: 'Veggie Wrap', price: 7.99 }
  ],
  sides: [
    { id: 'side1', name: 'Garlic Bread', price: 4.99 },
    { id: 'side2', name: 'Mozzarella Sticks (6 pc)', price: 5.99 },
    { id: 'side3', name: 'Garden Salad', price: 5.49 }
  ],
  drinks: [
    { id: 'drink1', name: 'Soda (20 oz)', price: 1.99 },
    { id: 'drink2', name: 'Bottled Water', price: 1.49 }
  ]
};

// Order object
let currentOrder = {
  items: [],  // each item: { id, name, price, quantity }
  addItem(itemId, qty = 1) {
    const findInMenu = (section) => section.find(i => i.id === itemId);
    let menuItem = null;
    for (let section in menu) {
      if (Array.isArray(menu[section])) {
        menuItem = findInMenu(menu[section]);
        if (menuItem) break;
      }
    }
    if (!menuItem) {
      console.error(`Item id ${itemId} not found in menu.`);
      return;
    }

    // Check if already in order
    const existing = this.items.find(i => i.id === itemId);
    if (existing) {
      existing.quantity += qty;
    } else {
      this.items.push({ id: menuItem.id, name: menuItem.name, price: menuItem.price, quantity: qty });
    }
    console.log(`Added ${qty} × ${menuItem.name} to order.`);
  },
  removeItem(itemId, qty = 1) {
    const idx = this.items.findIndex(i => i.id === itemId);
    if (idx === -1) {
      console.warn(`Item id ${itemId} not in order.`);
      return;
    }
    const item = this.items[idx];
    if (qty >= item.quantity) {
      this.items.splice(idx,1);
      console.log(`Removed ${item.name} from order.`);
    } else {
      item.quantity -= qty;
      console.log(`Reduced ${item.name} quantity by ${qty}.`);
    }
  },
  getTotal() {
    return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  },
  printOrder() {
    console.log("Current order:");
    this.items.forEach(item => {
      console.log(`- ${item.quantity} × ${item.name} @ $${item.price.toFixed(2)} each`);
    });
    console.log(`Total: $${this.getTotal().toFixed(2)}`);
  },
  clearOrder() {
    this.items = [];
    console.log("Order cleared.");
  }
};

// Example usage
// currentOrder.addItem('pizza2', 1);
// currentOrder.addItem('wings1', 2);
// currentOrder.printOrder();


// (Optional) Function to submit order (mock)
function submitOrder(customerInfo) {
  if (!customerInfo || !customerInfo.name || !customerInfo.address) {
    console.error("Customer info incomplete.");
    return;
  }
  const payload = {
    customer: customerInfo,
    order: currentOrder.items,
    total: currentOrder.getTotal()
  };
  console.log("Submitting order:", payload);