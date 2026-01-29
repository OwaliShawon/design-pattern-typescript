# Practice Exercises 🎯

Complete these exercises to master design patterns! Solutions are provided, but try solving them yourself first.

---

## 🏗️ Creational Patterns

### Exercise 1: Vehicle Factory
**Pattern:** Factory  
**Difficulty:** ⭐️ Easy

Create a vehicle factory that can create Cars, Bikes, and Trucks. Each vehicle should have:
- `start()` method
- `stop()` method
- `getType()` method

<details>
<summary>💡 Hint</summary>

1. Create a Vehicle interface
2. Implement Car, Bike, Truck classes
3. Create VehicleFactory with createVehicle() method
4. Use switch/case or if/else based on type parameter
</details>

---

### Exercise 2: Configuration Manager
**Pattern:** Singleton  
**Difficulty:** ⭐️ Easy

Create a configuration manager that:
- Stores app settings (key-value pairs)
- Has only one instance
- Can get/set configuration values
- Can load from JSON

<details>
<summary>💡 Hint</summary>

1. Private constructor
2. Static getInstance() method
3. Private Map to store config
4. get(key), set(key, value) methods
</details>

---

### Exercise 3: Email Builder
**Pattern:** Builder  
**Difficulty:** ⭐️⭐️ Medium

Create an email builder that can construct emails with:
- to (required)
- from (required)
- subject (optional)
- body (optional)
- cc (optional)
- bcc (optional)
- attachments (optional)

<details>
<summary>💡 Hint</summary>

1. Create Email class with all properties
2. Create EmailBuilder with fluent methods
3. Each method returns 'this' for chaining
4. build() method validates and returns Email
</details>

---

### Exercise 4: Database Connection Factory
**Pattern:** Abstract Factory  
**Difficulty:** ⭐️⭐️⭐️ Hard

Create database factories for MySQL and PostgreSQL that create:
- Connection objects
- Query objects
- Transaction objects

<details>
<summary>💡 Hint</summary>

1. Define Connection, Query, Transaction interfaces
2. Implement MySQL and PostgreSQL versions
3. Create DatabaseFactory interface
4. Implement MySQLFactory and PostgreSQLFactory
</details>

---

## 🏛️ Structural Patterns

### Exercise 5: Temperature Adapter
**Pattern:** Adapter  
**Difficulty:** ⭐️ Easy

Create an adapter for a temperature sensor that:
- Returns temperature in Fahrenheit
- Your app needs Celsius
- Should also convert to Kelvin

<details>
<summary>💡 Hint</summary>

1. Create TemperatureSensor class (returns Fahrenheit)
2. Create TemperatureService interface (needs Celsius)
3. Create TemperatureSensorAdapter
4. Implement conversion formulas
</details>

---

### Exercise 6: Coffee Shop
**Pattern:** Decorator  
**Difficulty:** ⭐️⭐️ Medium

Create a coffee ordering system where you can add:
- Base: Espresso, Americano, Latte
- Add-ons: Milk, Sugar, Whipped Cream, Caramel
- Each add-on increases the price
- Get description and total cost

<details>
<summary>💡 Hint</summary>

1. Create Coffee interface with getCost() and getDescription()
2. Create base coffee classes
3. Create CoffeeDecorator abstract class
4. Create concrete decorators for each add-on
</details>

---

### Exercise 7: Bank Account Proxy
**Pattern:** Proxy  
**Difficulty:** ⭐️⭐️ Medium

Create a proxy for a bank account that:
- Requires authentication before operations
- Logs all transactions
- Implements lazy initialization
- Caches balance

<details>
<summary>💡 Hint</summary>

1. Create BankAccount interface
2. Implement RealBankAccount
3. Create BankAccountProxy with auth check
4. Add logging to all operations
</details>

---

### Exercise 8: Home Theater Facade
**Pattern:** Facade  
**Difficulty:** ⭐️⭐️ Medium

