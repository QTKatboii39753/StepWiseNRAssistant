// Simple test using Node's built-in assert module
const assert = require('assert');

// Simple function to test
function add(a, b) {
  return a + b;
}

// Test cases
try {
  console.log('Running tests...');
  
  // Test 1: 1 + 1 = 2
  assert.strictEqual(add(1, 1), 2, '1 + 1 should equal 2');
  console.log('✅ Test 1 passed');
  
  // Test 2: 2 + 3 = 5
  assert.strictEqual(add(2, 3), 5, '2 + 3 should equal 5');
  console.log('✅ Test 2 passed');
  
  console.log('All tests passed!');
} catch (error) {
  console.error('❌ Test failed:', error.message);
  process.exit(1);
}
