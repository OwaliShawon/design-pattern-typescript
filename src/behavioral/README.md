# Behavioral Patterns 🎭

Behavioral patterns are concerned with algorithms and the assignment of responsibilities between objects.

## Patterns in this Category

### 1. Strategy Pattern
**File:** [strategy.ts](./strategy.ts)

**Purpose:** Defines a family of algorithms and makes them interchangeable.

**Example:** Payment Processing (CreditCard, PayPal, Crypto)

**Key Benefits:**
- Algorithms can be switched at runtime
- Eliminates conditional statements
- Encapsulates algorithm variations

**When to use:**
- When you have multiple algorithms for a specific task
- When you want to switch algorithms at runtime
- When you want to isolate algorithm implementation details

---

### 2. Observer Pattern
**File:** [observer.ts](./observer.ts)

**Purpose:** Defines a one-to-many dependency between objects.

**Example:** Notification System (Email, SMS, Push)

**Key Benefits:**
- Loose coupling between subject and observers
- Dynamic relationships
- Broadcast communication

**When to use:**
- When a change to one object requires changing others
- When an object should notify others without knowing who they are
- When you need event handling systems

---

### 3. Command Pattern
**File:** [command.ts](./command.ts)

**Purpose:** Encapsulates a request as an object.

**Example:** Remote Control (Light, AC commands)

**Key Benefits:**
- Decouples sender from receiver
- Supports undo/redo
- Supports queuing and logging

**When to use:**
- When you need undo/redo functionality
- When you want to queue operations
- When you want to support transactions
- When you need to log changes

---

### 4. Chain of Responsibility Pattern
**File:** [chain-of-responsibility.ts](./chain-of-responsibility.ts)

**Purpose:** Passes requests along a chain of handlers.

**Example:** Support Ticket System (Level 1, 2, 3, Management)

**Key Benefits:**
- Reduces coupling
- Flexible assignment of responsibilities
- Dynamic chain configuration

**When to use:**
- When multiple objects can handle a request
- When you want to issue requests without specifying the receiver
- When the handler should be determined at runtime
- When you want to implement middleware

---

## Practice Exercises

1. **Strategy:** Implement different sorting algorithms (bubble, quick, merge)
2. **Observer:** Create a stock price monitoring system
3. **Command:** Build a text editor with undo/redo functionality
4. **Chain of Responsibility:** Create a logging system with different severity levels

## Tips

- Strategy is extremely useful - you'll use it constantly
- Observer is the foundation of event-driven programming
- Command is essential for undo/redo and transaction systems
- Chain of Responsibility is great for middleware and validation chains

## Common Combinations

These patterns often work together:
- **Strategy + Factory:** Create strategies using factory
- **Observer + Command:** Notify observers after executing commands
- **Chain of Responsibility + Command:** Chain can execute commands
