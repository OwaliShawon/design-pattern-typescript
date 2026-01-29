// Facade Pattern: E-commerce System
// Provides a simplified interface to a complex subsystem

// Complex subsystems
class InventorySystem {
  checkStock(productId: string): boolean {
    console.log(`📦 Checking inventory for product ${productId}`);
    return true;
  }

  reserveProduct(productId: string): void {
    console.log(`📦 Product ${productId} reserved`);
  }
}

class PaymentSystem {
  processPayment(amount: number, cardNumber: string): boolean {
    console.log(`💳 Processing payment of $${amount}`);
    return true;
  }
}

class ShippingSystem {
  scheduleDelivery(address: string, productId: string): string {
    const trackingNumber = `TRK${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    console.log(`🚚 Delivery scheduled to ${address}, tracking: ${trackingNumber}`);
    return trackingNumber;
  }
}

class NotificationSystem {
  sendConfirmationEmail(email: string, orderId: string): void {
    console.log(`📧 Confirmation email sent to ${email} for order ${orderId}`);
  }
}

// Facade
class OrderFacade {
  private inventory: InventorySystem;
  private payment: PaymentSystem;
  private shipping: ShippingSystem;
  private notification: NotificationSystem;

  constructor() {
    this.inventory = new InventorySystem();
    this.payment = new PaymentSystem();
    this.shipping = new ShippingSystem();
    this.notification = new NotificationSystem();
  }

  placeOrder(
    productId: string,
    amount: number,
    cardNumber: string,
    email: string,
    address: string
  ): string {
    console.log('🛒 Starting order process...\n');

    // Check inventory
    if (!this.inventory.checkStock(productId)) {
      throw new Error('Product out of stock');
    }

    // Process payment
    if (!this.payment.processPayment(amount, cardNumber)) {
      throw new Error('Payment failed');
    }

    // Reserve product
    this.inventory.reserveProduct(productId);

    // Schedule shipping
    const trackingNumber = this.shipping.scheduleDelivery(address, productId);

    // Send notification
    const orderId = `ORD${Date.now()}`;
    this.notification.sendConfirmationEmail(email, orderId);

    console.log('\n✅ Order completed successfully!');
    return orderId;
  }
}

// Usage
export function runFacadeExample() {
  console.log('=== Facade Pattern: E-commerce System ===\n');

  const orderFacade = new OrderFacade();

  const orderId = orderFacade.placeOrder(
    'PROD123',
    99.99,
    '4532-1234-5678-9010',
    'customer@example.com',
    '123 Main St, New York, NY'
  );

  console.log(`\nOrder ID: ${orderId}`);
  console.log('\n');
}
