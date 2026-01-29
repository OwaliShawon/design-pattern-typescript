// Decorator Pattern: Text Formatter
// Adds new functionality to objects dynamically

interface TextComponent {
  getText(): string;
}

class PlainText implements TextComponent {
  constructor(private text: string) {}

  getText(): string {
    return this.text;
  }
}

// Base Decorator
abstract class TextDecorator implements TextComponent {
  constructor(protected component: TextComponent) {}

  abstract getText(): string;
}

// Concrete Decorators
class BoldDecorator extends TextDecorator {
  getText(): string {
    return `**${this.component.getText()}**`;
  }
}

class ItalicDecorator extends TextDecorator {
  getText(): string {
    return `_${this.component.getText()}_`;
  }
}

class UnderlineDecorator extends TextDecorator {
  getText(): string {
    return `<u>${this.component.getText()}</u>`;
  }
}

class UppercaseDecorator extends TextDecorator {
  getText(): string {
    return this.component.getText().toUpperCase();
  }
}

// Usage
export function runDecoratorExample() {
  console.log('=== Decorator Pattern: Text Formatter ===\n');

  let text: TextComponent = new PlainText('Hello World');
  console.log('Plain:', text.getText());

  text = new BoldDecorator(text);
  console.log('Bold:', text.getText());

  text = new ItalicDecorator(text);
  console.log('Bold + Italic:', text.getText());

  text = new UnderlineDecorator(text);
  console.log('Bold + Italic + Underline:', text.getText());

  // Another example
  let text2: TextComponent = new PlainText('design patterns');
  text2 = new UppercaseDecorator(text2);
  text2 = new BoldDecorator(text2);
  console.log('\nUppercase + Bold:', text2.getText());

  console.log('\n');
}
