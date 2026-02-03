import React from 'react';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: 'var(--secondary-color)', color: 'white', padding: '3rem 0', marginTop: 'auto' }}>
            <div className="container">
                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
                    <div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem' }}>FresherZone</h3>
                        <p style={{ color: '#94a3b8' }}>Your one-stop destination for job hunting and interview preparation.</p>
                    </div>
                    <div>
                        <h4 style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Quick Links</h4>
                        <ul style={{ listStyle: 'none', color: '#94a3b8', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                            <li><a href="/jobs">Jobs</a></li>
                            <li><a href="/preparation">Preparation</a></li>
                            <li><a href="/companies">Companies</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Resources</h4>
                        <ul style={{ listStyle: 'none', color: '#94a3b8', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                            <li><a href="/dsa">DSA Sheet</a></li>
                            <li><a href="/aptitude">Aptitude</a></li>
                            <li><a href="/interview">Interview Questions</a></li>
                        </ul>
                    </div>
                </div>
                <div style={{ borderTop: '1px solid #334155', marginTop: '2rem', paddingTop: '1rem', textAlign: 'center', color: '#94a3b8' }}>
                    &copy; 2026 FresherZone. All rights reserved. | <span style={{ color: '#fff', fontWeight: 500 }}>Created by Ujjwal</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
