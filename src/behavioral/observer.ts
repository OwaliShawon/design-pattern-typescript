// Observer Pattern: Notification System
// Defines a one-to-many dependency between objects

interface Observer {
  update(message: string): void;
}

interface Subject {
  attach(observer: Observer): void;
  detach(observer: Observer): void;
  notify(message: string): void;
}

// Concrete Observers
class EmailNotification implements Observer {
  constructor(private email: string) {}

  update(message: string): void {
    console.log(`📧 Email sent to ${this.email}: ${message}`);
  }
}

class SMSNotification implements Observer {
  constructor(private phoneNumber: string) {}

  update(message: string): void {
    console.log(`📱 SMS sent to ${this.phoneNumber}: ${message}`);
  }
}

class PushNotification implements Observer {
  constructor(private deviceId: string) {}

  update(message: string): void {
    console.log(`🔔 Push notification sent to device ${this.deviceId}: ${message}`);
  }
}

// Concrete Subject
class NewsPublisher implements Subject {
  private observers: Observer[] = [];
  private latestNews: string = '';

  attach(observer: Observer): void {
    const isExist = this.observers.includes(observer);
    if (isExist) {
      console.log('Observer already attached');
      return;
    }
    this.observers.push(observer);
    console.log('✅ Observer attached');
  }

  detach(observer: Observer): void {
    const observerIndex = this.observers.indexOf(observer);
    if (observerIndex === -1) {
      console.log('Observer not found');
      return;
    }
    this.observers.splice(observerIndex, 1);
    console.log('❌ Observer detached');
  }

  notify(message: string): void {
    console.log(`\n📰 Publishing news: "${message}"`);
    for (const observer of this.observers) {
      observer.update(message);
    }
  }

  publishNews(news: string): void {
    this.latestNews = news;
    this.notify(news);
  }
}

// Usage
export function runObserverExample() {
  console.log('=== Observer Pattern: Notification System ===\n');

  const newsPublisher = new NewsPublisher();

  // Create subscribers
  const emailSub = new EmailNotification('user@example.com');
  const smsSub = new SMSNotification('+1-234-567-8900');
  const pushSub = new PushNotification('device-123');

  // Attach subscribers
  console.log('Subscribing users:');
  newsPublisher.attach(emailSub);
  newsPublisher.attach(smsSub);
  newsPublisher.attach(pushSub);

  // Publish news
  newsPublisher.publishNews('Breaking: New TypeScript version released!');

  // Detach one subscriber
  console.log('\nUnsubscribing SMS:');
  newsPublisher.detach(smsSub);

  // Publish another news
  newsPublisher.publishNews('Tech: AI breakthrough announced');

  console.log('\n');
}
