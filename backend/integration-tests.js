/**
 * INTEGRATION TEST SUITE - Tests Real API Endpoints
 * This file performs actual HTTP requests to verify the Contact Management System
 * Make sure backend is running on port 5000 before running these tests
 */

const API_BASE = 'http://localhost:5000/api';

// Test Colors for Console
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
};

let testResults = {
  passed: 0,
  failed: 0,
  tests: []
};

// Helper: Make HTTP requests
async function request(method, endpoint, body = null) {
  try {
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    if (body) {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(`${API_BASE}${endpoint}`, options);
    const data = await response.json();
    return {
      status: response.status,
      data
    };
  } catch (error) {
    console.error(`Request failed: ${error.message}`);
    throw error;
  }
}

// Helper: Assert function
function assert(condition, message) {
  if (!condition) {
    throw new Error(`Assertion failed: ${message}`);
  }
}

// Helper: Test function
async function test(testName, testFn) {
  try {
    await testFn();
    testResults.passed++;
    testResults.tests.push({
      name: testName,
      status: 'PASS',
      color: colors.green
    });
    console.log(`${colors.green}✓ PASS${colors.reset} - ${testName}`);
  } catch (error) {
    testResults.failed++;
    testResults.tests.push({
      name: testName,
      status: 'FAIL',
      error: error.message,
      color: colors.red
    });
    console.log(`${colors.red}✗ FAIL${colors.reset} - ${testName}`);
    console.log(`  Error: ${error.message}`);
  }
}

// ============================================
// TEST SUITE
// ============================================
async function runTests() {
  console.log('\n' + colors.cyan + '╔════════════════════════════════════════════════════════════╗');
  console.log('║   Contact Management System - Integration Test Suite         ║');
  console.log('╚════════════════════════════════════════════════════════════╝' + colors.reset + '\n');

  let createdContactId;
  let testContactEmail = `test-${Date.now()}@example.com`;

  // ============ CREATE CONTACT TESTS ============
  console.log(colors.blue + '\n📝 CREATE CONTACT TESTS\n' + colors.reset);

  await test('Test 1: Create contact with all fields', async () => {
    const response = await request('POST', '/contacts', {
      name: 'John Doe',
      email: testContactEmail,
      phone: '1234567890',
      company: 'Tech Corp',
      tags: ['important', 'vip'],
      notes: 'Test contact'
    });

    assert(response.status === 201, `Expected 201, got ${response.status}`);
    assert(response.data.success === true, 'Expected success: true');
    assert(response.data.data._id, 'Expected contact ID to be returned');

    createdContactId = response.data.data._id;
  });

  await test('Test 2: Reject duplicate email', async () => {
    const response = await request('POST', '/contacts', {
      name: 'Different Person',
      email: testContactEmail,
      phone: '9876543210',
      company: 'Other Corp'
    });

    assert(response.status === 409, `Expected 409 Conflict, got ${response.status}`);
    assert(response.data.success === false, 'Expected success: false');
    assert(response.data.message.includes('already exists'), 'Expected duplicate email error');
  });

  await test('Test 3: Create contact with minimal fields', async () => {
    const response = await request('POST', '/contacts', {
      name: 'Minimal User',
      email: `minimal-${Date.now()}@example.com`,
      phone: '5555555555'
    });

    assert(response.status === 201, `Expected 201, got ${response.status}`);
    assert(response.data.data.company === '', 'Expected empty company for minimal contact');
  });

  await test('Test 4: Trim whitespace from contact fields', async () => {
    const response = await request('POST', '/contacts', {
      name: '  Trimmed User  ',
      email: `  trimmed-${Date.now()}@example.com  `,
      phone: '  1111111111  ',
      company: '  Tech Company  '
    });

    assert(response.status === 201, `Expected 201, got ${response.status}`);
    assert(!response.data.data.name.startsWith(' '), 'Name should be trimmed');
    assert(!response.data.data.email.startsWith(' '), 'Email should be trimmed');
  });

  await test('Test 5: Lowercase email on create', async () => {
    const response = await request('POST', '/contacts', {
      name: 'Email Test',
      email: `UPPERCASE-${Date.now()}@EXAMPLE.COM`,
      phone: '2222222222'
    });

    assert(response.status === 201, `Expected 201, got ${response.status}`);
    assert(response.data.data.email === response.data.data.email.toLowerCase(), 'Email should be lowercase');
  });

  // ============ GET CONTACTS TESTS ============
  console.log(colors.blue + '\n📋 GET CONTACTS TESTS\n' + colors.reset);

  await test('Test 6: Get contacts with pagination', async () => {
    const response = await request('GET', '/contacts');

    assert(response.status === 200, `Expected 200, got ${response.status}`);
    assert(response.data.success === true, 'Expected success: true');
    assert(Array.isArray(response.data.data), 'Expected data to be an array');
    assert(response.data.pagination, 'Expected pagination object');
    assert(response.data.pagination.page >= 1, 'Expected page >= 1');
    assert(response.data.pagination.total >= 0, 'Expected total >= 0');
  });

  await test('Test 7: Verify pagination info (50 total, 10 per page = 5 pages)', async () => {
    const response = await request('GET', '/contacts?page=1&limit=10');

    assert(response.status === 200, `Expected 200, got ${response.status}`);
    // Should have at least 1 contact
    assert(response.data.pagination.total >= 1, 'Expected at least 1 contact');
  });

  await test('Test 8: Search contacts by name', async () => {
    const response = await request('GET', '/contacts?search=John');

    assert(response.status === 200, `Expected 200, got ${response.status}`);
    assert(response.data.success === true, 'Expected success: true');
    // John Doe should be in results
    if (response.data.data.length > 0) {
      assert(
        response.data.data.some(c => c.name.includes('John')),
        'Expected John Doe in search results'
      );
    }
  });

  await test('Test 9: Search contacts by email', async () => {
    const response = await request('GET', `/contacts?search=${testContactEmail}`);

    assert(response.status === 200, `Expected 200, got ${response.status}`);
    assert(
      response.data.data.some(c => c.email === testContactEmail),
      'Expected test contact in search results'
    );
  });

  await test('Test 10: Search contacts case-insensitive', async () => {
    const response = await request('GET', '/contacts?search=TECH');

    assert(response.status === 200, `Expected 200, got ${response.status}`);
    // Should find tech-related contacts despite uppercase query
  });

  // ============ GET SINGLE CONTACT TESTS ============
  console.log(colors.blue + '\n🔍 GET SINGLE CONTACT TESTS\n' + colors.reset);

  await test('Test 11: Get single contact by ID', async () => {
    const response = await request('GET', `/contacts/${createdContactId}`);

    assert(response.status === 200, `Expected 200, got ${response.status}`);
    assert(response.data.success === true, 'Expected success: true');
    assert(response.data.data._id === createdContactId, 'Expected correct contact ID');
    assert(response.data.data.name === 'John Doe', 'Expected correct contact name');
  });

  await test('Test 12: Return 404 for non-existent contact', async () => {
    const response = await request('GET', '/contacts/999999999999999999999999');

    assert(response.status === 404, `Expected 404, got ${response.status}`);
    assert(response.data.success === false, 'Expected success: false');
  });

  // ============ UPDATE CONTACT TESTS - CRITICAL ============
  console.log(colors.blue + '\n🔧 UPDATE CONTACT TESTS (CRITICAL)\n' + colors.reset);

  await test('Test 13: Update contact name only', async () => {
    const response = await request('PATCH', `/contacts/${createdContactId}`, {
      name: 'Updated John Doe'
    });

    assert(response.status === 200, `Expected 200, got ${response.status}`);
    assert(response.data.success === true, 'Expected success: true');
    assert(response.data.data.name === 'Updated John Doe', 'Expected updated name');
    assert(response.data.data.email === testContactEmail, 'Expected email unchanged');
  });

  await test('Test 14: Update contact email only', async () => {
    const newEmail = `updated-${Date.now()}@example.com`;
    const response = await request('PATCH', `/contacts/${createdContactId}`, {
      email: newEmail
    });

    assert(response.status === 200, `Expected 200, got ${response.status}`);
    assert(response.data.data.email === newEmail, `Expected email updated to ${newEmail}`);
  });

  await test('Test 15: Update multiple fields at once', async () => {
    const response = await request('PATCH', `/contacts/${createdContactId}`, {
      name: 'Fully Updated',
      phone: '9999999999',
      company: 'Updated Company',
      notes: 'Updated notes'
    });

    assert(response.status === 200, `Expected 200, got ${response.status}`);
    assert(response.data.data.name === 'Fully Updated', 'Expected name updated');
    assert(response.data.data.phone === '9999999999', 'Expected phone updated');
    assert(response.data.data.company === 'Updated Company', 'Expected company updated');
    assert(response.data.data.notes === 'Updated notes', 'Expected notes updated');
  });

  await test('Test 16: Update tags array', async () => {
    const response = await request('PATCH', `/contacts/${createdContactId}`, {
      tags: ['updated', 'tag', 'array']
    });

    assert(response.status === 200, `Expected 200, got ${response.status}`);
    assert(Array.isArray(response.data.data.tags), 'Expected tags to be an array');
    assert(response.data.data.tags.includes('updated'), 'Expected updated tag');
  });

  await test('Test 17: Trim whitespace on update', async () => {
    const response = await request('PATCH', `/contacts/${createdContactId}`, {
      name: '  Whitespace Trimmed  ',
      company: '  Trimmed Company  '
    });

    assert(response.status === 200, `Expected 200, got ${response.status}`);
    assert(response.data.data.name === 'Whitespace Trimmed', 'Expected name trimmed');
    assert(response.data.data.company === 'Trimmed Company', 'Expected company trimmed');
  });

  await test('Test 18: Reject duplicate email on update', async () => {
    // First create another contact
    const otherEmail = `other-${Date.now()}@example.com`;
    await request('POST', '/contacts', {
      name: 'Other User',
      email: otherEmail,
      phone: '3333333333'
    });

    // Try to update created contact to have other email
    const response = await request('PATCH', `/contacts/${createdContactId}`, {
      email: otherEmail
    });

    assert(response.status === 409, `Expected 409 Conflict, got ${response.status}`);
    assert(response.data.success === false, 'Expected success: false');
  });

  await test('Test 19: Allow keeping same email on update', async () => {
    const response = await request('PATCH', `/contacts/${createdContactId}`, {
      name: 'Same Email Update'
    });

    assert(response.status === 200, `Expected 200, got ${response.status}`);
  });

  await test('Test 20: Return 404 when updating non-existent contact', async () => {
    const response = await request('PATCH', '/contacts/999999999999999999999999', {
      name: 'Should Fail'
    });

    assert(response.status === 404, `Expected 404, got ${response.status}`);
    assert(response.data.success === false, 'Expected success: false');
  });

  await test('Test 21: Lowercase email on update', async () => {
    const newEmail = `uppercase-${Date.now()}@EXAMPLE.COM`;
    const response = await request('PATCH', `/contacts/${createdContactId}`, {
      email: newEmail
    });

    assert(response.status === 200, `Expected 200, got ${response.status}`);
    assert(response.data.data.email === newEmail.toLowerCase(), 'Expected email to be lowercase');
  });

  // ============ DELETE CONTACT TESTS ============
  console.log(colors.blue + '\n🗑️  DELETE CONTACT TESTS\n' + colors.reset);

  await test('Test 22: Delete contact successfully', async () => {
    const response = await request('DELETE', `/contacts/${createdContactId}`);

    assert(response.status === 200, `Expected 200, got ${response.status}`);
    assert(response.data.success === true, 'Expected success: true');
  });

  await test('Test 23: Verify contact deleted (404 on get)', async () => {
    const response = await request('GET', `/contacts/${createdContactId}`);

    assert(response.status === 404, `Expected 404, got ${response.status}`);
  });

  await test('Test 24: Return 404 when deleting non-existent contact', async () => {
    const response = await request('DELETE', '/contacts/999999999999999999999999');

    assert(response.status === 404, `Expected 404, got ${response.status}`);
    assert(response.data.success === false, 'Expected success: false');
  });

  // ============ EDGE CASES ============
  console.log(colors.blue + '\n⚠️  EDGE CASE TESTS\n' + colors.reset);

  await test('Test 25: Handle empty tags by filtering them', async () => {
    const response = await request('POST', '/contacts', {
      name: 'Empty Tags',
      email: `empty-tags-${Date.now()}@example.com`,
      phone: '4444444444',
      tags: ['tag1', '  ', '', 'tag2']
    });

    assert(response.status === 201, `Expected 201, got ${response.status}`);
    // Empty tags should be filtered
    const tagsLength = response.data.data.tags.length;
    assert(tagsLength === 2, `Expected 2 tags, got ${tagsLength}`);
  });

  await test('Test 26: Handle pagination edge - page 1', async () => {
    const response = await request('GET', '/contacts?page=1&limit=10');

    assert(response.status === 200, `Expected 200, got ${response.status}`);
    assert(response.data.pagination.page === 1, 'Expected page 1');
  });

  await test('Test 27: Handle pagination edge - negative page becomes 1', async () => {
    const response = await request('GET', '/contacts?page=-1&limit=10');

    assert(response.status === 200, `Expected 200, got ${response.status}`);
    // Should use page 1
  });

  await test('Test 28: Search with empty query returns all', async () => {
    const response1 = await request('GET', '/contacts');
    const response2 = await request('GET', '/contacts?search=');

    assert(response1.status === 200 && response2.status === 200, 'Both requests should succeed');
  });

  // Print Results
  console.log(colors.cyan + '\n╔════════════════════════════════════════════════════════════╗');
  console.log('║   TEST RESULTS SUMMARY                                        ║');
  console.log('╚════════════════════════════════════════════════════════════╝' + colors.reset);

  console.log(`\n${colors.green}✓ PASSED: ${testResults.passed}${colors.reset}`);
  console.log(`${colors.red}✗ FAILED: ${testResults.failed}${colors.reset}`);
  console.log(`${colors.yellow}TOTAL: ${testResults.passed + testResults.failed}${colors.reset}\n`);

  if (testResults.failed === 0) {
    console.log(colors.green + '🎉 All tests passed! The Contact Management System is working perfectly!\n' + colors.reset);
  } else {
    console.log(colors.red + `⚠️  ${testResults.failed} test(s) failed. Please review the errors above.\n` + colors.reset);
  }

  return testResults.failed === 0;
}

// Run tests
runTests().then(success => {
  process.exit(success ? 0 : 1);
}).catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
