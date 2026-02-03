import React from 'react';
import { MapPin, Briefcase, Clock, IndianRupee } from 'lucide-react';

const JobCard = ({ job }) => {
    return (
        <div style={{
            backgroundColor: 'var(--card-background)',
            padding: '1.5rem',
            borderRadius: 'var(--border-radius-lg)',
            border: '1px solid var(--border-color)',
            boxShadow: 'var(--shadow-sm)',
            transition: 'transform 0.2s, box-shadow 0.2s',
            cursor: 'pointer'
        }}
            className="job-card"
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = 'var(--shadow-md)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
            }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <img
                        src={job.logo}
                        alt={`${job.company} logo`}
                        referrerPolicy="no-referrer"
                        style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: '8px',
                            objectFit: 'contain',
                            backgroundColor: '#fff',
                            padding: '4px',
                            border: '1px solid #f1f5f9'
                        }}
                        onError={(e) => {
                            e.target.onerror = null; // Prevent infinite loop
                            e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(job.company)}&background=random&color=fff&size=48`;
                        }}
                    />
                    <div>
                        <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)' }}>{job.title}</h3>
                        <p style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{job.company}</p>
                    </div>
                </div>
                <span style={{
                    backgroundColor: '#eff6ff',
                    color: 'var(--primary-color)',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '9999px',
                    fontSize: '0.875rem',
                    fontWeight: 600
                }}>
                    {job.type}
                </span>
            </div>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <MapPin size={16} /> {job.location}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Briefcase size={16} /> {job.experience}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <IndianRupee size={16} /> {job.salary}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Clock size={16} /> {job.posted}
                </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                {job.tags.map((tag, idx) => (
                    <span key={idx} style={{
                        backgroundColor: '#f1f5f9',
                        color: '#475569',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '4px',
                        fontSize: '0.8rem',
                        fontWeight: 500
                    }}>
                        {tag}
                    </span>
                ))}
            </div>

            <button style={{
                width: '100%',
                backgroundColor: 'transparent',
                border: '1px solid var(--primary-color)',
                color: 'var(--primary-color)',
                padding: '0.75rem',
                borderRadius: 'var(--border-radius-md)',
                fontWeight: 600,
                transition: 'background-color 0.2s, color 0.2s',
            }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--primary-color)';
                    e.currentTarget.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = 'var(--primary-color)';
                }}
            >
                View Details
            </button>
        </div>
    );
};

export default JobCard;
