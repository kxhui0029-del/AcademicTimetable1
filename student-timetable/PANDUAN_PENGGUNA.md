# 📘 PANDUAN PENGGUNA
## Sistem Pengurusan Jadual Waktu Pelajar UTeM FTMK

---

## 🚀 CARA MULA MENGGUNAKAN

### 1. Jalankan Sistem

```bash
# Buka Terminal
# Navigate ke folder projek
cd student-timetable

# Jalankan server
python3 -m http.server 8000

# Buka browser dan pergi ke:
# http://localhost:8000
```

### 2. Login

Pilih salah satu akaun untuk login:

| Jenis Pengguna | Email | Password |
|----------------|-------|----------|
| **Admin** | admin@utem.edu.my | admin123 |
| **Pensyarah** | mohdhariz@utem.edu.my | lecturer123 |
| **Pelajar** | student@utem.edu.my | student123 |

---

## 👨‍💼 MODUL ADMIN

### A. Dashboard Admin
Selepas login sebagai admin, anda akan lihat:
- 📊 Statistik sistem (bilangan pensyarah, pelajar, kursus)
- 🎯 Quick actions untuk akses pantas
- 📋 Activity log

### B. Pengurusan Pensyarah

#### Tambah Pensyarah Baru
1. Klik **"Lecturers"** di sidebar
2. Klik butang **"+ Add Lecturer"**
3. Isi borang:
   - Staff ID (contoh: L033)
   - Nama Pensyarah
   - Email
   - Telefon
   - Jabatan (FTMK)
4. Klik **"Save"**

#### Edit Pensyarah
1. Cari pensyarah dalam jadual
2. Klik butang **✏️ Edit**
3. Ubah maklumat yang diperlukan
4. Klik **"Save"**

#### Padam Pensyarah
1. Cari pensyarah dalam jadual
2. Klik butang **🗑️ Delete**
3. Confirm deletion

#### Cari Pensyarah
- Gunakan search box di atas jadual
- Taip nama/email/jabatan
- Sistem akan auto-filter

### C. Pengurusan Pelajar

#### Tambah Pelajar Baru
1. Klik **"Students"** di sidebar
2. Klik **"+ Add Student"**
3. Isi borang:
   - No. Matrik (contoh: B022110001)
   - Nama Pelajar
   - Email
   - Program (BITM, BITD, dll)
   - Tahun Pengajian (1-4)
   - Telefon
4. Klik **"Save"**

#### Edit/Padam Pelajar
- Sama seperti pengurusan pensyarah

### D. Pengurusan Kursus

#### Tambah Kursus Baru
1. Klik **"Subjects"** di sidebar
2. Klik **"+ Add Subject"**
3. Isi maklumat:
   - Kod Kursus (contoh: BITP 3193)
   - Nama Kursus
   - Kredit (biasanya 3)
   - Pensyarah (pilih dari senarai)
4. Klik **"Save"**

### E. Pengurusan Bilik

#### Tambah Bilik Baru
1. Klik **"Rooms"** di sidebar
2. Klik **"+ Add Room"**
3. Isi maklumat:
   - Nama Bilik (contoh: FTMK-BK5)
   - Kapasiti (contoh: 50)
   - Jenis (Lecture Hall/Lab/Classroom)
   - Bangunan (FTMK/FTK)
   - Kemudahan (Projector, AC, dll)
4. Klik **"Save"**

### F. Pengurusan Timeslot

#### Tambah Timeslot Baru
1. Klik **"Timeslots"** di sidebar
2. Klik **"+ Add Timeslot"**
3. Pilih:
   - Hari (Monday-Friday)
   - Masa Mula (contoh: 08:00)
   - Masa Tamat (contoh: 10:00)
4. Klik **"Save"**

### G. Jana Jadual Waktu

#### Langkah-langkah:
1. Klik **"Generate Timetable"** di sidebar
2. Isi maklumat jadual:
   - Nama Jadual (contoh: "Jadual Sem 2 2024/2025")
   - Semester (Semester 1/2)
   - Academic Year (contoh: 2024/2025)
3. Klik **"Generate Timetable"**
4. Sistem akan:
   - ⚙️ Menganalisis semua data
   - 🔄 Mencari kombinasi terbaik
   - ⚠️ Mengesan konflik
   - ✅ Menjana jadual optimum
5. Lihat keputusan:
   - ✅ Jadual berjaya dijana
   - ⚠️ Senarai konflik (jika ada)
6. Klik **"View Timetable"** untuk lihat jadual

#### Memahami Konflik:
- 🔴 **Room Conflict**: Bilik sama digunakan masa yang sama
- 🔴 **Lecturer Conflict**: Pensyarah mengajar 2 kelas serentak
- 🟡 **Warning**: Kapasiti bilik kurang mencukupi

---

## 👨‍🏫 MODUL PENSYARAH

### Dashboard Pensyarah
Selepas login sebagai pensyarah, anda boleh:

