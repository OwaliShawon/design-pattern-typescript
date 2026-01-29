# Design Patterns Cheat Sheet 📋

## Quick Reference Guide

### 🏗️ CREATIONAL - Object Creation

| Pattern | Purpose | Example | When to Use |
|---------|---------|---------|-------------|
| **Factory** | Create objects without specifying class | Payment methods | Multiple types, runtime decision |
| **Abstract Factory** | Create families of related objects | UI themes | Related product families |
| **Builder** | Build complex objects step-by-step | Query builder | Many optional parameters |
| **Singleton** | One instance only | Logger | Shared resource, global access |

### 🏛️ STRUCTURAL - Object Composition

| Pattern | Purpose | Example | When to Use |
|---------|---------|---------|-------------|
| **Adapter** | Make incompatible interfaces work | API wrapper | Third-party integration |
| **Decorator** | Add features dynamically | Text formatting | Combining behaviors |
| **Facade** | Simplify complex systems | Order processing | Hide complexity |
| **Proxy** | Control access to object | Image caching | Lazy loading, caching |

### 🎭 BEHAVIORAL - Object Interaction

| Pattern | Purpose | Example | When to Use |
|---------|---------|---------|-------------|
| **Strategy** | Swap algorithms | Payment methods | Multiple algorithms |
| **Observer** | Notify many objects | Notifications | Event handling |
| **Command** | Encapsulate requests | Remote control | Undo/redo, queuing |
| **Chain of Responsibility** | Pass request through chain | Support tickets | Multiple handlers |

---

## Pattern Selection Guide

### Need to create objects? → CREATIONAL
- Unknown type at compile time? → **Factory**
- Related families of objects? → **Abstract Factory**
- Complex object with many options? → **Builder**
- Single shared instance? → **Singleton**

### Need to compose objects? → STRUCTURAL
- Incompatible interfaces? → **Adapter**
- Add features without inheritance? → **Decorator**
- Simplify complex system? → **Facade**
- Control access or add caching? → **Proxy**

### Need to define interactions? → BEHAVIORAL
- Multiple algorithms? → **Strategy**
- Event broadcasting? → **Observer**
- Undo/redo support? → **Command**
- Request processing chain? → **Chain of Responsibility**

---

## Most Common Use Cases

### In Web Development
1. **Singleton** - Config, Logger, Database connection
2. **Factory** - Component creation, API clients
3. **Observer** - Event systems, state management
4. **Strategy** - Payment, authentication, validation
5. **Adapter** - Third-party APIs, legacy code

### In Frontend
1. **Observer** - State management (Redux, MobX)
2. **Strategy** - Form validation, routing
3. **Decorator** - HOCs, middleware
4. **Factory** - Component factories
5. **Proxy** - Data fetching, lazy loading

### In Backend
1. **Singleton** - Database connections, config
2. **Factory** - Request handlers, services
3. **Chain of Responsibility** - Middleware
4. **Strategy** - Business logic variations
5. **Command** - CQRS, transaction handling

---

## Code Smells → Pattern Solutions

| Problem | Solution |
|---------|----------|
| Too many if/else for types | Factory |
| Long constructor parameters | Builder |
| Need multiple instances of "singleton" | Remove Singleton! |
| Complex third-party API | Adapter or Facade |
| Deep inheritance hierarchies | Decorator or Strategy |
| Tight coupling between classes | Observer |
| Hard to add undo/redo | Command |
| Complex conditional logic | Strategy |

---

## Pattern Relationships

### Patterns that work well together:
- **Factory + Singleton** - Factory creates singleton instances
- **Strategy + Factory** - Factory creates strategies
- **Observer + Command** - Commands trigger observers
- **Decorator + Factory** - Factory creates decorators
- **Chain + Command** - Chain handles commands

### Patterns that are similar:
- **Adapter vs Facade** - Adapter wraps one, Facade wraps many
- **Proxy vs Decorator** - Proxy controls access, Decorator adds features
- **Strategy vs State** - Strategy is chosen by client, State changes itself

---

## Anti-Patterns to Avoid

❌ **Overusing Singleton** - Makes testing hard, creates global state  
✅ Use dependency injection instead

❌ **Factory for everything** - Not everything needs a factory  
✅ Use when you have multiple implementations

❌ **Too many decorators** - Can become hard to understand  
✅ Keep decorator chains simple

❌ **Observer without cleanup** - Memory leaks  
✅ Always detach observers when done

---

## Quick Decision Tree

```
Need to create objects?
├─ YES → Multiple types? 
│   ├─ YES → Factory
│   └─ NO → new Object() is fine
│
Need single instance?
├─ YES → Singleton (or DI)
│
Need to work with existing code?
├─ Incompatible interface? → Adapter
├─ Too complex? → Facade
│
Need to add features?
├─ At runtime? → Decorator
├─ Different algorithms? → Strategy
│
Need event handling?
├─ YES → Observer
│
Need undo/redo?
├─ YES → Command
│
Need request processing?
├─ Multiple handlers? → Chain of Responsibility
```

---

## Remember

- **Don't force patterns** - Use them when they solve a real problem
- **Start simple** - Add patterns when complexity demands it
- **Understand trade-offs** - Every pattern has pros and cons
- **Combine wisely** - Patterns work together but don't overdo it

---

**Pro Tip:** The best pattern is often the simplest solution that works! 💡
