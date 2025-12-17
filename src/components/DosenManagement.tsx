import { useState, useEffect } from 'react';
import { dosenService, type Dosen } from '../services/dataService';
import './DataManagement.css';

export default function DosenManagement() {
    const [dosens, setDosens] = useState<Dosen[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        nip: '',
        nama: '',
        email: '',
        bidangKeahlian: '',
        pendidikan: '',
        telepon: ''
    });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = () => {
        setDosens(dosenService.getAll());
    };

    const handleSearch = (query: string) => {
        setSearchQuery(query);
        if (query.trim() === '') {
            loadData();
        } else {
            const results = dosenService.search(query, ['nip', 'nama', 'email', 'bidangKeahlian']);
            setDosens(results);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (editingId) {
            dosenService.update(editingId, formData);
        } else {
            dosenService.create(formData);
        }

        resetForm();
        loadData();
    };

    const handleEdit = (dosen: Dosen) => {
        setEditingId(dosen.id);
        setFormData({
            nip: dosen.nip,
            nama: dosen.nama,
            email: dosen.email,
            bidangKeahlian: dosen.bidangKeahlian,
            pendidikan: dosen.pendidikan,
            telepon: dosen.telepon
        });
        setShowModal(true);
    };

    const handleDelete = (id: string) => {
        if (confirm('Yakin ingin menghapus data dosen ini?')) {
            dosenService.delete(id);
            loadData();
        }
    };

    const resetForm = () => {
        setFormData({
            nip: '',
            nama: '',
            email: '',
            bidangKeahlian: '',
            pendidikan: '',
            telepon: ''
        });
        setEditingId(null);
        setShowModal(false);
    };

    return (
        <div className="data-management">
            <div className="management-header">
                <div>
                    <h2>Data Dosen</h2>
                    <p>Manajemen data dosen</p>
                </div>
                <button className="btn-primary" onClick={() => setShowModal(true)}>
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <line x1="12" y1="5" x2="12" y2="19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        <line x1="5" y1="12" x2="19" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                    Tambah Dosen
                </button>
            </div>

            <div className="search-bar">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <input
                    type="text"
                    placeholder="Cari dosen (NIP, nama, email, bidang keahlian)..."
                    value={searchQuery}
                    onChange={(e) => handleSearch(e.target.value)}
                />
            </div>

            <div className="data-table-container">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>NIP</th>
                            <th>Nama</th>
                            <th>Email</th>
                            <th>Bidang Keahlian</th>
                            <th>Pendidikan</th>
                            <th>Telepon</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {dosens.length === 0 ? (
                            <tr>
                                <td colSpan={7} className="empty-state">
                                    <div className="empty-icon">👨‍🏫</div>
                                    <p>Belum ada data dosen</p>
                                </td>
                            </tr>
                        ) : (
                            dosens.map((dosen) => (
                                <tr key={dosen.id}>
                                    <td>{dosen.nip}</td>
                                    <td>{dosen.nama}</td>
                                    <td>{dosen.email}</td>
                                    <td>{dosen.bidangKeahlian}</td>
                                    <td>{dosen.pendidikan}</td>
                                    <td>{dosen.telepon}</td>
                                    <td>
                                        <div className="action-buttons">
                                            <button
                                                className="btn-icon edit"
                                                onClick={() => handleEdit(dosen)}
                                                title="Edit"
                                            >
                                                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    <path d="M18.5 2.50023C18.8978 2.1024 19.4374 1.87891 20 1.87891C20.5626 1.87891 21.1022 2.1024 21.5 2.50023C21.8978 2.89805 22.1213 3.43762 22.1213 4.00023C22.1213 4.56284 21.8978 5.1024 21.5 5.50023L12 15.0002L8 16.0002L9 12.0002L18.5 2.50023Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </button>
                                            <button
                                                className="btn-icon delete"
                                                onClick={() => handleDelete(dosen.id)}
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
                            <h3>{editingId ? 'Edit Dosen' : 'Tambah Dosen'}</h3>
                            <button className="close-btn" onClick={resetForm}>×</button>
                        </div>
                        <form onSubmit={handleSubmit} className="modal-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label>NIP *</label>
                                    <input
                                        type="text"
                                        value={formData.nip}
                                        onChange={(e) => setFormData({ ...formData, nip: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Nama Lengkap *</label>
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
                                    <label>Email *</label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Telepon *</label>
                                    <input
                                        type="tel"
                                        value={formData.telepon}
                                        onChange={(e) => setFormData({ ...formData, telepon: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Bidang Keahlian *</label>
                                    <input
                                        type="text"
                                        value={formData.bidangKeahlian}
                                        onChange={(e) => setFormData({ ...formData, bidangKeahlian: e.target.value })}
                                        placeholder="contoh: Artificial Intelligence"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Pendidikan Terakhir *</label>
                                    <select
                                        value={formData.pendidikan}
                                        onChange={(e) => setFormData({ ...formData, pendidikan: e.target.value })}
                                        required
                                    >
                                        <option value="">Pilih Pendidikan</option>
                                        <option value="S1">S1</option>
                                        <option value="S2">S2</option>
                                        <option value="S3">S3</option>
                                        <option value="S3 Ilmu Komputer">S3 Ilmu Komputer</option>
                                        <option value="S3 Teknik Informatika">S3 Teknik Informatika</option>
                                    </select>
                                </div>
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
