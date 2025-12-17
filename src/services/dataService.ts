// Data Service for localStorage management

export interface Mahasiswa {
    id: string;
    nim: string;
    nama: string;
    email: string;
    jurusan: string;
    semester: number;
    angkatan: string;
    telepon: string;
}

export interface Dosen {
    id: string;
    nip: string;
    nama: string;
    email: string;
    bidangKeahlian: string;
    pendidikan: string;
    telepon: string;
}

export interface MataKuliah {
    id: string;
    kode: string;
    nama: string;
    sks: number;
    semester: number;
    dosenPengampu: string;
    deskripsi: string;
}

export interface Jadwal {
    id: string;
    mataKuliah: string;
    dosen: string;
    hari: string;
    jamMulai: string;
    jamSelesai: string;
    ruangan: string;
    kelas: string;
}

const STORAGE_KEYS = {
    MAHASISWA: 'data_mahasiswa',
    DOSEN: 'data_dosen',
    MATA_KULIAH: 'data_mata_kuliah',
    JADWAL: 'data_jadwal'
};

// Helper function to generate ID
const generateId = (): string => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Generic CRUD functions
class DataService<T extends { id: string }> {
    private storageKey: string;

    constructor(storageKey: string) {
        this.storageKey = storageKey;
    }

    getAll(): T[] {
        const data = localStorage.getItem(this.storageKey);
        return data ? JSON.parse(data) : [];
    }

    getById(id: string): T | null {
        const items = this.getAll();
        return items.find(item => item.id === id) || null;
    }

    create(item: Omit<T, 'id'>): T {
        const items = this.getAll();
        const newItem = { ...item, id: generateId() } as T;
        items.push(newItem);
        localStorage.setItem(this.storageKey, JSON.stringify(items));
        return newItem;
    }

    update(id: string, updates: Partial<T>): T | null {
        const items = this.getAll();
        const index = items.findIndex(item => item.id === id);

        if (index === -1) return null;

        items[index] = { ...items[index], ...updates };
        localStorage.setItem(this.storageKey, JSON.stringify(items));
        return items[index];
    }

    delete(id: string): boolean {
        const items = this.getAll();
        const filtered = items.filter(item => item.id !== id);

        if (filtered.length === items.length) return false;

        localStorage.setItem(this.storageKey, JSON.stringify(filtered));
        return true;
    }

    search(query: string, fields: (keyof T)[]): T[] {
        const items = this.getAll();
        const lowerQuery = query.toLowerCase();

        return items.filter(item =>
            fields.some(field => {
                const value = item[field];
                return String(value).toLowerCase().includes(lowerQuery);
            })
        );
    }
}

// Export service instances
export const mahasiswaService = new DataService<Mahasiswa>(STORAGE_KEYS.MAHASISWA);
export const dosenService = new DataService<Dosen>(STORAGE_KEYS.DOSEN);
export const mataKuliahService = new DataService<MataKuliah>(STORAGE_KEYS.MATA_KULIAH);
export const jadwalService = new DataService<Jadwal>(STORAGE_KEYS.JADWAL);

// Initialize with demo data if empty
export const initializeDemoData = () => {
    // Demo Mahasiswa
    if (mahasiswaService.getAll().length === 0) {
        mahasiswaService.create({
            nim: '2021001',
            nama: 'Ahmad Zulfikar',
            email: 'ahmad.zulfikar@student.ac.id',
            jurusan: 'Teknik Informatika',
            semester: 5,
            angkatan: '2021',
            telepon: '081234567890'
        });
        mahasiswaService.create({
            nim: '2021002',
            nama: 'Siti Nurhaliza',
            email: 'siti.nurhaliza@student.ac.id',
            jurusan: 'Sistem Informasi',
            semester: 5,
            angkatan: '2021',
            telepon: '081234567891'
        });
        mahasiswaService.create({
            nim: '2022001',
            nama: 'Budi Santoso',
            email: 'budi.santoso@student.ac.id',
            jurusan: 'Teknik Informatika',
            semester: 3,
            angkatan: '2022',
            telepon: '081234567892'
        });
    }

    // Demo Dosen
    if (dosenService.getAll().length === 0) {
        dosenService.create({
            nip: '197805012003121001',
            nama: 'Dr. Budi Santoso, M.Kom',
            email: 'budi.santoso@lecturer.ac.id',
            bidangKeahlian: 'Artificial Intelligence',
            pendidikan: 'S3 Ilmu Komputer',
            telepon: '081234567893'
        });
        dosenService.create({
            nip: '198205012005122002',
            nama: 'Dr. Ani Wijayanti, M.T',
            email: 'ani.wijayanti@lecturer.ac.id',
            bidangKeahlian: 'Database Systems',
            pendidikan: 'S3 Teknik Informatika',
            telepon: '081234567894'
        });
    }

    // Demo Mata Kuliah
    if (mataKuliahService.getAll().length === 0) {
        mataKuliahService.create({
            kode: 'TIF101',
            nama: 'Basis Data',
            sks: 3,
            semester: 3,
            dosenPengampu: 'Dr. Ani Wijayanti, M.T',
            deskripsi: 'Mata kuliah ini membahas konsep dasar basis data, SQL, dan normalisasi'
        });
        mataKuliahService.create({
            kode: 'TIF201',
            nama: 'Kecerdasan Buatan',
            sks: 3,
            semester: 5,
            dosenPengampu: 'Dr. Budi Santoso, M.Kom',
            deskripsi: 'Mata kuliah ini membahas konsep AI, machine learning, dan neural networks'
        });
    }

    // Demo Jadwal
    if (jadwalService.getAll().length === 0) {
        jadwalService.create({
            mataKuliah: 'Basis Data',
            dosen: 'Dr. Ani Wijayanti, M.T',
            hari: 'Senin',
            jamMulai: '08:00',
            jamSelesai: '10:30',
            ruangan: 'Lab Komputer 1',
            kelas: 'TIF-3A'
        });
        jadwalService.create({
            mataKuliah: 'Kecerdasan Buatan',
            dosen: 'Dr. Budi Santoso, M.Kom',
            hari: 'Rabu',
            jamMulai: '13:00',
            jamSelesai: '15:30',
            ruangan: 'Lab Komputer 2',
            kelas: 'TIF-5A'
        });
    }
};
