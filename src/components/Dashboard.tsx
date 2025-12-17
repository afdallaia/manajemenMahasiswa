import { useState, useEffect } from 'react';
import { authService } from '../services/authService';
import { mahasiswaService, dosenService, mataKuliahService, jadwalService, initializeDemoData } from '../services/dataService';
import MahasiswaManagement from './MahasiswaManagement';
import DosenManagement from './DosenManagement';
import MataKuliahManagement from './MataKuliahManagement';
import JadwalManagement from './JadwalManagement';
import SettingsManagement from './SettingsManagement';
import './Dashboard.css';

interface DashboardProps {
    onLogout: () => void;
}

export default function Dashboard({ onLogout }: DashboardProps) {
    const user = authService.getCurrentUser();
    const [activeMenu, setActiveMenu] = useState('overview');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    // Get real-time stats
    const [stats, setStats] = useState([
        { title: 'Total Mahasiswa', value: '0', change: '+0%', icon: '👥' },
        { title: 'Dosen Aktif', value: '0', change: '+0%', icon: '👨‍🏫' },
        { title: 'Mata Kuliah', value: '0', change: '+0%', icon: '📚' },
        { title: 'Kelas Aktif', value: '0', change: '+0%', icon: '📅' }
    ]);

    useEffect(() => {
        // Initialize demo data if empty
        initializeDemoData();

        // Update stats
        updateStats();
    }, [activeMenu]);

    const updateStats = () => {
        const mahasiswaCount = mahasiswaService.getAll().length;
        const dosenCount = dosenService.getAll().length;
        const mataKuliahCount = mataKuliahService.getAll().length;
        const jadwalCount = jadwalService.getAll().length;

        setStats([
            { title: 'Total Mahasiswa', value: mahasiswaCount.toString(), change: '+12.5%', icon: '👥' },
            { title: 'Dosen Aktif', value: dosenCount.toString(), change: '+8.2%', icon: '👨‍🏫' },
            { title: 'Mata Kuliah', value: mataKuliahCount.toString(), change: '+5.1%', icon: '📚' },
            { title: 'Kelas Aktif', value: jadwalCount.toString(), change: '+3.4%', icon: '📅' }
        ]);
    };

    const handleLogout = () => {
        authService.logout();
        onLogout();
    };

    const menuItems = [
        { id: 'overview', label: 'Dashboard', icon: '📊' },
        { id: 'students', label: 'Mahasiswa', icon: '👥' },
        { id: 'teachers', label: 'Dosen', icon: '👨‍🏫' },
        { id: 'courses', label: 'Mata Kuliah', icon: '📚' },
        { id: 'schedule', label: 'Jadwal', icon: '📅' },
        { id: 'settings', label: 'Pengaturan', icon: '⚙️' }
    ];

    const handleMenuClick = (menuId: string) => {
        setActiveMenu(menuId);
        setMobileMenuOpen(false);
    };

    const getBreadcrumb = () => {
        const activeItem = menuItems.find(item => item.id === activeMenu);
        return (
            <div className="breadcrumb">
                <span>Dashboard</span>
                <span>›</span>
                <span className="active">{activeItem?.label || 'Overview'}</span>
            </div>
        );
    };

    const renderContent = () => {
        switch (activeMenu) {
            case 'students':
                return <MahasiswaManagement />;
            case 'teachers':
                return <DosenManagement />;
            case 'courses':
                return <MataKuliahManagement />;
            case 'schedule':
                return <JadwalManagement />;
            case 'settings':
                return <SettingsManagement />;
            default:
                return (
                    <>
                        {/* Stats Grid */}
                        <div className="stats-grid">
                            {stats.map((stat, index) => (
                                <div
                                    key={index}
                                    className="stat-card animate-scale-in"
                                    style={{ animationDelay: `${index * 0.1}s` }}
                                >
                                    <div className="stat-icon">
                                        <span style={{ fontSize: '1.75rem' }}>{stat.icon}</span>
                                    </div>
                                    <div className="stat-content">
                                        <div className="stat-title">{stat.title}</div>
                                        <div className="stat-value">{stat.value}</div>
                                        <div className="stat-change positive">
                                            ↑ {stat.change}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Content Area */}
                        <div className="content-area">
                            <div className="content-grid">
                                {/* Recent Activity */}
                                <div className="card content-card animate-slide-up">
                                    <div className="card-header">
                                        <h3>Aktivitas Terbaru</h3>
                                        <button className="btn-secondary small">Lihat Semua</button>
                                    </div>
                                    <div className="activity-list">
                                        {[
                                            { action: 'Mahasiswa baru terdaftar', name: 'Ahmad Zulfikar', time: '5 menit lalu' },
                                            { action: 'Nilai diupdate', name: 'Siti Nurhaliza', time: '15 menit lalu' },
                                            { action: 'Jadwal kuliah ditambahkan', name: 'Basis Data', time: '1 jam lalu' },
                                            { action: 'Dosen baru ditambahkan', name: 'Dr. Budi Santoso', time: '3 jam lalu' }
                                        ].map((activity, index) => (
                                            <div key={index} className="activity-item">
                                                <div className="activity-dot"></div>
                                                <div className="activity-content">
                                                    <div className="activity-action">{activity.action}</div>
                                                    <div className="activity-name">{activity.name}</div>
                                                </div>
                                                <div className="activity-time">{activity.time}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Quick Actions */}
                                <div className="card content-card animate-slide-up" style={{ animationDelay: '0.2s' }}>
                                    <div className="card-header">
                                        <h3>Aksi Cepat</h3>
                                    </div>
                                    <div className="quick-actions">
                                        <button className="action-btn" onClick={() => handleMenuClick('students')}>
                                            <span className="action-icon">➕</span>
                                            <span>Tambah Mahasiswa</span>
                                        </button>
                                        <button className="action-btn" onClick={() => handleMenuClick('teachers')}>
                                            <span className="action-icon">👨‍🏫</span>
                                            <span>Tambah Dosen</span>
                                        </button>
                                        <button className="action-btn" onClick={() => handleMenuClick('courses')}>
                                            <span className="action-icon">📚</span>
                                            <span>Tambah Mata Kuliah</span>
                                        </button>
                                        <button className="action-btn" onClick={() => handleMenuClick('schedule')}>
                                            <span className="action-icon">📅</span>
                                            <span>Tambah Jadwal</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                );
        }
    };

    return (
        <div className="dashboard-container">
            {/* Sidebar */}
            <aside className={`sidebar ${mobileMenuOpen ? 'mobile-open' : ''}`}>
                <div className="sidebar-header">
                    <div className="sidebar-logo">
                        <div className="logo-icon-small">
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <div>
                            <h2>Universitas Pamulang</h2>
                            <small>Admin Portal</small>
                        </div>
                    </div>
                </div>

                <nav className="sidebar-nav">
                    {menuItems.map((item, index) => (
                        <button
                            key={item.id}
                            className={`nav-item ${activeMenu === item.id ? 'active' : ''} animate-slide-left`}
                            style={{ animationDelay: `${index * 0.05}s` }}
                            onClick={() => handleMenuClick(item.id)}
                        >
                            <span className="nav-icon">{item.icon}</span>
                            <span className="nav-label">{item.label}</span>
                        </button>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <div className="user-profile-sidebar">
                        <div className="user-avatar-sidebar">
                            {user?.username.charAt(0).toUpperCase()}
                        </div>
                        <div className="user-info-sidebar">
                            <div className="user-name-sidebar">{user?.username}</div>
                            <div className="user-role-sidebar">{user?.role}</div>
                        </div>
                    </div>
                    <button className="logout-btn" onClick={handleLogout}>
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M16 17L21 12L16 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M21 12H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="main-content">
                {/* Header */}
                <header className="dashboard-header">
                    <div className="header-content">
                        <div className="header-left">
                            <h1>{menuItems.find(item => item.id === activeMenu)?.label || 'Dashboard'}</h1>
                            {getBreadcrumb()}
                        </div>
                        <div className="header-right">
                            <div className="search-header">
                                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                    <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                </svg>
                                <input
                                    type="text"
                                    placeholder="Search..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <button className="notification-btn">
                                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M18 8C18 6.4087 17.3679 4.88258 16.2426 3.75736C15.1174 2.63214 13.5913 2 12 2C10.4087 2 8.88258 2.63214 7.75736 3.75736C6.63214 4.88258 6 6.4087 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M13.73 21C13.5542 21.3031 13.3019 21.5547 12.9982 21.7295C12.6946 21.9044 12.3504 21.9965 12 21.9965C11.6496 21.9965 11.3054 21.9044 11.0018 21.7295C10.6982 21.5547 10.4458 21.3031 10.27 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                <span className="notification-badge"></span>
                            </button>
                            <div className="user-profile">
                                <div className="user-avatar">
                                    {user?.username.charAt(0).toUpperCase()}
                                </div>
                                <div className="user-info">
                                    <div className="user-name">{user?.username}</div>
                                    <div className="user-role">{user?.role}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Dynamic Content */}
                {renderContent()}
            </main>

            {/* Mobile Menu Toggle */}
            <button
                className="mobile-menu-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {mobileMenuOpen ? (
                        <path d="M6 18L18 6M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    ) : (
                        <>
                            <line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            <line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            <line x1="3" y1="18" x2="21" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </>
                    )}
                </svg>
            </button>

            {/* Mobile Overlay */}
            {mobileMenuOpen && (
                <div
                    className="mobile-overlay"
                    onClick={() => setMobileMenuOpen(false)}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'rgba(0, 0, 0, 0.5)',
                        zIndex: 99,
                        animation: 'fadeIn 0.3s ease-out'
                    }}
                />
            )}
        </div>
    );
}
