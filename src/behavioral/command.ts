// Command Pattern: Remote Control
// Encapsulates a request as an object

interface Command {
  execute(): void;
  undo(): void;
}

// Receivers
class Light {
  private isOn = false;

  turnOn(): void {
    this.isOn = true;
    console.log('💡 Light is ON');
  }

  turnOff(): void {
    this.isOn = false;
    console.log('💡 Light is OFF');
  }
}

class AirConditioner {
  private isOn = false;
  private temperature = 22;

  turnOn(): void {
    this.isOn = true;
    console.log(`❄️ AC is ON at ${this.temperature}°C`);
  }

  turnOff(): void {
    this.isOn = false;
    console.log('❄️ AC is OFF');
  }

  increaseTemp(): void {
    this.temperature++;
    console.log(`❄️ AC temperature increased to ${this.temperature}°C`);
  }

  decreaseTemp(): void {
    this.temperature--;
    console.log(`❄️ AC temperature decreased to ${this.temperature}°C`);
  }
}

// Concrete Commands
class LightOnCommand implements Command {
  constructor(private light: Light) {}

  execute(): void {
    this.light.turnOn();
  }

  undo(): void {
    this.light.turnOff();
  }
}

class LightOffCommand implements Command {
  constructor(private light: Light) {}

  execute(): void {
    this.light.turnOff();
  }

  undo(): void {
    this.light.turnOn();
  }
}

class ACOnCommand implements Command {
  constructor(private ac: AirConditioner) {}

  execute(): void {
    this.ac.turnOn();
  }

  undo(): void {
    this.ac.turnOff();
  }
}

class ACIncreaseTempCommand implements Command {
  constructor(private ac: AirConditioner) {}

  execute(): void {
    this.ac.increaseTemp();
  }

  undo(): void {
    this.ac.decreaseTemp();
  }
}

// Invoker
class RemoteControl {
  private history: Command[] = [];

  executeCommand(command: Command): void {
    command.execute();
    this.history.push(command);
  }

  undoLastCommand(): void {
    if (this.history.length === 0) {
      console.log('❌ No commands to undo');
      return;
    }

    const command = this.history.pop()!;
    console.log('↩️ Undoing last command');
    command.undo();
  }
}

// Usage
export function runCommandExample() {
  console.log('=== Command Pattern: Remote Control ===\n');

  const remote = new RemoteControl();

  const light = new Light();
  const ac = new AirConditioner();

  const lightOn = new LightOnCommand(light);
  const lightOff = new LightOffCommand(light);
  const acOn = new ACOnCommand(ac);
  const acIncreaseTemp = new ACIncreaseTempCommand(ac);

  console.log('Executing commands:');
  remote.executeCommand(lightOn);
  remote.executeCommand(acOn);
  remote.executeCommand(acIncreaseTemp);
  remote.executeCommand(acIncreaseTemp);

  console.log('\nUndoing commands:');
  remote.undoLastCommand();
  remote.undoLastCommand();
  remote.undoLastCommand();

  console.log('\nExecuting more commands:');
  remote.executeCommand(lightOff);

  console.log('\n');
}
