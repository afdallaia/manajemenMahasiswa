# Sistem Manajemen Mahasiswa

Aplikasi web modern untuk manajemen data mahasiswa, dosen, mata kuliah, dan jadwal dengan sistem login berbasis localStorage.

## 🚀 Fitur

### Authentication
- ✅ Login dengan username dan password
- ✅ Session management menggunakan localStorage
- ✅ Auto-login jika sudah pernah login
- ✅ Logout functionality

### Dashboard
- 📊 Overview dengan statistik real-time
- 📈 Cards statistik untuk Mahasiswa, Dosen, Mata Kuliah, dan Jadwal
- 🎯 Activity timeline
- ⚡ Quick actions untuk akses cepat

### CRUD Mahasiswa
- ✅ Tambah, Edit, Hapus mahasiswa
- ✅ Search/filter berdasarkan NIM, nama, email, jurusan
- ✅ Form dengan validasi
- ✅ Data tersimpan di localStorage

### CRUD Dosen
- ✅ Tambah, Edit, Hapus dosen
- ✅ Search/filter berdasarkan NIP, nama, email, bidang keahlian
- ✅ Form dengan validasi
- ✅ Data tersimpan di localStorage

### CRUD Mata Kuliah
- ✅ Tambah, Edit, Hapus mata kuliah
- ✅ Search/filter berdasarkan kode, nama, dosen pengampu
- ✅ Form dengan SKS, semester, deskripsi
- ✅ Data tersimpan di localStorage

### CRUD Jadwal
- ✅ Tambah, Edit, Hapus jadwal
- ✅ Search/filter berdasarkan mata kuliah, dosen, hari, ruangan
- ✅ Form dengan time picker
- ✅ Data tersimpan di localStorage

### Pengaturan
- 👤 Update profil (username, email)
- 🔐 Ubah password
- 📥 Export semua data ke JSON
- 🗑️ Hapus semua data
- ℹ️ Informasi penggunaan localStorage

## 🔑 Kredensial Login

### Admin
```
Username: admin
Password: admin123
```

### User
```
Username: user
Password: user123
```

## 🛠️ Teknologi

- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite (Rolldown)
- **Styling**: Vanilla CSS dengan CSS Variables
- **Font**: Inter (Google Fonts)
- **Storage**: localStorage (browser)
- **Icons**: SVG inline

## 📦 Instalasi

1. Clone repository
```bash
git clone <repository-url>
cd manajementMahasiswa
```

2. Install dependencies
```bash
npm install
```

3. Jalankan development server
```bash
npm run dev
```

4. Buka browser dan akses
```
http://localhost:5173
```

## 📁 Struktur Project

```
src/
├── components/
│   ├── LoginPage.tsx          # Komponen halaman login
│   ├── LoginPage.css          # Styling login page
│   ├── Dashboard.tsx          # Komponen dashboard utama
│   ├── Dashboard.css          # Styling dashboard
│   ├── MahasiswaManagement.tsx    # CRUD Mahasiswa
│   ├── DosenManagement.tsx        # CRUD Dosen
│   ├── MataKuliahManagement.tsx   # CRUD Mata Kuliah
│   ├── JadwalManagement.tsx       # CRUD Jadwal
│   ├── SettingsManagement.tsx     # Halaman pengaturan
│   └── DataManagement.css         # Styling untuk semua CRUD
├── services/
│   ├── authService.ts         # Service untuk authentication
│   └── dataService.ts         # Service untuk CRUD operations
├── App.tsx                    # Main app component
├── index.css                  # Global styles & design system
└── main.tsx                   # Entry point

```

## 💾 Data Storage

Semua data disimpan di **localStorage** browser dengan keys:
- `auth_user` - Data user yang sedang login
- `data_mahasiswa` - Array data mahasiswa
- `data_dosen` - Array data dosen
- `data_mata_kuliah` - Array data mata kuliah
- `data_jadwal` - Array data jadwal

## 🎨 Desain Features

- ✨ Animated gradient background
- 🎯 Glassmorphism effects
- 🌈 Modern color palette dengan gradients
- 📱 Responsive design
- 🎭 Smooth transitions dan animations
- 💫 Hover effects dan micro-interactions
- 🎨 Dark theme dengan vibrant accents

## 🔧 Development

### Build untuk production
```bash
npm run build
```

### Preview production build
```bash
npm run preview
```

### Lint code
```bash
npm run lint
```

## 📝 Cara Penggunaan

1. **Login**
   - Buka aplikasi di browser
   - Masukkan username dan password
   - Klik tombol Login

2. **Dashboard Overview**
   - Lihat statistik real-time
   - Akses quick actions untuk operasi cepat
   - Lihat aktivitas terbaru

3. **Manajemen Data**
   - Klik menu di sidebar (Mahasiswa, Dosen, Mata Kuliah, Jadwal)
   - Gunakan tombol "Tambah" untuk menambah data baru
   - Klik icon edit (✏️) untuk mengubah data
   - Klik icon hapus (🗑️) untuk menghapus data
   - Gunakan search bar untuk mencari data

4. **Pengaturan**
   - Update profil di tab "Profil"
   - Ubah password di tab "Password"
   - Export/hapus data di tab "Data"

5. **Logout**
   - Klik tombol "Logout" di bagian bawah sidebar

## ⚠️ Catatan Penting

- Data tersimpan di localStorage browser, jadi jika browser cache dihapus, data akan hilang
- Pastikan untuk melakukan backup/export data secara berkala
- Tidak ada backend server, semua operasi dilakukan di client-side
- Demo data akan otomatis ditambahkan jika localStorage kosong

## 🎯 Future Improvements

Beberapa ide untuk pengembangan lebih lanjut:
- [ ] Integration dengan backend API
- [ ] Database PostgreSQL/MySQL
- [ ] User roles dan permissions yang lebih complex
- [ ] Upload foto profil mahasiswa/dosen
- [ ] Laporan dan export ke PDF/Excel
- [ ] Email notifications
- [ ] Calendar view untuk jadwal
- [ ] Attendance tracking
- [ ] Grading system
- [ ] Parent/Guardian portal

## 📄 License

MIT License

## 👨‍💻 Developer

Developed with ❤️ using React + TypeScript + Vite
```

Mari saya simpan file ini:
