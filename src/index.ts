// Main entry point to run all design pattern examples

import { runFactoryExample } from './creational/factory';
import { runAbstractFactoryExample } from './creational/abstract-factory';
import { runBuilderExample } from './creational/builder';
import { runSingletonExample } from './creational/singleton';

import { runAdapterExample } from './structural/adapter';
import { runDecoratorExample } from './structural/decorator';
import { runFacadeExample } from './structural/facade';
import { runProxyExample } from './structural/proxy';

import { runStrategyExample } from './behavioral/strategy';
import { runObserverExample } from './behavioral/observer';
import { runCommandExample } from './behavioral/command';
import { runChainOfResponsibilityExample } from './behavioral/chain-of-responsibility';

console.log('╔════════════════════════════════════════════════════════════╗');
console.log('║        DESIGN PATTERNS IN TYPESCRIPT - EXAMPLES            ║');
console.log('╚════════════════════════════════════════════════════════════╝\n');

// Run all examples
async function runAllExamples() {
  console.log('\n🏗️  CREATIONAL PATTERNS\n');
  console.log('━'.repeat(60));
  runFactoryExample();
  runAbstractFactoryExample();
  runBuilderExample();
  runSingletonExample();

  console.log('\n🏛️  STRUCTURAL PATTERNS\n');
  console.log('━'.repeat(60));
  runAdapterExample();
  runDecoratorExample();
  runFacadeExample();
  runProxyExample();

  console.log('\n🎭 BEHAVIORAL PATTERNS\n');
  console.log('━'.repeat(60));
  runStrategyExample();
  runObserverExample();
  runCommandExample();
  runChainOfResponsibilityExample();

  console.log('╔════════════════════════════════════════════════════════════╗');
  console.log('║                   ALL EXAMPLES COMPLETED!                  ║');
  console.log('╚════════════════════════════════════════════════════════════╝');
}

runAllExamples();
