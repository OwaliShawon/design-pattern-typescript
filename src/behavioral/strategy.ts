// Strategy Pattern: Payment Processing
// Defines a family of algorithms and makes them interchangeable

interface PaymentStrategy {
  pay(amount: number): void;
}

class CreditCardStrategy implements PaymentStrategy {
  constructor(
    private cardNumber: string,
    private cvv: string,
    private expiryDate: string
  ) {}

  pay(amount: number): void {
    console.log(`💳 Paid $${amount} using Credit Card ending in ${this.cardNumber.slice(-4)}`);
  }
}

class PayPalStrategy implements PaymentStrategy {
  constructor(private email: string) {}

  pay(amount: number): void {
    console.log(`🅿️ Paid $${amount} using PayPal account: ${this.email}`);
  }
}

class CryptoStrategy implements PaymentStrategy {
  constructor(private walletAddress: string) {}

  pay(amount: number): void {
    console.log(`₿ Paid $${amount} using Crypto wallet: ${this.walletAddress.slice(0, 8)}...`);
  }
}

// Context
class ShoppingCart {
  private items: { name: string; price: number }[] = [];
  private paymentStrategy?: PaymentStrategy;

  addItem(name: string, price: number): void {
    this.items.push({ name, price });
    console.log(`➕ Added ${name} - $${price}`);
  }

  setPaymentStrategy(strategy: PaymentStrategy): void {
    this.paymentStrategy = strategy;
  }

  checkout(): void {
    const total = this.items.reduce((sum, item) => sum + item.price, 0);

    console.log(`\n🛒 Cart total: $${total}`);

    if (!this.paymentStrategy) {
      throw new Error('Please select a payment method');
    }

    this.paymentStrategy.pay(total);
  }
}

// Usage
export function runStrategyExample() {
  console.log('=== Strategy Pattern: Payment Processing ===\n');

  const cart = new ShoppingCart();
  cart.addItem('Laptop', 999.99);
  cart.addItem('Mouse', 29.99);

  // Pay with Credit Card
  console.log('\nPaying with Credit Card:');
  cart.setPaymentStrategy(new CreditCardStrategy('4532-1234-5678-9010', '123', '12/25'));
  cart.checkout();

  // Create new cart
  const cart2 = new ShoppingCart();
  cart2.addItem('Headphones', 199.99);

  // Pay with PayPal
  console.log('\n\nPaying with PayPal:');
  cart2.setPaymentStrategy(new PayPalStrategy('user@example.com'));
  cart2.checkout();

  // Create another cart
  const cart3 = new ShoppingCart();
  cart3.addItem('Book', 24.99);

  // Pay with Crypto
  console.log('\n\nPaying with Crypto:');
  cart3.setPaymentStrategy(new CryptoStrategy('1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa'));
  cart3.checkout();

  console.log('\n');
}
