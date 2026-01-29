// Factory Pattern: Payment System Example
// Creates objects without specifying their exact class

interface Payment {
  pay(amount: number): void;
  refund(amount: number): void;
}

class CreditCardPayment implements Payment {
  pay(amount: number): void {
    console.log(`💳 Processing credit card payment of $${amount}`);
  }

  refund(amount: number): void {
    console.log(`💳 Refunding $${amount} to credit card`);
  }
}

class PayPalPayment implements Payment {
  pay(amount: number): void {
    console.log(`🅿️ Processing PayPal payment of $${amount}`);
  }

  refund(amount: number): void {
    console.log(`🅿️ Refunding $${amount} to PayPal account`);
  }
}

class CryptoPayment implements Payment {
  pay(amount: number): void {
    console.log(`₿ Processing crypto payment of $${amount}`);
  }

  refund(amount: number): void {
    console.log(`₿ Refunding $${amount} in crypto`);
  }
}

// Factory
class PaymentFactory {
  static createPayment(type: string): Payment {
    switch (type.toLowerCase()) {
      case 'creditcard':
        return new CreditCardPayment();
      case 'paypal':
        return new PayPalPayment();
      case 'crypto':
        return new CryptoPayment();
      default:
        throw new Error(`Payment type ${type} not supported`);
    }
  }
}

// Usage
export function runFactoryExample() {
  console.log('=== Factory Pattern: Payment System ===\n');

  const payment1 = PaymentFactory.createPayment('creditcard');
  payment1.pay(100);

  const payment2 = PaymentFactory.createPayment('paypal');
  payment2.pay(250);

  const payment3 = PaymentFactory.createPayment('crypto');
  payment3.pay(500);
  payment3.refund(100);

  console.log('\n');
}