1. **Lihat Subjek yang Diajar**
   - Senarai kursus anda
   - Bilangan pelajar setiap kursus

2. **Jadual Mengajar Mingguan**
   - Grid jadual 5 hari
   - Masa dan bilik untuk setiap kelas

3. **Statistik**
   - Total subjek diajar
   - Total jam mengajar seminggu
   - Total pelajar

---

## 👨‍🎓 MODUL PELAJAR

### Dashboard Pelajar
Selepas login sebagai pelajar, anda boleh:

1. **Lihat Profil**
   - No. Matrik
   - Program
   - Tahun Pengajian

2. **Jadual Waktu Mingguan**
   - Kelas anda untuk seminggu
   - Masa, bilik, dan pensyarah

3. **Senarai Kursus**
   - Kursus yang diambil semester ini

---

## 📅 LIHAT & CETAK JADUAL

### Lihat Jadual
1. Klik **"View Timetable"** (dari hasil generation)
2. Jadual ditunjukkan dalam format grid
3. Setiap slot menunjukkan:
   - 📚 Kod & Nama Kursus
   - 👨‍🏫 Nama Pensyarah
   - 🏢 Bilik Kuliah
   - ⏰ Masa

### Eksport Jadual
1. Klik butang **"📥 Export CSV"**
2. Fail CSV akan dimuat turun
3. Boleh buka dengan Excel/Google Sheets

### Print Jadual
1. Klik butang **"🖨️ Print"**
2. Dialog print browser akan muncul
3. Set print settings
4. Print atau save as PDF

---

## 🔍 CIRI-CIRI CARIAN

### Carian Pantas
- Setiap jadual ada search box
- Taip keyword untuk filter
- Real-time filtering

### Contoh Carian:
- Cari pensyarah: "Dr. Nurul"
- Cari kursus: "BITP 3123"
- Cari bilik: "LAB1"

---

## 💾 PENGURUSAN DATA

### Clear Data
Jika nak reset semua data ke default:
1. Buka **Browser Console** (F12)
2. Taip: `localStorage.clear()`
3. Reload page
4. Data akan kembali ke data awal (SeedData)

### Backup Data
Data disimpan dalam browser localStorage. Untuk backup:
1. Buka **Developer Tools** (F12)
2. Pergi ke tab **Application**
3. Pilih **Local Storage** → `http://localhost:8000`
4. Right-click → **Clear** (untuk reset)

---

## 🐛 TROUBLESHOOTING

### Masalah: Halaman Blank
**Penyelesaian:**
1. Check samada server running
2. Pastikan URL betul: `http://localhost:8000`
3. Clear browser cache
4. Reload page (Ctrl+R / Cmd+R)

### Masalah: Login Gagal
**Penyelesaian:**
1. Pastikan email & password betul
2. Check caps lock
3. Cuba clear localStorage dan reload

### Masalah: Data Hilang
**Penyelesaian:**
1. Data mungkin di-clear
2. Check Local Storage browser
3. Reload page untuk re-initialize data

### Masalah: Jadual Tidak Muncul
**Penyelesaian:**
1. Pastikan ada data pensyarah, kursus, bilik
2. Pastikan ada timeslot
3. Jana jadual sekali lagi

---

## 📱 RESPONSIVENESS

Sistem ini berfungsi pada:
- 🖥️ Desktop (1920x1080 ke atas)
- 💻 Laptop (1366x768 ke atas)
- 📱 Tablet (iPad, Android tablets)
- 📱 Mobile (iPhone, Android phones)

**Untuk pengalaman terbaik, gunakan desktop/laptop.**

---

## ⚡ TIPS & TRICKS

### 1. Shortcut Keyboard
- `Ctrl+S` / `Cmd+S` dalam modal untuk save
- `Esc` untuk close modal
- `Ctrl+F` / `Cmd+F` untuk cari dalam jadual

### 2. Workflow Efficiency
1. Setup data asas dulu:
   - Pensyarah → Kursus → Bilik → Timeslot
2. Baru jana jadual
3. Review dan adjust jika perlu

### 3. Best Practices
- Update data pensyarah/bilik secara berkala
- Backup data penting sebelum clear cache
- Review konflik dan selesaikan sebelum finalize jadual

---

## 📞 BANTUAN

Jika ada masalah atau soalan:
1. Rujuk bahagian Troubleshooting di atas
2. Semak README.md untuk dokumentasi teknikal
3. Hubungi pembuat sistem

---

## ✅ CHECKLIST SEBELUM GUNA

- [ ] Server sudah running
- [ ] Browser sudah dibuka
- [ ] Login berjaya
- [ ] Data pensyarah sudah ada
- [ ] Data kursus sudah ada
- [ ] Data bilik sudah ada
- [ ] Data timeslot sudah ada
- [ ] Sudah faham cara guna modul admin
- [ ] Sudah cuba jana jadual

---

*Panduan Pengguna - Sistem Jadual Waktu UTeM FTMK © 2024*
