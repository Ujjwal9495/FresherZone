import React, { useState } from 'react';
import { ChevronDown, ChevronRight, ExternalLink } from 'lucide-react';
import { dsaSheet } from '../data/dsaSheet';

const DSA = () => {
    const [openTopic, setOpenTopic] = useState(null);

    const toggleTopic = (index) => {
        setOpenTopic(openTopic === index ? null : index);
    };

    return (
        <div style={{ backgroundColor: 'var(--background-color)', minHeight: '100vh', padding: '3rem 0' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>DSA Preparation Sheet</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Topic-wise questions to master Data Structures & Algorithms.</p>
                </div>

                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    {dsaSheet.map((topicData, idx) => (
                        <div key={idx} style={{
                            marginBottom: '1rem',
                            backgroundColor: 'var(--card-background)',
                            borderRadius: 'var(--border-radius-md)',
                            boxShadow: 'var(--shadow-sm)',
                            border: '1px solid var(--border-color)',
                            overflow: 'hidden'
                        }}>
                            <div
                                onClick={() => toggleTopic(idx)}
                                style={{
                                    padding: '1.5rem',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    cursor: 'pointer',
                                    backgroundColor: openTopic === idx ? 'var(--background-color)' : 'var(--card-background)',
                                    fontWeight: 600,
                                    color: 'var(--text-primary)',
                                    transition: 'background-color 0.2s'
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    {openTopic === idx ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                                    <span style={{ fontSize: '1.1rem' }}>{topicData.topic}</span>
                                    <span style={{
                                        backgroundColor: 'var(--background-color)',
                                        fontSize: '0.8rem',
                                        padding: '0.1rem 0.5rem',
                                        borderRadius: '1rem',
                                        color: 'var(--text-secondary)',
                                        border: '1px solid var(--border-color)'
                                    }}>
                                        {topicData.questions.length} Questions
                                    </span>
                                </div>
                            </div>

                            {openTopic === idx && (
                                <div style={{ borderTop: '1px solid var(--border-color)' }}>
                                    {topicData.questions.map((q, qIdx) => (
                                        <div key={q.id} style={{
                                            padding: '1rem 1.5rem',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            borderBottom: qIdx !== topicData.questions.length - 1 ? '1px solid var(--border-color)' : 'none'
                                        }}>
                                            <div>
                                                <a href={q.link} target="_blank" rel="noopener noreferrer" style={{
                                                    fontWeight: 500,
                                                    color: 'var(--text-primary)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '0.5rem',
                                                    textDecoration: 'none'
                                                }}>
                                                    {q.title} <ExternalLink size={14} color="var(--text-secondary)" />
                                                </a>
                                            </div>
                                            <span style={{
                                                fontSize: '0.8rem',
                                                fontWeight: 600,
                                                color: q.difficulty === 'Easy' ? '#10b981' : q.difficulty === 'Medium' ? '#f59e0b' : '#ef4444',
                                                backgroundColor: q.difficulty === 'Easy' ? 'rgba(16, 185, 129, 0.1)' : q.difficulty === 'Medium' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                                                padding: '0.2rem 0.6rem',
                                                borderRadius: '4px',
                                                border: `1px solid ${q.difficulty === 'Easy' ? '#10b981' : q.difficulty === 'Medium' ? '#f59e0b' : '#ef4444'}`
                                            }}>
                                                {q.difficulty}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DSA;
