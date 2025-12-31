/**
 * QUICK FIX SCRIPT
 * Run this in browser console to fix the duplicate entry error
 */

// Step 1: Clear all data
console.log('🧹 Clearing all data...');
localStorage.clear();

// Step 2: Reload page
console.log('🔄 Reloading page...');
setTimeout(() => {
    location.reload();
}, 500);

// After reload, check console - you should see:
// "🔄 Initializing data for first time..."
// "✅ 34 user accounts created (including all 32 lecturers)"
