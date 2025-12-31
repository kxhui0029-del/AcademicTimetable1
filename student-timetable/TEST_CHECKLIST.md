# ✅ Complete System Test Checklist

## 🧪 Pre-Test Setup
- [ ] Clear localStorage: `localStorage.clear(); location.reload();`
- [ ] URL: `http://127.0.0.1:5500/index.html`
- [ ] Expected: 34 user accounts (1 admin, 32 lecturers, 1 student)

---

## 1️⃣ Authentication Module

### Admin Login
- [ ] Email: `admin@utem.edu.my`
- [ ] Password: `admin123`
- [ ] Expected: Redirect to `/pages/admin/dashboard.html`
- [ ] Expected: Green success toast "Welcome back, Admin FTMK!"

### Lecturer Login  
- [ ] Email: `mohdhariz@utem.edu.my`
- [ ] Password: `lecturer123`
- [ ] Expected: Redirect to `/pages/lecturer/dashboard.html`
- [ ] Expected: Green success toast "Welcome back, Mohd Hariz Naim!"

### Student Login
- [ ] Email: `student@utem.edu.my`
- [ ] Password: `student123`
- [ ] Expected: Redirect to `/pages/student/dashboard.html`
- [ ] Expected: Green success toast

### Error Handling
- [ ] Empty fields → Error: "Please enter both email and password"
- [ ] Invalid email → Error: "Invalid email format"
- [ ] Wrong password → Error: "Invalid credentials"

**Status:** ⬜ Not Tested | ✅ Passed | ❌ Failed

---

## 2️⃣ Admin Module

### Admin Dashboard (`/pages/admin/dashboard.html`)
- [ ] Stats cards show correct counts:
  - Total Lecturers: 32
  - Total Students: 50
  - Total Subjects: 15
  - Total Rooms: 15
- [ ] Recent activity section loads
- [ ] Quick actions buttons visible
- [ ] No console errors

### Lecturers Management (`/pages/admin/lecturers.html`)
- [ ] Table loads with 32 lecturers
- [ ] Search works (try "Mohd Hariz")
- [ ] "Add Lecturer" button opens modal
- [ ] Can view lecturer details
- [ ] Edit function works
- [ ] Delete function works (with confirmation)
- [ ] Success toasts appear (green)

### Students Management (`/pages/admin/students.html`)
- [ ] Table loads with 50 students
- [ ] Search works
- [ ] CRUD operations work
- [ ] Success toasts appear

### Subjects Management (`/pages/admin/subjects.html`)
- [ ] Table loads with 15 BITP subjects
- [ ] Lecturer dropdown populated (32 lecturers)
- [ ] CRUD operations work
- [ ] Success toasts appear

### Rooms Management (`/pages/admin/rooms.html`)
- [ ] Table loads with 15 rooms
- [ ] FTMK and FTK rooms visible
- [ ] CRUD operations work
- [ ] Capacity validation works

### Timeslots Management (`/pages/admin/timeslots.html`)
- [ ] Table loads with 25 timeslots
- [ ] Days: Monday-Friday
- [ ] Times: 08:00-18:00 (5 slots per day)
- [ ] Add timeslot works
- [ ] Delete works

### Timetable Generation (`/pages/admin/generate-timetable.html`)
- [ ] Page loads without errors
- [ ] Generate button works
- [ ] Conflict detection works
- [ ] Generated timetable displays
- [ ] Export to CSV works
- [ ] Print function works

**Status:** ⬜ Not Tested | ✅ Passed | ❌ Failed

---

## 3️⃣ Lecturer Module

### Lecturer Dashboard (`/pages/lecturer/dashboard.html`)
- [ ] Welcome message with lecturer name
- [ ] Stats show:
  - Assigned Subjects: 0 (no subjects assigned yet)
  - Weekly Classes: 0
  - Teaching Hours: 0
- [ ] "No subjects assigned yet" message
- [ ] "No classes scheduled yet" message
- [ ] "View Full Timetable" button works
- [ ] Logout works

### Test with Multiple Lecturers
Try logging in with different lecturers:
- [ ] `mohdhariz@utem.edu.my` / `lecturer123`
- [ ] `safiza@utem.edu.my` / `lecturer123`
- [ ] `nurulakmar@utem.edu.my` / `lecturer123`
- [ ] All should load their respective dashboards

**Status:** ⬜ Not Tested | ✅ Passed | ❌ Failed

---

## 4️⃣ Student Module

