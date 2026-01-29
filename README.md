# Design Patterns in TypeScript 🎨

A comprehensive guide to learning design patterns with practical TypeScript examples.

## 📚 Overview

This repository contains implementations of 12 essential design patterns organized into three categories:

### 🏗️ Creational Patterns
- **Factory** - Payment System
- **Abstract Factory** - UI Component Library  
- **Builder** - Query Builder
- **Singleton** - Logger

### 🏛️ Structural Patterns
- **Adapter** - API Wrapper (Weather Service)
- **Decorator** - Text Formatter
- **Facade** - E-commerce System
- **Proxy** - Image Loader with Caching

### 🎭 Behavioral Patterns
- **Strategy** - Payment Processing
- **Observer** - Notification System
- **Command** - Remote Control
- **Chain of Responsibility** - Support Ticket System

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install
```

### Running Examples

```bash
# Run all patterns
npm run dev src/index.ts

# Run specific pattern
npm run dev src/creational/factory.ts
npm run dev src/structural/adapter.ts
npm run dev src/behavioral/strategy.ts
```

## 📖 Pattern Details

### Creational Patterns

#### Factory Pattern
**Use Case:** Payment System  
**When to use:** When you need to create objects without specifying their exact class.

```typescript
const payment = PaymentFactory.createPayment('creditcard');
payment.pay(100);
```

#### Abstract Factory Pattern
**Use Case:** UI Component Library  
**When to use:** When you need to create families of related objects.

```typescript
const darkApp = new Application(new DarkThemeFactory());
darkApp.renderUI();
```

#### Builder Pattern
**Use Case:** Query Builder  
**When to use:** When you need to construct complex objects step by step.

```typescript
const query = new QueryBuilder()
  .select('id', 'name')
  .from('users')
  .where('age > 18')
  .build();
```

#### Singleton Pattern
**Use Case:** Logger  
**When to use:** When you need exactly one instance of a class.

```typescript
const logger = Logger.getInstance();
logger.log('Application started');
```

### Structural Patterns

#### Adapter Pattern
**Use Case:** API Wrapper  
**When to use:** When you need to make incompatible interfaces work together.

```typescript
const weatherService = new WeatherAPIAdapter();
const temp = weatherService.getTemperature('New York');
```

#### Decorator Pattern
**Use Case:** Text Formatter  
**When to use:** When you need to add responsibilities to objects dynamically.

```typescript
let text = new PlainText('Hello');
text = new BoldDecorator(text);
text = new ItalicDecorator(text);
```

#### Facade Pattern
**Use Case:** E-commerce System  
**When to use:** When you need to provide a simple interface to a complex subsystem.

```typescript
const orderFacade = new OrderFacade();
orderFacade.placeOrder(productId, amount, card, email, address);
```

#### Proxy Pattern
**Use Case:** Image Loader  
**When to use:** When you need to control access to an object or add lazy initialization.

```typescript
const image = new ImageProxy('photo.jpg');
image.display(); // Loads only when needed
```

### Behavioral Patterns

#### Strategy Pattern
**Use Case:** Payment Processing  
**When to use:** When you need to define a family of interchangeable algorithms.

```typescript
const cart = new ShoppingCart();
cart.setPaymentStrategy(new CreditCardStrategy(...));
cart.checkout();
```

#### Observer Pattern
**Use Case:** Notification System  
**When to use:** When you need to notify multiple objects about state changes.

```typescript
const publisher = new NewsPublisher();
publisher.attach(new EmailNotification('user@example.com'));
publisher.publishNews('Breaking news!');
```

#### Command Pattern
**Use Case:** Remote Control  
**When to use:** When you need to encapsulate requests as objects.

```typescript
const remote = new RemoteControl();
remote.executeCommand(new LightOnCommand(light));
remote.undoLastCommand();
```

#### Chain of Responsibility Pattern
**Use Case:** Support Ticket System  
**When to use:** When you need to pass requests along a chain of handlers.

```typescript
level1.setNext(level2).setNext(level3);
level1.handle(ticket);
```

## 🎯 Learning Path

### Week 1: Creational Patterns
1. Start with **Singleton** (simplest)
2. Move to **Factory**
3. Learn **Abstract Factory**
4. Master **Builder**

### Week 2: Structural Patterns
1. Begin with **Adapter** (most practical)
2. Study **Proxy**
3. Explore **Decorator**
4. Understand **Facade**

### Week 3: Behavioral Patterns
1. Start with **Strategy** (very useful)
2. Learn **Observer**
3. Study **Command**
4. Master **Chain of Responsibility**

## 💡 Real-World Applications

| Pattern | Real Use Cases |
|---------|---------------|
| Factory | Database connections, UI components |
| Abstract Factory | Cross-platform UI libraries |
| Builder | HTTP request builders, SQL query builders |
| Singleton | Configuration managers, logging |
| Adapter | Legacy code integration, third-party APIs |
| Decorator | Stream processing, UI enhancements |
| Facade | Complex library wrappers |
| Proxy | Lazy loading, access control, caching |
| Strategy | Payment methods, sorting algorithms |
| Observer | Event handling, pub/sub systems |
| Command | Transaction systems, undo/redo |
| Chain of Responsibility | Middleware, request processing |

## 🧪 Practice Exercises

Try implementing these on your own:

1. **Factory**: Create a vehicle factory (Car, Bike, Truck)
2. **Singleton**: Build a configuration manager
3. **Adapter**: Wrap a third-party library
4. **Strategy**: Implement different compression algorithms
5. **Observer**: Create a stock price monitoring system
6. **Command**: Build a text editor with undo/redo

## 📝 Tips for Learning

1. **One pattern at a time** - Don't rush
2. **Code along** - Type the examples yourself
3. **Modify examples** - Change them to fit different scenarios
4. **Combine patterns** - Real applications use multiple patterns
5. **Understand the problem** - Know when to use each pattern

## 🔗 Resources

- [Refactoring.Guru - Design Patterns](https://refactoring.guru/design-patterns)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Gang of Four Design Patterns Book](https://en.wikipedia.org/wiki/Design_Patterns)

## 📄 License

MIT License - Feel free to use this for learning!

---

**Happy Learning! 🚀**

Start with the pattern that solves a problem you're currently facing. The best way to learn is by solving real problems!
