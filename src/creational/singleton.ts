// Singleton Pattern: Logger
// Ensures a class has only one instance and provides global access

class Logger {
  private static instance: Logger;
  private logs: string[] = [];

  // Private constructor prevents direct construction
  private constructor() {
    console.log('📝 Logger instance created');
  }

  static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  log(message: string): void {
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] INFO: ${message}`;
    this.logs.push(logEntry);
    console.log(logEntry);
  }

  error(message: string): void {
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] ERROR: ${message}`;
    this.logs.push(logEntry);
    console.error(logEntry);
  }

  warn(message: string): void {
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] WARN: ${message}`;
    this.logs.push(logEntry);
    console.warn(logEntry);
  }

  getLogs(): string[] {
    return [...this.logs];
  }

  clearLogs(): void {
    this.logs = [];
    console.log('🗑️ Logs cleared');
  }
}

// Usage
export function runSingletonExample() {
  console.log('=== Singleton Pattern: Logger ===\n');

  const logger1 = Logger.getInstance();
  logger1.log('Application started');

  const logger2 = Logger.getInstance();
  logger2.log('Processing request');
  logger2.warn('High memory usage detected');

  // Both logger1 and logger2 are the same instance
  console.log('\nAre logger1 and logger2 the same instance?', logger1 === logger2);

  console.log('\nAll logs:');
  logger1.getLogs().forEach(log => console.log(log));

  console.log('\n');
}
