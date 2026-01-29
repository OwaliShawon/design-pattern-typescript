// Chain of Responsibility Pattern: Support Ticket System
// Passes request along a chain of handlers

enum TicketPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL',
}

class SupportTicket {
  constructor(
    public id: string,
    public priority: TicketPriority,
    public description: string
  ) {}
}

// Handler interface
abstract class SupportHandler {
  protected nextHandler?: SupportHandler;

  setNext(handler: SupportHandler): SupportHandler {
    this.nextHandler = handler;
    return handler;
  }

  handle(ticket: SupportTicket): void {
    if (this.canHandle(ticket)) {
      this.processTicket(ticket);
    } else if (this.nextHandler) {
      console.log(`⏭️ Escalating to next level...`);
      this.nextHandler.handle(ticket);
    } else {
      console.log(`❌ No handler available for this ticket`);
    }
  }

  protected abstract canHandle(ticket: SupportTicket): boolean;
  protected abstract processTicket(ticket: SupportTicket): void;
}

// Concrete Handlers
class Level1Support extends SupportHandler {
  protected canHandle(ticket: SupportTicket): boolean {
    return ticket.priority === TicketPriority.LOW;
  }

  protected processTicket(ticket: SupportTicket): void {
    console.log(`👨‍💼 Level 1 Support: Handling ticket ${ticket.id}`);
    console.log(`   Description: ${ticket.description}`);
    console.log(`   ✅ Resolved by Level 1`);
  }
}

class Level2Support extends SupportHandler {
  protected canHandle(ticket: SupportTicket): boolean {
    return ticket.priority === TicketPriority.MEDIUM;
  }

  protected processTicket(ticket: SupportTicket): void {
    console.log(`👨‍💻 Level 2 Support: Handling ticket ${ticket.id}`);
    console.log(`   Description: ${ticket.description}`);
    console.log(`   ✅ Resolved by Level 2`);
  }
}

class Level3Support extends SupportHandler {
  protected canHandle(ticket: SupportTicket): boolean {
    return ticket.priority === TicketPriority.HIGH;
  }

  protected processTicket(ticket: SupportTicket): void {
    console.log(`👨‍🔧 Level 3 Support: Handling ticket ${ticket.id}`);
    console.log(`   Description: ${ticket.description}`);
    console.log(`   ✅ Resolved by Level 3`);
  }
}

class ManagementSupport extends SupportHandler {
  protected canHandle(ticket: SupportTicket): boolean {
    return ticket.priority === TicketPriority.CRITICAL;
  }

  protected processTicket(ticket: SupportTicket): void {
    console.log(`👔 Management: Handling critical ticket ${ticket.id}`);
    console.log(`   Description: ${ticket.description}`);
    console.log(`   ✅ Resolved by Management`);
  }
}

// Usage
export function runChainOfResponsibilityExample() {
  console.log('=== Chain of Responsibility: Support Ticket System ===\n');

  // Setup chain
  const level1 = new Level1Support();
  const level2 = new Level2Support();
  const level3 = new Level3Support();
  const management = new ManagementSupport();

  level1.setNext(level2).setNext(level3).setNext(management);

  // Create tickets
  const tickets = [
    new SupportTicket('T001', TicketPriority.LOW, 'Password reset'),
    new SupportTicket('T002', TicketPriority.MEDIUM, 'Software installation issue'),
    new SupportTicket('T003', TicketPriority.HIGH, 'Server performance degradation'),
    new SupportTicket('T004', TicketPriority.CRITICAL, 'Data breach detected'),
  ];

  // Process tickets
  tickets.forEach((ticket, index) => {
    console.log(`\nProcessing Ticket ${index + 1}:`);
    level1.handle(ticket);
  });

  console.log('\n');
}
