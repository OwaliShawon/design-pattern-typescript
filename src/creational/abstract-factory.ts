// Abstract Factory Pattern: UI Component Library
// Creates families of related objects without specifying their concrete classes

// Abstract Products
interface Button {
  render(): void;
  onClick(): void;
}

interface Input {
  render(): void;
  getValue(): string;
}

// Concrete Products - Dark Theme
class DarkButton implements Button {
  render(): void {
    console.log('🌙 Rendering dark button');
  }

  onClick(): void {
    console.log('🌙 Dark button clicked');
  }
}

class DarkInput implements Input {
  private value = '';

  render(): void {
    console.log('🌙 Rendering dark input field');
  }

  getValue(): string {
    return this.value;
  }
}

// Concrete Products - Light Theme
class LightButton implements Button {
  render(): void {
    console.log('☀️ Rendering light button');
  }

  onClick(): void {
    console.log('☀️ Light button clicked');
  }
}

class LightInput implements Input {
  private value = '';

  render(): void {
    console.log('☀️ Rendering light input field');
  }

  getValue(): string {
    return this.value;
  }
}

// Abstract Factory
interface UIFactory {
  createButton(): Button;
  createInput(): Input;
}

// Concrete Factories
class DarkThemeFactory implements UIFactory {
  createButton(): Button {
    return new DarkButton();
  }

  createInput(): Input {
    return new DarkInput();
  }
}

class LightThemeFactory implements UIFactory {
  createButton(): Button {
    return new LightButton();
  }

  createInput(): Input {
    return new LightInput();
  }
}

// Client code
class Application {
  private button: Button;
  private input: Input;

  constructor(factory: UIFactory) {
    this.button = factory.createButton();
    this.input = factory.createInput();
  }

  renderUI(): void {
    this.button.render();
    this.input.render();
  }

  interact(): void {
    this.button.onClick();
  }
}

// Usage
export function runAbstractFactoryExample() {
  console.log('=== Abstract Factory Pattern: UI Components ===\n');

  console.log('Creating app with Dark Theme:');
  const darkApp = new Application(new DarkThemeFactory());
  darkApp.renderUI();
  darkApp.interact();

  console.log('\nCreating app with Light Theme:');
  const lightApp = new Application(new LightThemeFactory());
  lightApp.renderUI();
  lightApp.interact();

  console.log('\n');
}
