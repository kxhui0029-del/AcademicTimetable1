/**
 * QUICK MODULE TEST SCRIPT
 * Copy paste this into browser console at http://127.0.0.1:5500
 */

console.log('🧪 Starting Quick Module Test...\n');

// Function to test
const quickTest = () => {
    const results = {
        passed: 0,
        failed: 0,
        tests: []
    };

    const test = (name, condition, expected) => {
        const status = condition === expected;
        results.tests.push({ name, status, actual: condition, expected });
        if (status) {
            results.passed++;
            console.log(`✅ ${name}: ${condition}`);
        } else {
            results.failed++;
            console.error(`❌ ${name}: Expected ${expected}, got ${condition}`);
        }
    };

    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    // Test 1: Data Counts
    console.log('📊 Testing Data Counts...');
    test('Total Users', DataStore.getUsers().length, 34);
    test('Total Lecturers', DataStore.getLecturers().length, 32);
    test('Total Students', DataStore.getStudents().length, 50);
    test('Total Subjects', DataStore.getSubjects().length, 15);
    test('Total Rooms', DataStore.getRooms().length, 15);
    test('Total Timeslots', DataStore.getTimeslots().length, 25);

    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    // Test 2: User Accounts
    console.log('👥 Testing User Accounts...');
    const adminUser = DataStore.getUserByEmail('admin@utem.edu.my');
    test('Admin exists', adminUser !== undefined, true);
    test('Admin role', adminUser?.role, 'admin');

    const lecturerUser = DataStore.getUserByEmail('mohdhariz@utem.edu.my');
    test('Lecturer exists', lecturerUser !== undefined, true);
    test('Lecturer role', lecturerUser?.role, 'lecturer');
    test('Lecturer password', lecturerUser?.password, 'lecturer123');

    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    // Test 3: Multiple Lecturers
    console.log('👨‍🏫 Testing Random Lecturers...');
    const testEmails = [
        'safiza@utem.edu.my',
        'nurulakmar@utem.edu.my',
        'faheem@utem.edu.my'
    ];

    testEmails.forEach(email => {
        const user = DataStore.getUserByEmail(email);
        test(`${email} exists`, user !== undefined, true);
        test(`${email} is lecturer`, user?.role, 'lecturer');
    });

    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    // Test 4: Validators
    console.log('✍️ Testing Validators...');
    test('Valid email', Validator.validateEmail('test@utem.edu.my').valid, true);
    test('Invalid email', Validator.validateEmail('notanemail').valid, false);
    test('Valid matric', Validator.validateMatricNo('B022110001').valid, true);
    test('Invalid matric', Validator.validateMatricNo('123').valid, false);
    test('Valid staff ID', Validator.validateStaffId('L001').valid, true);
    test('Invalid staff ID', Validator.validateStaffId('ABC').valid, false);

    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    // Test 5: Storage
    console.log('💾 Testing Storage...');
    const storageInfo = storageManager.getStorageInfo();
    test('Storage available', storageInfo !== null, true);
    test('Storage type', storageInfo.type, 'localStorage');

    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    // Test 6: Error Handler
    console.log('🔔 Testing Error Handler...');
    test('ErrorHandler exists', typeof errorHandler, 'object');
    test('Success method exists', typeof errorHandler.success, 'function');
    test('Error method exists', typeof errorHandler.error, 'function');

    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    // Summary
    console.log('📊 TEST SUMMARY');
    console.log('═══════════════════════════════════════════');
    console.log(`Total Tests: ${results.tests.length}`);
    console.log(`✅ Passed: ${results.passed}`);
    console.log(`❌ Failed: ${results.failed}`);
    console.log(`Success Rate: ${((results.passed / results.tests.length) * 100).toFixed(1)}%`);

    if (results.failed === 0) {
        console.log('\n🎉 ALL TESTS PASSED! System is working correctly!');
    } else {
        console.log(`\n⚠️ ${results.failed} test(s) failed. Please investigate.`);
    }

    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    // Test toasts (visual verification)
    console.log('🔔 Testing Toast Notifications (Visual)...');
    console.log('You should see 4 toast notifications appear on screen:');
    setTimeout(() => errorHandler.success('✅ Success toast working!'), 100);
    setTimeout(() => errorHandler.error('❌ Error toast working!'), 600);
    setTimeout(() => errorHandler.warning('⚠️ Warning toast working!'), 1100);
    setTimeout(() => errorHandler.info('ℹ️ Info toast working!'), 1600);

    return results;
};

// Run the test
const testResults = quickTest();

// Export results for further inspection
window.testResults = testResults;
console.log('\n💡 Results saved to window.testResults for inspection');
