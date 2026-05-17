const CredibilityAdapter = require('../src/adapter');

async function testAdapter() {
  console.log('Testing CredibilityAdapter...');
  const adapter = new CredibilityAdapter();
  
  const testText = "This is a legitimate news story about a local event that actually happened.";
  const result = await adapter.scoreText(testText);
  
  console.log('Result:', JSON.stringify(result, null, 2));
  
  if (result.score !== undefined && result.reason) {
    console.log('Adapter test passed (basic validation)');
    return true;
  }
  return false;
}

(async () => {
  try {
    const ok = await testAdapter();
    process.exit(ok ? 0 : 1);
  } catch (err) {
    console.error('Test error:', err);
    process.exit(1);
  }
})();
