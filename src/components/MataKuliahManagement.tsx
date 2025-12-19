import { useState, useEffect } from 'react';
import { mataKuliahService, type MataKuliah } from '../services/dataService';
import './DataManagement.css';

export default function MataKuliahManagement() {
    const [mataKuliahs, setMataKuliahs] = useState<MataKuliah[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        kode: '',
        nama: '',
        sks: 1,
        semester: 1,
        dosenPengampu: '',
        deskripsi: ''
    });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = () => {
        setMataKuliahs(mataKuliahService.getAll());
    };

    const handleSearch = (query: string) => {
        setSearchQuery(query);
        if (query.trim() === '') {
            loadData();
        } else {
            const results = mataKuliahService.search(query, ['kode', 'nama', 'dosenPengampu']);
            setMataKuliahs(results);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (editingId) {
            mataKuliahService.update(editingId, formData);
        } else {
            mataKuliahService.create(formData);
        }

        resetForm();
        loadData();
    };

    const handleEdit = (mataKuliah: MataKuliah) => {
        setEditingId(mataKuliah.id);
        setFormData({
            kode: mataKuliah.kode,
            nama: mataKuliah.nama,
            sks: mataKuliah.sks,
            semester: mataKuliah.semester,
            dosenPengampu: mataKuliah.dosenPengampu,
            deskripsi: mataKuliah.deskripsi
        });
        setShowModal(true);
    };

    const handleDelete = (id: string) => {
        if (confirm('Yakin ingin menghapus data mata kuliah ini?')) {
            mataKuliahService.delete(id);
            loadData();
        }
    };

    const resetForm = () => {
        setFormData({
            kode: '',
            nama: '',
            sks: 1,
            semester: 1,
            dosenPengampu: '',
            deskripsi: ''
        });
        setEditingId(null);
        setShowModal(false);
    };

    const handleExport = () => {
        const headers = ['Kode,Nama,SKS,Semester,Dosen Pengampu,Deskripsi'];
        const csvContent = mataKuliahs.map(mk =>
            `${mk.kode},"${mk.nama}",${mk.sks},${mk.semester},"${mk.dosenPengampu}","${mk.deskripsi}"`
        ).join('\n');

        const blob = new Blob([headers + '\n' + csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'data-mata-kuliah.csv';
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
                    <h2>Data Mata Kuliah</h2>
                    <p>Manajemen data mata kuliah</p>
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
                        Tambah Mata Kuliah
                    </button>
                </div>
            </div>

            <div className="search-bar">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <input
                    type="text"
                    placeholder="Cari mata kuliah (kode, nama, dosen pengampu)..."
                    value={searchQuery}
                    onChange={(e) => handleSearch(e.target.value)}
                />
            </div>

            <div className="data-table-container">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Kode</th>
                            <th>Nama</th>
                            <th>SKS</th>
                            <th>Semester</th>
                            <th>Dosen Pengampu</th>
                            <th>Deskripsi</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {mataKuliahs.length === 0 ? (
                            <tr>
                                <td colSpan={7} className="empty-state">
                                    <div className="empty-icon">📚</div>
                                    <p>Belum ada data mata kuliah</p>
                                </td>
                            </tr>
                        ) : (
                            mataKuliahs.map((mataKuliah) => (
                                <tr key={mataKuliah.id}>
                                    <td><span className="badge">{mataKuliah.kode}</span></td>
                                    <td>{mataKuliah.nama}</td>
                                    <td>{mataKuliah.sks}</td>
                                    <td>{mataKuliah.semester}</td>
                                    <td>{mataKuliah.dosenPengampu}</td>
                                    <td className="text-truncate">{mataKuliah.deskripsi}</td>
                                    <td>
                                        <div className="action-buttons">
                                            <button
                                                className="btn-icon edit"
                                                onClick={() => handleEdit(mataKuliah)}
                                                title="Edit"
                                            >
                                                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    <path d="M18.5 2.50023C18.8978 2.1024 19.4374 1.87891 20 1.87891C20.5626 1.87891 21.1022 2.1024 21.5 2.50023C21.8978 2.89805 22.1213 3.43762 22.1213 4.00023C22.1213 4.56284 21.8978 5.1024 21.5 5.50023L12 15.0002L8 16.0002L9 12.0002L18.5 2.50023Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </button>
                                            <button
                                                className="btn-icon delete"
                                                onClick={() => handleDelete(mataKuliah.id)}
                                                title="Hapus"
                                            >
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

            {showModal && (
                <div className="modal-overlay" onClick={resetForm}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>{editingId ? 'Edit Mata Kuliah' : 'Tambah Mata Kuliah'}</h3>
                            <button className="close-btn" onClick={resetForm}>×</button>
                        </div>
                        <form onSubmit={handleSubmit} className="modal-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Kode Mata Kuliah *</label>
                                    <input
                                        type="text"
                                        value={formData.kode}
                                        onChange={(e) => setFormData({ ...formData, kode: e.target.value })}
                                        placeholder="contoh: TIF101"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Nama Mata Kuliah *</label>
                                    <input
                                        type="text"
                                        value={formData.nama}
                                        onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>SKS *</label>
                                    <input
                                        type="number"
                                        min="1"
                                        max="6"
                                        value={formData.sks}
                                        onChange={(e) => setFormData({ ...formData, sks: parseInt(e.target.value) })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Semester *</label>
                                    <input
                                        type="number"
                                        min="1"
                                        max="8"
                                        value={formData.semester}
                                        onChange={(e) => setFormData({ ...formData, semester: parseInt(e.target.value) })}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Dosen Pengampu *</label>
                                <input
                                    type="text"
                                    value={formData.dosenPengampu}
                                    onChange={(e) => setFormData({ ...formData, dosenPengampu: e.target.value })}
                                    placeholder="Nama dosen pengampu"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Deskripsi</label>
                                <textarea
                                    value={formData.deskripsi}
                                    onChange={(e) => setFormData({ ...formData, deskripsi: e.target.value })}
                                    placeholder="Deskripsi mata kuliah..."
                                    rows={4}
                                ></textarea>
                            </div>

                            <div className="modal-actions">
                                <button type="button" className="btn-secondary" onClick={resetForm}>
                                    Batal
                                </button>
                                <button type="submit" className="btn-primary">
                                    {editingId ? 'Update' : 'Simpan'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
