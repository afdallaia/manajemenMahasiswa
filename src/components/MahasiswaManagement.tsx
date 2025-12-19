import { useState, useEffect } from 'react';
import { mahasiswaService, type Mahasiswa } from '../services/dataService';
import { SearchAlgorithms, SortAlgorithms, type AlgorithmLog } from '../utils/algorithms';
import './DataManagement.css';

export default function MahasiswaManagement() {
    const [mahasiswas, setMahasiswas] = useState<Mahasiswa[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [showModal, setShowModal] = useState(false);

    // Algorithm States
    const [searchAlgo, setSearchAlgo] = useState('linear');
    const [searchKey, setSearchKey] = useState('nama');
    const [sortAlgo, setSortAlgo] = useState('bubble');
    const [sortKey, setSortKey] = useState('nama');
    const [sortOrder, setSortOrder] = useState('asc');

    // process Visualization Logs
    const [processLogs, setProcessLogs] = useState<AlgorithmLog[]>([]);
    const [showProcessModal, setShowProcessModal] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);

    const [editingId, setEditingId] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        nim: '',
        nama: '',
        email: '',
        jurusan: '',
        semester: 1,
        angkatan: '',
        telepon: ''
    });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = () => {
        setMahasiswas(mahasiswaService.getAll());
    };

    // --- Search Logic ---
    const handleAdvancedSearch = () => {
        if (!searchQuery.trim()) {
            loadData();
            return;
        }

        setIsProcessing(true);
        setProcessLogs([]);
        setShowProcessModal(true);

        // Simulate delay for UX
        setTimeout(() => {
            let result;
            const currentData = [...mahasiswas];
            // Binary search needs sorted data first
            if (searchAlgo === 'binary') {
                // Sort first for binary search prerequisite
                currentData.sort((a, b) => {
                    const valA = (a as any)[searchKey].toString().toLowerCase();
                    const valB = (b as any)[searchKey].toString().toLowerCase();
                    if (valA < valB) return -1;
                    if (valA > valB) return 1;
                    return 0;
                });
                result = SearchAlgorithms.binarySearch(currentData, searchKey, searchQuery);
            } else if (searchAlgo === 'linear' || searchAlgo === 'sequential') {
                result = SearchAlgorithms.linearSearch(currentData, searchKey, searchQuery);
            }

            if (result) {
                setProcessLogs(result.logs);
                if (result.foundIndex !== -1) {
                    setMahasiswas([currentData[result.foundIndex]]);
                } else {
                    setMahasiswas([]);
                }
            }
            setIsProcessing(false);
        }, 500);
    };

    // --- Sort Logic ---
    const handleSort = () => {
        setIsProcessing(true);
        setProcessLogs([]);
        setShowProcessModal(true);

        setTimeout(() => {
            let result;
            const currentData = [...mahasiswas];
            const isAsc = sortOrder === 'asc';

            switch (sortAlgo) {
                case 'bubble':
                    result = SortAlgorithms.bubbleSort(currentData, sortKey, isAsc);
                    break;
                case 'selection':
                    result = SortAlgorithms.selectionSort(currentData, sortKey, isAsc);
                    break;
                case 'insertion':
                    result = SortAlgorithms.insertionSort(currentData, sortKey, isAsc);
                    break;
                case 'merge':
                    result = SortAlgorithms.mergeSort(currentData, sortKey, isAsc);
                    break;
                case 'shell':
                    result = SortAlgorithms.shellSort(currentData, sortKey, isAsc);
                    break;
                default:
                    result = SortAlgorithms.bubbleSort(currentData, sortKey, isAsc);
            }

            if (result) {
                setProcessLogs(result.logs);
                setMahasiswas(result.sortedData);
            }
            setIsProcessing(false);
        }, 500);
    };

    const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(e.target.value);
        if (e.target.value === '') loadData();
    }

    // CRUD Handlers
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingId) mahasiswaService.update(editingId, formData);
        else mahasiswaService.create(formData);
        resetForm();
        loadData();
    };

    const handleEdit = (mahasiswa: Mahasiswa) => {
        setEditingId(mahasiswa.id);
        setFormData({ ...mahasiswa });
        setShowModal(true);
    };

    const handleDelete = (id: string) => {
        if (confirm('Yakin ingin menghapus data mahasiswa ini?')) {
            mahasiswaService.delete(id);
            loadData();
        }
    };

    const resetForm = () => {
        setFormData({
            nim: '',
            nama: '',
            email: '',
            jurusan: '',
            semester: 1,
            angkatan: '',
            telepon: ''
        });
        setEditingId(null);
        setShowModal(false);
    };

    const handleExport = () => {
        const headers = ['NIM,Nama,Email,Jurusan,Semester,Angkatan,Telepon'];
        const csvContent = mahasiswas.map(m =>
            `${m.nim},"${m.nama}",${m.email},"${m.jurusan}",${m.semester},${m.angkatan},${m.telepon}`
        ).join('\n');

        const blob = new Blob([headers + '\n' + csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'data-mahasiswa.csv';
        a.click();
        window.URL.revokeObjectURL(url);
    };

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="data-management">
            <div className="management-header">
                <div>
                    <h2>Data Mahasiswa</h2>
                    <p>Manajemen data mahasiswa dengan Algoritma Pencarian & Pengurutan</p>
                </div>
                <div className="header-actions">
                    <button className="btn-outline" onClick={handleExport}>
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M7 10L12 15L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M12 15V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        Export CSV
                    </button>
                    <button className="btn-outline" onClick={handlePrint}>
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6 9V2H18V9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M6 18H4C3.46957 18 2.96086 17.7893 2.58579 17.4142C2.21071 17.0391 2 16.5304 2 16V11C2 10.4696 2.21071 9.96086 2.58579 9.58579C2.96086 9.21071 3.46957 9 4 9H20C20.5304 9 21.0391 9.21071 21.4142 9.58579C21.7893 9.96086 22 10.4696 22 11V16C22 16.5304 21.7893 17.0391 21.4142 17.4142C21.0391 17.7893 20.5304 18 20 18H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M18 14H6V22H18V14Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        Print
                    </button>
                    <button className="btn-primary" onClick={() => setShowModal(true)}>
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <line x1="12" y1="5" x2="12" y2="19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            <line x1="5" y1="12" x2="19" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                        Tambah Mahasiswa
                    </button>
                </div>
            </div>

            {/* Advanced Filters Section */}
            <div className="card" style={{ marginBottom: '2rem' }}>
                <div style={{ padding: '1rem', borderBottom: '1px solid var(--border-primary)' }}>
                    <h4 style={{ margin: 0 }}>🔍 Pencarian & Pengurutan Data</h4>
                </div>
                <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                    {/* Search Controls */}
                    <div className="flex flex-col gap-sm">
                        <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Pencarian Data</label>
                        <div className="search-bar" style={{ marginBottom: 0, display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                            <div style={{ position: 'relative', flex: 1, minWidth: '250px' }}>
                                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                    <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                </svg>
                                <input
                                    type="text"
                                    placeholder="Cari data..."
                                    value={searchQuery}
                                    onChange={handleSearchInputChange}
                                />
                            </div>
                            <select
                                value={searchKey}
                                onChange={(e) => setSearchKey(e.target.value)}
                                style={{ width: '150px' }}
                            >
                                <option value="nama">Nama</option>
                                <option value="nim">NIM</option>
                                <option value="email">Email</option>
                                <option value="jurusan">Jurusan</option>
                            </select>
                            <select
                                value={searchAlgo}
                                onChange={(e) => setSearchAlgo(e.target.value)}
                                style={{ width: '180px' }}
                            >
                                <option value="linear">Linear Search</option>
                                <option value="binary">Binary Search</option>
                                <option value="sequential">Sequential Search</option>
                            </select>
                            <button className="btn-primary" onClick={handleAdvancedSearch}>
                                Cari
                            </button>
                        </div>
                    </div>

                    {/* Sort Controls */}
                    <div className="flex flex-col gap-sm">
                        <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Pengurutan Data</label>
                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                            <select
                                value={sortKey}
                                onChange={(e) => setSortKey(e.target.value)}
                                style={{ flex: 1, minWidth: '150px' }}
                            >
                                <option value="nama">Nama</option>
                                <option value="nim">NIM</option>
                                <option value="email">Email</option>
                                <option value="semester">Semester</option>
                                <option value="angkatan">Angkatan</option>
                            </select>
                            <select
                                value={sortAlgo}
                                onChange={(e) => setSortAlgo(e.target.value)}
                                style={{ flex: 1, minWidth: '150px' }}
                            >
                                <option value="bubble">Bubble Sort</option>
                                <option value="selection">Selection Sort</option>
                                <option value="insertion">Insertion Sort</option>
                                <option value="merge">Merge Sort</option>
                                <option value="shell">Shell Sort</option>
                            </select>
                            <select
                                value={sortOrder}
                                onChange={(e) => setSortOrder(e.target.value)}
                                style={{ width: '150px' }}
                            >
                                <option value="asc">Ascending (A-Z)</option>
                                <option value="desc">Descending (Z-A)</option>
                            </select>
                            <button className="btn-secondary" onClick={handleSort}>
                                Urutkan
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="data-table-container">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>NIM</th>
                            <th>Nama</th>
                            <th>Email</th>
                            <th>Jurusan</th>
                            <th>Semester</th>
                            <th>Angkatan</th>
                            <th>Telepon</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {mahasiswas.length === 0 ? (
                            <tr>
                                <td colSpan={8} className="empty-state">
                                    <div className="empty-icon">📚</div>
                                    <p>Belum ada data mahasiswa</p>
                                </td>
                            </tr>
                        ) : (
                            mahasiswas.map((mahasiswa) => (
                                <tr key={mahasiswa.id}>
                                    <td>{mahasiswa.nim}</td>
                                    <td>
                                        <div className="student-info">
                                            <div className="student-avatar">
                                                {mahasiswa.nama.charAt(0).toUpperCase()}
                                            </div>
                                            <div className="student-details">
                                                <div className="student-name">{mahasiswa.nama}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>{mahasiswa.email}</td>
                                    <td>{mahasiswa.jurusan}</td>
                                    <td>{mahasiswa.semester}</td>
                                    <td>{mahasiswa.angkatan}</td>
                                    <td>{mahasiswa.telepon}</td>
                                    <td>
                                        <div className="action-buttons">
                                            <button className="btn-icon edit" onClick={() => handleEdit(mahasiswa)} title="Edit">
                                                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    <path d="M18.5 2.50023C18.8978 2.1024 19.4374 1.87891 20 1.87891C20.5626 1.87891 21.1022 2.1024 21.5 2.50023C21.8978 2.89805 22.1213 3.43762 22.1213 4.00023C22.1213 4.56284 21.8978 5.1024 21.5 5.50023L12 15.0002L8 16.0002L9 12.0002L18.5 2.50023Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </button>
                                            <button className="btn-icon delete" onClick={() => handleDelete(mahasiswa.id)} title="Hapus">
                                                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M3 6H5H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    <path d="M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.0391 5 20.5304 5 20V6H19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Modal Form (Add/Edit) */}
            {showModal && (
                <div className="modal-overlay" onClick={resetForm}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>{editingId ? 'Edit Mahasiswa' : 'Tambah Mahasiswa'}</h3>
                            <button className="close-btn" onClick={resetForm}>×</button>
                        </div>
                        <form onSubmit={handleSubmit} className="modal-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label>NIM *</label>
                                    <input type="text" value={formData.nim} onChange={(e) => setFormData({ ...formData, nim: e.target.value })} required />
                                </div>
                                <div className="form-group">
                                    <label>Nama Lengkap *</label>
                                    <input type="text" value={formData.nama} onChange={(e) => setFormData({ ...formData, nama: e.target.value })} required />
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Email *</label>
                                    <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                                </div>
                                <div className="form-group">
                                    <label>Telepon *</label>
                                    <input type="tel" value={formData.telepon} onChange={(e) => setFormData({ ...formData, telepon: e.target.value })} required />
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Jurusan *</label>
                                    <select value={formData.jurusan} onChange={(e) => setFormData({ ...formData, jurusan: e.target.value })} required>
                                        <option value="">Pilih Jurusan</option>
                                        <option value="Teknik Informatika">Teknik Informatika</option>
                                        <option value="Sistem Informasi">Sistem Informasi</option>
                                        <option value="Teknik Komputer">Teknik Komputer</option>
                                        <option value="Teknologi Informasi">Teknologi Informasi</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Semester *</label>
                                    <input type="number" min="1" max="14" value={formData.semester} onChange={(e) => setFormData({ ...formData, semester: parseInt(e.target.value) })} required />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Angkatan *</label>
                                <input type="text" value={formData.angkatan} onChange={(e) => setFormData({ ...formData, angkatan: e.target.value })} placeholder="contoh: 2021" required />
                            </div>
                            <div className="modal-actions">
                                <button type="button" className="btn-secondary" onClick={resetForm}>Batal</button>
                                <button type="submit" className="btn-primary">{editingId ? 'Update' : 'Simpan'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Process Visualization Modal */}
            {showProcessModal && (
                <div className="modal-overlay">
                    <div className="modal-content" style={{ maxWidth: '800px' }}>
                        <div className="modal-header">
                            <h3>Visualisasi Algoritma</h3>
                            <button className="close-btn" onClick={() => setShowProcessModal(false)} disabled={isProcessing}>×</button>
                        </div>
                        <div style={{ padding: '1.5rem', maxHeight: '60vh', overflowY: 'auto', backgroundColor: 'var(--bg-tertiary)' }}>
                            {isProcessing ? (
                                <div style={{ textAlign: 'center', padding: '2rem' }}>
                                    <div className="spinner" style={{ margin: '0 auto 1rem' }}></div>
                                    <p>Sedang memproses algoritma...</p>
                                </div>
                            ) : (
                                <div className="log-container">
                                    <h4 style={{ marginBottom: '1rem', color: 'var(--primary-green)' }}>
                                        Log Proses: {processLogs.length} langkah
                                    </h4>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                        {processLogs.map((log, idx) => (
                                            <div key={idx} style={{
                                                padding: '0.75rem',
                                                borderLeft: '3px solid var(--border-secondary)',
                                                background: 'var(--bg-secondary)',
                                                borderRadius: '0 4px 4px 0',
                                                fontSize: '0.875rem'
                                            }}>
                                                <span style={{ color: 'var(--text-muted)', marginRight: '0.5rem', fontWeight: 600 }}>
                                                    Langkah {log.step}:
                                                </span>
                                                {log.description}
                                            </div>
                                        ))}
                                        {processLogs.length === 0 && <p>Tidak ada langkah yang direkam.</p>}
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="modal-actions" style={{ padding: '1.5rem', borderTop: '1px solid var(--border-primary)' }}>
                            <button className="btn-primary" onClick={() => setShowProcessModal(false)}>
                                Tutup Validasi
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
