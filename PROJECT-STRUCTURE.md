# 📚 Project Structure

```
design-patterns-typescript/
│
├── 📄 README.md                    # Main documentation
├── 📄 QUICKSTART.md                # Quick start guide
├── 📄 CHEATSHEET.md                # Quick reference
├── 📄 EXERCISES.md                 # Practice exercises
│
├── 📦 package.json                 # Dependencies
├── ⚙️ tsconfig.json                # TypeScript config
│
└── src/
    ├── 📄 index.ts                 # Run all examples
    │
    ├── 🏗️ creational/
    │   ├── 📄 README.md
    │   ├── 📄 factory.ts           # Payment System
    │   ├── 📄 abstract-factory.ts  # UI Components
    │   ├── 📄 builder.ts           # Query Builder
    │   └── 📄 singleton.ts         # Logger
    │
    ├── 🏛️ structural/
    │   ├── 📄 README.md
    │   ├── 📄 adapter.ts           # API Wrapper
    │   ├── 📄 decorator.ts         # Text Formatter
    │   ├── 📄 facade.ts            # E-commerce
    │   └── 📄 proxy.ts             # Image Loader
    │
    └── 🎭 behavioral/
        ├── 📄 README.md
        ├── 📄 strategy.ts          # Payment Processing
        ├── 📄 observer.ts          # Notifications
        ├── 📄 command.ts           # Remote Control
        └── 📄 chain-of-responsibility.ts  # Support Tickets
```

---

## 📖 File Guide

### Documentation Files

| File | Purpose | When to Read |
|------|---------|--------------|
| **README.md** | Complete overview, learning path | Start here |
| **QUICKSTART.md** | Commands to run examples | When ready to code |
| **CHEATSHEET.md** | Quick reference, decision tree | During development |
| **EXERCISES.md** | Practice problems | After understanding patterns |

### Pattern Categories

#### 🏗️ Creational (`src/creational/`)
Patterns for object creation mechanisms

- **factory.ts** - Creates objects without specifying exact class
- **abstract-factory.ts** - Creates families of related objects  
- **builder.ts** - Builds complex objects step-by-step
- **singleton.ts** - Ensures only one instance exists

#### 🏛️ Structural (`src/structural/`)
Patterns for composing objects and classes

- **adapter.ts** - Makes incompatible interfaces work together
- **decorator.ts** - Adds features to objects dynamically
- **facade.ts** - Provides simplified interface to complex system
- **proxy.ts** - Controls access to another object

#### 🎭 Behavioral (`src/behavioral/`)
Patterns for object communication and responsibility

- **strategy.ts** - Defines interchangeable algorithms
- **observer.ts** - Notifies multiple objects of changes
- **command.ts** - Encapsulates requests as objects
- **chain-of-responsibility.ts** - Passes requests through handler chain

---

## 🎯 Learning Paths

### Path 1: Beginner (1 week)
```
Day 1-2: Factory + Singleton
Day 3-4: Adapter + Strategy
Day 5-7: Observer + Practice
```

### Path 2: Intermediate (2 weeks)
```
Week 1: All Creational + All Structural
Week 2: All Behavioral + Exercises
```

### Path 3: Complete (3 weeks)
```
Week 1: Creational patterns + exercises
Week 2: Structural patterns + exercises
Week 3: Behavioral patterns + advanced challenges
```

---

## 🚀 Usage Examples

### Run Everything
```bash
npm run dev src/index.ts
```

### Run by Category
```bash
# Creational
npm run dev src/creational/factory.ts

# Structural  
npm run dev src/structural/adapter.ts

# Behavioral
npm run dev src/behavioral/strategy.ts
```

### Study a Pattern
1. Read the pattern file (`src/*/pattern-name.ts`)
2. Read category README (`src/*/README.md`)
3. Run the example (`npm run dev src/*/pattern-name.ts`)
4. Try modifying it
5. Do exercises from `EXERCISES.md`

---

## 💡 Tips

### For Visual Learners
- Run examples and see output
- Modify code and observe changes
- Draw diagrams of class relationships

### For Reading Learners
- Read all READMEs first
- Study code structure
- Compare with CHEATSHEET.md

### For Hands-on Learners
- Jump straight to EXERCISES.md
- Try implementing before looking at solutions
- Compare your solution with examples

---

## 🎓 What You'll Learn

### After Creational Patterns
- ✅ How to create objects flexibly
- ✅ When to use factories vs constructors
- ✅ Building complex objects elegantly
- ✅ Managing single instances

### After Structural Patterns
- ✅ Integrating incompatible code
- ✅ Adding features without inheritance
- ✅ Simplifying complex systems
- ✅ Controlling object access

### After Behavioral Patterns
- ✅ Making algorithms interchangeable
- ✅ Implementing event systems
- ✅ Adding undo/redo functionality
- ✅ Building processing pipelines

---

## 🏆 Success Criteria

You've mastered design patterns when you can:

1. **Recognize** patterns in existing code
2. **Choose** appropriate pattern for a problem
3. **Implement** patterns from scratch
4. **Explain** trade-offs between patterns
5. **Combine** multiple patterns effectively

---

## 📞 Quick Reference

| Need | Pattern | File |
|------|---------|------|
| Multiple object types | Factory | `creational/factory.ts` |
| Single instance | Singleton | `creational/singleton.ts` |
| Many parameters | Builder | `creational/builder.ts` |
| Third-party API | Adapter | `structural/adapter.ts` |
| Add features | Decorator | `structural/decorator.ts` |
| Hide complexity | Facade | `structural/facade.ts` |
| Different algorithms | Strategy | `behavioral/strategy.ts` |
| Event system | Observer | `behavioral/observer.ts` |
| Undo/redo | Command | `behavioral/command.ts` |

---

**Happy Learning! Start with README.md and then dive into the code! 🚀**
