# 📚 Student Timetable Management System
### UTeM FTMK - Sistem Pengurusan Jadual Waktu Pelajar

## 📖 Maklumat Projek

**Kursus:** BITU3923 - WORKSHOP II  
**Institusi:** Universiti Teknikal Malaysia Melaka (UTeM)  
**Fakulti:** Fakulti Teknologi Maklumat dan Komunikasi (FTMK)  
**Semester:** Semester 2, Sesi 2024/2025

---

## 🎯 Objektif Sistem

Sistem ini dibangunkan untuk mengautomasikan pengurusan jadual waktu akademik di UTeM FTMK. Sistem ini memudahkan pihak pentadbir untuk menguruskan pensyarah, pelajar, kursus, bilik dan timeslot dengan cekap, serta menjana jadual waktu secara automatik dengan pengesanan konflik.

---

## ✨ Ciri-ciri Utama

### 🔐 1. Sistem Pengesahan (Authentication)
- Login untuk 3 jenis pengguna: **Admin**, **Pensyarah**, **Pelajar**
- Pengurusan sesi yang selamat
- Role-based access control

### 👨‍💼 2. Modul Admin
- **Dashboard Admin** - Statistik dan ringkasan sistem
- **Pengurusan Pensyarah** - CRUD lengkap untuk data pensyarah
- **Pengurusan Pelajar** - CRUD lengkap untuk data pelajar
- **Pengurusan Kursus** - CRUD lengkap untuk subjek/kursus
- **Pengurusan Bilik** - CRUD lengkap untuk bilik kuliah & makmal
- **Pengurusan Timeslot** - CRUD untuk slot masa kuliah
- **Penjanaan Jadual** - Algoritma automatik dengan conflict detection

### 👨‍🏫 3. Modul Pensyarah
- Dashboard dengan subjek yang diajar
- Jadual waktu mengajar mingguan
- Statistik pengajaran

### 👨‍🎓 4. Modul Pelajar
- Dashboard dengan maklumat profil
- Jadual waktu mingguan
- Senarai kursus yang diambil

### 📅 5. Penjanaan Jadual Waktu
- Algoritma penjadwalan automatik
- Pengesanan konflik (clash detection) untuk:
  - Konflik bilik
  - Konflik pensyarah
  - Konflik masa
- Visualisasi jadual dalam bentuk grid mingguan
- Fungsi eksport ke CSV
- Fungsi print jadual

---

## 🛠️ Teknologi yang Digunakan

### Frontend
- **HTML5** - Struktur halaman
- **CSS3** - Styling dengan glassmorphism effects
- **Vanilla JavaScript** - Logik aplikasi

### Data Management
- **localStorage** - Penyimpanan data client-side
- **Data Separation Architecture** - Data diasingkan dalam `seed-data.js`

### Design
- **Responsive Design** - Berfungsi pada desktop & mobile
- **Modern UI/UX** - Interface yang bersih dan intuitif
- **Green Theme** - Mengikut tema UTeM

---

## 📊 Data Sebenar

Sistem ini menggunakan **data sebenar** dari UTeM FTMK Semester 2 2024/2025:

- ✅ **32 Pensyarah** - Nama sebenar dari FTMK
- ✅ **15 Kursus BITP** - Kod dan nama kursus sebenar
- ✅ **7 Program** - BITM, BITD, BITFI, BITFC, BITE, BITI, Sarjana Muda
- ✅ **15 Bilik** - Kod bilik sebenar (FTK-B1D1, FTMK-LAB1, dll)
- ✅ **25 Timeslot** - Jadual standard UTeM (8am-6pm)

---

## 🚀 Cara Menjalankan Sistem

### Prasyarat
- Web browser moden (Chrome, Firefox, Safari, Edge)
- Python 3.x (untuk HTTP server)

### Langkah 1: Setup
```bash
# Navigate ke folder projek
cd student-timetable
```

### Langkah 2: Jalankan Server
```bash
# Gunakan Python HTTP Server
python3 -m http.server 8000
```

### Langkah 3: Buka Browser
```
http://localhost:8000
```

### Langkah 4: Login
Gunakan salah satu kredensial berikut:

**Admin:**
- Email: `admin@utem.edu.my`
- Password: `admin123`

**Pensyarah (Semua 32 Lecturer):**
- Email: **[Mana-mana email lecturer dari sistem]**
- Password: `lecturer123`
- Contoh:
  - `mohdhariz@utem.edu.my` / `lecturer123`
  - `safiza@utem.edu.my` / `lecturer123`
  - `nurulakmar@utem.edu.my` / `lecturer123`

> **💡 Note:** Semua 32 pensyarah FTMK boleh login dengan email mereka dan password `lecturer123`. Lihat [LECTURER_LOGIN.md](LECTURER_LOGIN.md) untuk senarai lengkap.

**Pelajar:**
- Email: `student@utem.edu.my`
- Password: `student123`