### Student Dashboard (`/pages/student/dashboard.html`)
- [ ] Welcome message  
- [ ] Student info displays correctly
- [ ] Course list shows
- [ ] Weekly schedule section
- [ ] "View Full Timetable" button works
- [ ] Logout works

**Status:** ⬜ Not Tested | ✅ Passed | ❌ Failed

---

## 5️⃣ Timetable View (`/pages/timetable/view.html`)

### For All Roles
- [ ] Grid layout shows Mon-Fri
- [ ] Time slots 08:00-18:00
- [ ] Classes display in correct slots
- [ ] Color coding by subject
- [ ] Room names visible
- [ ] Lecturer names visible
- [ ] Print button works
- [ ] Export button works
- [ ] Responsive on mobile

**Status:** ⬜ Not Tested | ✅ Passed | ❌ Failed

---

## 6️⃣ Error Handling & Validation

### Toast Notifications
- [ ] Success toasts (green) ✓
- [ ] Error toasts (red) ✗
- [ ] Warning toasts (orange) ⚠
- [ ] Info toasts (blue) ℹ
- [ ] Auto-dismiss after 5 seconds
- [ ] Close button (×) works
- [ ] Multiple toasts stack correctly

### Form Validation
- [ ] Email format validation
- [ ] Required fields validation
- [ ] Matric number format (B#########)
- [ ] Staff ID format (L###)
- [ ] Phone number validation
- [ ] Credit hours (1-4)
- [ ] Room capacity (1-200)

### Storage
- [ ] localStorage working
- [ ] Data persists after refresh
- [ ] Clear localStorage clears data
- [ ] Data re-initializes correctly

**Status:** ⬜ Not Tested | ✅ Passed | ❌ Failed

---

## 7️⃣ Animations & UI

### Page Transitions
- [ ] Fade in on page load
- [ ] Card slide-up animations
- [ ] Stagger effect on multiple cards
- [ ] Hover lift effect on cards
- [ ] Button ripple effect
- [ ] Smooth navigation

### Interactive Elements
- [ ] Buttons have hover effects
- [ ] Table rows highlight on hover
- [ ] Modals slide in smoothly
- [ ] Side navigation works
- [ ] Mobile menu toggle works

**Status:** ⬜ Not Tested | ✅ Passed | ❌ Failed

---

## 8️⃣ Browser Compatibility

### Desktop Browsers
- [ ] Chrome/Edge (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)

### Mobile Responsive
- [ ] Mobile view (< 768px)
- [ ] Tablet view (768px - 1024px)
- [ ] Desktop view (> 1024px)

**Status:** ⬜ Not Tested | ✅ Passed | ❌ Failed

---

## 9️⃣ Data Integrity

### Check Console Logs
- [ ] "🔄 Initializing data for first time..."
- [ ] "✅ Real UTeM FTMK data initialized successfully from SeedData"
- [ ] "✅ 34 user accounts created (including all 32 lecturers)"
- [ ] No error messages in console
- [ ] No infinite loops
- [ ] No "undefined" errors

### Verify Data Counts
Run in console:
```javascript
console.log('Users:', DataStore.getUsers().length); // Should be 34
console.log('Lecturers:', DataStore.getLecturers().length); // Should be 32
console.log('Students:', DataStore.getStudents().length); // Should be 50
console.log('Subjects:', DataStore.getSubjects().length); // Should be 15
console.log('Rooms:', DataStore.getRooms().length); // Should be 15
console.log('Timeslots:', DataStore.getTimeslots().length); // Should be 25
```

**Status:** ⬜ Not Tested | ✅ Passed | ❌ Failed

---

## 🐛 Known Issues / Notes

| Issue | Severity | Status | Notes |
|-------|----------|--------|-------|
| | | | |

---

## 📊 Test Summary

**Total Tests:** 100+  
**Passed:** ___  
**Failed:** ___  
**Not Tested:** ___  

**Overall Status:** ⬜ Not Started | 🟡 In Progress | ✅ All Passed | ❌ Has Failures

---

## 🔍 Quick Test Commands

### Console Commands
```javascript
// Clear and reset
localStorage.clear();
location.reload();

// Check data
console.table(DataStore.getUsers());
console.table(DataStore.getLecturers());

// Test error handler
errorHandler.success('Test success message');
errorHandler.error('Test error message');
errorHandler.warning('Test warning message');

// Test validator
Validator.validateEmail('test@utem.edu.my');
Validator.validateMatricNo('B022110001');
Validator.validateStaffId('L001');

// Storage info
storageManager.getStorageInfo();
```

---

**Tester:** _______________  
**Date:** _______________  
**Time:** _______________  
**Environment:** http://127.0.0.1:5500
