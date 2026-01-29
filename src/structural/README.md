# Structural Patterns 🏛️

Structural patterns explain how to assemble objects and classes into larger structures while keeping these structures flexible and efficient.

## Patterns in this Category

### 1. Adapter Pattern
**File:** [adapter.ts](./adapter.ts)

**Purpose:** Converts the interface of a class into another interface clients expect.

**Example:** Weather API Wrapper (converts Fahrenheit to Celsius, MPH to km/h)

**Key Benefits:**
- Makes incompatible interfaces work together
- Allows reusing existing code
- Separates interface conversion from business logic

**When to use:**
- When you want to use an existing class with an incompatible interface
- When working with third-party libraries
- When you need to integrate legacy code with new systems

---

### 2. Decorator Pattern
**File:** [decorator.ts](./decorator.ts)

**Purpose:** Adds new functionality to objects dynamically.

**Example:** Text Formatter (Bold, Italic, Underline)

**Key Benefits:**
- Adds responsibilities without modifying existing code
- More flexible than inheritance
- Allows combining behaviors

**When to use:**
- When you need to add responsibilities to objects dynamically
- When extending by subclassing is impractical
- When you want to add features that can be combined

---

### 3. Facade Pattern
**File:** [facade.ts](./facade.ts)

**Purpose:** Provides a simplified interface to a complex subsystem.

**Example:** E-commerce Order System (combines inventory, payment, shipping, notifications)

**Key Benefits:**
- Simplifies complex systems
- Reduces dependencies on subsystem
- Provides a higher-level interface

**When to use:**
- When you want to provide a simple interface to a complex subsystem
- When there are many dependencies between clients and implementation classes
- When you want to layer your subsystems

---

### 4. Proxy Pattern
**File:** [proxy.ts](./proxy.ts)

**Purpose:** Provides a surrogate or placeholder for another object.

**Example:** Image Loader with Caching

**Key Benefits:**
- Controls access to the original object
- Lazy initialization
- Caching and logging
- Access control

**When to use:**
- When you need lazy initialization (virtual proxy)
- When you need access control (protection proxy)
- When you need caching (cache proxy)
- When you need logging or reference counting

---

## Practice Exercises

1. **Adapter:** Create an adapter for a legacy authentication system
2. **Decorator:** Build a coffee ordering system with add-ons (milk, sugar, etc.)
3. **Facade:** Create a facade for a complex media conversion library
4. **Proxy:** Implement a proxy for expensive database queries with caching

## Tips

- Adapter is one of the most practical patterns - you'll use it often
- Decorator is powerful for adding features without inheritance
- Facade is great for making complex systems easier to use
- Proxy is useful for optimization and access control
