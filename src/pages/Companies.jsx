import React, { useState } from 'react';
import { ChevronDown, ChevronUp, BookOpen, Clock, CheckCircle } from 'lucide-react';
import { companies } from '../data/companies';

const Companies = () => {
    const [expandedId, setExpandedId] = useState(null);

    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id);
    };

    return (
        <div style={{ backgroundColor: 'var(--background-color)', minHeight: '100vh', padding: '3rem 0' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Company Hiring Patterns</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Detailed exam patterns, syllabus, and eligibility criteria.</p>
                </div>

                <div className="grid" style={{ gap: '2rem' }}>
                    {companies.map(company => (
                        <div key={company.id} style={{
                            backgroundColor: 'var(--card-background)',
                            borderRadius: 'var(--border-radius-lg)',
                            boxShadow: 'var(--shadow-sm)',
                            border: '1px solid var(--border-color)',
                            overflow: 'hidden'
                        }}>
                            <div
                                style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}
                                onClick={() => toggleExpand(company.id)}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <img
                                        src={company.logo}
                                        alt={company.name}
                                        referrerPolicy="no-referrer"
                                        style={{ width: '56px', height: '56px', objectFit: 'contain', padding: '4px', backgroundColor: '#fff', borderRadius: '8px', border: '1px solid var(--border-color)' }}
                                        onError={(e) => {
                                            e.target.onerror = null;
                                            e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(company.name)}&background=random&color=fff&size=56`;
                                        }}
                                    />
                                    <div>
                                        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>{company.name}</h2>
                                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{company.role}</p>
                                    </div>
                                </div>
                                {expandedId === company.id ? <ChevronUp size={24} color="var(--text-secondary)" /> : <ChevronDown size={24} color="var(--text-secondary)" />}
                            </div>

                            {expandedId === company.id && (
                                <div style={{ padding: '0 1.5rem 2rem', borderTop: '1px solid var(--border-color)', marginTop: '-0.5rem', paddingTop: '1.5rem' }}>
                                    <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>

                                        {/* Eligibility */}
                                        <div>
                                            <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                <CheckCircle size={18} color="var(--success-color)" /> Eligibility
                                            </h3>
                                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{company.eligibility}</p>
                                        </div>

                                        {/* Section Breakdown */}
                                        <div>
                                            <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                <Clock size={18} color="var(--accent-color)" /> Exam Pattern
                                            </h3>
                                            <ul style={{ listStyle: 'none', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                                {company.pattern.map((p, idx) => (
                                                    <li key={idx} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                                                        <span>{p.section}</span>
                                                        <span style={{ fontWeight: 500 }}>{p.time}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* Syllabus */}
                                        <div>
                                            <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                <BookOpen size={18} color="var(--primary-color)" /> Syllabus
                                            </h3>
                                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                                {company.syllabus.map((topic, idx) => (
                                                    <span key={idx} style={{
                                                        backgroundColor: 'var(--background-color)',
                                                        color: 'var(--primary-color)',
                                                        border: '1px solid var(--border-color)',
                                                        fontSize: '0.8rem',
                                                        padding: '0.1rem 0.5rem',
                                                        borderRadius: '4px'
                                                    }}>
                                                        {topic}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Hiring Process Steps */}
                                    <div style={{ marginTop: '1.5rem' }}>
                                        <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Hiring Rounds</h3>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                                            {company.process.map((step, idx) => (
                                                <React.Fragment key={idx}>
                                                    <div style={{
                                                        border: '1px solid var(--border-color)',
                                                        padding: '0.5rem 1rem',
                                                        borderRadius: '20px',
                                                        backgroundColor: 'var(--background-color)',
                                                        color: 'var(--text-primary)',
                                                        fontSize: '0.9rem',
                                                        fontWeight: 500
                                                    }}>
                                                        {step}
                                                    </div>
                                                    {idx !== company.process.length - 1 && <div style={{ width: '20px', height: '2px', backgroundColor: '#e2e8f0' }}></div>}
                                                </React.Fragment>
                                            ))}
                                        </div>
                                    </div>

                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Companies;
