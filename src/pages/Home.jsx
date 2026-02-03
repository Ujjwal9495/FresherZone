import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';

const Home = () => {
    return (
        <div style={{ minHeight: '80vh' }}>
            {/* Hero Section */}
            <section style={{
                background: 'var(--hero-background)',
                padding: '5rem 0'
            }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h1 style={{
                        fontSize: '3.5rem',
                        fontWeight: 800,
                        color: 'var(--text-primary)',
                        marginBottom: '1.5rem',
                        lineHeight: 1.2
                    }}>
                        Master Your Career Journey <br />
                        <span style={{ color: 'var(--primary-color)' }}>From Prep to Hired</span>
                    </h1>
                    <p style={{
                        fontSize: '1.25rem',
                        color: 'var(--text-secondary)',
                        maxWidth: '700px',
                        margin: '0 auto 2.5rem'
                    }}>
                        Access curated study materials, practice DSA problems, and explore detailed company hiring processes all in one place.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <Link to="/preparation" style={{
                            backgroundColor: 'var(--primary-color)',
                            color: 'white',
                            padding: '0.75rem 1.5rem',
                            borderRadius: 'var(--border-radius-md)',
                            fontWeight: 600,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                        }}>
                            Start Preparing <ArrowRight size={20} />
                        </Link>
                        <Link to="/jobs" style={{
                            backgroundColor: 'var(--card-background)',
                            color: 'var(--primary-color)',
                            border: '1px solid var(--primary-color)',
                            padding: '0.75rem 1.5rem',
                            borderRadius: 'var(--border-radius-md)',
                            fontWeight: 600
                        }}>
                            Find Jobs
                        </Link>
                    </div>
                </div>
            </section>

            {/* Feature Section */}
            <section className="container" style={{ padding: '5rem 1rem' }}>
                <h2 style={{ textAlign: 'center', fontSize: '2rem', fontWeight: 700, marginBottom: '3rem' }}>Everything You Need</h2>
                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    {[
                        { title: 'DSA Preparation', desc: 'Topic-wise sheets to master Data Structures and Algorithms.' },
                        { title: 'Aptitude & Reasoning', desc: 'Detailed notes and practice problems for written rounds.' },
                        { title: 'Company Insights', desc: 'In-depth breakdown of hiring processes for top companies.' }
                    ].map((feature, idx) => (
                        <div key={idx} style={{
                            backgroundColor: 'var(--card-background)',
                            padding: '2rem',
                            borderRadius: 'var(--border-radius-lg)',
                            boxShadow: 'var(--shadow-md)',
                            border: '1px solid var(--border-color)'
                        }}>
                            <CheckCircle size={32} color="var(--primary-color)" style={{ marginBottom: '1rem' }} />
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>{feature.title}</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
