import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, BookOpen, Building2, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
    const { isDarkMode, toggleTheme } = useTheme();

    return (
        <nav style={{ backgroundColor: 'var(--card-background)', borderBottom: '1px solid var(--border-color)', position: 'sticky', top: 0, zIndex: 10, transition: 'background-color 0.3s' }}>
            <div className="container" style={{ height: '4rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', fontSize: '1.25rem', color: 'var(--primary-color)' }}>
                    <Briefcase size={24} />
                    <span>FresherZone</span>
                </Link>

                <div style={{ display: 'flex', gap: '2rem' }}>
                    <Link to="/" style={{ color: 'var(--text-secondary)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        Home
                    </Link>
                    <Link to="/jobs" style={{ color: 'var(--text-secondary)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Briefcase size={18} /> Jobs
                    </Link>
                    <Link to="/preparation" style={{ color: 'var(--text-secondary)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <BookOpen size={18} /> Preparation
                    </Link>
                    <Link to="/companies" style={{ color: 'var(--text-secondary)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Building2 size={18} /> Companies
                    </Link>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <button
                        onClick={toggleTheme}
                        style={{
                            background: 'transparent',
                            color: 'var(--text-primary)',
                            padding: '0.5rem',
                            display: 'flex',
                            alignItems: 'center',
                            cursor: 'pointer'
                        }}
                        title="Toggle Dark Mode"
                    >
                        {isDarkMode ? <Sun size={20} color="var(--accent-color)" /> : <Moon size={20} />}
                    </button>

                    <Link to="/login" style={{
                        backgroundColor: 'var(--primary-color)',
                        color: 'white',
                        padding: '0.5rem 1rem',
                        borderRadius: 'var(--border-radius-md)',
                        fontWeight: 600,
                        textDecoration: 'none'
                    }}>
                        Login
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
