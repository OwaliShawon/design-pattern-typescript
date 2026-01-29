# Creational Patterns 🏗️

Creational patterns deal with object creation mechanisms, trying to create objects in a manner suitable to the situation.

## Patterns in this Category

### 1. Factory Pattern
**File:** [factory.ts](./factory.ts)

**Purpose:** Creates objects without specifying their exact class.

**Example:** Payment System (CreditCard, PayPal, Crypto)

**Key Benefits:**
- Loose coupling between client code and concrete classes
- Easy to add new payment types without modifying existing code
- Centralizes object creation logic

**When to use:**
- When you don't know beforehand the exact types of objects you need to create
- When you want to provide a library of products and expose only their interfaces

---

### 2. Abstract Factory Pattern
**File:** [abstract-factory.ts](./abstract-factory.ts)

**Purpose:** Creates families of related objects without specifying their concrete classes.

**Example:** UI Component Library (Dark/Light themes)

**Key Benefits:**
- Ensures that products from one family are used together
- Isolates concrete classes
- Makes exchanging product families easy

**When to use:**
- When your system needs to work with multiple families of related products
- When you want to enforce that a family of products is used together

---

### 3. Builder Pattern
**File:** [builder.ts](./builder.ts)

**Purpose:** Constructs complex objects step by step.

**Example:** SQL Query Builder

**Key Benefits:**
- Allows constructing complex objects step by step
- Produces different representations using the same construction code
- Isolates complex construction code from business logic

**When to use:**
- When creating complex objects with many optional parameters
- When you want to avoid "telescoping constructors"
- When different representations of a product need the same construction steps

---

### 4. Singleton Pattern
**File:** [singleton.ts](./singleton.ts)

**Purpose:** Ensures a class has only one instance and provides global access to it.

**Example:** Logger

**Key Benefits:**
- Guarantees single instance
- Global access point
- Lazy initialization possible

**When to use:**
- When exactly one instance of a class is needed (e.g., logging, configuration)
- When you want to control access to shared resources
- When you need a global access point to a single object

⚠️ **Warning:** Singletons can make testing difficult and violate Single Responsibility Principle

---

## Practice Exercises

1. **Factory:** Create a notification factory (Email, SMS, Push)
2. **Abstract Factory:** Build a document editor with different themes
3. **Builder:** Create an HTTP request builder
4. **Singleton:** Implement a database connection pool manager

## Tips

- Start with Factory - it's the most commonly used
- Singleton is simple but use sparingly in modern applications
- Builder is great for objects with many optional parameters
- Abstract Factory is powerful but can be overkill for simple cases