Create a home theater system facade that controls:
- DVD Player
- Projector
- Sound System
- Lights

Operations: watchMovie(), endMovie()

<details>
<summary>💡 Hint</summary>

1. Create classes for each device
2. Each has methods like on(), off(), etc.
3. Create HomeTheaterFacade
4. watchMovie() orchestrates all devices
</details>

---

## 🎭 Behavioral Patterns

### Exercise 9: Sorting Strategy
**Pattern:** Strategy  
**Difficulty:** ⭐️⭐️ Medium

Create a data sorter with different algorithms:
- Bubble Sort
- Quick Sort
- Merge Sort

Allow switching algorithms at runtime.

<details>
<summary>💡 Hint</summary>

1. Create SortStrategy interface with sort() method
2. Implement each algorithm
3. Create Sorter class that accepts strategy
4. Allow changing strategy with setStrategy()
</details>

---

### Exercise 10: Stock Monitor
**Pattern:** Observer  
**Difficulty:** ⭐️⭐️ Medium

Create a stock price monitoring system:
- Stock can have multiple observers (investors)
- When price changes, notify all investors
- Investors can subscribe/unsubscribe
- Display investor name and their reaction to price change

<details>
<summary>💡 Hint</summary>

1. Create Stock class (Subject)
2. Create Investor interface (Observer)
3. Implement concrete Investor classes
4. Stock maintains list of observers
5. setPrice() triggers notify()
</details>

---

### Exercise 11: Text Editor with Undo/Redo
**Pattern:** Command  
**Difficulty:** ⭐️⭐️⭐️ Hard

Create a text editor that supports:
- Write text command
- Delete text command
- Undo last command
- Redo last undone command

<details>
<summary>💡 Hint</summary>

1. Create Command interface with execute() and undo()
2. Create TextEditor class (receiver)
3. Implement WriteCommand and DeleteCommand
4. Create Editor with undo/redo stacks
5. Track command history
</details>

---

### Exercise 12: Request Validation Chain
**Pattern:** Chain of Responsibility  
**Difficulty:** ⭐️⭐️⭐️ Hard

Create a request validation chain:
- Authentication check
- Authorization check
- Input validation
- Rate limiting

Each handler can pass or reject the request.

<details>
<summary>💡 Hint</summary>

1. Create Request class with user info
2. Create Handler abstract class
3. Implement each validator
4. Chain them together
5. Each handler decides to continue or stop
</details>

---

## 🚀 Advanced Challenges

### Challenge 1: E-commerce Platform
**Patterns:** Factory, Strategy, Observer, Facade  
**Difficulty:** ⭐️⭐️⭐️⭐️ Expert

Build a mini e-commerce system that uses:
- Factory for creating different product types
- Strategy for different payment methods
- Observer for order status notifications
- Facade for checkout process

---

### Challenge 2: Game Engine
**Patterns:** Factory, Command, Observer, Chain of Responsibility  
**Difficulty:** ⭐️⭐️⭐️⭐️⭐️ Master

Build a simple game engine with:
- Factory for creating game entities
- Command for player actions (with undo)
- Observer for game events
- Chain of Responsibility for collision handling

---

## Tips for Practice

1. **Try before looking at hints** - Struggle is part of learning
2. **Code by hand first** - Don't just copy-paste
3. **Test your solution** - Create usage examples
4. **Compare with examples** - See different approaches
5. **Refactor** - Improve your first attempt
6. **Combine patterns** - Real apps use multiple patterns

---

## Self-Assessment

After each exercise, ask yourself:
- ✅ Can I explain why this pattern is appropriate?
- ✅ Can I identify the key components (interface, concrete classes)?
- ✅ Can I extend it to add new features?
- ✅ Would I recognize this problem in real code?

---

## Next Steps

1. Complete exercises in order of difficulty
2. Try the advanced challenges
3. Create your own exercises
4. Apply patterns to your actual projects
5. Review and refactor existing code using patterns

**Remember:** Practice makes perfect! 💪