---

## 📁 Struktur Projek

```
student-timetable/
├── index.html              # Halaman login
├── README.md              # Dokumentasi projek (fail ini)
│
├── css/                   # Styling files
│   ├── main.css          # Design system utama
│   ├── auth.css          # Styles untuk authentication
│   ├── dashboard.css     # Styles untuk dashboard
│   └── timetable.css     # Styles untuk timetable
│
├── js/                    # JavaScript files
│   ├── seed-data.js      # Data sebenar UTeM FTMK
│   ├── data-store.js     # CRUD operations & localStorage
│   ├── utils.js          # Helper functions
│   ├── auth.js           # Authentication logic
│   ├── dashboard.js      # Dashboard functionality
│   ├── admin.js          # Admin module logic
│   └── timetable-generator.js  # Scheduling algorithm
│
├── pages/                 # HTML pages
│   ├── admin/            # Admin module pages
│   │   ├── dashboard.html
│   │   ├── lecturers.html
│   │   ├── students.html
│   │   ├── subjects.html
│   │   ├── rooms.html
│   │   ├── timeslots.html
│   │   └── generate-timetable.html
│   │
│   ├── lecturer/         # Lecturer module pages
│   │   └── dashboard.html
│   │
│   ├── student/          # Student module pages
│   │   └── dashboard.html
│   │
│   └── timetable/        # Timetable pages
│       └── view.html
│
└── assets/               # Static assets
    └── images/           # Logo UTeM & FTMK
```

---

## 🎨 Reka Bentuk Sistem

### Arsitektur Data
Sistem menggunakan **Data Separation Architecture**:

1. **seed-data.js** - Menyimpan data awal (seperti database seeder)
2. **data-store.js** - Menguruskan CRUD operations
3. **localStorage** - Menyimpan data secara persistent

### Aliran Data
```
User Input → JavaScript Logic → Data Store → localStorage → UI Update
```

### Ciri-ciri Rekabentuk
- ✨ Glassmorphism effects
- 🎨 Green color scheme (tema UTeM)
- 📱 Responsive design
- 🔄 Smooth animations
- ♿ User-friendly interface

---

## 🧪 Fungsi CRUD

Sistem menyokong operasi **CRUD lengkap** untuk semua entiti:

| Entiti | Create | Read | Update | Delete |
|--------|--------|------|--------|--------|
| Pensyarah | ✅ | ✅ | ✅ | ✅ |
| Pelajar | ✅ | ✅ | ✅ | ✅ |
| Kursus | ✅ | ✅ | ✅ | ✅ |
| Bilik | ✅ | ✅ | ✅ | ✅ |
| Timeslot | ✅ | ✅ | ✅ | ✅ |
| Jadual | ✅ | ✅ | ✅ | ✅ |

---

## 🔮 Pembangunan Masa Depan

### Potensi Peningkatan:
1. **Backend Integration**
   - Sambungan ke MySQL database
   - REST API dengan Node.js/PHP
   - Real-time updates

2. **Ciri Tambahan**
   - Export ke PDF & iCal
   - Email notifications
   - Multi-semester support
   - Pendaftaran kursus pelajar
   - Sistem kehadiran

3. **Peningkatan Algorithm**
   - AI-based scheduling optimization
   - Preference-based allocation
   - Load balancing untuk pensyarah

---

## 📝 Nota Penting

### Data Persistence
- Data disimpan dalam `localStorage` browser
- Clear cache browser akan reset data ke data asal
- Untuk production, disyorkan gunakan backend database

### Browser Compatibility
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### Limitasi
- Data terhad kepada satu browser (localStorage)
- Maximum ~10MB storage (had browser)
- Tiada multi-user concurrent access

---

## 👨‍💻 Dibangunkan Oleh

**Nama Pelajar:** [Nama Anda]  
**No. Matrik:** [No. Matrik Anda]  
**Program:** [Program Anda]  
**Kursus:** BITU3923 - WORKSHOP II  
**Sesi:** Semester 2, 2024/2025

---

## 📄 Lesen

Projek ini dibangunkan untuk tujuan akademik di bawah kursus BITU3923 WORKSHOP II, UTeM FTMK.

---

## 🙏 Penghargaan

- **UTeM FTMK** - Data sebenar pensyarah dan kursus
- **Pensyarah Kursus** - Bimbingan dan sokongan
- **Google Fonts** - Typography
- **Python** - HTTP Server untuk development

---

## 📞 Sokongan

Untuk sebarang pertanyaan atau bantuan, sila hubungi:
- Email: [email anda]
- GitHub: [github profile anda] (jika ada)

---

**Tarikh Akhir:** Disember 2024  
**Status:** ✅ Selesai & Berfungsi Sepenuhnya

---

*Sistem Pengurusan Jadual Waktu Pelajar - UTeM FTMK © 2024*
