# 👨‍🏫 Lecturer Login System - Documentation

## 🎯 Overview

Sistem sekarang **auto-generate user accounts untuk semua 32 lecturer** dari data pensyarah yang ada. Setiap lecturer boleh login menggunakan email UTeM mereka!

---

## ✅ Apa Yang Telah Dibuat

### 1. Auto-Generate User Accounts

**File Modified:** `js/seed-data.js`

Tambah function `getUserAccounts()` yang auto-create accounts untuk semua lecturer.

### 2. Updated Data Initialization

**File Modified:** `js/data-store.js`

Update `initSampleData()` untuk guna `getUserAccounts()`.

---

## 📋 Semua 32 Lecturer Credentials

Semua lecturer boleh login dengan format:
- **Email:** `[email dari sistem]`
- **Password:** `lecturer123`

### Senarai Lengkap:

| No | Nama Lecturer | Email |
|----|---------------|-------|
| 1 | Mohd Hariz Naim | mohdhariz@utem.edu.my |
| 2 | Muhammad Faheem bin Mohd Ezani | faheem@utem.edu.my |
| 3 | Nurul Akmar Emran, Prof. Madya, Ts., Dr. | nurulakmar@utem.edu.my |
| 4 | Hidayah bt. Rahmanan, Ts. | hidayah@utem.edu.my |
| 5 | Norashikin bt. Ahmad, Ts, Dr. | norashikin@utem.edu.my |
| 6 | Nurul Izrin Md Saleh, Dr. | nurulizrin@utem.edu.my |
| 7 | Noor Azilah Muda | noorazilah@utem.edu.my |
| 8 | Noraswaliza bt. Abdullah, Ts, Dr. | noraswaliza@utem.edu.my |
| 9 | Syahida Mohtar, Dr | syahida@utem.edu.my |
| 10 | Noorrezam Yusop, Dr. | noorrezam@utem.edu.my |
| 11 | Mashanum bt. Osman, Ts. | mashanum@utem.edu.my |
| 12 | Safiza Suhana bt. Kamal Baharin | safiza@utem.edu.my |
| 13 | Fathin Nabilla Md Leza, Ts. | fathin@utem.edu.my |
| 14 | Nor Aiza Moketar, Dr. | noraiza@utem.edu.my |
| 15 | Ummi Rabaah binti Hashim, Ts, Dr. | ummi@utem.edu.my |
| 16 | Pang Kok An | pangkok@utem.edu.my |
| 17 | Muhammad Suhaizan Sulong | suhaizan@utem.edu.my |
| 18 | Zahriah Othman, Dr | zahriah@utem.edu.my |
| 19 | Intan Ermahani Abd Jalil, Dr. | intan@utem.edu.my |
| 20 | Maslita bt. Abdul Aziz, Ts. | maslita@utem.edu.my |
| 21 | Sabrina bt. Ahmad, Prof. Madya, Dr | sabrina@utem.edu.my |
| 22 | Nuridawati Mustafa, Ts, Dr. | nuridawati@utem.edu.my |
| 23 | Raja Rina Raja Ikram, Ts, Dr. | rajarina@utem.edu.my |
| 24 | Nor Hafeizah Hassan, Dr | norhafeizah@utem.edu.my |
| 25 | Lizawati binti Salahuddin, Ts., Dr | lizawati@utem.edu.my |
| 26 | Mohd Sanusi Azmi, PM, Dr. | mohdsanusi@utem.edu.my |
| 27 | Emaliana bt. Kasmuri, Dr. | emaliana@utem.edu.my |
| 28 | Abdul Karim bin Mohamad, Ts, Dr | abdulkarim@utem.edu.my |
| 29 | Kasturi Kanchymalay, Dr. | kasturi@utem.edu.my |
| 30 | Mohd Khanapi Abd Ghani, Prof Dr. | khanapi@utem.edu.my |
| 31 | Nur Atikah Arbain, Dr. | nuratikah@utem.edu.my |
| 32 | Amir Sharifuddin Kassim | amir@utem.edu.my |

**Password untuk semua:** `lecturer123`

---

## 🧪 Cara Test

### Clear Data & Reload:
```javascript
localStorage.clear(); location.reload();
```

### Login Examples:
- `mohdhariz@utem.edu.my` / `lecturer123`
- `safiza@utem.edu.my` / `lecturer123`
- `nurulakmar@utem.edu.my` / `lecturer123`

---

**✅ Sistem Ready: Semua 32 Lecturer Boleh Login!** 🎓
