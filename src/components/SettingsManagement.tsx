import { useState } from 'react';
import { authService } from '../services/authService';
import './DataManagement.css';

export default function SettingsManagement() {
    const user = authService.getCurrentUser();
    const [activeTab, setActiveTab] = useState('profile');
    const [showSuccess, setShowSuccess] = useState(false);

    const [profileData, setProfileData] = useState({
        username: user?.username || '',
        email: user?.email || '',
        role: user?.role || ''
    });

    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const handleProfileSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, this would update via API
        localStorage.setItem('auth_user', JSON.stringify(profileData));
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
    };

    const handlePasswordSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (passwordData.newPassword !== passwordData.confirmPassword) {
            alert('Password baru dan konfirmasi password tidak cocok!');
            return;
        }

        if (passwordData.newPassword.length < 6) {
            alert('Password minimal 6 karakter!');
            return;
        }

        // In a real app, this would update via API
        setShowSuccess(true);
        setPasswordData({
            currentPassword: '',
            newPassword: '',
            confirmPassword: ''
        });
        setTimeout(() => setShowSuccess(false), 3000);
    };

    const handleClearAllData = () => {
        if (confirm('PERINGATAN: Ini akan menghapus SEMUA data (Mahasiswa, Dosen, Mata Kuliah, Jadwal). Yakin ingin melanjutkan?')) {
            if (confirm('Apakah Anda BENAR-BENAR yakin? Data tidak dapat dikembalikan!')) {
                localStorage.removeItem('data_mahasiswa');
                localStorage.removeItem('data_dosen');
                localStorage.removeItem('data_mata_kuliah');
                localStorage.removeItem('data_jadwal');
                alert('Semua data berhasil dihapus!');
                window.location.reload();
            }
        }
    };

    const handleExportData = () => {
        const data = {
            mahasiswa: JSON.parse(localStorage.getItem('data_mahasiswa') || '[]'),
            dosen: JSON.parse(localStorage.getItem('data_dosen') || '[]'),
            mataKuliah: JSON.parse(localStorage.getItem('data_mata_kuliah') || '[]'),
            jadwal: JSON.parse(localStorage.getItem('data_jadwal') || '[]'),
            exportDate: new Date().toISOString()
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `backup-data-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="data-management settings-page">
            <div className="management-header">
                <div>
                    <h2>Pengaturan</h2>
                    <p>Kelola akun dan pengaturan sistem</p>
                </div>
            </div>

            {showSuccess && (
                <div className="success-notification animate-fade-in">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M22 11.08V12C21.9988 14.1564 21.3005 16.2547 20.0093 17.9818C18.7182 19.7088 16.9033 20.9725 14.8354 21.5839C12.7674 22.1953 10.5573 22.1219 8.53447 21.3746C6.51168 20.6273 4.78465 19.2461 3.61096 17.4371C2.43727 15.628 1.87979 13.4881 2.02168 11.3363C2.16356 9.18455 2.99721 7.13631 4.39828 5.49706C5.79935 3.85781 7.69279 2.71537 9.79619 2.24013C11.8996 1.7649 14.1003 1.98232 16.07 2.85999" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M22 4L12 14.01L9 11.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Perubahan berhasil disimpan!
                </div>
            )}

            <div className="settings-container">
                <div className="settings-tabs">
                    <button
                        className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
                        onClick={() => setActiveTab('profile')}
                    >
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        Profil
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'password' ? 'active' : ''}`}
                        onClick={() => setActiveTab('password')}
                    >
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" stroke="currentColor" strokeWidth="2" />
                            <path d="M7 11V7C7 5.67392 7.52678 4.40215 8.46447 3.46447C9.40215 2.52678 10.6739 2 12 2C13.3261 2 14.5979 2.52678 15.5355 3.46447C16.4732 4.40215 17 5.67392 17 7V11" stroke="currentColor" strokeWidth="2" />
                        </svg>
                        Password
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'data' ? 'active' : ''}`}
                        onClick={() => setActiveTab('data')}
                    >
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <ellipse cx="12" cy="5" rx="9" ry="3" stroke="currentColor" strokeWidth="2" />
                            <path d="M21 12C21 13.66 16.97 15 12 15C7.03 15 3 13.66 3 12" stroke="currentColor" strokeWidth="2" />
                            <path d="M3 5V19C3 20.66 7.03 22 12 22C16.97 22 21 20.66 21 19V5" stroke="currentColor" strokeWidth="2" />
                        </svg>
                        Data
                    </button>
                </div>

                <div className="settings-content card">
                    {activeTab === 'profile' && (
                        <form onSubmit={handleProfileSubmit} className="settings-form">
                            <h3>Informasi Profil</h3>
                            <div className="form-group">
                                <label>Username</label>
                                <input
                                    type="text"
                                    value={profileData.username}
                                    onChange={(e) => setProfileData({ ...profileData, username: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Email</label>
                                <input
                                    type="email"
                                    value={profileData.email}
                                    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Role</label>
                                <input
                                    type="text"
                                    value={profileData.role}
                                    disabled
                                    style={{ opacity: 0.6, cursor: 'not-allowed' }}
                                />
                                <small style={{ color: 'var(--text-muted)', marginTop: '0.25rem', display: 'block' }}>
                                    Role tidak dapat diubah
                                </small>
                            </div>
                            <button type="submit" className="btn-primary">
                                Simpan Perubahan
                            </button>
                        </form>
                    )}

                    {activeTab === 'password' && (
                        <form onSubmit={handlePasswordSubmit} className="settings-form">
                            <h3>Ubah Password</h3>
                            <div className="form-group">
                                <label>Password Saat Ini</label>
                                <input
                                    type="password"
                                    value={passwordData.currentPassword}
                                    onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Password Baru</label>
                                <input
                                    type="password"
                                    value={passwordData.newPassword}
                                    onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                                    minLength={6}
                                    required
                                />
                                <small style={{ color: 'var(--text-muted)', marginTop: '0.25rem', display: 'block' }}>
                                    Minimal 6 karakter
                                </small>
                            </div>
                            <div className="form-group">
                                <label>Konfirmasi Password Baru</label>
                                <input
                                    type="password"
                                    value={passwordData.confirmPassword}
                                    onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                                    minLength={6}
                                    required
                                />
                            </div>
                            <button type="submit" className="btn-primary">
                                Update Password
                            </button>
                        </form>
                    )}

                    {activeTab === 'data' && (
                        <div className="settings-form">
                            <h3>Manajemen Data</h3>
                            <div className="data-actions">
                                <div className="data-action-card">
                                    <div className="action-icon">📥</div>
                                    <h4>Export Data</h4>
                                    <p>Download semua data dalam format JSON</p>
                                    <button className="btn-secondary" onClick={handleExportData}>
                                        Export Data
                                    </button>
                                </div>

                                <div className="data-action-card danger">
                                    <div className="action-icon">🗑️</div>
                                    <h4>Hapus Semua Data</h4>
                                    <p>Hapus seluruh data mahasiswa, dosen, mata kuliah, dan jadwal</p>
                                    <button className="btn-danger" onClick={handleClearAllData}>
                                        Hapus Semua Data
                                    </button>
                                </div>
                            </div>

                            <div className="info-box">
                                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                                    <line x1="12" y1="16" x2="12" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                    <line x1="12" y1="8" x2="12.01" y2="8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                </svg>
                                <div>
                                    <strong>Informasi</strong>
                                    <p>Data disimpan di localStorage browser. Pastikan untuk melakukan backup secara berkala.</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
